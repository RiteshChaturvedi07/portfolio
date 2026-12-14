import React from 'react';
import { EyeOff } from 'lucide-react';
import { useExperience } from './ExperienceProvider';

/**
 * Quiet, unobtrusive Focus Mode indicator bar when Focus Mode is active,
 * allowing one-click return to ambient environments.
 */
export const FocusModeBanner: React.FC = () => {
  const { focusMode, setFocusMode } = useExperience();

  if (!focusMode) return null;

  return (
    <div className="fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-center gap-2.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 px-3.5 py-2 font-mono text-[11px] text-[var(--text-secondary)] shadow-lg backdrop-blur-md sm:flex">
      <EyeOff className="h-3.5 w-3.5 text-[var(--accent)]" />
      <span>Focus Mode active</span>
      <span aria-hidden="true" className="text-[var(--border-strong)]">
        ·
      </span>
      <button
        type="button"
        onClick={() => setFocusMode(false)}
        className="font-semibold text-[var(--accent)] hover:underline cursor-pointer"
      >
        Restore Ambience
      </button>
    </div>
  );
};
