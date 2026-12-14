import React from 'react';
import {
  Terminal,
  Flower2,
  Sun,
  Leaf,
  Snowflake,
  Mountain,
  SlidersHorizontal,
  EyeOff,
  Eye,
  Compass,
} from 'lucide-react';
import { useExperience } from './ExperienceProvider';
import type { EnvironmentId } from './environments';

export const ENV_ICONS: Record<
  EnvironmentId,
  React.ComponentType<{ className?: string }>
> = {
  engineer: Terminal,
  haru: Flower2,
  natsu: Sun,
  aki: Leaf,
  fuyu: Snowflake,
  himalayan: Mountain,
};

export const ExperienceDock: React.FC = () => {
  const {
    environments,
    effectiveEnvironment,
    focusMode,
    switcherOpen,
    setEnvironment,
    toggleFocusMode,
    setSwitcherOpen,
    toggleSettingsOpen,
  } = useExperience();

  return (
    <>
      {/* Desktop Vertical Compact Glassmorphism Control Dock (Right Edge) */}
      <aside
        aria-label="Ambient environment switcher"
        className="fixed right-3.5 top-1/2 z-40 hidden -translate-y-1/2 md:flex flex-col items-center gap-1 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 p-1.5 shadow-lg backdrop-blur-md"
      >
        {environments.map((env) => {
          const Icon = ENV_ICONS[env.id];
          const isActive = !focusMode && effectiveEnvironment === env.id;
          return (
            <div key={env.id} className="group relative flex items-center">
              <button
                type="button"
                onClick={() => setEnvironment(env.id)}
                aria-label={`Switch to ${env.name} environment`}
                aria-pressed={isActive}
                className={`relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                  isActive
                    ? 'bg-[var(--accent)]/18 text-[var(--accent)] ring-1 ring-[var(--accent)]/60'
                    : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -left-1.5 h-3.5 w-0.5 rounded-full bg-[var(--accent)]"
                  />
                )}
              </button>

              {/* Accessible Hover / Focus Tooltip */}
              <div
                role="tooltip"
                className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-right opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                <div className="font-display text-xs font-semibold text-[var(--text-primary)]">
                  {env.name}
                </div>
                <div className="font-mono text-[10px] text-[var(--text-muted)]">
                  {env.subtitle}
                </div>
              </div>
            </div>
          );
        })}

        <div className="my-1 h-px w-5 bg-[var(--border-subtle)]" />

        {/* Expand Full Switcher Panel */}
        <div className="group relative flex items-center">
          <button
            type="button"
            onClick={() => setSwitcherOpen(!switcherOpen)}
            aria-label="Open environment gallery"
            aria-expanded={switcherOpen}
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              switcherOpen
                ? 'bg-[var(--accent)]/18 text-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Compass className="h-4 w-4" />
          </button>
          <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Explore Environments
          </span>
        </div>

        {/* Focus Mode Toggle */}
        <div className="group relative flex items-center">
          <button
            type="button"
            onClick={toggleFocusMode}
            aria-label={focusMode ? 'Disable focus mode' : 'Enable focus mode'}
            aria-pressed={focusMode}
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              focusMode
                ? 'bg-[var(--accent)]/18 text-[var(--accent)] ring-1 ring-[var(--accent)]/50'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {focusMode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            {focusMode ? 'Exit Focus Mode' : 'Focus Mode'}
          </span>
        </div>

        {/* Experience Settings (Alt+E) */}
        <div className="group relative flex items-center">
          <button
            type="button"
            onClick={toggleSettingsOpen}
            aria-label="Open experience settings (Alt+E)"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>
          <span className="pointer-events-none absolute right-12 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] text-[var(--text-primary)] opacity-0 shadow-md transition-opacity group-hover:opacity-100">
            Experience Settings (Alt+E)
          </span>
        </div>
      </aside>

      {/* Mobile Compact Floating Launcher (Bottom-Left, zero overlap with RC Companion on Bottom-Right) */}
      <div
        className="fixed bottom-5 left-4 z-40 flex items-center gap-2 md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <button
          type="button"
          onClick={() => setSwitcherOpen(true)}
          aria-label="Open environments and ambience panel"
          className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/92 px-3.5 text-xs font-semibold text-[var(--text-primary)] shadow-lg backdrop-blur-md cursor-pointer"
        >
          {React.createElement(ENV_ICONS[effectiveEnvironment], {
            className: 'h-4 w-4 text-[var(--accent)]',
          })}
          <span className="font-mono text-[11px]">
            {focusMode ? 'Focus' : environments.find((e) => e.id === effectiveEnvironment)?.shortName}
          </span>
        </button>
      </div>
    </>
  );
};
