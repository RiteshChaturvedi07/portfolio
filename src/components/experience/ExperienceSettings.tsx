import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useExperience } from './ExperienceProvider';
import type { ParticleIntensity } from './environments';

export const ExperienceSettings: React.FC = () => {
  const {
    environments,
    effectiveEnvironment,
    particlesEnabled,
    particleIntensity,
    parallaxEnabled,
    focusMode,
    reducedMotion,
    settingsOpen,
    audio,
    setEnvironment,
    setParticlesEnabled,
    setParticleIntensity,
    setParallaxEnabled,
    setFocusMode,
    setReducedMotionOverride,
    setSettingsOpen,
    resetPreferences,
  } = useExperience();

  useEffect(() => {
    if (!settingsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSettingsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [settingsOpen, setSettingsOpen]);

  return (
    <AnimatePresence>
      {settingsOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSettingsOpen(false)}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="exp-settings-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="font-mono text-[11px] text-[var(--accent)]">
                  Experience Controls · Alt+E
                </div>
                <h2
                  id="exp-settings-title"
                  className="mt-0.5 font-display text-xl font-bold text-[var(--text-primary)]"
                >
                  Interactive Experience Settings
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                aria-label="Close settings"
                className="rounded-md border border-[var(--border-subtle)] p-1.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-6 text-sm">
              {/* 1. Environment Selection */}
              <div>
                <div className="font-mono text-xs text-[var(--text-muted)]">Environment Mode</div>
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {environments.map((env) => {
                    const active = !focusMode && effectiveEnvironment === env.id;
                    return (
                      <button
                        key={env.id}
                        type="button"
                        onClick={() => setEnvironment(env.id)}
                        className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--accent)] font-semibold'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span
                          className="h-3 w-3 shrink-0 rounded-full border border-white/20"
                          style={{ background: env.palette.previewGradient }}
                        />
                        <span className="truncate">{env.shortName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Focus Mode */}
              <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
                <div>
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Focus Mode
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                    Disables seasonal landscapes and particles for a distraction-free recruiter view.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={focusMode}
                  onClick={() => setFocusMode(!focusMode)}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                    focusMode ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className={`block h-4 w-4 translate-y-1 rounded-full bg-[#050807] transition-transform ${
                      focusMode ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* 3. Ambient Particles & Intensity */}
              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Ambient Particles</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Sakura petals, fireflies, maple leaves, snow, and stars
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={particlesEnabled}
                    onClick={() => setParticlesEnabled(!particlesEnabled)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      particlesEnabled ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 translate-y-1 rounded-full bg-[#050807] transition-transform ${
                        particlesEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                {particlesEnabled && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      Particle Intensity
                    </span>
                    <div className="flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
                      {(['low', 'medium', 'high'] as ParticleIntensity[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setParticleIntensity(lvl)}
                          className={`rounded-md px-3 py-1 font-mono text-[11px] capitalize transition-colors cursor-pointer ${
                            particleIntensity === lvl
                              ? 'bg-[var(--accent)] text-[#050807] font-semibold'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Parallax & Reduced Motion */}
              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Depth Parallax</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Subtle scroll and pointer depth on background ridges
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={parallaxEnabled}
                    onClick={() => setParallaxEnabled(!parallaxEnabled)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      parallaxEnabled ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 translate-y-1 rounded-full bg-[#050807] transition-transform ${
                        parallaxEnabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">Reduced Motion</div>
                    <div className="text-xs text-[var(--text-muted)]">
                      Pause continuous animations and parallax drift
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reducedMotion}
                    onClick={() => setReducedMotionOverride(!reducedMotion)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      reducedMotion ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 translate-y-1 rounded-full bg-[#050807] transition-transform ${
                        reducedMotion ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* 5. Ambient Audio Controls */}
              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-[var(--text-primary)]">
                      Ambient Soundscape
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">
                      {audio.currentTrack.title} · Off by default
                    </div>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={audio.isPlaying}
                    onClick={audio.togglePlay}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors cursor-pointer ${
                      audio.isPlaying ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`block h-4 w-4 translate-y-1 rounded-full bg-[#050807] transition-transform ${
                        audio.isPlaying ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={audio.toggleMute}
                    aria-label={audio.muted ? 'Unmute audio' : 'Mute audio'}
                    className="text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    {audio.muted || audio.volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={audio.muted ? 0 : audio.volume}
                    onChange={(e) => audio.setVolume(Number(e.target.value))}
                    aria-label="Ambient audio volume"
                    className="h-1.5 flex-1 accent-[var(--accent)] cursor-pointer"
                  />
                  <span className="w-10 text-right font-mono text-xs tabular-nums text-[var(--text-muted)]">
                    {Math.round((audio.muted ? 0 : audio.volume) * 100)}%
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-[var(--text-muted)]">
                    Match soundtrack when switching environments
                  </span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={audio.syncWithEnvironment}
                    onClick={() => audio.setSyncWithEnvironment(!audio.syncWithEnvironment)}
                    className={`relative h-5 w-9 shrink-0 rounded-full transition-colors cursor-pointer ${
                      audio.syncWithEnvironment ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                    }`}
                  >
                    <span
                      className={`block h-3.5 w-3.5 translate-y-0.5 rounded-full bg-[#050807] transition-transform ${
                        audio.syncWithEnvironment ? 'translate-x-4.5' : 'translate-x-0.5'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Reset */}
            <div className="mt-6 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={resetPreferences}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Preferences</span>
              </button>
              <button
                type="button"
                onClick={() => setSettingsOpen(false)}
                className="rounded-md bg-[var(--accent)] px-4 py-2 font-mono text-xs font-semibold text-[#050807] cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
