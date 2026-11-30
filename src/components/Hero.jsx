import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { SOCIALS } from './siteLinks.jsx';
import { FULLSTACK_PROJECTS } from '../constants.jsx';

const myPhoto =
  'https://res.cloudinary.com/dkcanqmko/image/upload/f_auto,q_auto:best/v1796075081/portfolio/images/hero_photo.jpg';

const EASE = [0.22, 1, 0.36, 1];

const FACTS = [
  { value: '5.0', label: 'Upwork rating', star: true },
  { value: `${FULLSTACK_PROJECTS.length}+`, label: 'Products shipped' },
  { value: 'AI', label: 'LLM features' },
];

function Swash({ children }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <em>{children}</em>
      <svg
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute left-0 -bottom-[0.12em] h-[0.22em] w-full text-accent"
      >
        <path
          d="M3 14 C 70 5, 160 3, 297 9"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </span>
  );
}

function FactsCard({ className = '' }) {
  return (
    <dl
      className={`grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-surface text-ink ${className}`}
      style={{ boxShadow: 'var(--shadow-soft)' }}
    >
      {FACTS.map((f) => (
        <div key={f.label} className="flex flex-col-reverse items-center gap-1 px-2 py-3 text-center">
          <dt className="font-mono text-[9.5px] uppercase leading-tight tracking-wider text-muted">{f.label}</dt>
          <dd className="inline-flex items-center gap-1 font-serif text-[1.625rem] leading-none">
            {f.value}
            {f.star && <Star size={13} className="fill-accent text-accent" aria-hidden="true" />}
          </dd>
        </div>
      ))}
    </dl>
  );
}

Swash.propTypes = { children: PropTypes.node };
FactsCard.propTypes = { className: PropTypes.string };

export default function Hero() {
  return (
    <section id="home" className="pt-20 sm:pt-24 pb-2">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-panel text-panel-text px-5 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <motion.div
              className="lg:col-span-7"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <p className="eyebrow !text-panel-muted">Full-Stack &amp; Mobile App Developer · Bahir Dar, ET</p>

              <h1 className="h-display mt-6">
                Hi, I&apos;m Petros. I build <Swash>AI-powered</Swash> web &amp; mobile products.
              </h1>

              <p className="mt-6 max-w-[52ch] text-base sm:text-lg leading-relaxed text-panel-muted">
                I design and ship full-stack web apps and React Native &amp; Flutter mobile apps: clean interfaces,
                secure APIs, databases, payments and LLM features for startups and growing businesses.
              </p>

              <div className="mt-8 flex flex-col xs:flex-row gap-3">
                <a href="#projects" className="btn btn-accent">
                  View my work <ArrowRight size={18} />
                </a>
                <a href="#contact" className="btn btn-panel">
                  Get in touch
                </a>
              </div>

              <ul className="mt-8 flex items-center gap-2" aria-label="Social profiles">
                {SOCIALS.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-panel-line text-panel-text transition-colors hover:bg-panel-text hover:text-panel"
                    >
                      {s.icon}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            >
              <div className="mx-auto w-full max-w-[17rem] sm:max-w-[18.5rem] lg:mr-0">
                <div className="group relative aspect-[4/5] overflow-hidden rounded-[1.5rem] border border-panel-line bg-surface-muted" style={{ boxShadow: 'var(--shadow-lift)' }}>
                  <img
                    src={myPhoto}
                    alt="Portrait of Petros Asmamaw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    fetchPriority="high"
                  />
                  <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-surface/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink backdrop-blur-sm">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    Open to work
                  </span>
                </div>
                <FactsCard className="mt-4" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
