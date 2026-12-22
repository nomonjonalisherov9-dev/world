export const STORAGE_KEYS = {
  LANG: 'pangea_lang',
  THEME: 'pangea_theme',
  THEME_OVERRIDES: 'pangea_theme_overrides',
  SLIDER_CONFIG: 'pangea_slider_config',
  CUSTOM_ISLANDS: 'pangea_custom_islands',
  ISLAND_OVERRIDES: 'pangea_island_overrides',
  QUIZ_RESULTS: 'pangea_quiz_results'
};

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getStorageBytes() {
  try {
    let total = 0;
    Object.values(STORAGE_KEYS).forEach((key) => {
      const val = window.localStorage.getItem(key);
      if (val) {
        total += (key.length + val.length) * 2;
      }
    });
    return total;
  } catch {
    return 0;
  }
}

export function clearPangeaStorage() {
  try {
    Object.values(STORAGE_KEYS).forEach((key) => {
      window.localStorage.removeItem(key);
    });
  } catch {
    return false;
  }
  return true;
}
