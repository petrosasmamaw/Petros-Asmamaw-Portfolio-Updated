import React from 'react';
import { Star, ArrowUpRight, Plus } from 'lucide-react';
import { SectionHeader, Reveal, BrandIcon } from './ui.jsx';
import { UPWORK_URL } from './siteLinks.jsx';

const TRAITS = ['Reliable', 'Committed to quality', 'Clear communicator', 'Detail oriented'];

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container-x">
        <SectionHeader
          id="experience-title"
          index="04"
          eyebrow="Client feedback"
          title={
            <>
              What clients <em>say</em>.
            </>
          }
        />

        <Reveal>
          <figure className="card grid grid-cols-1 overflow-hidden lg:grid-cols-12">
            <div className="p-6 sm:p-10 lg:col-span-8 lg:p-12">
              <span aria-hidden="true" className="block font-serif text-7xl leading-[0.6] text-accent">
                &ldquo;
              </span>
              <blockquote className="mt-4 font-serif text-[1.625rem] leading-[1.25] text-ink sm:text-3xl lg:text-[2.125rem]">
                Excellent work! The transformation from Figma to React was done very fast and very neatly. The
                components are clean, accurate, and well-structured. Communication was smooth and delivery was quicker
                than expected. Highly recommended!
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-ink">
                  <BrandIcon slug="upwork" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-semibold text-ink">React.js Developer — Figma → React</span>
                  <span className="mt-0.5 block font-mono text-xs text-muted">Upwork · Dec 2025 · Fixed price</span>
                </span>
              </figcaption>
            </div>

            <div className="flex flex-col gap-6 border-t border-line bg-sage-soft p-6 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-sage-ink">Job success</p>
                <div className="mt-2 flex items-end gap-3">
                  <span className="font-serif text-6xl leading-none text-ink">5.0</span>
                  <span className="mb-1.5 flex gap-0.5" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} size={16} className="fill-accent text-accent" aria-hidden="true" />
                    ))}
                  </span>
                </div>
              </div>

              <ul className="flex flex-wrap gap-2" aria-label="Client highlights">
                {TRAITS.map((t) => (
                  <li key={t} className="rounded-full border border-line-strong px-3 py-1 text-sm text-ink">
                    {t}
                  </li>
                ))}
              </ul>

              <a href={UPWORK_URL} target="_blank" rel="noreferrer" className="btn btn-ghost mt-auto self-start">
                View Upwork profile <ArrowUpRight size={16} />
              </a>
            </div>
          </figure>
        </Reveal>

        <Reveal>
          <p className="mt-5 flex items-center gap-3 rounded-2xl border border-dashed border-line-strong px-5 py-4 text-sm text-muted">
            <Plus size={16} className="shrink-0 text-sage-ink" aria-hidden="true" />
            More client work will appear here as new projects wrap up.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
