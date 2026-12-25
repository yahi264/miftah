// Split a paragraph into sentences. Shared by the reader (highlight, device voice) and by
// tools/make-audio.mjs (recorded audio marks), so both cut the text at exactly the same places.

export function plainText(text) {
  return String(text || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

export function sentences(text) {
  const parts = text.match(/[^.!?…؟]+[.!?…؟»"]*\s*/g) || [text];
  const out = [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i].trim();
    if (!p) continue;
    // keep very short pieces together with the previous one
    if (out.length && p.length < 25) out[out.length - 1] += ' ' + p; else out.push(p);
  }
  return out;
}
