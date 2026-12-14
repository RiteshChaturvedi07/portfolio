import React from 'react';
import { motion } from 'motion/react';
import { EXPERIENCE_ENTRIES } from '../../data/experience';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

export const ExperienceSection: React.FC = () => {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="experience" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[var(--accent)]">05. Experience</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Experience beyond the classroom.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            End-to-end client freelance engineering, independent SaaS product building, hands-on hardware prototyping, and departmental student leadership.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCE_ENTRIES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
            >
              <div>
                {/* Clean unboxed metadata header */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-semibold text-[var(--accent)]">{exp.type}</span>
                  <span className="tabular-nums text-[var(--text-muted)]">{exp.period}</span>
                </div>

                <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {exp.role}
                </h3>
                <div className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                  {exp.organization} <span className="text-[var(--border-strong)]">·</span>{' '}
                  <span className="text-[var(--text-muted)]">{exp.location}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-1 font-mono text-xs text-[var(--accent)]">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.note && (
                  <p className="mt-4 font-mono text-[11px] text-[var(--text-muted)]">{exp.note}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                {exp.technologies.map((tech, tIdx) => (
                  <span key={tech}>
                    {tech}
                    {tIdx < exp.technologies.length - 1 && (
                      <span className="ml-3 text-[var(--border-strong)]">·</span>
                    )}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
