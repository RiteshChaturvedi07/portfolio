import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ChevronUp, ExternalLink, Award } from 'lucide-react';
import { JOURNEY_CHAPTERS } from '../../data/journey';
import { TimelineVisual } from './TimelineVisuals';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

interface JourneyTimelineProps {
  onOpenProject: (projectId: string) => void;
  onOpenCertificate: (certId: string) => void;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({
  onOpenProject,
  onOpenCertificate,
}) => {
  const reduced = usePrefersReducedMotion();
  const [activeChapterId, setActiveChapterId] = useState(JOURNEY_CHAPTERS[0].id);
  const [expandedChapter, setExpandedChapter] = useState<string | null>(null);

  const jumpToChapter = (id: string) => {
    setActiveChapterId(id);
    document.getElementById(`timeline-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const jumpToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="journey" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs text-[var(--accent)]">02. Engineering Timeline</p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
            Every line of code has a story.
          </h2>
          <p className="mt-3 text-base text-[var(--text-secondary)]">
            From a school exhibition to building complete software ecosystems — 14 chapters from 2017 to 2026 and beyond.
          </p>
        </div>

        {/* Interactive Chapter Quick-Jump Strip */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2">
          {JOURNEY_CHAPTERS.map((ch) => {
            const active = activeChapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {ch.chapterNumber} · {ch.year.split(' ')[0]}
              </button>
            );
          })}
        </div>

        {/* Sticky Year Rail + Illuminated Circuit Spine */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Sticky Chapter Index */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="sticky top-24 space-y-1 border-r border-[var(--border-subtle)] pr-5">
              <div className="pb-3 font-mono text-[11px] text-[var(--text-muted)]">
                Chronological Path
              </div>
              {JOURNEY_CHAPTERS.map((ch) => {
                const active = activeChapterId === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => jumpToChapter(ch.id)}
                    className={`group flex w-full items-center justify-between rounded px-2.5 py-2 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)]/10 text-[var(--accent)]'
                        : 'text-[var(--text-muted)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span className="truncate text-xs font-medium">
                      <span className="mr-2 font-mono">{ch.chapterNumber}</span>
                      {ch.title}
                    </span>
                    <span className="ml-2 shrink-0 font-mono text-[10px] tabular-nums">
                      {ch.year.replace('December ', 'Dec ')}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main Illuminated Timeline Track */}
          <div className="relative lg:col-span-9">
            {/* Vertical circuit line */}
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-4 top-2 w-px bg-[var(--border-subtle)] sm:left-5"
            />

            <div className="space-y-10">
              {JOURNEY_CHAPTERS.map((chapter) => {
                const isActive = activeChapterId === chapter.id;
                const isMajor = chapter.id === 'ch-11' || chapter.id === 'ch-13';
                const isExpanded = expandedChapter === chapter.id;

                return (
                  <motion.article
                    key={chapter.id}
                    id={`timeline-${chapter.id}`}
                    onViewportEnter={() => setActiveChapterId(chapter.id)}
                    viewport={{ amount: 0.35 }}
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="relative pl-11 sm:pl-14"
                  >
                    {/* Illuminated node marker on circuit spine */}
                    <div
                      aria-hidden="true"
                      className={`absolute left-[11px] top-6 h-3 w-3 rounded-full border-2 transition-colors sm:left-[15px] ${
                        isActive || isMajor
                          ? 'border-[var(--accent)] bg-[var(--accent)] shadow-[0_0_12px_var(--accent)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-primary)]'
                      }`}
                    />

                    <div
                      className={`rounded-xl border p-5 sm:p-7 transition-colors ${
                        isMajor
                          ? 'border-[var(--accent)]/50 bg-[var(--bg-surface)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      {/* Clean unboxed metadata header */}
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                        <span className="font-semibold text-[var(--accent)]">
                          Chapter {chapter.chapterNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums text-[var(--text-primary)]">{chapter.year}</span>
                        {chapter.institution && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{chapter.institution}</span>
                          </>
                        )}
                      </div>

                      <div className="mt-3 grid grid-cols-1 gap-6 xl:grid-cols-12">
                        {/* Story & links */}
                        <div className="xl:col-span-7">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                            {chapter.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                            {chapter.subtitle}
                          </p>

                          <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {chapter.story.map((paragraph, i) => (
                              <p key={i}>{paragraph}</p>
                            ))}
                          </div>

                          {/* Achievement line */}
                          {chapter.achievement && (
                            <div className="mt-4 flex items-start gap-2 text-xs text-[var(--text-primary)]">
                              <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                              <span>{chapter.achievement}</span>
                            </div>
                          )}

                          {/* Linked Projects */}
                          {chapter.projects && chapter.projects.length > 0 && (
                            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-3.5">
                              {chapter.projects.map((proj) => (
                                <div key={proj.name} className="flex items-center gap-2 text-xs">
                                  {proj.projectId && (
                                    <button
                                      type="button"
                                      onClick={() => onOpenProject(proj.projectId!)}
                                      className="font-semibold text-[var(--accent)] hover:underline cursor-pointer"
                                    >
                                      Case Study: {proj.name}
                                    </button>
                                  )}
                                  {proj.github && (
                                    <a
                                      href={proj.github}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      aria-label={`GitHub repository for ${proj.name}`}
                                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                                    >
                                      <ExternalLink className="h-3 w-3" />
                                      <span>GitHub</span>
                                    </a>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Optional Expandable Technical Notes */}
                          {chapter.expandableDetails && (
                            <div className="mt-3">
                              <button
                                type="button"
                                onClick={() => setExpandedChapter(isExpanded ? null : chapter.id)}
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
                              >
                                <span>{isExpanded ? 'Hide technical notes' : 'More context'}</span>
                                {isExpanded ? (
                                  <ChevronUp className="h-3.5 w-3.5" />
                                ) : (
                                  <ChevronDown className="h-3.5 w-3.5" />
                                )}
                              </button>
                              {isExpanded && (
                                <div className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                                  {chapter.expandableDetails.map((detail, dIdx) => (
                                    <p key={dIdx}>{detail}</p>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Interactive Visual Composition */}
                        <div className="xl:col-span-5">
                          <TimelineVisual
                            chapter={chapter}
                            onOpenCertificate={onOpenCertificate}
                            onJumpToSection={jumpToSection}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
