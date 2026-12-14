import { useCallback, useEffect, useRef, useState } from 'react';
import { AMBIENT_TRACKS, type AmbientTrack } from '../components/experience/audioTracks';

const AUDIO_PREFS_KEY = 'rc-experience-audio-v1';

interface StoredAudioPrefs {
  trackId: string;
  volume: number;
  muted: boolean;
  loop: boolean;
  syncWithEnvironment: boolean;
}

function loadAudioPrefs(): StoredAudioPrefs {
  if (typeof window === 'undefined') {
    return {
      trackId: AMBIENT_TRACKS[0].id,
      volume: 0.45,
      muted: false,
      loop: true,
      syncWithEnvironment: true,
    };
  }
  try {
    const raw = window.localStorage.getItem(AUDIO_PREFS_KEY);
    if (!raw) throw new Error('empty');
    const parsed = JSON.parse(raw) as Partial<StoredAudioPrefs>;
    return {
      trackId:
        AMBIENT_TRACKS.some((t) => t.id === parsed.trackId) && parsed.trackId
          ? parsed.trackId
          : AMBIENT_TRACKS[0].id,
      volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : 0.45,
      muted: Boolean(parsed.muted),
      loop: parsed.loop !== undefined ? Boolean(parsed.loop) : true,
      syncWithEnvironment:
        parsed.syncWithEnvironment !== undefined ? Boolean(parsed.syncWithEnvironment) : true,
    };
  } catch {
    return {
      trackId: AMBIENT_TRACKS[0].id,
      volume: 0.45,
      muted: false,
      loop: true,
      syncWithEnvironment: true,
    };
  }
}

export interface AmbientAudioController {
  tracks: AmbientTrack[];
  currentTrack: AmbientTrack;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  loop: boolean;
  syncWithEnvironment: boolean;
  audioSupported: boolean;
  error: string | null;
  analyserRef: React.RefObject<AnalyserNode | null>;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  selectTrack: (trackId: string, autoPlayIfActive?: boolean) => void;
  seek: (seconds: number) => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleLoop: () => void;
  setSyncWithEnvironment: (enabled: boolean) => void;
  resetAudioPrefs: () => void;
}

/**
 * Original procedural Web Audio API soundscape engine.
 * - Strictly OFF by default (zero autoplay).
 * - Generates soothing pentatonic plucks, warm harmonic pads, and soft filtered rain/wind.
 * - Routes real audio output through an AnalyserNode for genuine frequency visualization.
 */
export function useAmbientAudio(): AmbientAudioController {
  const initial = loadAudioPrefs();
  const [trackId, setTrackId] = useState<string>(initial.trackId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(initial.volume);
  const [muted, setMuted] = useState(initial.muted);
  const [loop, setLoop] = useState(initial.loop);
  const [syncWithEnvironment, setSyncWithEnvironment] = useState(initial.syncWithEnvironment);
  const [error, setError] = useState<string | null>(null);

  const audioSupported =
    typeof window !== 'undefined' &&
    Boolean(
      window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    );

  const currentTrack =
    AMBIENT_TRACKS.find((t) => t.id === trackId) || AMBIENT_TRACKS[0];

  const ctxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const activeNodesRef = useRef<AudioNode[]>([]);
  const schedulerRef = useRef<number | null>(null);
  const clockRef = useRef<number | null>(null);
  const stepRef = useRef(0);

  // Persist user preferences locally (never persists autoplay state)
  useEffect(() => {
    try {
      const payload: StoredAudioPrefs = {
        trackId,
        volume,
        muted,
        loop,
        syncWithEnvironment,
      };
      window.localStorage.setItem(AUDIO_PREFS_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }
  }, [trackId, volume, muted, loop, syncWithEnvironment]);

  const stopSoundscapeNodes = useCallback(() => {
    if (schedulerRef.current !== null) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }
    if (clockRef.current !== null) {
      window.clearInterval(clockRef.current);
      clockRef.current = null;
    }
    activeNodesRef.current.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Already stopped
      }
    });
    activeNodesRef.current = [];
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (!audioSupported) {
      setError('Web Audio API is not supported in this browser.');
      return null;
    }
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.82;

      master.gain.value = muted ? 0 : volume;
      master.connect(analyser);
      analyser.connect(ctx.destination);

      ctxRef.current = ctx;
      masterGainRef.current = master;
      analyserRef.current = analyser;
    }
    if (ctxRef.current.state === 'suspended') {
      ctxRef.current.resume().catch(() => {
        setError('Audio playback could not start. Click play again to enable.');
      });
    }
    return ctxRef.current;
  }, [audioSupported, muted, volume]);

  const startTrackSynth = useCallback(
    (track: AmbientTrack) => {
      stopSoundscapeNodes();
      const ctx = ensureAudioContext();
      const master = masterGainRef.current;
      if (!ctx || !master) return;

      setError(null);
      const created: AudioNode[] = [];

      // 1. Warm atmospheric pad oscillators with slow breathing LFO
      const padFilter = ctx.createBiquadFilter();
      padFilter.type = 'lowpass';
      padFilter.frequency.value = track.preset === 'winter-atmosphere' ? 1100 : 720;
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.001, ctx.currentTime);
      padGain.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 1.4);

      padFilter.connect(padGain);
      padGain.connect(master);
      created.push(padFilter, padGain);

      // Gentle filter breath LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 220;
      lfo.connect(lfoGain);
      lfoGain.connect(padFilter.frequency);
      lfo.start();
      created.push(lfo, lfoGain);

      track.padChord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (idx - 1.5) * 4;
        const voiceGain = ctx.createGain();
        voiceGain.gain.value = 0.24 / track.padChord.length;
        osc.connect(voiceGain);
        voiceGain.connect(padFilter);
        osc.start();
        created.push(osc, voiceGain);
      });

      // 2. Soft filtered ambient pink noise (rain / mountain wind / forest breeze)
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.015) * 0.6;
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = track.preset === 'himalayan-wind' ? 'bandpass' : 'lowpass';
      noiseFilter.frequency.value = track.noiseFilterHz;
      noiseFilter.Q.value = track.preset === 'himalayan-wind' ? 1.8 : 0.7;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = track.noiseLevel;

      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(master);
      noiseSource.start();
      created.push(noiseSource, noiseFilter, noiseGain);

      activeNodesRef.current = created;

      // 3. Melodic pentatonic chime / koto / soft electric-piano note scheduler
      const beatMs = Math.round((60 / track.bpm) * 1000 * 1.5);
      const triggerNote = () => {
        if (!ctxRef.current || !masterGainRef.current) return;
        const now = ctxRef.current.currentTime;
        const scale = track.scale;
        // Deterministic-feeling peaceful melodic contour with subtle variation
        const pattern = [0, 2, 4, 3, 5, 2, 1, 4];
        const idx =
          (pattern[stepRef.current % pattern.length] +
            (Math.random() > 0.72 ? 1 : 0)) %
          scale.length;
        stepRef.current += 1;

        const freq = scale[idx];
        const osc = ctxRef.current.createOscillator();
        const env = ctxRef.current.createGain();
        const noteFilter = ctxRef.current.createBiquadFilter();

        osc.type =
          track.preset === 'japanese-spring' || track.preset === 'summer-forest'
            ? 'triangle'
            : 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteFilter.type = 'lowpass';
        noteFilter.frequency.setValueAtTime(
          track.preset === 'winter-atmosphere' ? 2600 : 1750,
          now
        );

        const attack = track.preset === 'japanese-spring' ? 0.025 : 0.08;
        const release = track.preset === 'himalayan-wind' ? 3.2 : 2.1;

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.085, now + attack);
        env.gain.exponentialRampToValueAtTime(0.0001, now + release);

        osc.connect(noteFilter);
        noteFilter.connect(env);
        env.connect(masterGainRef.current);

        osc.start(now);
        osc.stop(now + release + 0.05);
      };

      triggerNote();
      schedulerRef.current = window.setInterval(triggerNote, beatMs);

      // 4. Playback clock
      clockRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 1;
          if (next >= track.durationSeconds) {
            return 0;
          }
          return next;
        });
      }, 1000);
    },
    [ensureAudioContext, stopSoundscapeNodes]
  );

  // Sync volume & mute smoothly to master GainNode
  useEffect(() => {
    if (masterGainRef.current && ctxRef.current) {
      const target = muted ? 0 : volume;
      masterGainRef.current.gain.setTargetAtTime(target, ctxRef.current.currentTime, 0.05);
    }
  }, [volume, muted]);

  // Handle track completion when loop is disabled
  useEffect(() => {
    if (isPlaying && !loop && currentTime === 0 && stepRef.current > 2) {
      const idx = AMBIENT_TRACKS.findIndex((t) => t.id === trackId);
      const next = AMBIENT_TRACKS[(idx + 1) % AMBIENT_TRACKS.length];
      setTrackId(next.id);
      startTrackSynth(next);
    }
  }, [currentTime, isPlaying, loop, trackId, startTrackSynth]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSoundscapeNodes();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
        ctxRef.current = null;
      }
    };
  }, [stopSoundscapeNodes]);

  const play = useCallback(() => {
    setIsPlaying(true);
    startTrackSynth(currentTrack);
  }, [currentTrack, startTrackSynth]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    stopSoundscapeNodes();
  }, [stopSoundscapeNodes]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const selectTrack = useCallback(
    (newTrackId: string, autoPlayIfActive = true) => {
      const found = AMBIENT_TRACKS.find((t) => t.id === newTrackId);
      if (!found) return;
      setTrackId(found.id);
      setCurrentTime(0);
      stepRef.current = 0;
      if (isPlaying && autoPlayIfActive) {
        startTrackSynth(found);
      }
    },
    [isPlaying, startTrackSynth]
  );

  const nextTrack = useCallback(() => {
    const idx = AMBIENT_TRACKS.findIndex((t) => t.id === trackId);
    const next = AMBIENT_TRACKS[(idx + 1) % AMBIENT_TRACKS.length];
    selectTrack(next.id, true);
  }, [trackId, selectTrack]);

  const prevTrack = useCallback(() => {
    const idx = AMBIENT_TRACKS.findIndex((t) => t.id === trackId);
    const prev = AMBIENT_TRACKS[(idx - 1 + AMBIENT_TRACKS.length) % AMBIENT_TRACKS.length];
    selectTrack(prev.id, true);
  }, [trackId, selectTrack]);

  const seek = useCallback(
    (seconds: number) => {
      const clamped = Math.max(0, Math.min(currentTrack.durationSeconds, Math.round(seconds)));
      setCurrentTime(clamped);
      stepRef.current = Math.floor(clamped / 2);
    },
    [currentTrack.durationSeconds]
  );

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    setVolumeState(clamped);
    if (clamped > 0 && muted) setMuted(false);
  }, [muted]);

  const toggleMute = useCallback(() => setMuted((m) => !m), []);
  const toggleLoop = useCallback(() => setLoop((l) => !l), []);

  const resetAudioPrefs = useCallback(() => {
    pause();
    setTrackId(AMBIENT_TRACKS[0].id);
    setVolumeState(0.45);
    setMuted(false);
    setLoop(true);
    setSyncWithEnvironment(true);
    setCurrentTime(0);
  }, [pause]);

  return {
    tracks: AMBIENT_TRACKS,
    currentTrack,
    isPlaying,
    currentTime,
    duration: currentTrack.durationSeconds,
    volume,
    muted,
    loop,
    syncWithEnvironment,
    audioSupported,
    error,
    analyserRef,
    play,
    pause,
    togglePlay,
    nextTrack,
    prevTrack,
    selectTrack,
    seek,
    setVolume,
    toggleMute,
    toggleLoop,
    setSyncWithEnvironment,
    resetAudioPrefs,
  };
}
