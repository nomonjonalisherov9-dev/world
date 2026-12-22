import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Eye,
  Mountain,
  Leaf,
  Clock,
  ShieldAlert,
  CloudRain,
  Sun,
  Waves,
  Layers,
  PanelRightClose,
  PanelRightOpen
} from 'lucide-react';
import { createBermudaScene } from '../engine/bermudaBuilder';
import { createAmazonScene } from '../engine/amazonBuilder';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export default function SpecialSceneViewer({
  region,
  autoTourSignal,
  forcedForestLayer,
  onSelectSpecies
}) {
  const { t, tr } = useApp();
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  const isBermuda = region.id === 'bermuda-triangle';

  const [bathymetry, setBathymetry] = useState(false);
  const [weather, setWeather] = useState(isBermuda ? 'calm' : 'sunny');
  const [floodSeason, setFloodSeason] = useState(false);
  const [forestLayer, setForestLayer] = useState('all');
  const [hotspotLayer, setHotspotLayer] = useState('all');
  const [projectedHotspots, setProjectedHotspots] = useState([]);
  const [activeHotspotId, setActiveHotspotId] = useState(region.hotspots?.[0]?.id || null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [autoTour, setAutoTour] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  useEffect(() => {
    setBathymetry(false);
    setWeather(isBermuda ? 'calm' : 'sunny');
    setFloodSeason(false);
    setForestLayer('all');
    setHotspotLayer('all');
    setActiveHotspotId(region.hotspots?.[0]?.id || null);
    setAutoTour(false);
    setTourIndex(0);
  }, [region.id, isBermuda]);

  useEffect(() => {
    if (forcedForestLayer?.layer) {
      setForestLayer(forcedForestLayer.layer);
    }
  }, [forcedForestLayer]);

  useEffect(() => {
    if (autoTourSignal > 0) {
      setAutoTour(true);
      setTourIndex(0);
      setPanelOpen(true);
    }
  }, [autoTourSignal]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ctrl = isBermuda
      ? createBermudaScene({ container: el, region, onHotspotsUpdate: setProjectedHotspots })
      : createAmazonScene({ container: el, region, onHotspotsUpdate: setProjectedHotspots });
    sceneRef.current = ctrl;
    return () => {
      ctrl.dispose();
      sceneRef.current = null;
    };
  }, [region, isBermuda]);

  useEffect(() => {
    if (isBermuda) {
      sceneRef.current?.setBathymetry?.(bathymetry);
    }
  }, [bathymetry, isBermuda]);

  useEffect(() => {
    sceneRef.current?.setWeather?.(weather);
  }, [weather]);

  useEffect(() => {
    if (!isBermuda) {
      sceneRef.current?.setFloodSeason?.(floodSeason);
    }
  }, [floodSeason, isBermuda]);

  useEffect(() => {
    if (!isBermuda) {
      sceneRef.current?.setForestLayer?.(forestLayer);
    }
  }, [forestLayer, isBermuda]);

  useEffect(() => {
    if (!autoTour || !region.hotspots?.length) return undefined;
    const currentHs = region.hotspots[tourIndex % region.hotspots.length];
    if (currentHs) {
      setActiveHotspotId(currentHs.id);
      sceneRef.current?.focusHotspot(currentHs.id);
    }
    const timer = setInterval(() => {
      setTourIndex((prev) => (prev + 1) % region.hotspots.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [autoTour, tourIndex, region.hotspots]);

  const activeHotspot = region.hotspots?.find((h) => h.id === activeHotspotId) || null;

  const filterTabs = isBermuda
    ? [
        { id: 'all', label: t.controls3D.all },
        { id: 'geography', label: t.controls3D.geography },
        { id: 'biology', label: t.controls3D.biology },
        { id: 'history', label: t.special.controls.history }
      ]
    : [
        { id: 'all', label: t.controls3D.all },
        { id: 'geography', label: t.controls3D.geography },
        { id: 'biology', label: t.controls3D.biology },
        { id: 'ecology', label: t.special.controls.ecology }
      ];

  const handleSelectHotspot = (hs) => {
    setAutoTour(false);
    setActiveHotspotId(hs.id);
    setPanelOpen(true);
    sceneRef.current?.focusHotspot(hs.id);
  };

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
    >
      <div
        className="px-3.5 py-2.5 border-b flex flex-wrap items-center justify-between gap-2.5"
        style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-2">
          {isBermuda ? (
            <>
              <button
                type="button"
                onClick={() => setBathymetry((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: bathymetry ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: bathymetry ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: bathymetry ? 'var(--accent-primary)' : 'var(--text-primary)'
                }}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{t.special.controls.bathymetry}</span>
              </button>
              <button
                type="button"
                onClick={() => setWeather((w) => (w === 'calm' ? 'storm' : 'calm'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: weather === 'storm' ? 'var(--geo-soft)' : 'var(--bg-surface)',
                  borderColor: weather === 'storm' ? 'var(--accent-geo)' : 'var(--border-subtle)',
                  color: weather === 'storm' ? 'var(--accent-geo)' : 'var(--text-primary)'
                }}
              >
                {weather === 'storm' ? <CloudRain className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                <span>{weather === 'storm' ? t.special.controls.storm : t.special.controls.calm}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setWeather((w) => (w === 'sunny' ? 'rain' : 'sunny'))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: weather === 'rain' ? 'var(--accent-soft)' : 'var(--bg-surface)',
                  borderColor: weather === 'rain' ? 'var(--accent-primary)' : 'var(--border-subtle)',
                  color: weather === 'rain' ? 'var(--accent-primary)' : 'var(--text-primary)'
                }}
              >
                {weather === 'rain' ? <CloudRain className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
                <span>{weather === 'rain' ? t.special.controls.rain : t.special.controls.sunny}</span>
              </button>
              <button
                type="button"
                onClick={() => setFloodSeason((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: floodSeason ? 'var(--bio-soft)' : 'var(--bg-surface)',
                  borderColor: floodSeason ? 'var(--accent-bio)' : 'var(--border-subtle)',
                  color: floodSeason ? 'var(--accent-bio)' : 'var(--text-primary)'
                }}
              >
                <Waves className="w-3.5 h-3.5" />
                <span>{t.special.controls.flood}</span>
              </button>
            </>
          )}

          <div className="flex items-center rounded-md border p-0.5" style={{ borderColor: 'var(--border-subtle)' }}>
            {filterTabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setHotspotLayer(item.id)}
                className="px-2 py-1 rounded text-xs cursor-pointer"
                style={{
                  backgroundColor: hotspotLayer === item.id ? 'var(--bg-elevated)' : 'transparent',
                  color: hotspotLayer === item.id ? 'var(--text-primary)' : 'var(--text-muted)'
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setAutoTour(false);
              sceneRef.current?.setCameraPreset('overview');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded border text-xs cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{t.controls3D.overview}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoTour(false);
              sceneRef.current?.setCameraPreset('top');
            }}
            className="px-2.5 py-1.5 rounded border text-xs cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            {t.controls3D.top}
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoTour(false);
              sceneRef.current?.setCameraPreset('reset');
            }}
            className="p-1.5 rounded border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: autoTour ? 'var(--accent-geo)' : 'var(--accent-primary)',
              color: 'var(--accent-ink)'
            }}
          >
            {autoTour ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{autoTour ? t.actions.stopAutoTour : t.controls3D.autoTour}</span>
          </button>
          <button
            type="button"
            onClick={() => setPanelOpen((v) => !v)}
            className="p-1.5 rounded border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
          >
            {panelOpen ? <PanelRightClose className="w-3.5 h-3.5" /> : <PanelRightOpen className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {!isBermuda && (
        <div
          className="px-3.5 py-2 border-b flex flex-wrap items-center gap-2"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <span className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
            {t.special.controls.layersTitle}:
          </span>
          {[
            { id: 'all', label: t.special.controls.layerAll },
            { id: 'emergent', label: `${t.special.controls.layerEmergent} (45–60m)` },
            { id: 'canopy', label: `${t.special.controls.layerCanopy} (25–45m)` },
            { id: 'understory', label: `${t.special.controls.layerUnderstory} (5–25m)` },
            { id: 'floor', label: `${t.special.controls.layerFloor} (0–5m)` }
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => setForestLayer(lvl.id)}
              className="px-2.5 py-1 rounded border text-xs cursor-pointer transition-colors"
              style={{
                backgroundColor: forestLayer === lvl.id ? 'var(--bio-soft)' : 'var(--bg-deep)',
                borderColor: forestLayer === lvl.id ? 'var(--accent-bio)' : 'var(--border-subtle)',
                color: forestLayer === lvl.id ? 'var(--accent-bio)' : 'var(--text-secondary)'
              }}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className={`relative h-[420px] sm:h-[500px] ${panelOpen ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          <div ref={containerRef} className="w-full h-full" />

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {projectedHotspots.map((m) => {
              if (!m.visible) return null;
              if (hotspotLayer !== 'all' && m.type !== hotspotLayer) return null;
              const hs = region.hotspots?.find((h) => h.id === m.id);
              if (!hs) return null;
              const active = hs.id === activeHotspotId;
              const accent =
                hs.type === 'biology'
                  ? 'var(--accent-bio)'
                  : hs.type === 'history' || hs.type === 'ecology'
                  ? 'var(--accent-primary)'
                  : 'var(--accent-geo)';
              const Icon =
                hs.type === 'biology'
                  ? Leaf
                  : hs.type === 'history'
                  ? Clock
                  : hs.type === 'ecology'
                  ? ShieldAlert
                  : Mountain;

              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => handleSelectHotspot(hs)}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full border text-[11px] font-medium cursor-pointer shadow-lg transition-transform"
                  style={{
                    left: `${m.x}px`,
                    top: `${m.y}px`,
                    backgroundColor: active ? accent : 'var(--bg-surface)',
                    borderColor: accent,
                    color: active ? 'var(--accent-ink)' : 'var(--text-primary)',
                    transform: `translate(-50%, -50%) scale(${active ? 1.08 : 1})`
                  }}
                >
                  <Icon className="w-3 h-3 shrink-0" />
                  <span className="hidden sm:inline max-w-[140px] truncate">{tr(hs.name)}</span>
                </button>
              );
            })}
          </div>

          {autoTour && activeHotspot && (
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex justify-center">
              <div
                className="max-w-xl px-4 py-3 rounded-lg border text-center shadow-xl"
                style={{ backgroundColor: 'rgba(6, 20, 27, 0.92)', borderColor: 'var(--border-strong)' }}
              >
                <div className="text-xs font-mono uppercase mb-1" style={{ color: 'var(--accent-primary)' }}>
                  {tr(activeHotspot.name)}
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#E6EBEA' }}>
                  {tr(activeHotspot.subtitle)}
                </p>
              </div>
            </div>
          )}
        </div>

        {panelOpen && (
          <div
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l p-4 flex flex-col justify-between gap-4 max-h-[500px] overflow-y-auto"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {activeHotspot && (
              <div className="space-y-3.5">
                <div className="h-32 rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
                  <SmartImage
                    src={region.coverImage}
                    alt={tr(activeHotspot.name)}
                    variant={activeHotspot.type === 'biology' ? (isBermuda ? 'marine' : 'plant') : region.biome}
                  />
                </div>
                <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {tr(activeHotspot.name)}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tr(activeHotspot.description)}
                </p>
              </div>
            )}

            <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {t.nav.wildlife}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(region.species || []).slice(0, 5).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() =>
                      onSelectSpecies({
                        ...sp,
                        islandId: region.id,
                        islandName: region.name,
                        regionType: 'special',
                        routePath: `/special/${region.id}`
                      })
                    }
                    className="px-2.5 py-1 rounded border text-xs cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    {tr(sp.name)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
