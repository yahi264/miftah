// E-mails (forgotten password, e-mail check) through Resend's HTTP API: plain fetch, same code on the computer and on Cloudflare.
// Off until env has RESEND_API_KEY and MAIL_FROM (an address on a domain verified at resend.com, e.g. "Miftah <noreply@your-domain.ma>").
// Without them the site says « bientôt » and the admin's reset link stays the way to get a new password.

// MAIL_LOG=1 (computer only, for tests): the e-mails are printed in the terminal instead of being sent
export function mailOn(env) { return !!((env.RESEND_API_KEY && env.MAIL_FROM) || env.MAIL_LOG); }

function escHtml(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

// one simple layout for every message; `lines` are plain text, `button` = { text, href }, `code` = big code to copy
function layout(title, lines, button, code, plain) {
  const p = lines.map(function (l) { return '<p style="margin:0 0 12px;line-height:1.5">' + escHtml(l) + '</p>'; }).join('');
  return '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:24px;color:#1f2933">' +
    '<p style="font-size:20px;font-weight:bold;color:#1d4e89;margin:0 0 16px">Miftah · مفتاح</p>' +
    '<h1 style="font-size:20px;margin:0 0 12px">' + escHtml(title) + '</h1>' + p +
    (code ? '<p style="font-size:32px;letter-spacing:8px;font-weight:bold;margin:8px 0 16px">' + escHtml(code) + '</p>' : '') +
    (button ? '<p style="margin:20px 0"><a href="' + escHtml(button.href) + '" style="background:#d9643a;color:#fff;padding:12px 20px;border-radius:10px;text-decoration:none;font-weight:bold">' + escHtml(button.text) + '</a></p>' : '') +
    (plain ? '' : '<p style="font-size:12px;color:#5f6b7a;margin-top:24px">Si tu n’as rien demandé, ignore ce message : ton compte ne change pas.</p>') + '</div>';
}

export async function sendMail(env, to, subject, lines, button, code, plain) {
  if (!mailOn(env)) return false;
  if (env.MAIL_LOG && !env.RESEND_API_KEY) {
    console.log('[mail] to ' + to + ' | ' + subject + (code ? ' | code ' + code : '') + (button ? ' | ' + button.href : ''));
    return true;
  }
  const text = lines.join('\n\n') + (code ? '\n\n' + code : '') + (button ? '\n\n' + button.text + ' : ' + button.href : '') +
    (plain ? '' : '\n\nSi tu n’as rien demandé, ignore ce message.');
  const r = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': 'Bearer ' + env.RESEND_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject: subject, text: text, html: layout(subject, lines, button, code, plain) })
  });
  if (!r.ok) { console.error('[mail] resend', r.status, (await r.text()).slice(0, 200)); return false; }
  return true;
}
