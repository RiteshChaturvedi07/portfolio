import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Search,
  CornerDownLeft,
  Compass,
  FolderGit2,
  Cpu,
  Award,
  Sun,
  Moon,
  FileDown,
  Sparkles,
  Music,
  Eye,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES } from '../../data/skills';
import { CERTIFICATES } from '../../data/certificates';
import { PROFILE } from '../../data/profile';
import type { Theme } from '../../hooks/usePortfolioHooks';
import { useExperience } from '../experience/ExperienceProvider';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Experience' | 'Projects' | 'Skills' | 'Certificates' | 'Actions';
  label: string;
  meta: string;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenCertificate: (certId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenProject,
  onOpenCertificate,
}) => {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const {
    environments,
    effectiveEnvironment,
    particlesEnabled,
    focusMode,
    audio,
    setEnvironment,
    toggleParticles,
    toggleFocusMode,
    setSettingsOpen,
    resetPreferences,
  } = useExperience();

  const scrollTo = (id: string) => {
    onClose();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const allCommands = useMemo<CommandItem[]>(() => {
    const navs: CommandItem[] = [
      { id: 'nav-home', group: 'Navigation', label: 'Home & Hero', meta: 'Top', onSelect: () => scrollTo('home') },
      { id: 'nav-about', group: 'Navigation', label: 'About Ritesh', meta: 'Section 01', onSelect: () => scrollTo('about') },
      { id: 'nav-journey', group: 'Navigation', label: 'Engineering Timeline (14 Chapters)', meta: 'Section 02', onSelect: () => scrollTo('journey') },
      { id: 'nav-edu', group: 'Navigation', label: 'Education (B.Tech & Diploma)', meta: 'Section 03', onSelect: () => scrollTo('education') },
      { id: 'nav-skills', group: 'Navigation', label: 'Stack & Systems Explorer', meta: 'Section 04', onSelect: () => scrollTo('skills') },
      { id: 'nav-exp', group: 'Navigation', label: 'Experience & Freelance', meta: 'Section 05', onSelect: () => scrollTo('experience') },
      { id: 'nav-rvc', group: 'Navigation', label: 'Flagship: RVC Multi-Tenant SaaS', meta: 'Interactive Demo', onSelect: () => scrollTo('flagship-rvc') },
      { id: 'nav-aero', group: 'Navigation', label: 'Flagship: AeroPulse SIH 2024', meta: 'Telemetry Console', onSelect: () => scrollTo('flagship-aeropulse') },
      { id: 'nav-proj', group: 'Navigation', label: 'Featured Projects 3D Carousel', meta: 'Section 06', onSelect: () => scrollTo('projects') },
      { id: 'nav-arch', group: 'Navigation', label: 'Complete 12-Project Archive', meta: 'Section 07', onSelect: () => scrollTo('archive') },
      { id: 'nav-ach', group: 'Navigation', label: 'Achievements & Certificates', meta: 'Section 08', onSelect: () => scrollTo('achievements') },
      { id: 'nav-contact', group: 'Navigation', label: 'Contact & Holographic Globe', meta: 'Section 13', onSelect: () => scrollTo('contact') },
    ];

    const experienceCmds: CommandItem[] = [
      ...environments.map((env) => ({
        id: `exp-env-${env.id}`,
        group: 'Experience' as const,
        label:
          env.id === 'engineer'
            ? 'Switch to Engineer Mode'
            : `Enter ${env.name}`,
        meta:
          !focusMode && effectiveEnvironment === env.id
            ? `${env.subtitle} · Active`
            : env.subtitle,
        onSelect: () => {
          setEnvironment(env.id);
          onClose();
        },
      })),
      {
        id: 'exp-particles',
        group: 'Experience',
        label: particlesEnabled ? 'Disable Ambient Particles' : 'Enable Ambient Particles',
        meta: 'Atmospheric Canvas Layer',
        onSelect: () => {
          toggleParticles();
          onClose();
        },
      },
      {
        id: 'exp-music',
        group: 'Experience',
        label: audio.isPlaying ? 'Pause Ambient Music' : 'Play Ambient Music',
        meta: `${audio.currentTrack.title} · Web Audio`,
        onSelect: () => {
          audio.togglePlay();
          onClose();
        },
      },
      {
        id: 'exp-focus',
        group: 'Experience',
        label: focusMode ? 'Exit Focus Mode' : 'Enable Focus Mode',
        meta: 'Distraction-free recruiter view',
        onSelect: () => {
          toggleFocusMode();
          onClose();
        },
      },
      {
        id: 'exp-settings',
        group: 'Experience',
        label: 'Open Experience Settings',
        meta: 'Shortcut: Alt+E',
        onSelect: () => {
          onClose();
          setSettingsOpen(true);
        },
      },
      {
        id: 'exp-reset',
        group: 'Experience',
        label: 'Reset Experience Preferences',
        meta: 'Restore Engineer default & silence audio',
        onSelect: () => {
          resetPreferences();
          onClose();
        },
      },
    ];

    const actions: CommandItem[] = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        meta: 'Theme Preference',
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Download Resume PDF',
        meta: 'Ritesh_Chaturvedi_Resume.pdf',
        onSelect: () => {
          const link = document.createElement('a');
          link.href = PROFILE.contact.resumePath;
          link.download = 'Ritesh_Chaturvedi_Resume.pdf';
          link.click();
          onClose();
        },
      },
    ];

    const projectCmds: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: p.title,
      meta: `${p.year} · ${p.ownership}`,
      onSelect: () => {
        onClose();
        onOpenProject(p.id);
      },
    }));

    const skillCmds: CommandItem[] = SKILL_CATEGORIES.map((s) => ({
      id: `skill-${s.id}`,
      group: 'Skills',
      label: s.name,
      meta: s.skills.slice(0, 3).map((k) => k.name).join(', '),
      onSelect: () => scrollTo('skills'),
    }));

    const certCmds: CommandItem[] = CERTIFICATES.filter((c) => !c.isEarlyCreative).map((c) => ({
      id: `cert-${c.id}`,
      group: 'Certificates',
      label: c.title,
      meta: c.date,
      onSelect: () => {
        onClose();
        onOpenCertificate(c.id);
      },
    }));

    return [...actions, ...experienceCmds, ...navs, ...projectCmds, ...skillCmds, ...certCmds];
  }, [
    theme,
    environments,
    effectiveEnvironment,
    particlesEnabled,
    focusMode,
    audio,
    setEnvironment,
    toggleParticles,
    toggleFocusMode,
    setSettingsOpen,
    resetPreferences,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCommands.slice(0, 14);
    return allCommands
      .filter(
        (c) =>
          c.label.toLowerCase().includes(q) ||
          c.meta.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [query, allCommands]);

  useEffect(() => {
    setCursor(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCursor((c) => (c + 1) % Math.max(1, filtered.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCursor((c) => (c - 1 + Math.max(1, filtered.length)) % Math.max(1, filtered.length));
      } else if (e.key === 'Enter' && filtered[cursor]) {
        e.preventDefault();
        filtered[cursor].onSelect();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, cursor, onClose]);

  const groupIcon = (group: CommandItem['group'], id: string) => {
    if (id === 'act-theme') return theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />;
    if (id === 'act-resume') return <FileDown className="h-3.5 w-3.5" />;
    if (id === 'exp-music') return <Music className="h-3.5 w-3.5" />;
    if (id === 'exp-focus') return <Eye className="h-3.5 w-3.5" />;
    if (id === 'exp-settings') return <SlidersHorizontal className="h-3.5 w-3.5" />;
    if (id === 'exp-reset') return <RotateCcw className="h-3.5 w-3.5" />;
    if (group === 'Experience') return <Sparkles className="h-3.5 w-3.5" />;
    if (group === 'Projects') return <FolderGit2 className="h-3.5 w-3.5" />;
    if (group === 'Skills') return <Cpu className="h-3.5 w-3.5" />;
    if (group === 'Certificates') return <Award className="h-3.5 w-3.5" />;
    return <Compass className="h-3.5 w-3.5" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--accent)]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, environments (Haru, Himalayan), music, or actions..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.map((item, idx) => {
                const active = idx === cursor;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setCursor(idx)}
                    onClick={item.onSelect}
                    className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--accent)]/12 text-[var(--accent)]'
                        : 'text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className={active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}>
                        {groupIcon(item.group, item.id)}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold">{item.label}</div>
                        <div className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                          {item.group} · {item.meta}
                        </div>
                      </div>
                    </div>
                    {active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="py-10 text-center font-mono text-xs text-[var(--text-muted)]">
                  No matching commands for “{query}”.
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-4 py-2 font-mono text-[10px] text-[var(--text-muted)]">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>Ctrl+K / ⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
