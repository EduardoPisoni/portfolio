import { useRef, useState, type ComponentProps } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

type Labels = {
  name: string;
  email: string;
  message: string;
  send: string;
  sending: string;
  success: string;
  error: string;
  invalid: string;
  honeypot: string;
};

type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

declare global {
  interface Window {
    umami?: { track: (event: string, data?: Record<string, string | number>) => void };
  }
}

/** Registra um evento no Umami, se o script estiver carregado (só em produção). */
const track = (event: string, data?: Record<string, string | number>) => window.umami?.track(event, data);

const inputClass =
  'peer w-full rounded-xl border border-line bg-bg/60 px-4 pt-6 pb-2 text-fg outline-none transition-colors placeholder-transparent focus:border-accent focus-visible:outline-none';
const labelClass =
  'pointer-events-none absolute top-2 left-4 text-xs text-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent';

export default function ContactForm({ labels, lang }: { labels: Labels; lang: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());
  const reduce = useReducedMotion();

  const onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']> = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (!data.name?.trim() || !data.message?.trim() || !EMAIL_RE.test(data.email ?? '')) {
      setStatus('invalid');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, lang, elapsed: Date.now() - startedAt.current }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('success');
      track('contact-form-sent', { lang });
      form.reset();
    } catch {
      setStatus('error');
      track('contact-form-error', { lang });
    }
  };

  const messages: Partial<Record<Status, string>> = {
    success: labels.success,
    error: labels.error,
    invalid: labels.invalid,
  };
  const feedback = messages[status];

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      {/* Honeypot: invisível para pessoas, bots costumam preencher. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          {labels.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="relative">
          <input id="cf-name" name="name" type="text" required autoComplete="name" placeholder=" " maxLength={100} className={inputClass} />
          <label htmlFor="cf-name" className={labelClass}>
            {labels.name}
          </label>
        </div>
        <div className="relative">
          <input id="cf-email" name="email" type="email" required autoComplete="email" placeholder=" " maxLength={200} className={inputClass} />
          <label htmlFor="cf-email" className={labelClass}>
            {labels.email}
          </label>
        </div>
      </div>
      <div className="relative">
        <textarea id="cf-message" name="message" required rows={6} placeholder=" " maxLength={5000} className={`${inputClass} min-h-60 resize-y`} />
        <label htmlFor="cf-message" className={labelClass}>
          {labels.message}
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <motion.button
          type="submit"
          disabled={status === 'sending'}
          whileHover={reduce ? undefined : { scale: 1.03 }}
          whileTap={reduce ? undefined : { scale: 0.97 }}
          className="order-last ml-auto inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-bg disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'sending' && (
            <span className="size-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg" aria-hidden="true" />
          )}
          {status === 'sending' ? labels.sending : labels.send}
        </motion.button>

        <div role="status" aria-live="polite" className="min-h-6 flex-1">
          <AnimatePresence mode="wait">
            {feedback && (
              <motion.p
                key={status}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                className={`text-sm ${status === 'success' ? 'text-accent' : 'text-red-400'}`}
              >
                {feedback}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </form>
  );
}
