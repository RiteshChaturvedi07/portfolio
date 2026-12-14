import React from 'react';
import { ArrowRight, Users, Sparkles, Compass, Coffee } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface CommunityAndNowSectionProps {
  onStartFreelanceInquiry: () => void;
}

export const CommunityAndNowSection: React.FC<CommunityAndNowSectionProps> = ({
  onStartFreelanceInquiry,
}) => {
  return (
    <>
      {/* 09. LEADERSHIP & COMMUNITY */}
      <section id="leadership" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs text-[var(--accent)]">09. Leadership &amp; Community</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Building teams, not just technology.
            </h2>
            <blockquote className="mt-4 text-base italic text-[var(--text-secondary)]">
              “{PROFILE.leadership.statement}”
            </blockquote>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* CSA VP Feature */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--accent)]">
                  <Users className="h-3.5 w-3.5" />
                  <span>{PROFILE.leadership.csa.reach}</span>
                </span>
                <span className="text-[var(--text-muted)]">{PROFILE.leadership.csa.period}</span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
                {PROFILE.leadership.csa.role}
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                {PROFILE.leadership.csa.organization}
              </p>

              <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
                {PROFILE.leadership.csa.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-[var(--accent)]">
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* OJAS 2024 Chapter */}
            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:col-span-5">
              <div>
                <div className="font-mono text-xs text-[var(--accent)]">
                  Campus Festival Chapter · {PROFILE.leadership.ojas.period}
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {PROFILE.leadership.ojas.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {PROFILE.leadership.ojas.description}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-2.5">
                  {PROFILE.leadership.ojas.activities.map((act) => (
                    <div
                      key={act}
                      className="rounded border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {act}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-[11px] text-[var(--text-muted)]">
                Technical competitions · Cybersecurity seminars · Cultural &amp; creative events
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FREELANCE & SERVICES */}
      <section id="freelance" className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="font-mono text-xs text-[var(--accent)]">10. Freelance &amp; Services</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {PROFILE.freelance.headline}
              </h2>
              <p className="mt-3 text-base text-[var(--text-secondary)]">
                {PROFILE.freelance.summary}
              </p>
            </div>
            <button
              type="button"
              onClick={onStartFreelanceInquiry}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-5 py-3 text-xs font-semibold text-[#050807] transition-opacity hover:opacity-95 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start a Project Inquiry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Services Grid */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.freelance.services.map((svc, idx) => (
              <div
                key={svc.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div className="font-mono text-xs text-[var(--accent)]">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
                  {svc.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {svc.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 6-Step Engineering Process */}
          <div className="mt-12 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <div className="font-mono text-xs text-[var(--accent)]">Delivery Process</div>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {PROFILE.freelance.process.map((item) => (
                <div key={item.step} className="border-t border-[var(--border-subtle)] pt-3">
                  <div className="font-mono text-[11px] text-[var(--accent)]">{item.step}</div>
                  <div className="mt-1 font-display text-sm font-bold text-[var(--text-primary)]">
                    {item.name}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. CURRENTLY BUILDING ("NOW") & 12. PERSONAL SIDE */}
      <section id="now" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Currently Building */}
            <div className="lg:col-span-7">
              <p className="font-mono text-xs text-[var(--accent)]">11. Now · Currently Building</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                {PROFILE.currentlyBuilding.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {PROFILE.currentlyBuilding.description}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
                {PROFILE.currentlyBuilding.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5">
                    <Sparkles className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>

              {/* Roadmap Status Matrix */}
              <div className="mt-8 space-y-3">
                {PROFILE.currentlyBuilding.roadmap.map((r) => {
                  const isImplemented = r.status === 'Implemented';
                  return (
                    <div
                      key={r.item}
                      className={`rounded-lg border p-4 ${
                        isImplemented
                          ? 'border-[var(--accent)]/45 bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/50'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                          {r.item}
                        </span>
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isImplemented ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {r.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{r.detail}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Personal Side ("Beyond the keyboard") */}
            <div id="personal" className="lg:col-span-5">
              <div className="h-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent)]">
                  <Coffee className="h-3.5 w-3.5" />
                  <span>12. Personal Side</span>
                </div>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                  {PROFILE.personalSide.title}
                </h2>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">
                  {PROFILE.personalSide.subtitle}
                </p>

                <div className="mt-6 divide-y divide-[var(--border-subtle)]">
                  {PROFILE.personalSide.items.map((item) => (
                    <div key={item.title} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--text-primary)]">
                        <Compass className="h-3.5 w-3.5 text-[var(--accent)]" />
                        <span>{item.title}</span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
