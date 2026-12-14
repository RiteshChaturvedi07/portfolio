import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Grid,
  Layers,
  ArrowUpRight,
} from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../../data/projects';

const CATEGORIES: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Full Stack',
  'SaaS',
  'AI & Computer Vision',
  'IoT & Embedded Systems',
  'Mobile Applications',
  'Web Applications',
];

const ProjectArchitectureArt: React.FC<{ project: ProjectItem }> = ({ project }) => {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--bg-primary)] p-5">
      <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
        <span className="text-[var(--accent)]">Architecture Preview · {project.index}</span>
        <span>{project.year}</span>
      </div>

      {/* Custom Domain Vector Diagram (Zero fake screenshots) */}
      <svg viewBox="0 0 300 150" className="my-3 w-full" fill="none" aria-hidden="true">
        <rect x="8" y="14" width="284" height="122" rx="6" className="stroke-[var(--border-subtle)]" strokeWidth="1" />
        <path d="M8 38H292" className="stroke-[var(--border-subtle)]" strokeWidth="1" />
        <circle cx="24" cy="26" r="3" className="fill-[var(--accent)]" />
        <circle cx="36" cy="26" r="3" className="fill-[var(--border-strong)]" />
        <circle cx="48" cy="26" r="3" className="fill-[var(--border-strong)]" />

        {project.visualAccent === 'saas' && (
          <g>
            <rect x="24" y="54" width="68" height="66" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" strokeWidth="1.2" />
            <rect x="116" y="54" width="68" height="66" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" strokeWidth="1.2" />
            <rect x="208" y="54" width="68" height="66" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent-secondary)]" strokeWidth="1.2" />
            <path d="M92 87H116M184 87H208" className="stroke-[var(--accent)]" strokeWidth="1.5" strokeDasharray="3 3" />
            <text x="58" y="91" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">QR Diner</text>
            <text x="150" y="91" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">Live KDS</text>
            <text x="242" y="91" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">SuperAdmin</text>
          </g>
        )}

        {project.visualAccent === 'iot' && (
          <g>
            <circle cx="64" cy="87" r="24" className="stroke-[var(--accent)]" strokeWidth="1.4" strokeDasharray="4 4" />
            <circle cx="64" cy="87" r="8" className="fill-[var(--accent)]/30 stroke-[var(--accent)]" />
            <rect x="122" y="64" width="62" height="46" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" />
            <rect x="214" y="64" width="62" height="46" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" />
            <path d="M88 87H122M184 87H214" className="stroke-[var(--accent)]" strokeWidth="1.4" />
            <text x="153" y="90" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">ESP32</text>
            <text x="245" y="90" textAnchor="middle" className="fill-[var(--accent)] font-mono text-[8px]">ML Alerts</text>
          </g>
        )}

        {(project.visualAccent === 'vision' || project.visualAccent === 'gesture') && (
          <g>
            <rect x="34" y="54" width="110" height="66" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" strokeWidth="1.2" />
            <path d="M52 104 C72 64, 102 64, 126 92" className="stroke-[var(--accent)]" strokeWidth="2" />
            <circle cx="88" cy="76" r="10" className="stroke-[var(--accent-secondary)]" strokeWidth="1" strokeDasharray="2 2" />
            <rect x="172" y="60" width="96" height="22" rx="3" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" />
            <rect x="172" y="92" width="96" height="22" rx="3" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" />
            <path d="M144 87H172" className="stroke-[var(--accent)]" strokeWidth="1.4" />
            <text x="220" y="74" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">OpenCV / ML</text>
            <text x="220" y="106" textAnchor="middle" className="fill-[var(--text-muted)] font-mono text-[8px]">CSV / Canvas</text>
          </g>
        )}

        {(project.visualAccent === 'web' ||
          project.visualAccent === 'mobile' ||
          project.visualAccent === 'bot' ||
          project.visualAccent === 'archive') && (
          <g>
            <rect x="26" y="54" width="120" height="66" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" />
            <rect x="164" y="54" width="110" height="28" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--accent)]" />
            <rect x="164" y="92" width="110" height="28" rx="4" className="fill-[var(--bg-surface)] stroke-[var(--border-strong)]" />
            <path d="M146 68H164M146 106H164" className="stroke-[var(--accent)]" strokeWidth="1.2" />
            <text x="86" y="90" textAnchor="middle" className="fill-[var(--text-primary)] font-mono text-[8px]">Client UI</text>
            <text x="219" y="71" textAnchor="middle" className="fill-[var(--accent)] font-mono text-[8px]">App Logic</text>
            <text x="219" y="109" textAnchor="middle" className="fill-[var(--text-muted)] font-mono text-[8px]">Data Store</text>
          </g>
        )}
      </svg>

      <div>
        <div className="font-display text-base font-bold text-[var(--text-primary)]">
          {project.shortTitle}
        </div>
        <div className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
          {project.ownership}
        </div>
      </div>
    </div>
  );
};

interface FeaturedProjectsCarouselProps {
  onOpenProject: (projectId: string) => void;
}

export const FeaturedProjectsCarousel: React.FC<FeaturedProjectsCarouselProps> = ({
  onOpenProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'carousel' | 'list'>('carousel');
  const touchStartX = useRef<number | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? PROJECTS.slice(0, 8)
      : PROJECTS.filter((p) => p.categories.includes(selectedCategory));

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const safeIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const activeProject = filteredProjects[safeIndex] || PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + View Switch */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[var(--accent)]">06. Featured Projects</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Systems shipped from idea to working software.
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('carousel')}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 font-mono text-xs transition-colors cursor-pointer ${
                viewMode === 'carousel'
                  ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>3D Deck</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-2 font-mono text-xs transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Grid className="h-3.5 w-3.5" />
              <span>Accessible Grid</span>
            </button>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2" role="tablist">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3.5 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {viewMode === 'carousel' ? (
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              if (dx > 45) handlePrev();
              else if (dx < -45) handleNext();
              touchStartX.current = null;
            }}
            aria-label="Interactive 3D project carousel. Use left and right arrow keys to switch projects."
            className="mt-10 grid grid-cols-1 items-center gap-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 lg:grid-cols-12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {/* Left: Perspective 3D Stacked Carousel Deck (Reference Video Inspired) */}
            <div className="lg:col-span-6">
              <div
                className="relative mx-auto flex h-[320px] sm:h-[360px] w-full max-w-[480px] items-center justify-center"
                style={{ perspective: '1100px' }}
              >
                {filteredProjects.map((proj, idx) => {
                  const offset = idx - safeIndex;
                  const wrappedOffset =
                    offset > filteredProjects.length / 2
                      ? offset - filteredProjects.length
                      : offset < -filteredProjects.length / 2
                      ? offset + filteredProjects.length
                      : offset;

                  const abs = Math.abs(wrappedOffset);
                  if (abs > 2) return null;

                  const isCurrent = wrappedOffset === 0;
                  const translateX = wrappedOffset * 68;
                  const rotateY = wrappedOffset * -16;
                  const scale = isCurrent ? 1 : abs === 1 ? 0.87 : 0.75;
                  const opacity = isCurrent ? 1 : abs === 1 ? 0.58 : 0.28;
                  const zIndex = 30 - abs * 10;

                  return (
                    <motion.div
                      key={proj.id}
                      onClick={() => setActiveIndex(idx)}
                      animate={{
                        x: translateX,
                        scale,
                        rotateY,
                        opacity,
                      }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      style={{ zIndex }}
                      className={`absolute h-[290px] sm:h-[325px] w-[260px] sm:w-[330px] overflow-hidden rounded-xl border cursor-pointer ${
                        isCurrent
                          ? 'border-[var(--accent)] shadow-[0_0_32px_var(--accent-glow)]'
                          : 'border-[var(--border-subtle)]'
                      }`}
                    >
                      <ProjectArchitectureArt project={proj} />
                    </motion.div>
                  );
                })}
              </div>

              {/* Carousel Navigation & Indicators */}
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Select ${p.shortTitle}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === safeIndex
                          ? 'w-7 bg-[var(--accent)]'
                          : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                      }`}
                    />
                  ))}
                </div>

                <span className="font-mono text-xs tabular-nums text-[var(--text-muted)]">
                  {String(safeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredProjects.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Right: Active Project Detailed Specification */}
            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                    <span className="font-semibold text-[var(--accent)]">
                      {activeProject.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums text-[var(--text-primary)]">
                      {activeProject.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeProject.ownership}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                    {activeProject.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {activeProject.overview}
                  </p>

                  {/* Key Contributions */}
                  <div className="mt-5 space-y-2 border-t border-[var(--border-subtle)] pt-4">
                    <div className="font-mono text-[11px] text-[var(--accent)]">
                      Architecture &amp; Individual Contributions
                    </div>
                    {activeProject.myContribution.slice(0, 3).map((item) => (
                      <div key={item} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                        <span aria-hidden="true" className="text-[var(--accent)]">
                          →
                        </span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* Clean unboxed technology list */}
                  <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {activeProject.technologies.slice(0, 7).map((t, i) => (
                      <span key={t}>
                        {t}
                        {i < Math.min(activeProject.technologies.length, 7) - 1 && (
                          <span className="ml-3 text-[var(--border-strong)]">·</span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProject(activeProject.id)}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#050807] transition-opacity hover:opacity-95 cursor-pointer whitespace-nowrap"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {activeProject.githubUrl ? (
                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {activeProject.unavailableReason || 'Repository unavailable'}
                      </span>
                    )}

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2.5 text-xs font-semibold text-[var(--accent)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        ) : (
          /* Accessible Static Grid Alternative */
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div>
                  <div className="font-mono text-xs text-[var(--text-muted)]">
                    <span className="text-[var(--accent)]">{proj.index}</span> · {proj.year} ·{' '}
                    {proj.ownership}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)]">{proj.tagline}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenProject(proj.id)}
                    className="font-mono text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                  >
                    Read Case Study →
                  </button>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      aria-label={`GitHub for ${proj.shortTitle}`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
