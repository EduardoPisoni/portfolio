import type { APIRoute } from 'astro';
import { CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL, RESEND_API_KEY } from 'astro:env/server';
import { Resend } from 'resend';

// Roda sob demanda (função serverless na Vercel); o resto do site é estático.
export const prerender = false;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Envios mais rápidos que isso (desde o carregamento do form) são tratados como bot. */
const MIN_FILL_MS = 3000;

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const POST: APIRoute = async ({ request }) => {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid_json' }, 400);
  }

  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : '');
  const name = str('name').slice(0, 100);
  const email = str('email').slice(0, 200);
  const message = str('message').slice(0, 5000);
  const elapsed = Number(body.elapsed);

  // Anti-spam: honeypot preenchido ou envio rápido demais → finge sucesso e descarta.
  if (str('website') || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json({ ok: true });
  }

  if (!name || !message || !EMAIL_RE.test(email)) {
    return json({ error: 'invalid_fields' }, 422);
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
    console.error('[contact] RESEND_API_KEY ou CONTACT_TO_EMAIL não configurados.');
    return json({ error: 'not_configured' }, 500);
  }

  const resend = new Resend(RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: CONTACT_FROM_EMAIL,
    to: CONTACT_TO_EMAIL,
    replyTo: email,
    subject: `Portfolio: new message from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nLanguage: ${str('lang') || 'en'}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Language:</strong> ${escapeHtml(str('lang') || 'en')}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
  });

  if (error) {
    console.error('[contact] Falha no Resend:', error);
    return json({ error: 'send_failed' }, 502);
  }

  return json({ ok: true });
};
