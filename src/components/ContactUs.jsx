import React, { useState } from 'react';
import { Phone, MapPin, Send, Copy, Check, CircleCheck, CircleAlert } from 'lucide-react';
import { SectionHeader, Reveal } from './ui.jsx';
import { SOCIALS } from './siteLinks.jsx';

const EMAIL = 'asmamawpetros@gmail.com';
const PHONE = '+251 89886956';

export default function ContactUs() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);
  const sending = status.type === 'sending';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'sending', message: '' });

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', import.meta.env.VITE_WEB3FORMS_KEY);

    try {
      const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
      const data = await response.json();
      if (data.success) {
        setStatus({ type: 'success', message: "Thanks — your message is on its way. I'll reply soon." });
        form.reset();
      } else {
        console.error('Web3Forms Error:', data);
        setStatus({ type: 'error', message: data.message || 'Something went wrong. Please try again.' });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', message: 'Something went wrong. Please try again later.' });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const details = [
    { icon: <Phone size={18} />, label: 'Phone', value: PHONE, href: `tel:${PHONE.replace(/\s/g, '')}` },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Bahir Dar, Ethiopia · Remote worldwide' },
  ];

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container-x">
        <SectionHeader
          id="contact-title"
          index="06"
          eyebrow="Contact"
          title={
            <>
              Let&apos;s build <em>something</em> good.
            </>
          }
          description="I'm currently available for freelance work and full-time roles. Tell me about your project — I usually reply within a day."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="card p-5 sm:p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-muted">Email</p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <a href={`mailto:${EMAIL}`} className="min-w-0 break-all font-serif text-2xl leading-tight text-ink hover:text-accent sm:text-[1.75rem]">
                  {EMAIL}
                </a>
                <button type="button" onClick={copyEmail} className="icon-btn" aria-label={copied ? 'Email copied' : 'Copy email address'}>
                  {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            <ul className="mt-2 divide-y divide-line">
              {details.map((d) => (
                <li key={d.label} className="flex items-center gap-4 py-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-ink">
                    {d.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs uppercase tracking-wider text-muted">{d.label}</span>
                    {d.href ? (
                      <a href={d.href} className="font-medium text-ink hover:text-accent">
                        {d.value}
                      </a>
                    ) : (
                      <span className="font-medium text-ink">{d.value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-btn">
                  {s.icon}
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.06}>
            <form onSubmit={handleSubmit} className="card space-y-5 p-5 sm:p-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Full name</span>
                  <input required name="name" type="text" autoComplete="name" placeholder="Jane Doe" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-ink">Email</span>
                  <input required name="email" type="email" autoComplete="email" placeholder="jane@company.com" className="field" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">
                  Phone <span className="font-normal text-muted">(optional)</span>
                </span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="+251 900 000 000" className="field" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-sm font-medium text-ink">Project details</span>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="What are you building, and when do you need it?"
                  className="field resize-y"
                />
              </label>

              <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p
                  role="status"
                  aria-live="polite"
                  className={`flex items-center gap-2 text-sm ${
                    status.type === 'success' ? 'text-[var(--success)]' : status.type === 'error' ? 'text-[var(--error)]' : 'text-muted'
                  }`}
                >
                  {status.type === 'success' && <CircleCheck size={16} className="shrink-0" />}
                  {status.type === 'error' && <CircleAlert size={16} className="shrink-0" />}
                  {status.message}
                </p>
                <button type="submit" disabled={sending} className="btn btn-accent w-full sm:w-auto">
                  {sending ? 'Sending…' : 'Send message'} <Send size={16} />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
