import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { toggleTheme } from '../store/themeSlice';
import { NAV_LINKS, SOCIALS } from './siteLinks.jsx';

function ThemeButton({ className = '' }) {
  const dispatch = useDispatch();
  const themeMode = useSelector((state) => state.theme.mode);
  const dark = themeMode === 'dark';

  return (
    <button
      type="button"
      onClick={() => dispatch(toggleTheme())}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className={`icon-btn ${className}`}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

ThemeButton.propTypes = { className: PropTypes.string };

function StatusPill() {
  return (
    <span className="hidden xl:inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      Available for work
    </span>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section in the middle of the viewport
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle('menu-open', isOpen);
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('menu-open');
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const solid = scrolled || isOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 transition-colors duration-200 ${
        solid ? 'bg-bg/85 backdrop-blur-md border-b border-line' : 'bg-transparent border-b border-transparent'
      }`}
      style={{ zIndex: 'var(--z-sticky)' }}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4" aria-label="Primary">
        <a href="#home" className="font-serif text-[1.75rem] leading-none tracking-tight text-ink" onClick={() => setIsOpen(false)}>
          Petros<span className="text-accent">.</span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.name}
                  <span
                    aria-hidden="true"
                    className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-accent transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <StatusPill />
          <ThemeButton />
          <a href="#contact" className="hidden sm:inline-flex btn btn-accent btn-sm">
            Hire me <ArrowUpRight size={16} />
          </a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((v) => !v)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-16 bottom-0 bg-bg overflow-y-auto"
          >
            <div className="container-x flex min-h-full flex-col py-6">
              <ul className="flex flex-col">
                {NAV_LINKS.map((link, i) => (
                  <li key={link.href} className="border-b border-line">
                    <a
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-baseline justify-between py-4 font-serif text-3xl ${
                        active === link.href ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {link.name}
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-8 space-y-5">
                <a href="#contact" onClick={() => setIsOpen(false)} className="btn btn-accent w-full">
                  Hire me <ArrowUpRight size={16} />
                </a>
                <div className="flex justify-center gap-2">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="icon-btn">
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
