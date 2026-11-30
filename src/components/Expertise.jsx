import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPERTISE_CARDS, MOBILE_APP_CARDS, AI_POWERED_APPLICATIONS } from '../constants.jsx';
import { SectionHeader } from './ui.jsx';

const TABS = [
  { id: 'fullstack', label: 'Full-Stack', cards: EXPERTISE_CARDS },
  { id: 'mobile', label: 'Mobile Apps', cards: MOBILE_APP_CARDS },
  { id: 'ai', label: 'AI Applications', cards: AI_POWERED_APPLICATIONS },
];

export default function Expertise() {
  const [tab, setTab] = useState(TABS[0].id);
  const current = TABS.find((t) => t.id === tab);

  const tabs = (
    <div role="tablist" aria-label="Service type" className="inline-flex rounded-full border border-line bg-surface p-1">
      {TABS.map((t) => {
        const selected = t.id === tab;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={selected}
            aria-controls="services-panel"
            onClick={() => setTab(t.id)}
            className={`min-h-10 rounded-full px-4 sm:px-5 text-sm font-semibold transition-colors ${
              selected ? 'bg-ink text-bg' : 'text-muted hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );

  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeader
          id="services-title"
          index="01"
          eyebrow="What I do"
          title={
            <>
              Full-stack apps, with <em>AI</em> built in.
            </>
          }
          description="End-to-end product development — interface, API, data and deployment — plus practical AI features that save your users time."
          action={tabs}
        />

        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            id="services-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
          >
            {current.cards.map((card, i) => (
              <li key={card.title} className="card card-hover flex flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sage-soft text-sage-ink">
                    {card.icon}
                  </span>
                  <span className="font-mono text-xs text-muted">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold leading-snug text-ink">{card.title}</h3>
                <p className="mt-1.5 font-mono text-xs leading-relaxed text-sage-ink">{card.tech}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{card.description}</p>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  );
}
