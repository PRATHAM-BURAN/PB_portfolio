import { FormEvent, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { personalData } from '../../data/personal';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';
import { SectionHeading } from '../ui/SectionHeading';

type FormState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function ContactSection() {
  const reducedMotion = usePrefersReducedMotion();
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<FormState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [touchedErrors, setTouchedErrors] = useState<Record<string, boolean>>({});

  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);

  const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() ?? '';
  const web3formsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() ?? '';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const syncControlError = (
    el: HTMLInputElement | HTMLTextAreaElement,
    fieldKey: string,
    showError: boolean
  ) => {
    const invalid = !el.validity.valid;
    if (showError) {
      el.classList.toggle('user-invalid-fallback', invalid);
      el.setAttribute('aria-invalid', invalid ? 'true' : 'false');
      setTouchedErrors((prev) => ({ ...prev, [fieldKey]: invalid }));
    } else if (!invalid) {
      el.classList.remove('user-invalid-fallback');
      el.setAttribute('aria-invalid', 'false');
      setTouchedErrors((prev) => ({ ...prev, [fieldKey]: false }));
    }
  };

  const buildMailtoDraft = () => {
    const subject = encodeURIComponent(subjectRef.current?.value.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Hi Pratham,\n\nName: ${nameRef.current?.value.trim() || ''}\nEmail: ${
        emailRef.current?.value.trim() || ''
      }\n\n${messageRef.current?.value.trim() || ''}`
    );
    return `mailto:${personalData.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Spam honeypot check
    if (honeypotRef.current?.value) {
      return;
    }

    const controls = [
      { el: nameRef.current, key: 'name' },
      { el: emailRef.current, key: 'email' },
      { el: subjectRef.current, key: 'subject' },
      { el: messageRef.current, key: 'message' },
    ];

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const { el, key } of controls) {
      if (!el) continue;
      syncControlError(el, key, true);
      if (!el.validity.valid && !firstInvalid) {
        firstInvalid = el;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      setStatus('error');
      setStatusMessage('Please review the highlighted fields before sending.');
      return;
    }

    const payload = {
      name: nameRef.current?.value.trim() ?? '',
      email: emailRef.current?.value.trim() ?? '',
      subject: subjectRef.current?.value.trim() ?? '',
      message: messageRef.current?.value.trim() ?? '',
    };

    if (!formspreeEndpoint && !web3formsKey) {
      setStatus('unconfigured');
      setStatusMessage(
        'Form endpoint is not configured in environment variables yet. Use the direct Email button below to open a pre-filled draft immediately.'
      );
      return;
    }

    setStatus('submitting');
    setStatusMessage('');

    try {
      let response: Response;

      if (formspreeEndpoint) {
        response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
      } else {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsKey,
            from_name: payload.name,
            email: payload.email,
            subject: payload.subject,
            message: payload.message,
          }),
        });
      }

      if (!response.ok) {
        throw new Error('Submission request failed');
      }

      setStatus('success');
      setStatusMessage('Thank you! Your message has been sent to Pratham.');
      formRef.current?.reset();
      setTouchedErrors({});
      controls.forEach(({ el }) => {
        if (el) {
          el.classList.remove('user-invalid-fallback');
          el.setAttribute('aria-invalid', 'false');
        }
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        'Unable to send right now. Please try again or reach out directly via Email or WhatsApp.'
      );
    }
  };

  return (
    <section id="contact" className="border-t border-[var(--border-subtle)] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s build something meaningful."
          description="Open to internships, software engineering collaborations, and creative tech projects."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Direct Channels */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="rounded-3xl border border-[var(--border-subtle)] bg-cream p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep">
                Email
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${personalData.email}`}
                  className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-charcoal hover:text-rose-deep sm:text-base"
                >
                  <Mail className="h-4 w-4 text-rose-deep" aria-hidden="true" />
                  <span>{personalData.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-beige-secondary/70 px-3.5 text-xs font-medium text-charcoal transition-colors hover:border-rose-muted"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={personalData.whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
                className="group rounded-3xl border border-[var(--border-subtle)] bg-cream p-5 transition-colors hover:border-rose-muted"
              >
                <div className="flex items-center justify-between">
                  <MessageCircle className="h-5 w-5 text-rose-deep" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">
                  WhatsApp
                </p>
                <p className="mt-1 text-sm font-medium text-charcoal">{personalData.phoneDisplay}</p>
              </a>

              <a
                href={personalData.phoneHref}
                className="group rounded-3xl border border-[var(--border-subtle)] bg-cream p-5 transition-colors hover:border-rose-muted"
              >
                <div className="flex items-center justify-between">
                  <Phone className="h-5 w-5 text-rose-deep" aria-hidden="true" />
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted">
                  Phone
                </p>
                <p className="mt-1 text-sm font-medium text-charcoal">{personalData.phoneDisplay}</p>
              </a>
            </div>

            <div className="rounded-3xl border border-[var(--border-subtle)] bg-cream p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {personalData.socials
                  .filter((s) => s.id === 'linkedin' || s.id === 'github' || s.id === 'creative')
                  .map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-beige-secondary/60 px-4 text-xs font-medium text-charcoal transition-colors hover:border-rose-muted hover:bg-rose-dusty/25"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-rose-deep" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>
          </motion.div>

          {/* Accessible Contact Form */}
          <motion.form
            ref={formRef}
            noValidate
            onSubmit={handleSubmit}
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-[var(--border-subtle)] bg-cream p-6 shadow-sm sm:p-8"
          >
            {/* Honeypot spam trap */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                ref={honeypotRef}
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-sm font-medium text-charcoal">
                  Your Name <span aria-hidden="true" className="text-rose-deep">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  autoComplete="name"
                  enterKeyHint="next"
                  aria-invalid={touchedErrors.name ? 'true' : 'false'}
                  aria-describedby={touchedErrors.name ? 'name-error' : undefined}
                  onBlur={(e) => syncControlError(e.currentTarget, 'name', true)}
                  onInput={(e) => syncControlError(e.currentTarget, 'name', false)}
                  className="field-control min-h-[48px] rounded-xl border border-[var(--border-subtle)] bg-beige-warm/50 px-4 text-base text-charcoal transition-colors focus:border-rose-deep"
                />
                <p id="name-error" className="field-error items-center gap-1.5 text-xs text-[#b4434c]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Please enter your name (at least 2 characters).</span>
                </p>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-medium text-charcoal">
                  Email Address <span aria-hidden="true" className="text-rose-deep">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  aria-invalid={touchedErrors.email ? 'true' : 'false'}
                  aria-describedby={touchedErrors.email ? 'email-error' : undefined}
                  onBlur={(e) => syncControlError(e.currentTarget, 'email', true)}
                  onInput={(e) => syncControlError(e.currentTarget, 'email', false)}
                  className="field-control min-h-[48px] rounded-xl border border-[var(--border-subtle)] bg-beige-warm/50 px-4 text-base text-charcoal transition-colors focus:border-rose-deep"
                />
                <p id="email-error" className="field-error items-center gap-1.5 text-xs text-[#b4434c]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Enter an email address in the format you@example.com.</span>
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              <label htmlFor="contact-subject" className="text-sm font-medium text-charcoal">
                Subject <span aria-hidden="true" className="text-rose-deep">*</span>
              </label>
              <input
                ref={subjectRef}
                id="contact-subject"
                name="subject"
                type="text"
                required
                minLength={3}
                enterKeyHint="next"
                aria-invalid={touchedErrors.subject ? 'true' : 'false'}
                aria-describedby={touchedErrors.subject ? 'subject-error' : undefined}
                onBlur={(e) => syncControlError(e.currentTarget, 'subject', true)}
                onInput={(e) => syncControlError(e.currentTarget, 'subject', false)}
                className="field-control min-h-[48px] rounded-xl border border-[var(--border-subtle)] bg-beige-warm/50 px-4 text-base text-charcoal transition-colors focus:border-rose-deep"
              />
              <p id="subject-error" className="field-error items-center gap-1.5 text-xs text-[#b4434c]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Please enter a brief subject (at least 3 characters).</span>
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-medium text-charcoal">
                Message <span aria-hidden="true" className="text-rose-deep">*</span>
              </label>
              <span id="message-hint" className="text-xs text-muted">
                Share details about your opportunity, project, or collaboration.
              </span>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                required
                minLength={10}
                aria-invalid={touchedErrors.message ? 'true' : 'false'}
                aria-describedby={
                  touchedErrors.message ? 'message-hint message-error' : 'message-hint'
                }
                onBlur={(e) => syncControlError(e.currentTarget, 'message', true)}
                onInput={(e) => syncControlError(e.currentTarget, 'message', false)}
                className="field-control rounded-xl border border-[var(--border-subtle)] bg-beige-warm/50 px-4 py-3 text-base text-charcoal transition-colors focus:border-rose-deep"
              />
              <p id="message-error" className="field-error items-center gap-1.5 text-xs text-[#b4434c]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Please write a message of at least 10 characters.</span>
              </p>
            </div>

            {/* Live region for submission feedback */}
            <div aria-live="polite" className="mt-5">
              {status === 'success' && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-700/25 bg-emerald-500/10 p-4 text-sm text-charcoal">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {(status === 'error' || status === 'unconfigured') && statusMessage && (
                <div className="space-y-3 rounded-2xl border border-rose-muted/40 bg-rose-dusty/15 p-4 text-sm text-charcoal">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-deep" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </div>
                  {status === 'unconfigured' && (
                    <a
                      href={buildMailtoDraft()}
                      className="inline-flex min-h-[40px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-4 text-xs font-medium text-[var(--btn-primary-text)]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Pre-filled Email Draft</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--btn-primary-bg)] px-7 text-sm font-medium text-[var(--btn-primary-text)] shadow-editorial transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>

              <p className="text-xs text-muted">
                Or message directly on{' '}
                <a
                  href={personalData.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-rose-deep underline-offset-4 hover:underline"
                >
                  WhatsApp
                </a>
                .
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
