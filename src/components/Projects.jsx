import React, { useState, useRef, useCallback } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { Github, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { FULLSTACK_PROJECTS } from '../constants.jsx';
import { SectionHeader, Reveal } from './ui.jsx';

const EASE = [0.22, 1, 0.36, 1];

/* Incoming slide glides in over the outgoing one, which drifts back (parallax). */
const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', scale: 1.04, zIndex: 2 }),
  center: { x: '0%', scale: 1, zIndex: 2 },
  exit: (dir) => ({ x: dir > 0 ? '-28%' : '28%', scale: 0.94, opacity: 0.35, zIndex: 1 }),
};

const fadeVariants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 },
};

/* ---------- Auto-playing animated gallery ---------- */
function Gallery({ images, title, duration = 4200 }) {
  const [[index, dir], setState] = useState([0, 1]);
  const [hovered, setHovered] = useState(false);
  const rootRef = useRef(null);
  const startX = useRef(null);
  const inView = useInView(rootRef, { amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const total = images.length;
  const multi = total > 1;
  const autoplay = multi && !reduceMotion;
  const paused = hovered || !inView;

  const go = useCallback(
    (step) => setState(([i]) => [(i + step + total) % total, step]),
    [total]
  );
  const goTo = (i) => setState(([cur]) => [i, i >= cur ? 1 : -1]);

  const onPointerDown = (e) => {
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40 && multi) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };

  const current = images[index];

  return (
    <div
      ref={rootRef}
      className="group/gallery relative aspect-[16/10] overflow-hidden rounded-xl bg-surface-muted touch-pan-y select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      aria-roledescription="carousel"
      aria-label={`${title} screenshots`}
    >
      <AnimatePresence initial={false} custom={dir}>
        <motion.div
          key={index}
          custom={dir}
          variants={reduceMotion ? fadeVariants : slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reduceMotion ? 0.2 : 0.9, ease: EASE }}
          className="absolute inset-0 overflow-hidden"
        >
          {/* Slow Ken Burns zoom while the slide is on screen */}
          <motion.img
            src={current.src}
            alt={current.alt || `${title} screenshot ${index + 1}`}
            draggable="false"
            loading={index === 0 ? 'eager' : 'lazy'}
            className="h-full w-full object-cover object-top"
            initial={{ scale: 1 }}
            animate={{ scale: autoplay ? 1.07 : 1 }}
            transition={{ duration: (duration + 900) / 1000, ease: 'linear' }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Soft shade so the controls stay readable on any screenshot */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3] bg-gradient-to-b from-black/30 via-transparent to-black/25" />

      {multi && (
        <>
          {/* Story-style progress bars — the bar's animation end advances the slide */}
          <div className="absolute inset-x-3 top-3 z-[4] flex gap-1.5">
            {images.map((img, i) => (
              <button
                key={img.src + i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show screenshot ${i + 1} of ${total}`}
                aria-current={i === index}
                className="relative h-4 flex-1 cursor-pointer"
              >
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/35">
                  {i < index && <span className="absolute inset-0 bg-white" />}
                  {i === index &&
                    (autoplay ? (
                      <span
                        key={`${index}-${dir}`}
                        className="gallery-progress absolute inset-0 bg-white"
                        style={{
                          animationDuration: `${duration}ms`,
                          animationPlayState: paused ? 'paused' : 'running',
                        }}
                        onAnimationEnd={() => go(1)}
                      />
                    ) : (
                      <span className="absolute inset-0 bg-white" />
                    ))}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous screenshot"
            className="absolute left-3 top-1/2 z-[4] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 sm:-translate-x-3 sm:opacity-0 sm:group-hover/gallery:translate-x-0 sm:group-hover/gallery:opacity-100 focus-visible:translate-x-0 focus-visible:opacity-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next screenshot"
            className="absolute right-3 top-1/2 z-[4] inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-all duration-300 hover:scale-105 sm:translate-x-3 sm:opacity-0 sm:group-hover/gallery:translate-x-0 sm:group-hover/gallery:opacity-100 focus-visible:translate-x-0 focus-visible:opacity-100"
          >
            <ChevronRight size={18} />
          </button>

          <span className="absolute bottom-3 right-3 z-[4] rounded-full bg-black/45 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-sm" aria-live="polite">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </>
      )}
    </div>
  );
}

Gallery.propTypes = {
  images: PropTypes.arrayOf(PropTypes.shape({ src: PropTypes.string.isRequired, alt: PropTypes.string })).isRequired,
  title: PropTypes.string.isRequired,
  duration: PropTypes.number,
};

/* ---------- Project card ---------- */
function ProjectCard({ project, index }) {
  const imgSrc = typeof project.image === 'string' ? project.image : project.image?.src;
  const images = project.imageGallery?.length ? project.imageGallery : [{ src: imgSrc, alt: project.title }];
  const liveLinks = project.liveLinks || [];
  const repoLinks = project.repoLinks || [];
  const tags = project.tags || project.tech || [];
  const roles = project.roles || [];
  const maxTags = 6;
  const category = project.category || project.type || 'Full-Stack';
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="card group/card flex h-full flex-col p-2 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[var(--shadow-lift)]">
      {/* Stagger timing per column so neighbouring cards don't flip in sync */}
      <Gallery images={images} title={project.title} duration={index % 2 ? 4800 : 4200} />

      <div className="flex flex-1 flex-col px-3 pb-3 pt-5 sm:px-5 sm:pb-5">
        <div className="flex items-center justify-between gap-3 font-mono text-xs">
          <span className="truncate text-sage-ink">
            {number} · {category}
          </span>
          {liveLinks.length > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1.5 uppercase tracking-wider text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Live
            </span>
          )}
        </div>

        <h3 className="mt-3 font-serif text-[1.625rem] leading-[1.1] text-ink sm:text-[1.875rem]">
          <span className="bg-[linear-gradient(var(--accent),var(--accent))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover/card:bg-[length:100%_2px]">
            {project.title}
          </span>
        </h3>

        <p className="mt-3 line-clamp-3 text-[0.9375rem] leading-relaxed text-muted">
          {project.description || project.desc}
        </p>

        {roles.length > 0 && (
          <div className="mt-5 rounded-xl border border-line bg-surface-muted/60 p-3 sm:p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-sage-ink">
              {roles.length} user roles
            </p>
            <ul className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2" aria-label="User roles">
              {roles.map((r) => (
                <li key={r.name} className="text-[0.8125rem] leading-snug">
                  <span className="font-semibold text-ink">{r.name}</span>
                  <span className="text-muted"> · {r.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tags.length > 0 && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
            {tags.slice(0, maxTags).map((t) => (
              <li key={t} className="tag">
                {t}
              </li>
            ))}
            {tags.length > maxTags && <li className="tag !bg-transparent !text-muted">+{tags.length - maxTags}</li>}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {liveLinks.slice(0, 3).map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn btn-accent btn-sm">
              {link.label} <ArrowUpRight size={16} />
            </a>
          ))}
          {repoLinks.slice(0, 2).map((repo) => (
            <a key={repo.url} href={repo.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              <Github size={16} /> {repo.label}
            </a>
          ))}
          {!liveLinks.length && !repoLinks.length && project.viewDetailsLink && (
            <a href={project.viewDetailsLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
              Details <ArrowUpRight size={16} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

const linkShape = PropTypes.shape({ label: PropTypes.string.isRequired, url: PropTypes.string.isRequired });

ProjectCard.propTypes = {
  index: PropTypes.number.isRequired,
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string,
    type: PropTypes.string,
    image: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.shape({ src: PropTypes.string.isRequired, alt: PropTypes.string }),
    ]),
    imageGallery: PropTypes.arrayOf(PropTypes.shape({ src: PropTypes.string.isRequired, alt: PropTypes.string })),
    description: PropTypes.string,
    desc: PropTypes.string,
    tech: PropTypes.arrayOf(PropTypes.string),
    tags: PropTypes.arrayOf(PropTypes.string),
    viewDetailsLink: PropTypes.string,
    liveLinks: PropTypes.arrayOf(linkShape),
    repoLinks: PropTypes.arrayOf(linkShape),
    roles: PropTypes.arrayOf(PropTypes.shape({ name: PropTypes.string.isRequired, desc: PropTypes.string })),
  }).isRequired,
};

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container-x">
        <SectionHeader
          id="projects-title"
          index="02"
          eyebrow="Selected work"
          title={
            <>
              Products I&apos;ve <em>built</em> and shipped.
            </>
          }
          description="Real web and mobile products for real businesses: logistics, SACCO banking, ERP, e-commerce, fintech and AI education. Most have several user roles, and each role gets its own screens."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-7">
          {FULLSTACK_PROJECTS.map((p, i) => (
            <Reveal key={p.id ?? p.title} delay={(i % 2) * 0.08} className="h-full">
              <ProjectCard project={p} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
