// One adapter for every AI service that speaks the "OpenAI chat completions" format.
// Several of them have a free tier (no card): Groq, Google Gemini (AI Studio key), OpenRouter (":free" models).
// "custom" is any other server with the same format, for example Ollama running on this computer.
//
// .env:  GROQ_API_KEY / GEMINI_API_KEY / OPENROUTER_API_KEY / CUSTOM_API_KEY   the key (never in public/)
//        GROQ_MODEL / GEMINI_MODEL / OPENROUTER_MODEL / CUSTOM_MODEL           optional: force a model
//        <NAME>_BASE_URL                                                       optional: another address
// Without a model, the adapter asks the service for its model list once and picks a suitable one.
'use strict';

const PRESETS = {
  groq: {
    label: 'Groq',
    base: 'https://api.groq.com/openai/v1',
    skip: /whisper|guard|tts|playai|compound|distil|embed|vision|audio/i,
    prefer: [/gpt-oss-120b/i, /llama-4-maverick/i, /llama-3\.3-70b/i, /qwen.*3\d?b/i, /gpt-oss-20b/i, /llama/i]
  },
  gemini: {
    label: 'Google Gemini',
    base: 'https://generativelanguage.googleapis.com/v1beta/openai',
    // Flash-Lite has the largest free daily quota; set GEMINI_MODEL to a Flash model for stronger marking
    skip: /image|tts|live|audio|embed|exp|thinking|robotics|computer|learnlm|gemma|nano|veo|imagen/i,
    only: /gemini.*flash/i,
    prefer: [/flash-lite/i, /flash/i],
    newest: true,
    vision: true,     // reads photos (handwritten copies)
    // copying handwriting faithfully (without fixing the student's mistakes) needs the full Flash, not Flash-Lite
    visionPrefer: [/^gemini-[\d.]+-flash$/i, /flash(?!-lite)/i]
  },
  openrouter: {
    label: 'OpenRouter',
    base: 'https://openrouter.ai/api/v1',
    only: /:free$/i,
    skip: /vision|coder|embed|audio/i,
    prefer: [/llama.*70b/i, /gemma.*27b/i, /qwen.*(32|72|235)b/i, /mistral/i, /deepseek/i]
  },
  custom: {
    label: 'Serveur personnalisé',
    base: 'http://localhost:11434/v1', // Ollama
    skip: /whisper|embed|tts|guard|vision|audio/i,
    prefer: []
  }
};

const TIMEOUT_MS = 25000;

function env(name, key) { return String(process.env[name.toUpperCase() + '_' + key] || '').trim(); }

// version number inside a model id ("gemini-2.5-flash" → 2.5), to prefer the newest
function version(id) { const m = String(id).match(/(\d+(?:\.\d+)?)/); return m ? parseFloat(m[1]) : 0; }

function pickModel(preset, ids) {
  let list = ids.filter(function (id) {
    return (!preset.only || preset.only.test(id)) && (!preset.skip || !preset.skip.test(id));
  });
  if (preset.newest) list = list.filter(function (id) { return !/preview/i.test(id); }).concat(list.filter(function (id) { return /preview/i.test(id); }));
  for (let i = 0; i < preset.prefer.length; i++) {
    let hits = list.filter(function (id) { return preset.prefer[i].test(id); });
    if (preset.newest) hits = hits.slice().sort(function (a, b) { return version(b) - version(a); });
    if (hits.length) return hits[0];
  }
  return list[0] || null;
}

class ProviderError extends Error {
  constructor(message, status, retryAfter) { super(message); this.status = status || 0; this.retryAfter = retryAfter || 0; }
}

// a service that is briefly overloaded (500/502/503) often answers a second later: one retry
async function call(url, key, body, timeout) {
  try { return await callOnce(url, key, body, timeout); }
  catch (e) {
    if (!(e.status >= 500 && e.status <= 503) || timeout) throw e; // the photo model does not wait for a retry
    await new Promise(function (r) { setTimeout(r, 1500); });
    return callOnce(url, key, body);
  }
}

async function callOnce(url, key, body, timeout) {
  const ctrl = new AbortController();
  const timer = setTimeout(function () { ctrl.abort(); }, timeout || TIMEOUT_MS);
  try {
    const headers = { 'Content-Type': 'application/json' };
    if (key) headers.Authorization = 'Bearer ' + key;
    if (/openrouter\.ai/.test(url)) { headers['X-Title'] = 'Miftah'; }
    const res = await fetch(url, body ? { method: 'POST', headers: headers, body: JSON.stringify(body), signal: ctrl.signal } : { headers: headers, signal: ctrl.signal });
    const text = await res.text();
    if (!res.ok) {
      const ra = parseInt(res.headers.get('retry-after'), 10);
      throw new ProviderError('HTTP ' + res.status + ': ' + text.slice(0, 300), res.status, isNaN(ra) ? 0 : ra);
    }
    return JSON.parse(text);
  } catch (e) {
    if (e instanceof ProviderError) throw e;
    throw new ProviderError(e && e.name === 'AbortError' ? 'timeout' : String(e && e.message || e), 0);
  } finally {
    clearTimeout(timer);
  }
}

function create(name) {
  const preset = PRESETS[name];
  if (!preset) return null;
  const key = env(name, 'API_KEY');
  if (!key && name !== 'custom') return null; // not configured
  const base = (env(name, 'BASE_URL') || preset.base).replace(/\/+$/, '');
  let model = env(name, 'MODEL') || null;
  // reading photos: the preset's own models can, or <NAME>_VISION_MODEL names one that can
  const visionModel = env(name, 'VISION_MODEL') || null;
  let jsonMode = true;

  let ids = null;
  async function listIds() {
    if (ids) return ids;
    const data = await call(base + '/models', key);
    ids = (data && Array.isArray(data.data) ? data.data : []).map(function (m) { return String(m.id || '').replace(/^models\//, ''); });
    return ids;
  }
  let vModel = visionModel;
  let visionDownUntil = 0; // after a failure of the photo model, use the everyday model for a while
  async function getVisionModel() {
    if (vModel) return vModel;
    if (!preset.visionPrefer) return getModel();
    vModel = pickModel(Object.assign({}, preset, { prefer: preset.visionPrefer }), await listIds()) || await getModel();
    console.log('[ai] ' + preset.label + ' photo model: ' + vModel);
    return vModel;
  }

  async function getModel() {
    if (model) return model;
    model = pickModel(preset, await listIds());
    if (!model) throw new ProviderError('no suitable model in the list of ' + preset.label, 0);
    console.log('[ai] ' + preset.label + ' model: ' + model);
    return model;
  }

  async function complete(system, user, opts) {
    const image = opts && opts.image;
    const body = {
      model: image && Date.now() > visionDownUntil ? await getVisionModel() : await getModel(),
      messages: [{ role: 'system', content: system }, {
        role: 'user',
        content: image ? [{ type: 'text', text: user }, { type: 'image_url', image_url: { url: image } }] : user
      }],
      temperature: image ? 0 : 0.3,
      max_tokens: (opts && opts.maxTokens) || 3000
    };
    if (jsonMode) body.response_format = { type: 'json_object' };
    let data;
    try {
      data = await call(base + '/chat/completions', key, body, image && body.model !== model ? 15000 : 0);
    } catch (e) {
      // a few models refuse the JSON mode: ask again without it (the prompt already asks for JSON)
      if (e.status === 400 && jsonMode && /response_format|json/i.test(e.message)) {
        jsonMode = false;
        delete body.response_format;
        data = await call(base + '/chat/completions', key, body);
      } else if (image && body.model !== await getModel() && (e.status === 429 || e.status >= 500 || !e.status)) {
        // the photo model is over its free limit, overloaded or too slow: read with the everyday model instead
        console.warn('[ai] ' + preset.label + ' photo model failed (' + (e.status || e.message) + '), using ' + model + ' for 30 min');
        visionDownUntil = Date.now() + 30 * 60 * 1000;
        body.model = model;
        data = await call(base + '/chat/completions', key, body);
      } else throw e;
    }
    const choice = data && data.choices && data.choices[0];
    const text = choice && choice.message && choice.message.content;
    if (!text) throw new ProviderError('empty answer from ' + preset.label, 0);
    return text;
  }

  return { name: name, label: preset.label, vision: !!(preset.vision || visionModel), complete: complete, model: function () { return model; }, getModel: getModel };
}

module.exports = { create, PRESETS, pickModel, ProviderError };
