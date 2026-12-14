import type { EnvironmentId } from './environments';

export type SoundscapePreset =
  | 'lofi-engineer'
  | 'japanese-spring'
  | 'summer-forest'
  | 'autumn-piano-rain'
  | 'winter-atmosphere'
  | 'himalayan-wind'
  | 'gentle-rain';

export interface AmbientTrack {
  id: string;
  title: string;
  category: string;
  attribution: string;
  environmentId: EnvironmentId;
  preset: SoundscapePreset;
  durationSeconds: number;
  bpm: number;
  /** Scale frequencies in Hz used by the procedural Web Audio synthesizer */
  scale: number[];
  padChord: number[];
  noiseLevel: number;
  noiseFilterHz: number;
  accentColor: string;
  artworkStyle: 'circuit' | 'sakura' | 'forest' | 'maple' | 'snow' | 'peaks' | 'rain';
}

export const AMBIENT_TRACKS: AmbientTrack[] = [
  {
    id: 'circuit-pulse',
    title: 'Circuit Pulse',
    category: 'Soft Lo-Fi Coding Ambience',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'engineer',
    preset: 'lofi-engineer',
    durationSeconds: 180,
    bpm: 72,
    // Cmaj9 warm lo-fi palette
    scale: [261.63, 293.66, 329.63, 392.0, 493.88, 523.25],
    padChord: [130.81, 164.81, 196.0, 246.94],
    noiseLevel: 0.018,
    noiseFilterHz: 650,
    accentColor: '#39F58A',
    artworkStyle: 'circuit',
  },
  {
    id: 'sakura-mist',
    title: 'Sakura Mist',
    category: 'Peaceful Japanese Instrumental',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'haru',
    preset: 'japanese-spring',
    durationSeconds: 195,
    bpm: 64,
    // Japanese Hirajoshi pentatonic scale (D, E, F, A, Bb, D)
    scale: [293.66, 329.63, 349.23, 440.0, 466.16, 587.33],
    padChord: [146.83, 220.0, 293.66, 349.23],
    noiseLevel: 0.02,
    noiseFilterHz: 900,
    accentColor: '#F59BB8',
    artworkStyle: 'sakura',
  },
  {
    id: 'cedar-fireflies',
    title: 'Cedar Fireflies',
    category: 'Forest Ambience & Calm Plucks',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'natsu',
    preset: 'summer-forest',
    durationSeconds: 210,
    bpm: 60,
    // Warm G major pentatonic
    scale: [293.66, 329.63, 392.0, 440.0, 493.88, 587.33],
    padChord: [146.83, 196.0, 246.94, 293.66],
    noiseLevel: 0.026,
    noiseFilterHz: 1150,
    accentColor: '#76F0A3',
    artworkStyle: 'forest',
  },
  {
    id: 'kyoto-dusk',
    title: 'Kyoto Dusk',
    category: 'Calm Piano & Soft Rain',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'aki',
    preset: 'autumn-piano-rain',
    durationSeconds: 200,
    bpm: 58,
    // Warm A minor 9 pentatonic
    scale: [220.0, 261.63, 293.66, 329.63, 392.0, 440.0],
    padChord: [110.0, 164.81, 196.0, 261.63],
    noiseLevel: 0.036,
    noiseFilterHz: 1400,
    accentColor: '#F7924F',
    artworkStyle: 'maple',
  },
  {
    id: 'silent-snowfall',
    title: 'Silent Snowfall',
    category: 'Winter Atmosphere',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'fuyu',
    preset: 'winter-atmosphere',
    durationSeconds: 220,
    bpm: 52,
    // Crystalline F Lydian shimmer
    scale: [349.23, 392.0, 440.0, 493.88, 523.25, 659.25],
    padChord: [174.61, 220.0, 261.63, 329.63],
    noiseLevel: 0.022,
    noiseFilterHz: 800,
    accentColor: '#82D4FA',
    artworkStyle: 'snow',
  },
  {
    id: 'ridge-of-clarity',
    title: 'Ridge of Clarity',
    category: 'Mountain Wind & Ethereal Pad',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'himalayan',
    preset: 'himalayan-wind',
    durationSeconds: 240,
    bpm: 50,
    // Spacious D suspended open fifths
    scale: [293.66, 329.63, 440.0, 523.25, 587.33, 659.25],
    padChord: [110.0, 146.83, 220.0, 329.63],
    noiseLevel: 0.042,
    noiseFilterHz: 520,
    accentColor: '#6CE5E8',
    artworkStyle: 'peaks',
  },
  {
    id: 'monsoon-study',
    title: 'Monsoon Study',
    category: 'Gentle Rain & Soft Keys',
    attribution: 'Original Procedural Audio · Web Audio API',
    environmentId: 'engineer',
    preset: 'gentle-rain',
    durationSeconds: 185,
    bpm: 62,
    scale: [246.94, 293.66, 329.63, 369.99, 440.0, 493.88],
    padChord: [123.47, 185.0, 220.0, 293.66],
    noiseLevel: 0.048,
    noiseFilterHz: 1650,
    accentColor: '#00C896',
    artworkStyle: 'rain',
  },
];
