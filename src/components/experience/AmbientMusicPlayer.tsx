import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  ChevronUp,
  ChevronDown,
  ListMusic,
  Link2,
  Music,
  AlertCircle,
} from 'lucide-react';
import { useExperience } from './ExperienceProvider';
import { AudioVisualizer } from './AudioVisualizer';
import type { AmbientTrack } from './audioTracks';

function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/** Original lightweight inline SVG miniature artwork per soundscape track */
const TrackArtwork: React.FC<{ track: AmbientTrack; size?: number }> = ({
  track,
  size = 38,
}) => {
  const accent = track.accentColor;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      className="shrink-0 rounded-lg border border-white/10 shadow-inner"
    >
      <defs>
        <linearGradient id={`art-bg-${track.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D1418" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.32" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="8" fill={`url(#art-bg-${track.id})`} />

      {track.artworkStyle === 'circuit' && (
        <g stroke={accent} strokeWidth="1.2" fill="none" opacity="0.9">
          <path d="M6 26 H14 L18 20 H26 L30 14 H35" />
          <path d="M8 14 H16 L22 28 H34" opacity="0.5" />
          <circle cx="18" cy="20" r="2" fill={accent} />
          <circle cx="30" cy="14" r="1.8" fill={accent} />
        </g>
      )}

      {track.artworkStyle === 'sakura' && (
        <g>
          <circle cx="28" cy="12" r="5" fill="#FDE7F0" opacity="0.85" />
          <path d="M0 32 Q14 23 26 28 T40 26 V40 H0 Z" fill="#2A1C3E" />
          <ellipse cx="14" cy="14" rx="3.2" ry="1.8" transform="rotate(-25 14 14)" fill={accent} />
          <ellipse cx="22" cy="20" rx="2.6" ry="1.4" transform="rotate(20 22 20)" fill={accent} opacity="0.85" />
        </g>
      )}

      {track.artworkStyle === 'forest' && (
        <g>
          <path d="M0 30 L12 20 L22 27 L32 18 L40 26 V40 H0 Z" fill="#0F2A1F" />
          <circle cx="14" cy="14" r="2" fill="#D9F99D" />
          <circle cx="28" cy="12" r="1.5" fill={accent} />
          <circle cx="22" cy="20" r="1.3" fill="#D9F99D" opacity="0.8" />
        </g>
      )}

      {track.artworkStyle === 'maple' && (
        <g>
          <circle cx="20" cy="22" r="7" fill={accent} opacity="0.55" />
          <path d="M0 31 Q12 24 24 29 T40 27 V40 H0 Z" fill="#2A1610" />
          <path d="M12 10 L14 14 L10 14 Z" fill="#FDBA74" />
          <path d="M29 13 L31 17 L27 16 Z" fill={accent} />
        </g>
      )}

      {track.artworkStyle === 'snow' && (
        <g>
          <circle cx="29" cy="11" r="4.5" fill="#E0F2FE" opacity="0.85" />
          <path d="M0 32 L13 22 L24 28 L34 21 L40 27 V40 H0 Z" fill="#1E2F46" />
          <circle cx="10" cy="12" r="1.2" fill="#FFFFFF" />
          <circle cx="19" cy="17" r="1.4" fill="#E0F2FE" />
          <circle cx="25" cy="22" r="1" fill="#FFFFFF" />
        </g>
      )}

      {track.artworkStyle === 'peaks' && (
        <g>
          <circle cx="11" cy="11" r="1" fill="#FFFFFF" />
          <circle cx="20" cy="8" r="1.2" fill="#E0F2FE" />
          <circle cx="31" cy="12" r="1" fill="#FFFFFF" />
          <path d="M0 34 L12 18 L20 26 L29 14 L40 30 V40 H0 Z" fill="#14233C" />
          <path d="M12 18 L15 22 L12 21 L9 22 Z" fill="#E2EEFA" opacity="0.9" />
          <path d="M29 14 L33 20 L29 18.5 L26 20 Z" fill="#E2EEFA" opacity="0.9" />
        </g>
      )}

      {track.artworkStyle === 'rain' && (
        <g stroke={accent} strokeWidth="1.2" strokeLinecap="round" opacity="0.85">
          <line x1="10" y1="8" x2="8" y2="17" />
          <line x1="18" y1="12" x2="16" y2="22" />
          <line x1="26" y1="7" x2="24" y2="16" />
          <line x1="32" y1="15" x2="30" y2="25" />
          <path d="M8 31 Q20 27 32 31" fill="none" strokeWidth="1" opacity="0.6" />
        </g>
      )}
    </svg>
  );
};

export const AmbientMusicPlayer: React.FC = () => {
  const { audio, reducedMotion, activeConfig } = useExperience();
  const [expanded, setExpanded] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const track = audio.currentTrack;
  const accentColor = track.accentColor || activeConfig.palette.accent;

  const renderExpandedCard = () => (
    <motion.div
      key="expanded-player"
      initial={{ opacity: 0, y: 12, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.2 }}
      className="w-full md:w-[316px] overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 shadow-2xl backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2.5 border-b border-[var(--border-subtle)] px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <TrackArtwork track={track} size={40} />
          <div className="min-w-0">
            <div className="truncate font-display text-xs font-semibold text-[var(--text-primary)]">
              {track.title}
            </div>
            <div className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
              {track.category}
            </div>
            <div className="truncate font-mono text-[9px] text-[var(--text-muted)]">
              {track.attribution}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setShowPlaylist((v) => !v)}
            aria-label="Toggle ambient playlist"
            aria-pressed={showPlaylist}
            title="Track list"
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              showPlaylist
                ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                : 'text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <ListMusic className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Minimize music player"
            title="Minimize"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Real-time Web Audio Visualizer */}
      <div className="bg-[var(--bg-secondary)]/55 px-3.5 pt-2.5 pb-2">
        <AudioVisualizer
          analyserRef={audio.analyserRef}
          isPlaying={audio.isPlaying}
          accentColor={accentColor}
          reducedMotion={reducedMotion}
        />

        {/* Progress Bar & Time */}
        <div className="mt-2">
          <input
            type="range"
            min={0}
            max={audio.duration}
            value={audio.currentTime}
            onChange={(e) => audio.seek(Number(e.target.value))}
            aria-label="Seek ambient soundscape timeline"
            className="h-1 w-full cursor-pointer accent-[var(--accent)]"
          />
          <div className="mt-1 flex items-center justify-between font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
            <span>{formatTime(audio.currentTime)}</span>
            <span>{audio.isPlaying ? 'Live Web Audio' : 'Paused'}</span>
            <span>{formatTime(audio.duration)}</span>
          </div>
        </div>
      </div>

      {/* Transport Controls */}
      <div className="px-3.5 py-3 space-y-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={audio.toggleLoop}
            aria-label={audio.loop ? 'Disable loop' : 'Enable loop'}
            aria-pressed={audio.loop}
            title={audio.loop ? 'Looping enabled' : 'Loop disabled'}
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              audio.loop
                ? 'text-[var(--accent)] bg-[var(--accent)]/12'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={audio.prevTrack}
              aria-label="Previous ambient track"
              className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={audio.togglePlay}
              disabled={!audio.audioSupported}
              aria-label={audio.isPlaying ? 'Pause ambient music' : 'Play ambient music'}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[#050807] shadow-md transition-transform hover:scale-105 active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {audio.isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 translate-x-0.5 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={audio.nextTrack}
              aria-label="Next ambient track"
              className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => audio.setSyncWithEnvironment(!audio.syncWithEnvironment)}
            aria-label={
              audio.syncWithEnvironment
                ? 'Disable automatic environment soundtrack sync'
                : 'Sync soundtrack with active environment'
            }
            aria-pressed={audio.syncWithEnvironment}
            title={
              audio.syncWithEnvironment
                ? 'Synced with active environment'
                : 'Manual track selection'
            }
            className={`rounded-lg p-1.5 transition-colors cursor-pointer ${
              audio.syncWithEnvironment
                ? 'text-[var(--accent)] bg-[var(--accent)]/12'
                : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Link2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Volume Row */}
        <div className="flex items-center gap-2.5 border-t border-[var(--border-subtle)] pt-2.5">
          <button
            type="button"
            onClick={audio.toggleMute}
            aria-label={audio.muted ? 'Unmute ambient audio' : 'Mute ambient audio'}
            className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors cursor-pointer"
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
            step={0.02}
            value={audio.muted ? 0 : audio.volume}
            onChange={(e) => audio.setVolume(Number(e.target.value))}
            aria-label="Ambient volume"
            className="h-1 flex-1 cursor-pointer accent-[var(--accent)]"
          />
          <span className="w-8 text-right font-mono text-[10px] tabular-nums text-[var(--text-muted)]">
            {audio.muted ? '0%' : `${Math.round(audio.volume * 100)}%`}
          </span>
        </div>

        {/* Graceful Fallback Error Notice */}
        {(audio.error || !audio.audioSupported) && (
          <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-2 text-[11px] text-amber-300">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              {audio.error || 'Web Audio playback is unavailable in this browser.'}
            </span>
          </div>
        )}
      </div>

      {/* Optional Expandable Track List */}
      <AnimatePresence>
        {showPlaylist && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/70"
          >
            <div className="max-h-44 overflow-y-auto p-2 space-y-1">
              {audio.tracks.map((item) => {
                const isCurrent = item.id === track.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      audio.selectTrack(item.id, true);
                      if (!audio.isPlaying) {
                        audio.play();
                      }
                    }}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[var(--accent)]/14 text-[var(--accent)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2 w-2 shrink-0 rounded-full"
                        style={{ backgroundColor: item.accentColor }}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[11px] font-semibold">
                          {item.title}
                        </div>
                        <div className="truncate font-mono text-[9px] text-[var(--text-muted)]">
                          {item.category}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-[9px] tabular-nums text-[var(--text-muted)] shrink-0">
                      {formatTime(item.durationSeconds)}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <>
      {/* Desktop Floating Bottom-Right Widget (Positioned cleanly left of RC Companion at right-5) */}
      <div className="fixed bottom-5 right-20 z-40 hidden md:block">
        <AnimatePresence mode="wait">
          {expanded ? (
            renderExpandedCard()
          ) : (
            <motion.div
              key="minimized-player"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.16 }}
              className="flex h-[52px] items-center gap-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)]/88 px-2.5 shadow-lg backdrop-blur-md"
            >
              <button
                type="button"
                onClick={audio.togglePlay}
                disabled={!audio.audioSupported}
                aria-label={audio.isPlaying ? 'Pause ambient music' : 'Play ambient music'}
                title={audio.isPlaying ? 'Pause ambient audio' : 'Play ambient audio'}
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  audio.isPlaying
                    ? 'bg-[var(--accent)] text-[#050807]'
                    : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] hover:border hover:border-[var(--accent)]/60 hover:text-[var(--accent)]'
                }`}
              >
                {audio.isPlaying ? (
                  <Pause className="h-3.5 w-3.5 fill-current" />
                ) : (
                  <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setExpanded(true)}
                aria-label="Expand ambient music player"
                className="flex min-w-0 items-center gap-2.5 text-left cursor-pointer"
              >
                <div className="max-w-[118px]">
                  <div className="truncate font-display text-xs font-semibold leading-tight text-[var(--text-primary)]">
                    {track.title}
                  </div>
                  <div className="truncate font-mono text-[9px] text-[var(--text-muted)]">
                    {audio.isPlaying ? 'Ambient On' : 'Audio Off'}
                  </div>
                </div>

                <AudioVisualizer
                  analyserRef={audio.analyserRef}
                  isPlaying={audio.isPlaying}
                  accentColor={accentColor}
                  reducedMotion={reducedMotion}
                  compact
                />

                <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Compact Audio Trigger (Right beside Environment button at bottom-left, zero overlap with RC Companion) */}
      <div
        className="fixed bottom-5 left-[138px] z-40 md:hidden"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-label={expanded ? 'Close ambient music player' : 'Open ambient music player'}
          aria-expanded={expanded}
          className={`inline-flex h-11 items-center gap-1.5 rounded-xl border px-3 text-xs font-semibold shadow-lg backdrop-blur-md transition-colors cursor-pointer ${
            audio.isPlaying
              ? 'border-[var(--accent)]/60 bg-[var(--bg-surface)]/92 text-[var(--accent)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-surface)]/92 text-[var(--text-primary)]'
          }`}
        >
          <Music className="h-3.5 w-3.5" />
          <span className="font-mono text-[11px]">
            {audio.isPlaying ? 'On' : 'Audio'}
          </span>
        </button>
      </div>

      {/* Mobile Expanded Player Sheet */}
      <AnimatePresence>
        {expanded && (
          <div className="fixed inset-x-4 bottom-20 z-50 mx-auto max-w-sm md:hidden">
            {renderExpandedCard()}
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
