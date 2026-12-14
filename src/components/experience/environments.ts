export type EnvironmentId =
  | 'engineer'
  | 'haru'
  | 'natsu'
  | 'aki'
  | 'fuyu'
  | 'himalayan';

export type ParticleIntensity = 'low' | 'medium' | 'high';

export interface EnvironmentPalette {
  accent: string;
  accentSecondary: string;
  accentSubtle: string;
  accentGlow: string;
  borderSubtle: string;
  borderStrong: string;
  lightAccent: string;
  lightAccentSecondary: string;
  lightBorderSubtle: string;
  lightBorderStrong: string;
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  lightSkyTop: string;
  lightSkyMid: string;
  lightSkyBottom: string;
  previewGradient: string;
  particleColors: string[];
}

export interface EnvironmentConfig {
  id: EnvironmentId;
  name: string;
  nativeLabel?: string;
  shortName: string;
  subtitle: string;
  description: string;
  microcopy?: string;
  defaultTrackId: string;
  palette: EnvironmentPalette;
}

export const ENVIRONMENTS: EnvironmentConfig[] = [
  {
    id: 'engineer',
    name: 'Engineer',
    shortName: 'Engineer',
    subtitle: 'Built with logic. Driven by curiosity.',
    description:
      'Signature black and emerald engineering canvas with subtle circuit vectors and restrained depth.',
    defaultTrackId: 'circuit-pulse',
    palette: {
      accent: '#39F58A',
      accentSecondary: '#00C896',
      accentSubtle: '#79FFE1',
      accentGlow: 'rgba(57, 245, 138, 0.16)',
      borderSubtle: '#20362A',
      borderStrong: '#2C4B3A',
      lightAccent: '#087F5B',
      lightAccentSecondary: '#099268',
      lightBorderSubtle: '#DDE5DF',
      lightBorderStrong: '#C5D3CA',
      skyTop: '#050807',
      skyMid: '#070D0B',
      skyBottom: '#0B1310',
      lightSkyTop: '#F5F6F2',
      lightSkyMid: '#EFF2EC',
      lightSkyBottom: '#E7ECE6',
      previewGradient: 'linear-gradient(135deg, #050807 0%, #10251C 60%, #39F58A 100%)',
      particleColors: ['#39F58A', '#00C896', '#79FFE1'],
    },
  },
  {
    id: 'haru',
    name: 'Haru 春',
    nativeLabel: '春 · Spring',
    shortName: 'Haru',
    subtitle: 'Cherry blossoms under a twilight moon.',
    description:
      'Layered plum mountain silhouettes, glowing moon, Japanese architecture, and drifting sakura petals.',
    defaultTrackId: 'sakura-mist',
    palette: {
      accent: '#F59BB8',
      accentSecondary: '#D884E0',
      accentSubtle: '#FFD4E5',
      accentGlow: 'rgba(245, 155, 184, 0.2)',
      borderSubtle: '#3B233B',
      borderStrong: '#573457',
      lightAccent: '#B53868',
      lightAccentSecondary: '#8B3A7D',
      lightBorderSubtle: '#EBD9E2',
      lightBorderStrong: '#DABACA',
      skyTop: '#120A1A',
      skyMid: '#241432',
      skyBottom: '#391D42',
      lightSkyTop: '#FBF4F7',
      lightSkyMid: '#F5E7EE',
      lightSkyBottom: '#ECD7E5',
      previewGradient: 'linear-gradient(135deg, #1A0E24 0%, #522854 55%, #F59BB8 100%)',
      particleColors: ['#FFB7CE', '#F59BB8', '#FFE4EE', '#E4A8F0'],
    },
  },
  {
    id: 'natsu',
    name: 'Natsu 夏',
    nativeLabel: '夏 · Summer',
    shortName: 'Natsu',
    subtitle: 'Warm cedar ridges and drifting fireflies.',
    description:
      'Lush emerald forest silhouettes, gentle summer clouds, tranquil shimmer, and glowing fireflies.',
    defaultTrackId: 'cedar-fireflies',
    palette: {
      accent: '#76F0A3',
      accentSecondary: '#E7D56B',
      accentSubtle: '#B8FFD0',
      accentGlow: 'rgba(118, 240, 163, 0.18)',
      borderSubtle: '#1D3A2D',
      borderStrong: '#2D5845',
      lightAccent: '#13795B',
      lightAccentSecondary: '#2E8B57',
      lightBorderSubtle: '#D6E6DC',
      lightBorderStrong: '#BAD4C4',
      skyTop: '#061411',
      skyMid: '#0D261F',
      skyBottom: '#183C30',
      lightSkyTop: '#F3F8F4',
      lightSkyMid: '#E6F1E9',
      lightSkyBottom: '#D8EADF',
      previewGradient: 'linear-gradient(135deg, #071914 0%, #1B4B39 58%, #E7D56B 100%)',
      particleColors: ['#E7F07A', '#9DF7AE', '#FFF2A6'],
    },
  },
  {
    id: 'aki',
    name: 'Aki 秋',
    nativeLabel: '秋 · Autumn',
    shortName: 'Aki',
    subtitle: 'Crimson maple leaves at golden dusk.',
    description:
      'Burnt-amber sunset skies, layered mountain ridges, Japanese maples, and tumbling autumn foliage.',
    defaultTrackId: 'kyoto-dusk',
    palette: {
      accent: '#F7924F',
      accentSecondary: '#E05A47',
      accentSubtle: '#FFD199',
      accentGlow: 'rgba(247, 146, 79, 0.2)',
      borderSubtle: '#42251B',
      borderStrong: '#633728',
      lightAccent: '#C04B1B',
      lightAccentSecondary: '#A83228',
      lightBorderSubtle: '#ECDCD3',
      lightBorderStrong: '#DCC0B2',
      skyTop: '#160B09',
      skyMid: '#2D150E',
      skyBottom: '#4B2214',
      lightSkyTop: '#FCF6F1',
      lightSkyMid: '#F7EAE0',
      lightSkyBottom: '#EED8C8',
      previewGradient: 'linear-gradient(135deg, #210F0A 0%, #732917 55%, #F7924F 100%)',
      particleColors: ['#E84A36', '#F7924F', '#F4C152', '#C9382B'],
    },
  },
  {
    id: 'fuyu',
    name: 'Fuyu 冬',
    nativeLabel: '冬 · Winter',
    shortName: 'Fuyu',
    subtitle: 'Quiet frost and moonlit snowfall.',
    description:
      'Snow-dusted mountain ridges, cool alpine moonlight, soft drifting fog, and layered winter snow.',
    defaultTrackId: 'silent-snowfall',
    palette: {
      accent: '#82D4FA',
      accentSecondary: '#A5C8FF',
      accentSubtle: '#D6F2FF',
      accentGlow: 'rgba(130, 212, 250, 0.18)',
      borderSubtle: '#1E3147',
      borderStrong: '#2D4A69',
      lightAccent: '#136694',
      lightAccentSecondary: '#2C7DA0',
      lightBorderSubtle: '#D8E4EE',
      lightBorderStrong: '#BBD0E2',
      skyTop: '#060D18',
      skyMid: '#0D1B2E',
      skyBottom: '#162C47',
      lightSkyTop: '#F3F7FB',
      lightSkyMid: '#E8F0F7',
      lightSkyBottom: '#DCE7F2',
      previewGradient: 'linear-gradient(135deg, #071222 0%, #1B3B5E 55%, #82D4FA 100%)',
      particleColors: ['#FFFFFF', '#D6F2FF', '#A8D8F8'],
    },
  },
  {
    id: 'himalayan',
    name: 'Himalayan Escape',
    nativeLabel: 'Signature · Mountains',
    shortName: 'Himalayas',
    subtitle: 'Midnight peaks beneath the Milky Way.',
    description:
      'Majestic Himalayan silhouettes, starfield & shooting stars, silver moonlight, and calm valley mist.',
    microcopy: 'Somewhere between logic and the mountains, I find clarity.',
    defaultTrackId: 'ridge-of-clarity',
    palette: {
      accent: '#6CE5E8',
      accentSecondary: '#8CA8FF',
      accentSubtle: '#C8FAFC',
      accentGlow: 'rgba(108, 229, 232, 0.2)',
      borderSubtle: '#1C2B42',
      borderStrong: '#2C4263',
      lightAccent: '#146C78',
      lightAccentSecondary: '#2F5597',
      lightBorderSubtle: '#D7E2EC',
      lightBorderStrong: '#B9CBDC',
      skyTop: '#030712',
      skyMid: '#091529',
      skyBottom: '#122640',
      lightSkyTop: '#F1F5FA',
      lightSkyMid: '#E4ECF5',
      lightSkyBottom: '#D6E2F0',
      previewGradient: 'linear-gradient(135deg, #030712 0%, #142B4F 52%, #6CE5E8 100%)',
      particleColors: ['#FFFFFF', '#C8FAFC', '#A5C8FF', '#6CE5E8'],
    },
  },
];

export const ENVIRONMENT_MAP: Record<EnvironmentId, EnvironmentConfig> = ENVIRONMENTS.reduce(
  (acc, env) => {
    acc[env.id] = env;
    return acc;
  },
  {} as Record<EnvironmentId, EnvironmentConfig>
);
