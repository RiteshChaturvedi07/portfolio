import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  ENVIRONMENT_MAP,
  ENVIRONMENTS,
  type EnvironmentConfig,
  type EnvironmentId,
  type ParticleIntensity,
} from './environments';
import { useAmbientAudio, type AmbientAudioController } from '../../hooks/useAmbientAudio';
import { usePrefersReducedMotion } from '../../hooks/usePortfolioHooks';

const EXP_STORAGE_KEY = 'rc-experience-prefs-v1';

interface StoredExperiencePrefs {
  environment: EnvironmentId;
  particlesEnabled: boolean;
  particleIntensity: ParticleIntensity;
  parallaxEnabled: boolean;
  focusMode: boolean;
  reducedMotionOverride: boolean | null;
}

const DEFAULT_PREFS: StoredExperiencePrefs = {
  environment: 'engineer',
  particlesEnabled: true,
  particleIntensity: 'medium',
  parallaxEnabled: true,
  focusMode: false,
  reducedMotionOverride: null,
};

function loadPrefs(): StoredExperiencePrefs {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(EXP_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StoredExperiencePrefs>;
    const validEnv =
      parsed.environment && parsed.environment in ENVIRONMENT_MAP
        ? parsed.environment
        : 'engineer';
    const validIntensity: ParticleIntensity =
      parsed.particleIntensity === 'low' ||
      parsed.particleIntensity === 'medium' ||
      parsed.particleIntensity === 'high'
        ? parsed.particleIntensity
        : 'medium';
    return {
      environment: validEnv,
      particlesEnabled:
        parsed.particlesEnabled !== undefined ? Boolean(parsed.particlesEnabled) : true,
      particleIntensity: validIntensity,
      parallaxEnabled:
        parsed.parallaxEnabled !== undefined ? Boolean(parsed.parallaxEnabled) : true,
      focusMode: Boolean(parsed.focusMode),
      reducedMotionOverride:
        typeof parsed.reducedMotionOverride === 'boolean'
          ? parsed.reducedMotionOverride
          : null,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export interface ExperienceContextValue {
  environment: EnvironmentId;
  effectiveEnvironment: EnvironmentId;
  activeConfig: EnvironmentConfig;
  environments: EnvironmentConfig[];
  particlesEnabled: boolean;
  particleIntensity: ParticleIntensity;
  parallaxEnabled: boolean;
  focusMode: boolean;
  reducedMotion: boolean;
  reducedMotionOverride: boolean | null;
  settingsOpen: boolean;
  switcherOpen: boolean;
  audio: AmbientAudioController;
  setEnvironment: (env: EnvironmentId) => void;
  setParticlesEnabled: (enabled: boolean) => void;
  toggleParticles: () => void;
  setParticleIntensity: (intensity: ParticleIntensity) => void;
  setParallaxEnabled: (enabled: boolean) => void;
  setFocusMode: (enabled: boolean) => void;
  toggleFocusMode: () => void;
  setReducedMotionOverride: (value: boolean | null) => void;
  setSettingsOpen: (open: boolean) => void;
  toggleSettingsOpen: () => void;
  setSwitcherOpen: (open: boolean) => void;
  resetPreferences: () => void;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export const ExperienceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const systemReducedMotion = usePrefersReducedMotion();
  const [prefs, setPrefs] = useState<StoredExperiencePrefs>(loadPrefs);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const audio = useAmbientAudio();

  const reducedMotion =
    prefs.reducedMotionOverride !== null
      ? prefs.reducedMotionOverride
      : systemReducedMotion;

  const effectiveEnvironment: EnvironmentId = prefs.focusMode ? 'engineer' : prefs.environment;
  const activeConfig = ENVIRONMENT_MAP[effectiveEnvironment];

  // Persist preferences
  useEffect(() => {
    try {
      window.localStorage.setItem(EXP_STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage errors
    }
  }, [prefs]);

  // Apply adaptive environment tokens via data attributes on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-env', effectiveEnvironment);
    root.setAttribute('data-focus-mode', prefs.focusMode ? 'true' : 'false');
    root.setAttribute('data-reduced-motion', reducedMotion ? 'true' : 'false');
  }, [effectiveEnvironment, prefs.focusMode, reducedMotion]);

  // Keyboard shortcut: Alt+E toggles Experience Settings panel without conflicting with Ctrl+K
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setSettingsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const setEnvironment = useCallback(
    (env: EnvironmentId) => {
      setPrefs((prev) => ({
        ...prev,
        environment: env,
        focusMode: false,
      }));
      if (audio.syncWithEnvironment) {
        const targetTrackId = ENVIRONMENT_MAP[env].defaultTrackId;
        audio.selectTrack(targetTrackId, true);
      }
    },
    [audio]
  );

  const setParticlesEnabled = useCallback((enabled: boolean) => {
    setPrefs((prev) => ({ ...prev, particlesEnabled: enabled }));
  }, []);

  const toggleParticles = useCallback(() => {
    setPrefs((prev) => ({ ...prev, particlesEnabled: !prev.particlesEnabled }));
  }, []);

  const setParticleIntensity = useCallback((intensity: ParticleIntensity) => {
    setPrefs((prev) => ({ ...prev, particleIntensity: intensity }));
  }, []);

  const setParallaxEnabled = useCallback((enabled: boolean) => {
    setPrefs((prev) => ({ ...prev, parallaxEnabled: enabled }));
  }, []);

  const setFocusMode = useCallback((enabled: boolean) => {
    setPrefs((prev) => ({ ...prev, focusMode: enabled }));
  }, []);

  const toggleFocusMode = useCallback(() => {
    setPrefs((prev) => ({ ...prev, focusMode: !prev.focusMode }));
  }, []);

  const setReducedMotionOverride = useCallback((value: boolean | null) => {
    setPrefs((prev) => ({ ...prev, reducedMotionOverride: value }));
  }, []);

  const toggleSettingsOpen = useCallback(() => {
    setSettingsOpen((prev) => !prev);
  }, []);

  const resetPreferences = useCallback(() => {
    setPrefs(DEFAULT_PREFS);
    audio.resetAudioPrefs();
  }, [audio]);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      environment: prefs.environment,
      effectiveEnvironment,
      activeConfig,
      environments: ENVIRONMENTS,
      particlesEnabled: prefs.particlesEnabled,
      particleIntensity: prefs.particleIntensity,
      parallaxEnabled: prefs.parallaxEnabled,
      focusMode: prefs.focusMode,
      reducedMotion,
      reducedMotionOverride: prefs.reducedMotionOverride,
      settingsOpen,
      switcherOpen,
      audio,
      setEnvironment,
      setParticlesEnabled,
      toggleParticles,
      setParticleIntensity,
      setParallaxEnabled,
      setFocusMode,
      toggleFocusMode,
      setReducedMotionOverride,
      setSettingsOpen,
      toggleSettingsOpen,
      setSwitcherOpen,
      resetPreferences,
    }),
    [
      prefs,
      effectiveEnvironment,
      activeConfig,
      reducedMotion,
      settingsOpen,
      switcherOpen,
      audio,
      setEnvironment,
      setParticlesEnabled,
      toggleParticles,
      setParticleIntensity,
      setParallaxEnabled,
      setFocusMode,
      toggleFocusMode,
      setReducedMotionOverride,
      toggleSettingsOpen,
      resetPreferences,
    ]
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
};

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider');
  }
  return ctx;
}
