export const DEFAULT_THEME_TOKENS = {
  dark: {
    '--bg-app': '#06141B',
    '--bg-surface': '#11212D',
    '--bg-elevated': '#1A2E3D',
    '--bg-deep': '#081822',
    '--border-subtle': '#253745',
    '--border-strong': '#4A5C6A',
    '--text-primary': '#E6EBEA',
    '--text-secondary': '#9BA8AB',
    '--text-muted': '#6E818B',
    '--accent-primary': '#58A6C2',
    '--accent-primary-hover': '#6DB8D3',
    '--accent-ink': '#06141B',
    '--accent-bio': '#47B897',
    '--accent-geo': '#D9A44E',
    '--accent-danger': '#E06C75'
  },
  light: {
    '--bg-app': '#EDF2F4',
    '--bg-surface': '#FFFFFF',
    '--bg-elevated': '#E2EAF0',
    '--bg-deep': '#F6F9FB',
    '--border-subtle': '#C7D3DC',
    '--border-strong': '#94A5B2',
    '--text-primary': '#0B1A22',
    '--text-secondary': '#3D525E',
    '--text-muted': '#607480',
    '--accent-primary': '#1C6C8A',
    '--accent-primary-hover': '#155872',
    '--accent-ink': '#FFFFFF',
    '--accent-bio': '#1E7F63',
    '--accent-geo': '#A86F14',
    '--accent-danger': '#B83B48'
  }
};

export const EDITABLE_THEME_KEYS = [
  '--bg-app',
  '--bg-surface',
  '--bg-elevated',
  '--bg-deep',
  '--border-subtle',
  '--text-primary',
  '--text-secondary',
  '--accent-primary',
  '--accent-ink',
  '--accent-bio',
  '--accent-geo'
];

export const DEFAULT_AMBIENCE_SLIDES = [
  {
    id: 'deep-ocean',
    name: { uz: 'Chuqur Okean', en: 'Deep Ocean', ru: 'Глубокий океан' },
    dark: {
      bgApp: '#06141B',
      bgSurface: '#11212D',
      bgElevated: '#1A2E3D',
      bgDeep: '#081822',
      borderSubtle: '#253745',
      accentPrimary: '#58A6C2',
      accentInk: '#06141B'
    },
    light: {
      bgApp: '#EDF2F4',
      bgSurface: '#FFFFFF',
      bgElevated: '#E2EAF0',
      bgDeep: '#F6F9FB',
      borderSubtle: '#C7D3DC',
      accentPrimary: '#1C6C8A',
      accentInk: '#FFFFFF'
    }
  },
  {
    id: 'nordic-fjord',
    name: { uz: 'Shimoliy Fyord', en: 'Nordic Fjord', ru: 'Северный фьорд' },
    dark: {
      bgApp: '#0A1317',
      bgSurface: '#132128',
      bgElevated: '#1C2E38',
      bgDeep: '#0C171D',
      borderSubtle: '#263B45',
      accentPrimary: '#6B9EC9',
      accentInk: '#0A1317'
    },
    light: {
      bgApp: '#ECF1F5',
      bgSurface: '#FFFFFF',
      bgElevated: '#DFE8EF',
      bgDeep: '#F4F8FB',
      borderSubtle: '#C4D2DD',
      accentPrimary: '#245F8F',
      accentInk: '#FFFFFF'
    }
  },
  {
    id: 'amazon-canopy',
    name: { uz: 'Amazonka O‘rmoni', en: 'Amazon Canopy', ru: 'Крона Амазонки' },
    dark: {
      bgApp: '#081411',
      bgSurface: '#10221D',
      bgElevated: '#18302A',
      bgDeep: '#0A1915',
      borderSubtle: '#213A33',
      accentPrimary: '#47B897',
      accentInk: '#081411'
    },
    light: {
      bgApp: '#ECF4F1',
      bgSurface: '#FFFFFF',
      bgElevated: '#DFECE7',
      bgDeep: '#F5FAF8',
      borderSubtle: '#C3D7D0',
      accentPrimary: '#1B785D',
      accentInk: '#FFFFFF'
    }
  },
  {
    id: 'volcanic-basalt',
    name: { uz: 'Vulqon Bazalti', en: 'Volcanic Basalt', ru: 'Вулканический базальт' },
    dark: {
      bgApp: '#121110',
      bgSurface: '#1B1917',
      bgElevated: '#262320',
      bgDeep: '#161412',
      borderSubtle: '#322E2A',
      accentPrimary: '#D99B52',
      accentInk: '#121110'
    },
    light: {
      bgApp: '#F4F1EC',
      bgSurface: '#FFFFFF',
      bgElevated: '#EAE4DC',
      bgDeep: '#FAF8F5',
      borderSubtle: '#D6CEC4',
      accentPrimary: '#9B5F18',
      accentInk: '#FFFFFF'
    }
  },
  {
    id: 'arctic-twilight',
    name: { uz: 'Arktika Shafaqi', en: 'Arctic Twilight', ru: 'Арктические сумерки' },
    dark: {
      bgApp: '#0D101A',
      bgSurface: '#161B2A',
      bgElevated: '#20273C',
      bgDeep: '#101421',
      borderSubtle: '#29324A',
      accentPrimary: '#7F98E6',
      accentInk: '#0D101A'
    },
    light: {
      bgApp: '#EEF0F7',
      bgSurface: '#FFFFFF',
      bgElevated: '#E2E6F2',
      bgDeep: '#F6F7FB',
      borderSubtle: '#C8CFE2',
      accentPrimary: '#3652A8',
      accentInk: '#FFFFFF'
    }
  },
  {
    id: 'abyssal-slate',
    name: { uz: 'Toshli Tubsizlik', en: 'Abyssal Slate', ru: 'Глубинный сланец' },
    dark: {
      bgApp: '#0E1113',
      bgSurface: '#171B1E',
      bgElevated: '#22282C',
      bgDeep: '#111518',
      borderSubtle: '#2A3136',
      accentPrimary: '#9BA8AB',
      accentInk: '#0E1113'
    },
    light: {
      bgApp: '#F0F2F3',
      bgSurface: '#FFFFFF',
      bgElevated: '#E4E8EA',
      bgDeep: '#F7F9FA',
      borderSubtle: '#CBD2D6',
      accentPrimary: '#44555E',
      accentInk: '#FFFFFF'
    }
  }
];

export const DEFAULT_SLIDER_CONFIG = {
  autoPlay: true,
  intervalSeconds: 20,
  slides: DEFAULT_AMBIENCE_SLIDES
};
