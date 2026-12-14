import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, RotateCcw, SlidersHorizontal, Check, Play, Pause } from 'lucide-react';
import { useExperience } from './ExperienceProvider';
import { ENV_ICONS } from './ExperienceDock';

export const EnvironmentSwitcher: React.FC = () => {
  const {
    environments,
    effectiveEnvironment,
    activeConfig,
    focusMode,
    switcherOpen,
    audio,
    setEnvironment,
    setSwitcherOpen,
    setSettingsOpen,
    toggleFocusMode,
    resetPreferences,
  } = useExperience();

  useEffect(() => {
    if (!switcherOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSwitcherOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [switcherOpen, setSwitcherOpen]);

  return (
    <AnimatePresence>
      {switcherOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSwitcherOpen(false)}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 backdrop-blur-xs md:items-center md:justify-end md:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Choose portfolio environment"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-2xl md:mr-14 md:max-w-md md:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="font-mono text-[11px] text-[var(--accent)]">
                  Ambient Experience Engine
                </div>
                <h2 className="mt-0.5 font-display text-lg font-bold text-[var(--text-primary)]">
                  Select Atmosphere
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSwitcherOpen(false)}
                aria-label="Close environment selector"
                className="rounded-md border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Active signature microcopy (e.g., Himalayan Escape) */}
            {!focusMode && activeConfig.microcopy && (
              <div className="mt-4 rounded-lg border border-[var(--accent)]/35 bg-[var(--bg-primary)]/80 px-3.5 py-2.5 text-xs italic text-[var(--text-secondary)]">
                “{activeConfig.microcopy}”
              </div>
            )}

            {/* Environment Cards with Visual Preview Swatches */}
            <div className="mt-4 space-y-2.5">
              {environments.map((env) => {
                const Icon = ENV_ICONS[env.id];
                const isSelected = !focusMode && effectiveEnvironment === env.id;
                return (
                  <button
                    key={env.id}
                    type="button"
                    onClick={() => setEnvironment(env.id)}
                    className={`flex w-full items-center gap-3.5 rounded-xl border p-3 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--bg-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)]/45 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {/* Visual Landscape Swatch */}
                    <div
                      className="relative flex h-12 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10"
                      style={{ background: env.palette.previewGradient }}
                    >
                      <Icon className="h-4 w-4 text-white drop-shadow" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                            {env.name}
                          </span>
                          {env.nativeLabel && (
                            <span className="font-mono text-[10px] text-[var(--text-muted)]">
                              {env.nativeLabel}
                            </span>
                          )}
                        </div>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                        )}
                      </div>
                      <p className="mt-0.5 line-clamp-2 text-xs text-[var(--text-secondary)]">
                        {env.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Mobile Audio Bar inside bottom sheet */}
            <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 md:hidden">
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-[var(--accent)]">
                  Ambient Soundscape
                </div>
                <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                  {audio.currentTrack.title} · {audio.currentTrack.category}
                </div>
              </div>
              <button
                type="button"
                onClick={audio.togglePlay}
                aria-label={audio.isPlaying ? 'Pause ambient audio' : 'Play ambient audio'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[#050807] cursor-pointer"
              >
                {audio.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              </button>
            </div>

            {/* Footer Controls */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleFocusMode}
                  className={`rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                    focusMode
                      ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)] font-semibold'
                      : 'border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {focusMode ? 'Focus Mode: On' : 'Focus Mode'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSwitcherOpen(false);
                    setSettingsOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-subtle)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  <span>Settings</span>
                </button>
              </div>

              <button
                type="button"
                onClick={resetPreferences}
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Default</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
