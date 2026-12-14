import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { ArrowRight, FileDown, ArrowDown, Layers, Cpu, User } from 'lucide-react';
import { PROFILE, type ProofStat } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

type PortraitMode = 'portrait' | 'systems' | 'iot';

const AnimatedCounter: React.FC<{ stat: ProofStat; reduced: boolean }> = ({ stat, reduced }) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [displayVal, setDisplayVal] = useState(reduced ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduced) {
      if (reduced) setDisplayVal(stat.value);
      return;
    }
    const startVal = stat.value >= 2000 ? stat.value - 24 : 0;
    const duration = 900;
    const startTime = performance.now();

    let raf = 0;
    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayVal(Math.round(startVal + (stat.value - startVal) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value, reduced]);

  return (
    <div
      ref={ref}
      className="group border-t border-[var(--border-subtle)] pt-4 transition-colors hover:border-[var(--accent)]/60"
    >
      <div className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
        {stat.prefix}
        {displayVal}
        <span className="text-[var(--accent)]">{stat.suffix}</span>
      </div>
      <div className="mt-1.5 text-sm font-medium text-[var(--text-primary)]">{stat.label}</div>
      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{stat.context}</p>
    </div>
  );
};

export const HeroSection: React.FC = () => {
  const prefersReduced = usePrefersReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitMode, setPortraitMode] = useState<PortraitMode>('portrait');
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [prefersReduced]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y });
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-engineering-grid pt-24 pb-14 sm:pt-28 lg:pt-28 lg:pb-16"
    >
      {/* Subtle ambient top-right accent light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px] dark:opacity-20"
        style={{
          background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-column Hero Split — Vertically centered for balanced laptop viewport fit */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Typography & Actions */}
          <div className="flex flex-col lg:col-span-7">
            <div>
              {/* Quiet kicker + availability */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-secondary)]">
                <span className="text-[var(--accent)] font-medium">{PROFILE.introLabel}</span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  /
                </span>
                <span>{PROFILE.availability}</span>
              </div>

              {/* Main Display Headline */}
              <motion.h1
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4 font-display text-[clamp(2.35rem,4.9vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-[var(--text-primary)]"
              >
                <span className="block">{PROFILE.brandStatementLine1}</span>
                <span className="block">{PROFILE.brandStatementLine2}</span>
                <span className="block text-[var(--accent)]">{PROFILE.brandStatementAccent}</span>
              </motion.h1>

              {/* Structured Rotating Role Bar */}
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-y border-[var(--border-subtle)] py-2.5 font-mono text-xs sm:text-sm">
                <span className="text-[var(--text-muted)]">Software Engineer</span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <div className="relative h-5 min-w-[205px] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.rotatingRoles[roleIndex]}
                      initial={prefersReduced ? false : { y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? { opacity: 0 } : { y: -18, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 font-semibold text-[var(--accent)] whitespace-nowrap"
                    >
                      {PROFILE.rotatingRoles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
                <span className="text-[var(--text-muted)]">Product Builder</span>
              </div>

              {/* Hero Description */}
              <motion.p
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-2xl text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]"
              >
                {PROFILE.heroDescription}
              </motion.p>

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7 flex flex-wrap items-center gap-4"
              >
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="group inline-flex items-center gap-2.5 rounded-md bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#050807] transition-all hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] cursor-pointer whitespace-nowrap"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>

                <a
                  href={PROFILE.contact.resumePath}
                  download="Ritesh_Chaturvedi_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] whitespace-nowrap"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>

                <button
                  type="button"
                  onClick={() => scrollTo('journey')}
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-medium text-[var(--text-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer whitespace-nowrap"
                >
                  <span>Discover My Journey</span>
                </button>
              </motion.div>
            </div>

            {/* Hero Engineering Metadata Strip */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-4">
              {PROFILE.heroMetadata.map((meta) => (
                <div key={meta.label}>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">{meta.label}</div>
                  <div className="mt-0.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {meta.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Balanced 4:5 Interactive Portrait & Systems Frame */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div
              onMouseMove={handlePointerMove}
              className="relative flex w-full max-w-[300px] sm:max-w-[332px] lg:w-[348px] aspect-[4/5] flex-col overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-lg"
            >
              {/* Pointer-responsive adaptive accent rim lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(340px circle at ${pointer.x}% ${pointer.y}%, var(--accent-glow), transparent 70%)`,
                }}
              />

              {/* Architectural vertical spotlight bar behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-4 left-1/2 w-[62%] -translate-x-1/2 border-x border-[var(--border-subtle)] bg-gradient-to-b from-[var(--accent)]/12 via-[var(--accent)]/5 to-transparent"
              />

              {/* Technical corner precision markers */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-2.5 top-2.5 z-20 h-3.5 w-3.5 border-l-2 border-t-2 border-[var(--accent)]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-2.5 z-20 h-3.5 w-3.5 border-r-2 border-t-2 border-[var(--accent)]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[50px] left-2.5 z-20 h-3.5 w-3.5 border-b-2 border-l-2 border-[var(--accent)]/70"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[50px] right-2.5 z-20 h-3.5 w-3.5 border-b-2 border-r-2 border-[var(--accent)]/70"
              />

              {/* Subtle Top Coordinate & Mode Label Overlay (Zero excess headroom added) */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-4 pt-3 font-mono text-[10px] text-[var(--text-muted)]">
                <span>RC · 2026</span>
                <span className="text-[var(--text-secondary)]">
                  {portraitMode === 'portrait'
                    ? 'Studio Portrait'
                    : portraitMode === 'systems'
                    ? 'Systems Layer'
                    : 'Connected IoT'}
                </span>
              </div>

              {/* Real Portrait Stage with Tight Natural Head-and-Shoulders Framing */}
              <div className="relative flex-1 w-full overflow-hidden">
                {/* Circuit SVG backdrop for Systems / IoT modes */}
                <svg
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
                    portraitMode === 'portrait' ? 'opacity-20' : 'opacity-70'
                  }`}
                  viewBox="0 0 360 400"
                  preserveAspectRatio="xMidYMid slice"
                  fill="none"
                >
                  <path
                    d="M18 76H82L106 100H148M342 96H278L252 122H210M28 274H94L116 252M332 256H268L244 232"
                    stroke="var(--accent)"
                    strokeWidth="1"
                    strokeDasharray={portraitMode === 'iot' ? '4 4' : undefined}
                    opacity="0.55"
                  />
                  <circle cx="82" cy="76" r="2.8" fill="var(--accent)" />
                  <circle cx="278" cy="96" r="2.8" fill="var(--accent)" />
                  <circle cx="94" cy="274" r="2.8" fill="var(--accent-secondary)" />
                  <circle cx="268" cy="256" r="2.8" fill="var(--accent-secondary)" />
                  {portraitMode === 'systems' && (
                    <g opacity="0.7" stroke="var(--accent)" strokeWidth="0.9">
                      <rect x="20" y="122" width="84" height="38" rx="4" fill="var(--bg-primary)" fillOpacity="0.6" />
                      <rect x="256" y="148" width="84" height="38" rx="4" fill="var(--bg-primary)" fillOpacity="0.6" />
                      <rect x="20" y="204" width="84" height="36" rx="4" fill="var(--bg-primary)" fillOpacity="0.6" />
                    </g>
                  )}
                  {portraitMode === 'iot' && (
                    <g opacity="0.75">
                      <circle cx="180" cy="195" r="122" stroke="var(--accent)" strokeWidth="0.9" strokeDasharray="3 6" />
                      <circle cx="180" cy="195" r="150" stroke="var(--accent-secondary)" strokeWidth="0.75" strokeDasharray="2 8" />
                    </g>
                  )}
                </svg>

                {/* Portrait Image — Natural 4:5 head, shoulders, and upper torso crop */}
                {!imgError ? (
                  <img
                    src={PROFILE.portrait.cutout}
                    alt="Portrait of Ritesh Chaturvedi, Software Engineer and Product Builder"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className={`relative z-10 h-full w-full object-cover object-[50%_12%] transition-all duration-500 select-none ${
                      portraitMode === 'systems'
                        ? 'contrast-[1.06] saturate-[0.9] drop-shadow-[0_0_20px_var(--accent-glow)]'
                        : portraitMode === 'iot'
                        ? 'contrast-[1.08] saturate-[0.85] drop-shadow-[0_0_24px_var(--accent-glow)]'
                        : 'drop-shadow-[0_10px_22px_rgba(0,0,0,0.35)]'
                    }`}
                  />
                ) : (
                  <div className="relative z-10 flex h-full w-full items-center justify-center bg-[var(--bg-secondary)] font-display text-5xl font-bold text-[var(--accent)]">
                    RC
                  </div>
                )}

                {/* Subtle bottom seam blend into control strip */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-10 bg-gradient-to-t from-[var(--bg-surface)]/55 to-transparent"
                />

                {/* Subtle animated scanning line */}
                {!prefersReduced && (
                  <div
                    aria-hidden="true"
                    className={`animate-scan-sweep pointer-events-none absolute inset-x-5 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent ${
                      portraitMode === 'portrait' ? 'opacity-35' : 'opacity-85'
                    }`}
                  />
                )}

                {/* Contextual floating technical callouts (only in Systems & IoT inspection modes) */}
                <AnimatePresence>
                  {portraitMode === 'systems' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2 font-mono text-[10px]"
                    >
                      <div className="rounded border border-[var(--accent)]/40 bg-[var(--bg-surface)]/92 px-2 py-1.5 backdrop-blur-sm">
                        <div className="text-[var(--accent)]">Full-Stack · SaaS</div>
                        <div className="text-[var(--text-secondary)]">Next.js · Supabase · PG</div>
                      </div>
                      <div className="rounded border border-[var(--accent)]/40 bg-[var(--bg-surface)]/92 px-2 py-1.5 text-right backdrop-blur-sm">
                        <div className="text-[var(--accent)]">End-to-End Tests</div>
                        <div className="text-[var(--text-secondary)]">Vitest · Playwright</div>
                      </div>
                    </motion.div>
                  )}

                  {portraitMode === 'iot' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2 font-mono text-[10px]"
                    >
                      <div className="rounded border border-[var(--accent)]/40 bg-[var(--bg-surface)]/92 px-2 py-1.5 backdrop-blur-sm">
                        <div className="text-[var(--accent)]">SIH 2024 Finalist</div>
                        <div className="text-[var(--text-secondary)]">ESP32 · 7-Sensor Node</div>
                      </div>
                      <div className="rounded border border-[var(--accent)]/40 bg-[var(--bg-surface)]/92 px-2 py-1.5 text-right backdrop-blur-sm">
                        <div className="text-[var(--accent)]">Vision &amp; AI</div>
                        <div className="text-[var(--text-secondary)]">OpenCV · MediaPipe</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Interactive Visual State Switcher */}
              <div className="relative z-20 flex items-center justify-between gap-1 border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/85 p-1.5 backdrop-blur-sm">
                {[
                  { id: 'portrait' as PortraitMode, label: 'Portrait', Icon: User },
                  { id: 'systems' as PortraitMode, label: 'Systems', Icon: Layers },
                  { id: 'iot' as PortraitMode, label: 'AI & IoT', Icon: Cpu },
                ].map(({ id, label, Icon }) => {
                  const active = portraitMode === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPortraitMode(id)}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded px-2 py-1.5 font-mono text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[var(--bg-surface)] text-[var(--accent)] border border-[var(--border-strong)]'
                          : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Hint */}
        <div className="mt-8 hidden justify-center sm:flex">
          <button
            type="button"
            onClick={() => scrollTo('proof-strip')}
            aria-label="Scroll to overview metrics"
            className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-muted)] transition-colors hover:text-[var(--accent)] cursor-pointer"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Professional Proof Strip (Directly below hero split) */}
        <div id="proof-strip" className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
          {PROFILE.proofStats.map((stat) => (
            <AnimatedCounter key={stat.id} stat={stat} reduced={prefersReduced} />
          ))}
        </div>
      </div>
    </section>
  );
};
