import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Code2 } from 'lucide-react';
import { SKILL_GROUPS } from '../constants.jsx';
import { SectionHeader, Reveal } from './ui.jsx';

/** Monochrome logo in sage-ink; light/dark variants, lucide fallback if the slug doesn't exist. */
function SkillIcon({ skill }) {
  const [failed, setFailed] = useState(false);

  if (skill.iconComponent) {
    return <span className="inline-flex text-sage-ink [&>svg]:h-4 [&>svg]:w-4">{skill.iconComponent}</span>;
  }
  if (failed) return <Code2 className="h-4 w-4 text-sage-ink" aria-hidden="true" />;

  return (
    <>
      <img
        src={`https://cdn.simpleicons.org/${skill.icon}/4A5D3F`}
        alt=""
        loading="lazy"
        className="h-4 w-4 dark:hidden"
        onError={() => setFailed(true)}
      />
      <img
        src={`https://cdn.simpleicons.org/${skill.icon}/B8C7A8`}
        alt=""
        loading="lazy"
        className="hidden h-4 w-4 dark:block"
        onError={() => setFailed(true)}
      />
    </>
  );
}

SkillIcon.propTypes = {
  skill: PropTypes.shape({ icon: PropTypes.string, iconComponent: PropTypes.node }).isRequired,
};

export default function Skills() {
  return (
    <section id="skills" className="section bg-surface-muted/60" aria-labelledby="skills-title">
      <div className="container-x">
        <SectionHeader
          id="skills-title"
          index="03"
          eyebrow="Stack & tools"
          title={
            <>
              A focused <em>toolkit</em>.
            </>
          }
          description="The tools I use every day to take a product from interface to API, data, auth, payments and AI."
        />

        <div className="border-b border-line">
          {SKILL_GROUPS.map((group) => (
            <Reveal key={group.title}>
              <div className="grid grid-cols-1 gap-4 border-t border-line py-6 md:grid-cols-[15rem_1fr] md:gap-8 md:py-8">
                <div className="flex items-baseline justify-between gap-3 md:block">
                  <h3 className="font-serif text-2xl leading-tight text-ink md:text-[1.75rem]">{group.title}</h3>
                  <p className="font-mono text-xs text-muted md:mt-2">
                    {String(group.skills.length).padStart(2, '0')} tools
                  </p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name} className="chip" title={skill.desc}>
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage-soft">
                        <SkillIcon skill={skill} />
                      </span>
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
