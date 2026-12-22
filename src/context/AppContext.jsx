import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { BASE_ISLANDS, collectAllSpecies } from '../data/islands';
import { BASE_SPECIAL_REGIONS, collectSpecialSpecies } from '../data/special';
import { DEFAULT_SLIDER_CONFIG, DEFAULT_THEME_TOKENS } from '../data/palettes';
import { TRANSLATIONS, pickText } from '../data/translations';
import { STORAGE_KEYS, readStorage, writeStorage, clearPangeaStorage } from '../utils/storage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.LANG, 'uz'));
  const [theme, setTheme] = useState(() => readStorage(STORAGE_KEYS.THEME, 'dark'));
  const [themeOverrides, setThemeOverrides] = useState(() =>
    readStorage(STORAGE_KEYS.THEME_OVERRIDES, { dark: {}, light: {} })
  );
  const [sliderConfig, setSliderConfig] = useState(() =>
    readStorage(STORAGE_KEYS.SLIDER_CONFIG, DEFAULT_SLIDER_CONFIG)
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [customIslands, setCustomIslands] = useState(() =>
    readStorage(STORAGE_KEYS.CUSTOM_ISLANDS, [])
  );
  const [islandOverrides, setIslandOverrides] = useState(() =>
    readStorage(STORAGE_KEYS.ISLAND_OVERRIDES, {})
  );
  const [quizResults, setQuizResults] = useState(() =>
    readStorage(STORAGE_KEYS.QUIZ_RESULTS, {})
  );
  const [compareIds, setCompareIds] = useState(['madagascar', 'iceland']);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, tone = 'info') => {
    setToast({ id: Date.now(), message, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.LANG, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.THEME, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.THEME_OVERRIDES, themeOverrides);
  }, [themeOverrides]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.SLIDER_CONFIG, sliderConfig);
  }, [sliderConfig]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.CUSTOM_ISLANDS, customIslands);
  }, [customIslands]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.ISLAND_OVERRIDES, islandOverrides);
  }, [islandOverrides]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.QUIZ_RESULTS, quizResults);
  }, [quizResults]);

  useEffect(() => {
    const slides = sliderConfig.slides?.length ? sliderConfig.slides : DEFAULT_SLIDER_CONFIG.slides;
    const safeIdx = activeSlideIndex % slides.length;
    const activeSlide = slides[safeIdx];
    const modePalette = activeSlide?.[theme] || activeSlide?.dark;
    const baseTokens = DEFAULT_THEME_TOKENS[theme];
    const overrides = themeOverrides[theme] || {};
    const root = document.documentElement;

    const merged = {
      ...baseTokens,
      ...(modePalette
        ? {
            '--bg-app': modePalette.bgApp,
            '--bg-surface': modePalette.bgSurface,
            '--bg-elevated': modePalette.bgElevated || baseTokens['--bg-elevated'],
            '--bg-deep': modePalette.bgDeep || baseTokens['--bg-deep'],
            '--border-subtle': modePalette.borderSubtle,
            '--accent-primary': modePalette.accentPrimary,
            '--accent-ink': modePalette.accentInk || baseTokens['--accent-ink']
          }
        : {}),
      ...overrides
    };

    Object.entries(merged).forEach(([key, value]) => {
      if (value) root.style.setProperty(key, value);
    });
  }, [theme, activeSlideIndex, sliderConfig, themeOverrides]);

  const islands = useMemo(() => {
    const mergedBase = BASE_ISLANDS.map((isl) => {
      const ov = islandOverrides[isl.id];
      if (!ov) return isl;
      return {
        ...isl,
        videoUrl: ov.videoUrl ?? isl.videoUrl,
        coverImage: ov.coverImage ?? isl.coverImage
      };
    });
    return [...mergedBase, ...customIslands];
  }, [islandOverrides, customIslands]);

  const specialRegions = useMemo(() => {
    return BASE_SPECIAL_REGIONS.map((reg) => {
      const ov = islandOverrides[reg.id];
      if (!ov) return reg;
      return {
        ...reg,
        videoUrl: ov.videoUrl ?? reg.videoUrl,
        coverImage: ov.coverImage ?? reg.coverImage
      };
    });
  }, [islandOverrides]);

  const allSpecies = useMemo(
    () => [...collectAllSpecies(islands), ...collectSpecialSpecies(specialRegions)],
    [islands, specialRegions]
  );

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz;

  const tr = useCallback((obj) => pickText(obj, lang), [lang]);

  const saveQuizResult = useCallback((islandId, percent) => {
    setQuizResults((prev) => ({
      ...prev,
      [islandId]: Math.max(prev[islandId] || 0, percent)
    }));
  }, []);

  const addCustomIsland = useCallback((islandObj) => {
    setCustomIslands((prev) => [...prev, islandObj]);
  }, []);

  const deleteCustomIsland = useCallback((islandId) => {
    setCustomIslands((prev) => prev.filter((item) => item.id !== islandId));
  }, []);

  const updateIslandMedia = useCallback((islandId, media) => {
    setIslandOverrides((prev) => ({
      ...prev,
      [islandId]: { ...(prev[islandId] || {}), ...media }
    }));
  }, []);

  const addToCompare = useCallback(
    (islandId) => {
      setCompareIds((prev) => {
        if (prev.includes(islandId)) return prev;
        return [prev[1] || prev[0] || 'madagascar', islandId];
      });
      showToast(t.toast.compareAdded);
    },
    [showToast, t]
  );

  const exportBackup = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        lang,
        theme,
        themeOverrides,
        sliderConfig,
        customIslands,
        islandOverrides,
        quizResults
      },
      null,
      2
    );
  }, [lang, theme, themeOverrides, sliderConfig, customIslands, islandOverrides, quizResults]);

  const importBackup = useCallback(
    (jsonString) => {
      try {
        const parsed = JSON.parse(jsonString);
        if (parsed.lang) setLang(parsed.lang);
        if (parsed.theme) setTheme(parsed.theme);
        if (parsed.themeOverrides) setThemeOverrides(parsed.themeOverrides);
        if (parsed.sliderConfig) setSliderConfig(parsed.sliderConfig);
        if (Array.isArray(parsed.customIslands)) setCustomIslands(parsed.customIslands);
        if (parsed.islandOverrides) setIslandOverrides(parsed.islandOverrides);
        if (parsed.quizResults) setQuizResults(parsed.quizResults);
        showToast(t.toast.imported);
        return true;
      } catch {
        showToast(t.toast.importError, 'danger');
        return false;
      }
    },
    [showToast, t]
  );

  const resetAllSettings = useCallback(() => {
    clearPangeaStorage();
    setLang('uz');
    setTheme('dark');
    setThemeOverrides({ dark: {}, light: {} });
    setSliderConfig(DEFAULT_SLIDER_CONFIG);
    setActiveSlideIndex(0);
    setCustomIslands([]);
    setIslandOverrides({});
    setQuizResults({});
    showToast(t.toast.reset);
  }, [showToast, t]);

  const value = {
    lang,
    setLang,
    theme,
    setTheme,
    toggleTheme: () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
    themeOverrides,
    setThemeOverrides,
    sliderConfig,
    setSliderConfig,
    activeSlideIndex,
    setActiveSlideIndex,
    islands,
    specialRegions,
    allSpecies,
    customIslands,
    addCustomIsland,
    deleteCustomIsland,
    islandOverrides,
    updateIslandMedia,
    quizResults,
    saveQuizResult,
    compareIds,
    setCompareIds,
    addToCompare,
    t,
    tr,
    toast,
    showToast,
    exportBackup,
    importBackup,
    resetAllSettings
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
