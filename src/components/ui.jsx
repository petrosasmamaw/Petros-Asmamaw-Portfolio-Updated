import React from 'react';
import PropTypes from 'prop-types';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

/** Fade-up on first scroll into view. */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

Reveal.propTypes = {
  children: PropTypes.node,
  delay: PropTypes.number,
  className: PropTypes.string,
};

/** Editorial section header: numbered eyebrow, serif title, optional lede + side action. */
export function SectionHeader({ index, eyebrow, title, description, action, id }) {
  return (
    <Reveal className="mb-10 md:mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">
          {index} · {eyebrow}
        </p>
        <h2 id={id} className="h-section mt-4">
          {title}
        </h2>
        {description && <p className="lede mt-4">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

SectionHeader.propTypes = {
  index: PropTypes.string.isRequired,
  eyebrow: PropTypes.string.isRequired,
  title: PropTypes.node.isRequired,
  description: PropTypes.node,
  action: PropTypes.node,
  id: PropTypes.string,
};

/** Simple Icons logo tinted with the current text colour (works in both themes). */
export function BrandIcon({ slug, className = 'w-5 h-5' }) {
  return (
    <span
      aria-hidden="true"
      className={`mask-icon ${className}`}
      style={{ '--icon': `url(https://cdn.simpleicons.org/${slug})` }}
    />
  );
}

BrandIcon.propTypes = {
  slug: PropTypes.string.isRequired,
  className: PropTypes.string,
};
