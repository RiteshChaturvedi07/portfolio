import React, { useMemo, useState } from 'react';
import { Search, Github, ExternalLink, ArrowUpRight, Lock } from 'lucide-react';
import { PROJECTS, type OwnershipLabel } from '../../data/projects';

interface ProjectArchiveProps {
  onOpenProject: (projectId: string) => void;
}

export const ProjectArchive: React.FC<ProjectArchiveProps> = ({ onOpenProject }) => {
  const [query, setQuery] = useState('');
  const [ownershipFilter, setOwnershipFilter] = useState<'All' | OwnershipLabel>('All');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (ownershipFilter !== 'All' && p.ownership !== ownershipFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.year.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q)) ||
        p.categories.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [query, ownershipFilter]);

  return (
    <section id="archive" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[var(--accent)]">07. Complete Project Archive</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              All 12 documented builds (2018 – 2026)
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              Every project clearly distinguishes solo builds, individual contributions inside team projects, and unavailable archives.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by tech, title, year..."
              aria-label="Search project archive"
              className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2 pl-9 pr-3 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>

        {/* Ownership Filters */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(
            [
              'All',
              'Solo-built',
              'Team project — individual contribution',
              'Technical assignment',
            ] as const
          ).map((own) => (
            <button
              key={own}
              type="button"
              onClick={() => setOwnershipFilter(own)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                ownershipFilter === own
                  ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {own}
            </button>
          ))}
        </div>

        {/* Clean Structured Archive Table / Cards */}
        <div className="mt-8 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
          {results.map((project) => (
            <div
              key={project.id}
              className="group grid grid-cols-1 items-center gap-4 py-5 transition-colors hover:bg-[var(--bg-surface)]/50 md:grid-cols-12 md:px-3"
            >
              <div className="flex items-center gap-4 md:col-span-5">
                <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                  {project.index}
                </span>
                <div>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project.id)}
                    className="text-left font-display text-base font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors cursor-pointer"
                  >
                    {project.title}
                  </button>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {project.year} · {project.ownership}
                  </div>
                </div>
              </div>

              <div className="text-xs text-[var(--text-secondary)] md:col-span-4">
                <p className="line-clamp-2">{project.tagline}</p>
                <div className="mt-1 font-mono text-[10px] text-[var(--text-muted)]">
                  {project.technologies.slice(0, 4).join(' · ')}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-start gap-3 md:col-span-3 md:justify-end">
                <button
                  type="button"
                  onClick={() => onOpenProject(project.id)}
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--accent)] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Repo</span>
                  </a>
                ) : (
                  <span
                    title={project.unavailableReason}
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] whitespace-nowrap"
                  >
                    <Lock className="h-3 w-3" />
                    <span>Unavailable</span>
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[var(--accent)] hover:underline whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          ))}

          {results.length === 0 && (
            <div className="py-12 text-center font-mono text-xs text-[var(--text-muted)]">
              No projects match “{query}”. Try clearing the search filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
