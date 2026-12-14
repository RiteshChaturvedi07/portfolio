import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ExternalLink, Lock, Info } from 'lucide-react';
import { PROJECTS } from '../../data/projects';

interface ProjectCaseStudyModalProps {
  projectId: string | null;
  onClose: () => void;
}

export const ProjectCaseStudyModal: React.FC<ProjectCaseStudyModalProps> = ({
  projectId,
  onClose,
}) => {
  const project = PROJECTS.find((p) => p.id === projectId) || null;

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-[var(--text-muted)]">
                  <span className="font-semibold text-[var(--accent)]">Project {project.index}</span>
                  <span>·</span>
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.ownership}</span>
                </div>
                <h2
                  id="case-study-title"
                  className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
                >
                  {project.title}
                </h2>
                <p className="mt-1.5 text-xs text-[var(--text-muted)]">{project.ownershipDetail}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="mt-6 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
              <div>
                <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">Overview</h3>
                <p className="mt-1.5">{project.overview}</p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                  <h3 className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    Problem
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed">{project.problem}</p>
                </div>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                  <h3 className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    Solution
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
                  My Specific Contribution
                </h3>
                <ul className="mt-2 space-y-2 text-xs sm:text-sm">
                  {project.myContribution.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">
                  Technical Challenges
                </h3>
                <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                  {project.challenges.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-xs font-semibold text-[var(--accent)]">Outcome</h3>
                <p className="mt-1.5">{project.outcome}</p>
              </div>

              {project.disclaimer && (
                <div className="flex items-start gap-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] p-3.5 text-xs text-[var(--text-secondary)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                  <span>{project.disclaimer}</span>
                </div>
              )}

              {/* Technologies */}
              <div className="border-t border-[var(--border-subtle)] pt-4">
                <div className="font-mono text-[11px] text-[var(--text-muted)]">Technologies</div>
                <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-[var(--text-primary)]">
                  {project.technologies.map((tech, idx) => (
                    <span key={tech}>
                      {tech}
                      {idx < project.technologies.length - 1 && (
                        <span className="ml-3 text-[var(--border-strong)]">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Links */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#050807]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Open Live Demo</span>
                  </a>
                )}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>View GitHub Repository</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)]">
                    <Lock className="h-3.5 w-3.5" />
                    <span>{project.unavailableReason || 'Source repository unavailable'}</span>
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Close (ESC)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
