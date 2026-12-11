import { FormEvent, ReactNode, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, Check, CheckCircle2, Copy, Loader2, Mail, Phone, Send } from 'lucide-react';
import { contactForm, profile } from '../data/portfolio';
import { Reveal } from './Motion';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './BrandIcons';

const PROJECT_TYPES = ['Job opportunity', 'Business website', 'Web application', 'Backend / API', 'AI / Data project', 'Something else'];
const EMPTY = { name: '', email: '', type: PROJECT_TYPES[0], message: '' };

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [botcheck, setBotcheck] = useState(false); // honeypot: real people never tick this hidden box
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>('idle');

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) next.message = 'Please add a few more details';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openMailApp = () => {
    const subject = `${form.type}: enquiry from ${form.name}`;
    const body = `${form.message}\n\n— ${form.name}\n${form.email}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === 'sending' || !validate()) return;

    // Until a Web3Forms key is configured, fall back to the visitor's email app.
    if (!contactForm.web3formsKey) {
      openMailApp();
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contactForm.web3formsKey,
          subject: form.type === 'Job opportunity'
            ? `💼 Job opportunity from ${form.name.trim()}`
            : `New portfolio enquiry: ${form.type}`,
          from_name: 'Portfolio website',
          name: form.name.trim(),
          email: form.email.trim(),
          replyto: form.email.trim(),
          project_type: form.type,
          message: form.message.trim(),
          botcheck,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || 'Send failed');
      setStatus('sent');
      setForm(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  const channels = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: <Mail className="h-5 w-5" /> },
    { label: 'WhatsApp', value: profile.phone, href: profile.whatsapp, icon: <WhatsappIcon /> },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: <Phone className="h-5 w-5" /> },
    { label: 'LinkedIn', value: 'mohamed-al-favaj-m', href: profile.linkedin, icon: <LinkedinIcon /> },
    { label: 'GitHub', value: 'Favaj06', href: profile.github, icon: <GithubIcon /> },
  ];

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-gradient-to-br from-ink-800 to-ink-900 p-7 sm:p-12">
            <div className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-accent-600/25 blur-[100px]" />
            <div className="absolute -bottom-24 -right-16 h-72 w-72 animate-blob rounded-full bg-cyan-400/15 blur-[100px] [animation-delay:-8s]" />

            <div className="relative grid gap-12 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <p className="eyebrow mb-4">07 · Contact</p>
                <h2 className="text-3xl sm:text-5xl">
                  Hiring, or have a project? <span className="text-gradient">Let’s talk.</span>
                </h2>
                <p className="mt-5 leading-relaxed text-slate-400">
                  I’m open to full-time Full Stack / Software Developer roles and to freelance work: websites, web apps, dashboards and AI features. Send a message and I’ll reply within 24 hours.
                </p>

                <div className="mt-8 space-y-3">
                  {channels.map((c) => (
                    <a
                      key={c.label}
                      href={c.href}
                      target={c.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="glass group flex items-center gap-4 rounded-xl px-4 py-3 transition hover:border-white/20 hover:bg-white/[0.06]"
                    >
                      <span className="text-cyan-300">{c.icon}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs text-slate-500">{c.label}</span>
                        <span className="block truncate text-sm font-medium text-slate-200">{c.value}</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="glass relative overflow-hidden rounded-2xl">
              <AnimatePresence>
                {status === 'sent' && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-ink-900/95 p-8 text-center backdrop-blur"
                  >
                    <motion.div initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }}>
                      <CheckCircle2 className="h-16 w-16 text-emerald-400" />
                    </motion.div>
                    <h3 className="mt-5 text-2xl">Message sent!</h3>
                    <p className="mt-2 max-w-xs text-slate-400">Thanks for reaching out. I’ll reply to your email within 24 hours.</p>
                    <button onClick={() => setStatus('idle')} className="btn-ghost mt-6">Send another message</button>
                  </motion.div>
                )}
              </AnimatePresence>
              <form onSubmit={submit} noValidate className="space-y-4 p-6 sm:p-8">
                {/* Honeypot: hidden from people, bots fill it in and Web3Forms drops the message */}
                <input type="checkbox" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" checked={botcheck} onChange={(e) => setBotcheck(e.target.checked)} />
                <Field label="Your name" error={errors.name}>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls(errors.name)} placeholder="Your name" autoComplete="name" />
                </Field>
                <Field label="Email" error={errors.email}>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls(errors.email)} placeholder="you@company.com" autoComplete="email" />
                </Field>
                <Field label="I’m reaching out about">
                  <div className="flex flex-wrap gap-2">
                    {PROJECT_TYPES.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setForm({ ...form, type: t })}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                          form.type === t ? 'border-accent-400 bg-accent-500/20 text-white' : 'border-white/10 text-slate-400 hover:border-white/25'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label="Message" error={errors.message}>
                  <textarea rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputCls(errors.message)} resize-none`}
                    placeholder={form.type === 'Job opportunity' ? 'Role, company and location…' : 'What are you building, and by when?'} />
                </Field>
                {status === 'error' && (
                  <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      Couldn’t send right now. Please try again, or reach me on{' '}
                      <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="font-semibold underline">WhatsApp</a> or{' '}
                      <button type="button" onClick={openMailApp} className="font-semibold underline">email</button>.
                    </span>
                  </div>
                )}
                <motion.button
                  whileHover={status === 'sending' ? undefined : { scale: 1.02 }}
                  whileTap={status === 'sending' ? undefined : { scale: 0.98 }}
                  disabled={status === 'sending'}
                  className="btn-primary w-full disabled:cursor-wait disabled:opacity-70"
                >
                  {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : <><Send className="h-4 w-4" /> Send message</>}
                </motion.button>
                <button type="button" onClick={copyEmail} className="flex w-full items-center justify-center gap-2 text-xs text-slate-500 transition hover:text-slate-300">
                  {copied ? <><Check className="h-3.5 w-3.5 text-emerald-400" /> Email copied</> : <><Copy className="h-3.5 w-3.5" /> or copy {profile.email}</>}
                </button>
              </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const inputCls = (err?: string) =>
  `w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none transition focus:ring-4 ${
    err ? 'border-rose-400/60 focus:ring-rose-500/10' : 'border-white/10 focus:border-accent-400 focus:ring-accent-500/10'
  }`;

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-rose-400">{error}</span>}
    </label>
  );
}
