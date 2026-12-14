import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Brain,
  Cpu,
  Wrench,
  BookOpen,
  Shield,
  Palette,
  ArrowUpRight,
} from 'lucide-react';
import { SKILL_CATEGORIES, MARQUEE_TECH_LIST, type SkillItem } from '../../data/skills';
import { PROJECTS } from '../../data/projects';

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  databases: Database,
  'ai-cv': Brain,
  iot: Cpu,
  tools: Wrench,
  'core-cs': BookOpen,
  'cyber-systems': Shield,
  creative: Palette,
};

interface SkillsExplorerProps {
  onOpenProject: (projectId: string) => void;
}

export const SkillsExplorer: React.FC<SkillsExplorerProps> = ({ onOpenProject }) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState(SKILL_CATEGORIES[0].id);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(
    SKILL_CATEGORIES[0].skills[0]
  );

  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === selectedCategoryId) || SKILL_CATEGORIES[0];

  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    const nextCat = SKILL_CATEGORIES.find((c) => c.id === catId);
    setSelectedSkill(nextCat?.skills[0] || null);
  };

  const activeProjects = (selectedSkill?.projectIds?.length
    ? selectedSkill.projectIds
    : activeCategory.featuredProjectIds
  )
    .map((pid) => PROJECTS.find((p) => p.id === pid))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section id="skills" className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[var(--accent)]">04. Technical Stack</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Stack &amp; Systems.
            </h2>
            <p className="mt-3 text-base text-[var(--text-secondary)]">
              The technologies I use to turn ideas into working products. Select a domain and click any technology to trace where it was applied in real projects.
            </p>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs text-[var(--text-muted)]">
            <div>
              <span className="block font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums">
                10
              </span>
              <span>Domains</span>
            </div>
            <div className="h-8 w-px bg-[var(--border-subtle)]" />
            <div>
              <span className="block font-display text-2xl font-bold text-[var(--accent)] tabular-nums">
                12
              </span>
              <span>Documented Projects</span>
            </div>
          </div>
        </div>

        {/* Interactive Category Switcher (Reference Video Inspired) */}
        <div
          role="tablist"
          aria-label="Technical skill categories"
          className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5"
        >
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id] || Code2;
            const isSelected = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.id)}
                className={`group flex items-center gap-2.5 rounded-lg border px-3.5 py-3 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[var(--accent)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_0_24px_var(--accent-glow)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] group-hover:text-[var(--accent)]'
                  }`}
                />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[var(--text-muted)]">{cat.code}</div>
                  <div className="truncate text-xs font-semibold">{cat.shortName}</div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Domain Explorer Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left: Domain Context + Clickable Skills Grid */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                  <div>
                    <span className="font-mono text-xs text-[var(--accent)]">
                      Domain {activeCategory.code}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                      {activeCategory.name}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {activeCategory.howIUseIt}
                </p>

                {/* Skills Matrix (Zero arbitrary percentage bars; clear tier labels) */}
                <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {activeCategory.skills.map((skill) => {
                    const isPicked = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(skill)}
                        className={`flex flex-col rounded-lg border p-3.5 text-left transition-all cursor-pointer ${
                          isPicked
                            ? 'border-[var(--accent)] bg-[var(--bg-primary)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/60 hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          <span className="font-mono text-[10px] text-[var(--accent)] whitespace-nowrap">
                            {skill.projectIds.length > 0
                              ? `${skill.projectIds.length} ${skill.projectIds.length === 1 ? 'project' : 'projects'}`
                              : 'Foundational'}
                          </span>
                        </div>
                        <span className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {skill.tier}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Practical Context & Applied Projects Inspector */}
              <div className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-muted)]">
                    Practical Context Inspector
                  </div>
                  {selectedSkill && (
                    <div className="mt-3">
                      <div className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {selectedSkill.name}
                      </div>
                      <div className="mt-1 font-mono text-xs text-[var(--accent)]">
                        {selectedSkill.tier}
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {selectedSkill.context}
                      </p>
                    </div>
                  )}

                  {/* Linked Real Projects */}
                  <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Applied In Real Projects
                    </div>
                    {activeProjects.length > 0 ? (
                      <div className="mt-3 space-y-2.5">
                        {activeProjects.map((proj) => (
                          <button
                            key={proj.id}
                            type="button"
                            onClick={() => onOpenProject(proj.id)}
                            className="group flex w-full items-start justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition-colors hover:border-[var(--accent)] cursor-pointer"
                          >
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                                {proj.shortTitle}
                              </div>
                              <div className="mt-0.5 truncate text-xs text-[var(--text-muted)]">
                                {proj.year} · {proj.ownership}
                              </div>
                            </div>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                        Practiced through academic coursework, system administration, or independent hands-on labs rather than a standalone public repository.
                      </p>
                    )}
                  </div>
                </div>

                {/* Experience Legend */}
                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 font-mono text-[10px] text-[var(--text-muted)]">
                  Classification: Primary Working Stack · Applied Project Experience · Academic &amp; Exploratory
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slowly Moving Technology Strip (pause-on-hover + reduced-motion safe) */}
        <div
          aria-label="Technologies overview strip"
          className="mt-10 overflow-hidden border-y border-[var(--border-subtle)] py-4"
        >
          <div className="animate-marquee flex w-max items-center gap-8 font-mono text-xs text-[var(--text-secondary)]">
            {[...MARQUEE_TECH_LIST, ...MARQUEE_TECH_LIST].map((tech, idx) => (
              <span key={`${tech}-${idx}`} className="flex items-center gap-8 whitespace-nowrap">
                <span className="transition-colors hover:text-[var(--accent)]">{tech}</span>
                <span aria-hidden="true" className="text-[var(--border-strong)]">
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
