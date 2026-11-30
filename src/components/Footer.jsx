import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { SOCIALS, NAV_LINKS } from './siteLinks.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--footer-bg)] text-[var(--footer-text)]">
      <div className="container-x pt-16 pb-8 sm:pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-serif text-[2.5rem] leading-[1.05] sm:text-6xl">
              Have a project <em>in mind?</em>
            </p>
            <a href="#contact" className="btn btn-accent mt-8">
              Start a conversation <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:col-span-5">
            <nav aria-label="Footer">
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--footer-muted)]">Navigate</p>
              <ul className="mt-4 space-y-1">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="inline-block py-1 text-[var(--footer-text)]/90 hover:text-[var(--accent)]">
                      {l.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--footer-muted)]">Elsewhere</p>
              <ul className="mt-4 space-y-1">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 py-1 text-[var(--footer-text)]/90 hover:text-[var(--accent)]"
                    >
                      {s.label} <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start gap-4 border-t border-[var(--footer-line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[var(--footer-muted)]">
            &copy; {year} Petros Asmamaw. Designed &amp; built in Bahir Dar.
          </p>
          <a href="#home" className="inline-flex items-center gap-2 text-sm text-[var(--footer-muted)] hover:text-[var(--footer-text)]">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
