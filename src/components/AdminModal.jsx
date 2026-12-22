import React, { useState, useRef } from 'react';
import { X, Lock, Palette, Sliders, Database, BarChart3, Download, Upload, Trash2, Plus, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEFAULT_THEME_TOKENS, EDITABLE_THEME_KEYS, DEFAULT_SLIDER_CONFIG } from '../data/palettes';
import { getStorageBytes } from '../utils/storage';

const ADMIN_KEY_HASH = [
  110, 111, 109, 111, 110, 106, 111, 110, 95, 97, 108, 105, 115, 104, 101, 114, 111, 118
];

function verifySecret(input) {
  if (input.length !== ADMIN_KEY_HASH.length) return false;
  for (let i = 0; i < ADMIN_KEY_HASH.length; i += 1) {
    if (input.charCodeAt(i) !== ADMIN_KEY_HASH[i]) return false;
  }
  return true;
}

export default function AdminModal({ open, onClose }) {
  const {
    themeOverrides,
    setThemeOverrides,
    sliderConfig,
    setSliderConfig,
    islands,
    specialRegions,
    allSpecies,
    customIslands,
    addCustomIsland,
    deleteCustomIsland,
    islandOverrides,
    updateIslandMedia,
    quizResults,
    exportBackup,
    importBackup,
    resetAllSettings,
    t,
    tr,
    showToast
  } = useApp();

  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState(false);
  const [activeTab, setActiveTab] = useState('theme');
  const [editMode, setEditMode] = useState('dark');
  const [draftTokens, setDraftTokens] = useState(() => ({
    dark: { ...DEFAULT_THEME_TOKENS.dark, ...(themeOverrides.dark || {}) },
    light: { ...DEFAULT_THEME_TOKENS.light, ...(themeOverrides.light || {}) }
  }));

  const [newSlideName, setNewSlideName] = useState('');
  const [newSlideBg, setNewSlideBg] = useState('#0A1820');
  const [newSlideCard, setNewSlideCard] = useState('#132530');
  const [newSlideAccent, setNewSlideAccent] = useState('#58A6C2');

  const [newIsland, setNewIsland] = useState({
    name: '',
    country: '',
    ocean: 'pacific',
    biome: 'tropical',
    lat: '0',
    lng: '0',
    areaKm2: '1200',
    elevationM: '850',
    summary: ''
  });

  const fileInputRef = useRef(null);

  if (!open) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (verifySecret(password.trim())) {
      setAuthed(true);
      setAuthError(false);
      setPassword('');
    } else {
      setAuthError(true);
    }
  };

  const handleTokenChange = (key, val) => {
    setDraftTokens((prev) => ({
      ...prev,
      [editMode]: { ...prev[editMode], [key]: val }
    }));
    if (document.documentElement.getAttribute('data-theme') === editMode) {
      document.documentElement.style.setProperty(key, val);
    }
  };

  const handleSaveTheme = () => {
    setThemeOverrides({
      dark: { ...draftTokens.dark },
      light: { ...draftTokens.light }
    });
    showToast(t.toast.saved);
  };

  const handleResetTheme = () => {
    const reset = {
      dark: { ...DEFAULT_THEME_TOKENS.dark },
      light: { ...DEFAULT_THEME_TOKENS.light }
    };
    setDraftTokens(reset);
    setThemeOverrides({ dark: {}, light: {} });
    showToast(t.toast.reset);
  };

  const handleAddSlide = () => {
    if (!newSlideName.trim()) return;
    const id = `custom-slide-${Date.now()}`;
    const slide = {
      id,
      name: { uz: newSlideName.trim(), en: newSlideName.trim(), ru: newSlideName.trim() },
      dark: {
        bgApp: newSlideBg,
        bgSurface: newSlideCard,
        bgElevated: newSlideCard,
        bgDeep: newSlideBg,
        borderSubtle: '#2A3E4C',
        accentPrimary: newSlideAccent,
        accentInk: '#06141B'
      },
      light: {
        bgApp: '#EEF3F5',
        bgSurface: '#FFFFFF',
        bgElevated: '#E2EAEF',
        bgDeep: '#F6F9FB',
        borderSubtle: '#C7D3DC',
        accentPrimary: newSlideAccent,
        accentInk: '#FFFFFF'
      }
    };
    setSliderConfig((prev) => ({ ...prev, slides: [...prev.slides, slide] }));
    setNewSlideName('');
    showToast(t.toast.saved);
  };

  const handleDeleteSlide = (slideId) => {
    if (sliderConfig.slides.length <= 1) return;
    setSliderConfig((prev) => ({
      ...prev,
      slides: prev.slides.filter((s) => s.id !== slideId)
    }));
  };

  const handleAddIsland = (e) => {
    e.preventDefault();
    if (!newIsland.name.trim()) return;
    const slug = `${newIsland.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const lat = Number(newIsland.lat) || 0;
    const lng = Number(newIsland.lng) || 0;
    const areaKm2 = Number(newIsland.areaKm2) || 1000;
    const elevationM = Number(newIsland.elevationM) || 500;
    const summaryText = newIsland.summary.trim() || newIsland.name.trim();
    const countryText = newIsland.country.trim() || t.oceans[newIsland.ocean];

    const created = {
      id: slug,
      custom: true,
      ocean: newIsland.ocean,
      biome: newIsland.biome,
      origin: newIsland.biome === 'atoll' ? 'atoll' : newIsland.biome === 'volcanic' ? 'volcanic' : 'continental',
      coordinates: { lat, lng },
      areaKm2,
      elevationM,
      population: '—',
      endemicPercent: 25,
      videoUrl: '',
      coverImage: '',
      gallery: [
        { id: `${slug}-g1`, theme: newIsland.biome, caption: { uz: newIsland.name, en: newIsland.name, ru: newIsland.name } }
      ],
      terrain: {
        seed: Math.floor(Math.abs(lat * 13 + lng * 7)) + 150,
        elevation: Math.min(5.2, Math.max(2.2, elevationM / 600)),
        size: 9.2,
        coastRoughness: 0.42,
        hasVolcano: newIsland.biome === 'volcanic',
        hasSnow: newIsland.biome === 'arctic',
        hasLagoon: newIsland.biome === 'atoll',
        hasBaobab: false
      },
      name: { uz: newIsland.name.trim(), en: newIsland.name.trim(), ru: newIsland.name.trim() },
      country: { uz: countryText, en: countryText, ru: countryText },
      climate: { uz: t.biomes[newIsland.biome], en: t.biomes[newIsland.biome], ru: t.biomes[newIsland.biome] },
      shortDesc: { uz: summaryText, en: summaryText, ru: summaryText },
      overview: { uz: summaryText, en: summaryText, ru: summaryText },
      facts: [{ uz: summaryText, en: summaryText, ru: summaryText }],
      geography: {
        relief: { uz: summaryText, en: summaryText, ru: summaryText },
        climateDetail: { uz: t.biomes[newIsland.biome], en: t.biomes[newIsland.biome], ru: t.biomes[newIsland.biome] },
        hydrology: { uz: t.oceans[newIsland.ocean], en: t.oceans[newIsland.ocean], ru: t.oceans[newIsland.ocean] }
      },
      ecology: {
        threats: { uz: summaryText, en: summaryText, ru: summaryText },
        conservation: { uz: summaryText, en: summaryText, ru: summaryText }
      },
      hotspots: [
        {
          id: `${slug}-hs-1`,
          type: 'geography',
          position: [0.4, 0, -0.4],
          name: { uz: newIsland.name.trim(), en: newIsland.name.trim(), ru: newIsland.name.trim() },
          subtitle: { uz: summaryText, en: summaryText, ru: summaryText },
          description: { uz: summaryText, en: summaryText, ru: summaryText }
        }
      ],
      species: [],
      quiz: []
    };

    addCustomIsland(created);
    setNewIsland({
      name: '',
      country: '',
      ocean: 'pacific',
      biome: 'tropical',
      lat: '0',
      lng: '0',
      areaKm2: '1200',
      elevationM: '850',
      summary: ''
    });
    showToast(t.toast.islandAdded);
  };

  const handleExport = () => {
    const blob = new Blob([exportBackup()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pangea-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      importBackup(String(reader.result || ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabs = [
    { id: 'theme', label: t.admin.tabs.theme, icon: Palette },
    { id: 'slider', label: t.admin.tabs.slider, icon: Sliders },
    { id: 'content', label: t.admin.tabs.content, icon: Database },
    { id: 'stats', label: t.admin.tabs.stats, icon: BarChart3 }
  ];

  const storageKb = (getStorageBytes() / 1024).toFixed(2);
  const completedCount = Object.values(quizResults).filter((score) => score >= 60).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-xl border overflow-hidden my-auto max-h-[90vh] flex flex-col"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2.5">
            <Lock className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
              {t.admin.title}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {authed && (
              <button
                type="button"
                onClick={() => setAuthed(false)}
                className="px-2.5 py-1 rounded border text-xs cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              >
                {t.admin.logout}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!authed ? (
          <form onSubmit={handleLogin} className="p-6 sm:p-8 max-w-md mx-auto w-full space-y-4">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                {t.admin.loginTitle}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t.admin.loginDesc}
              </p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase block" style={{ color: 'var(--text-muted)' }}>
                {t.admin.passwordLabel}
              </label>
              <input
                type="password"
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setAuthError(false);
                }}
                placeholder={t.admin.passwordPlaceholder}
                className="w-full px-3.5 py-2.5 rounded-lg border text-sm focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-deep)',
                  borderColor: authError ? 'var(--accent-danger)' : 'var(--border-subtle)',
                  color: 'var(--text-primary)'
                }}
              />
              {authError && (
                <p className="text-xs" style={{ color: 'var(--accent-danger)' }}>
                  {t.admin.wrongPassword}
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
            >
              {t.admin.loginButton}
            </button>
          </form>
        ) : (
          <div className="flex flex-col flex-1 min-h-0">
            <div
              className="px-4 py-2.5 border-b flex flex-wrap gap-1.5"
              style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer"
                    style={{
                      backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                      color: active ? 'var(--text-primary)' : 'var(--text-secondary)'
                    }}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {activeTab === 'theme' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5">
                      {['dark', 'light'].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setEditMode(m)}
                          className="px-3 py-1.5 rounded-md border text-xs font-medium cursor-pointer"
                          style={{
                            backgroundColor: editMode === m ? 'var(--bg-elevated)' : 'var(--bg-deep)',
                            borderColor: editMode === m ? 'var(--accent-primary)' : 'var(--border-subtle)',
                            color: 'var(--text-primary)'
                          }}
                        >
                          {m === 'dark' ? t.admin.darkMode : t.admin.lightMode}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleResetTheme}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs cursor-pointer"
                        style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>{t.admin.resetTheme}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleSaveTheme}
                        className="px-3.5 py-1.5 rounded-md text-xs font-semibold cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                      >
                        {t.admin.saveTheme}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {EDITABLE_THEME_KEYS.map((tokenKey) => (
                      <div
                        key={tokenKey}
                        className="p-3 rounded-lg border flex items-center justify-between gap-3"
                        style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-mono truncate" style={{ color: 'var(--text-primary)' }}>
                            {tokenKey}
                          </div>
                          <input
                            type="text"
                            value={draftTokens[editMode][tokenKey] || ''}
                            onChange={(e) => handleTokenChange(tokenKey, e.target.value)}
                            className="mt-1 w-24 bg-transparent text-xs font-mono border-b focus:outline-none"
                            style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                          />
                        </div>
                        <input
                          type="color"
                          value={draftTokens[editMode][tokenKey] || '#000000'}
                          onChange={(e) => handleTokenChange(tokenKey, e.target.value)}
                          className="w-9 h-9 rounded cursor-pointer border-0 bg-transparent shrink-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'slider' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label
                      className="p-3.5 rounded-lg border flex items-center justify-between cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {t.admin.sliderAutoPlay}
                      </span>
                      <input
                        type="checkbox"
                        checked={Boolean(sliderConfig.autoPlay)}
                        onChange={(e) =>
                          setSliderConfig((prev) => ({ ...prev, autoPlay: e.target.checked }))
                        }
                      />
                    </label>
                    <div
                      className="p-3.5 rounded-lg border flex items-center justify-between gap-3"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {t.admin.sliderInterval}
                      </span>
                      <input
                        type="number"
                        min={5}
                        max={120}
                        value={sliderConfig.intervalSeconds}
                        onChange={(e) =>
                          setSliderConfig((prev) => ({
                            ...prev,
                            intervalSeconds: Math.max(5, Number(e.target.value) || 20)
                          }))
                        }
                        className="w-20 px-2 py-1 rounded border text-sm font-mono text-right"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)'
                        }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    {sliderConfig.slides.map((sl) => (
                      <div
                        key={sl.id}
                        className="p-3 rounded-lg border flex flex-wrap items-center justify-between gap-3"
                        style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="w-6 h-6 rounded border"
                            style={{ backgroundColor: sl.dark.bgApp, borderColor: 'var(--border-strong)' }}
                          />
                          <span
                            className="w-6 h-6 rounded border"
                            style={{ backgroundColor: sl.dark.accentPrimary, borderColor: 'var(--border-strong)' }}
                          />
                          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                            {tr(sl.name)}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSlide(sl.id)}
                          disabled={sliderConfig.slides.length <= 1}
                          className="p-1.5 rounded border cursor-pointer disabled:opacity-40"
                          style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-danger)' }}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div
                    className="p-4 rounded-lg border space-y-3"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      {t.admin.addSlide}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-center">
                      <input
                        type="text"
                        value={newSlideName}
                        onChange={(e) => setNewSlideName(e.target.value)}
                        placeholder={t.admin.slideName}
                        className="sm:col-span-2 px-3 py-2 rounded border text-sm"
                        style={{
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-primary)'
                        }}
                      />
                      <div className="flex items-center gap-2">
                        <input type="color" value={newSlideBg} onChange={(e) => setNewSlideBg(e.target.value)} className="w-8 h-8 cursor-pointer" />
                        <input type="color" value={newSlideCard} onChange={(e) => setNewSlideCard(e.target.value)} className="w-8 h-8 cursor-pointer" />
                        <input type="color" value={newSlideAccent} onChange={(e) => setNewSlideAccent(e.target.value)} className="w-8 h-8 cursor-pointer" />
                      </div>
                      <button
                        type="button"
                        onClick={handleAddSlide}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded text-xs font-semibold cursor-pointer"
                        style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.actions.add}</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'content' && (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--accent-geo)' }}>
                      {t.special.adminSpecialLabel}
                    </div>
                    <div className="space-y-2.5">
                      {specialRegions.map((reg) => {
                        const ov = islandOverrides[reg.id] || {};
                        return (
                          <div
                            key={reg.id}
                            className="p-3.5 rounded-lg border space-y-2"
                            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                          >
                            <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                              {tr(reg.name)}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="url"
                                value={ov.videoUrl ?? reg.videoUrl ?? ''}
                                onChange={(e) => updateIslandMedia(reg.id, { videoUrl: e.target.value })}
                                placeholder={t.admin.videoUrl}
                                className="px-3 py-1.5 rounded border text-xs"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-primary)'
                                }}
                              />
                              <input
                                type="url"
                                value={ov.coverImage ?? reg.coverImage ?? ''}
                                onChange={(e) => updateIslandMedia(reg.id, { coverImage: e.target.value })}
                                placeholder={t.admin.coverUrl}
                                className="px-3 py-1.5 rounded border text-xs"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-primary)'
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      {t.admin.editMedia}
                    </div>
                    <div className="space-y-2.5">
                      {islands.map((isl) => {
                        const ov = islandOverrides[isl.id] || {};
                        return (
                          <div
                            key={isl.id}
                            className="p-3.5 rounded-lg border space-y-2"
                            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                                {tr(isl.name)}
                              </span>
                              {isl.custom && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    deleteCustomIsland(isl.id);
                                    showToast(t.toast.islandDeleted);
                                  }}
                                  className="inline-flex items-center gap-1 text-xs cursor-pointer"
                                  style={{ color: 'var(--accent-danger)' }}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span>{t.actions.delete}</span>
                                </button>
                              )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <input
                                type="url"
                                value={ov.videoUrl ?? isl.videoUrl ?? ''}
                                onChange={(e) => updateIslandMedia(isl.id, { videoUrl: e.target.value })}
                                placeholder={t.admin.videoUrl}
                                className="px-3 py-1.5 rounded border text-xs"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-primary)'
                                }}
                              />
                              <input
                                type="url"
                                value={ov.coverImage ?? isl.coverImage ?? ''}
                                onChange={(e) => updateIslandMedia(isl.id, { coverImage: e.target.value })}
                                placeholder={t.admin.coverUrl}
                                className="px-3 py-1.5 rounded border text-xs"
                                style={{
                                  backgroundColor: 'var(--bg-surface)',
                                  borderColor: 'var(--border-subtle)',
                                  color: 'var(--text-primary)'
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <form
                    onSubmit={handleAddIsland}
                    className="p-4 rounded-lg border space-y-3"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--accent-primary)' }}>
                      {t.admin.addIslandTitle}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      <input
                        type="text"
                        required
                        value={newIsland.name}
                        onChange={(e) => setNewIsland((p) => ({ ...p, name: e.target.value }))}
                        placeholder={t.admin.islandName}
                        className="px-3 py-2 rounded border text-sm"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                      <input
                        type="text"
                        value={newIsland.country}
                        onChange={(e) => setNewIsland((p) => ({ ...p, country: e.target.value }))}
                        placeholder={t.admin.country}
                        className="px-3 py-2 rounded border text-sm"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                      <select
                        value={newIsland.ocean}
                        onChange={(e) => setNewIsland((p) => ({ ...p, ocean: e.target.value }))}
                        className="px-3 py-2 rounded border text-sm"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      >
                        {Object.entries(t.oceans).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                      <select
                        value={newIsland.biome}
                        onChange={(e) => setNewIsland((p) => ({ ...p, biome: e.target.value }))}
                        className="px-3 py-2 rounded border text-sm"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      >
                        {Object.entries(t.biomes).map(([k, v]) => (
                          <option key={k} value={k}>
                            {v}
                          </option>
                        ))}
                      </select>
                      <input
                        type="number"
                        step="0.01"
                        value={newIsland.lat}
                        onChange={(e) => setNewIsland((p) => ({ ...p, lat: e.target.value }))}
                        placeholder={t.admin.lat}
                        className="px-3 py-2 rounded border text-sm font-mono"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                      <input
                        type="number"
                        step="0.01"
                        value={newIsland.lng}
                        onChange={(e) => setNewIsland((p) => ({ ...p, lng: e.target.value }))}
                        placeholder={t.admin.lng}
                        className="px-3 py-2 rounded border text-sm font-mono"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                      <input
                        type="number"
                        value={newIsland.areaKm2}
                        onChange={(e) => setNewIsland((p) => ({ ...p, areaKm2: e.target.value }))}
                        placeholder={t.admin.areaKm2}
                        className="px-3 py-2 rounded border text-sm font-mono"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                      <input
                        type="number"
                        value={newIsland.elevationM}
                        onChange={(e) => setNewIsland((p) => ({ ...p, elevationM: e.target.value }))}
                        placeholder={t.admin.elevationM}
                        className="px-3 py-2 rounded border text-sm font-mono"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={newIsland.summary}
                      onChange={(e) => setNewIsland((p) => ({ ...p, summary: e.target.value }))}
                      placeholder={t.admin.summary}
                      className="w-full px-3 py-2 rounded border text-sm"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                    >
                      <Plus className="w-4 h-4" />
                      <span>{t.admin.addIslandTitle}</span>
                    </button>
                  </form>
                </div>
              )}

              {activeTab === 'stats' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: t.admin.totalIslands, value: `${islands.length} + ${specialRegions.length}` },
                      { label: t.admin.totalSpecies, value: allSpecies.length },
                      { label: t.admin.completedQuizzes, value: completedCount },
                      { label: t.admin.storageUsed, value: `${storageKb} KB` }
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="p-4 rounded-lg border"
                        style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                      >
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {stat.label}
                        </div>
                        <div className="text-2xl font-mono font-semibold mt-1 tabular-nums" style={{ color: 'var(--text-primary)' }}>
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleExport}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                    >
                      <Download className="w-4 h-4" />
                      <span>{t.admin.exportJson}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                    >
                      <Upload className="w-4 h-4" />
                      <span>{t.admin.importJson}</span>
                    </button>
                    <input ref={fileInputRef} type="file" accept=".json" onChange={handleImportFile} className="hidden" />

                    <button
                      type="button"
                      onClick={() => {
                        resetAllSettings();
                        setDraftTokens({
                          dark: { ...DEFAULT_THEME_TOKENS.dark },
                          light: { ...DEFAULT_THEME_TOKENS.light }
                        });
                        setSliderConfig(DEFAULT_SLIDER_CONFIG);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer"
                      style={{ borderColor: 'var(--accent-danger)', color: 'var(--accent-danger)' }}
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{t.admin.resetAll}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
