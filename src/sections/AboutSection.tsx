import React from 'react';
import { motion } from 'motion/react';
import { MapPin, GraduationCap, Compass } from 'lucide-react';
import { PROFILE, type EngineeringPrinciple } from '../data/profile';
import { usePrefersReducedMotion } from '../hooks/usePortfolioHooks';

const PrincipleIllustration: React.FC<{ kind: EngineeringPrinciple['illustrationKey'] }> = ({ kind }) => {
  switch (kind) {
    case 'build':
      return (
        <svg viewBox="0 0 80 56" className="h-12 w-16" fill="none" aria-hidden="true">
          <rect x="6" y="34" width="20" height="16" rx="2" className="stroke-[var(--border-strong)]" strokeWidth="1.5" />
          <rect x="30" y="22" width="20" height="28" rx="2" className="stroke-[var(--accent)]" strokeWidth="1.5" />
          <rect x="54" y="8" width="20" height="42" rx="2" className="stroke-[var(--accent)] fill-[var(--accent)]/12" strokeWidth="1.5" />
          <path d="M16 28L38 14L62 4" className="stroke-[var(--accent)]" strokeWidth="1.5" strokeDasharray="3 3" />
        </svg>
      );
    case 'system':
      return (
        <svg viewBox="0 0 80 56" className="h-12 w-16" fill="none" aria-hidden="true">
          <circle cx="16" cy="28" r="7" className="stroke-[var(--border-strong)]" strokeWidth="1.5" />
          <circle cx="40" cy="14" r="7" className="stroke-[var(--accent)] fill-[var(--accent)]/12" strokeWidth="1.5" />
          <circle cx="40" cy="42" r="7" className="stroke-[var(--accent-secondary)]" strokeWidth="1.5" />
          <circle cx="64" cy="28" r="7" className="stroke-[var(--accent)]" strokeWidth="1.5" />
          <path d="M23 24L33 18M23 32L33 38M47 18L57 24M47 38L57 32" className="stroke-[var(--border-strong)]" strokeWidth="1.3" />
        </svg>
      );
    case 'ownership':
      return (
        <svg viewBox="0 0 80 56" className="h-12 w-16" fill="none" aria-hidden="true">
          <path d="M10 28H70" className="stroke-[var(--border-strong)]" strokeWidth="1.5" />
          <circle cx="14" cy="28" r="5" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" strokeWidth="1.5" />
          <circle cx="32" cy="28" r="5" className="fill-[var(--bg-surface)] stroke-[var(--accent-secondary)]" strokeWidth="1.5" />
          <circle cx="50" cy="28" r="5" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" strokeWidth="1.5" />
          <circle cx="66" cy="28" r="6" className="fill-[var(--accent)]/20 stroke-[var(--accent)]" strokeWidth="1.5" />
          <path d="M63.5 28L65.3 29.8L68.8 26.2" className="stroke-[var(--accent)]" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'impact':
      return (
        <svg viewBox="0 0 80 56" className="h-12 w-16" fill="none" aria-hidden="true">
          <circle cx="40" cy="28" r="20" className="stroke-[var(--border-strong)]" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="40" cy="28" r="12" className="stroke-[var(--accent)]/60" strokeWidth="1.4" />
          <circle cx="40" cy="28" r="4" className="fill-[var(--accent)]" />
          <path d="M40 4V11M40 45V52M16 28H23M57 28H64" className="stroke-[var(--accent)]" strokeWidth="1.4" />
        </svg>
      );
  }
};

export const AboutSection: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();

  return (
    <section id="about" className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[var(--accent)]">01. About the Engineer</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            {PROFILE.aboutTitle}
          </h2>
          <p className="mt-4 text-base text-[var(--text-secondary)] italic">
            “{PROFILE.philosophy}”
          </p>
        </div>

        {/* Editorial Split: Narrative + Structured Profile Card */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-5 text-[15px] leading-[1.75] text-[var(--text-secondary)] lg:col-span-7">
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Editorial Visual Frame: Real SIH Team Moment + Facts */}
            <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-primary)]">
                <img
                  src="./images/events/sih-team-soul.jpg"
                  alt="Ritesh Chaturvedi and Team Soul presenting AeroPulse at Smart India Hackathon 2024 Grand Finale, MIT-ADT University Pune"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4">
                  <p className="font-mono text-[11px] text-[#39F58A]">
                    MIT-ADT University, Pune · December 2024
                  </p>
                  <p className="mt-0.5 text-xs text-[#F2F5F3]">
                    Team Soul at the Smart India Hackathon 2024 Hardware Grand Finale
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[var(--border-subtle)] p-5 text-sm">
                <div className="flex items-start gap-3 pb-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">
                      {PROFILE.location.city}, {PROFILE.location.state}, {PROFILE.location.country}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      Open to: {PROFILE.location.openTo.join(' · ')}
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 py-3.5">
                  <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">
                      B.Tech CSE (2026) · Diploma CSE (2022)
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      BIT Durg (7.15 CPI) · Govt. Polytechnic Ambikapur (81.23% Distinction)
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 pt-3.5">
                  <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">
                      Evolution Path
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      Curiosity → Learning → Experimentation → Engineering → Leadership → Product Building
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Four Engineering Principles */}
        <div className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-[var(--accent)]">Engineering Principles</p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                How I approach software &amp; systems
              </h3>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.principles.map((p, idx) => (
              <motion.div
                key={p.number}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-colors hover:border-[var(--accent)]/50"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[var(--accent)]">{p.number}</span>
                    <PrincipleIllustration kind={p.illustrationKey} />
                  </div>
                  <h4 className="mt-5 font-display text-lg font-semibold text-[var(--text-primary)]">
                    {p.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {p.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
