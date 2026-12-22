import React, { useEffect, useRef, useState } from 'react';
import { Sun, Sunset, Moon, Play, Pause, RotateCcw, Eye, Mountain, Leaf, MapPin, PanelRightClose, PanelRightOpen } from 'lucide-react';
import { createIslandScene } from '../engine/islandBuilder';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export default function Island3DView({ island, autoTourSignal, onSelectSpecies }) {
  const { t, tr } = useApp();
  const containerRef = useRef(null);
  const sceneRef = useRef(null);

  const [lighting, setLighting] = useState('day');
  const [layer, setLayer] = useState('all');
  const [projectedHotspots, setProjectedHotspots] = useState([]);
  const [activeHotspotId, setActiveHotspotId] = useState(island.hotspots?.[0]?.id || null);
  const [panelOpen, setPanelOpen] = useState(true);
  const [autoTour, setAutoTour] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  useEffect(() => {
    setActiveHotspotId(island.hotspots?.[0]?.id || null);
    setAutoTour(false);
    setTourIndex(0);
    setLighting('day');
    setLayer('all');
  }, [island.id]);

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
    const ctrl = createIslandScene({
      container: el,
      island,
      onHotspotsUpdate: (list) => setProjectedHotspots(list)
    });
    sceneRef.current = ctrl;
    return () => {
      ctrl.dispose();
      sceneRef.current = null;
    };
  }, [island]);

  useEffect(() => {
    sceneRef.current?.setLighting(lighting);
  }, [lighting]);

  useEffect(() => {
    if (!autoTour || !island.hotspots?.length) return undefined;
    const currentHs = island.hotspots[tourIndex % island.hotspots.length];
    if (currentHs) {
      setActiveHotspotId(currentHs.id);
      sceneRef.current?.focusHotspot(currentHs.id);
    }
    const timer = setInterval(() => {
      setTourIndex((prev) => (prev + 1) % island.hotspots.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [autoTour, tourIndex, island.hotspots]);

  const activeHotspot = island.hotspots?.find((h) => h.id === activeHotspotId) || null;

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
          <div className="flex items-center rounded-md border p-0.5" style={{ borderColor: 'var(--border-subtle)' }}>
            {[
              { id: 'day', label: t.controls3D.day, icon: Sun },
              { id: 'sunset', label: t.controls3D.sunset, icon: Sunset },
              { id: 'night', label: t.controls3D.night, icon: Moon }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLighting(item.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs cursor-pointer"
                  style={{
                    backgroundColor: lighting === item.id ? 'var(--bg-elevated)' : 'transparent',
                    color: lighting === item.id ? 'var(--text-primary)' : 'var(--text-muted)'
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center rounded-md border p-0.5" style={{ borderColor: 'var(--border-subtle)' }}>
            {[
              { id: 'all', label: t.controls3D.all },
              { id: 'geography', label: t.controls3D.geography },
              { id: 'biology', label: t.controls3D.biology }
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLayer(item.id)}
                className="px-2.5 py-1 rounded text-xs cursor-pointer"
                style={{
                  backgroundColor: layer === item.id ? 'var(--bg-elevated)' : 'transparent',
                  color:
                    layer === item.id
                      ? item.id === 'geography'
                        ? 'var(--accent-geo)'
                        : item.id === 'biology'
                        ? 'var(--accent-bio)'
                        : 'var(--text-primary)'
                      : 'var(--text-muted)'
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
            title={t.controls3D.reset}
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
            aria-label="Toggle info panel"
          >
            {panelOpen ? <PanelRightClose className="w-3.5 h-3.5" /> : <PanelRightOpen className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className={`relative h-[400px] sm:h-[480px] ${panelOpen ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          <div ref={containerRef} className="w-full h-full" />

          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {projectedHotspots.map((m) => {
              if (!m.visible) return null;
              if (layer !== 'all' && m.type !== layer) return null;
              const hs = island.hotspots?.find((h) => h.id === m.id);
              if (!hs) return null;
              const active = hs.id === activeHotspotId;
              const isBio = hs.type === 'biology';
              return (
                <button
                  key={hs.id}
                  type="button"
                  onClick={() => handleSelectHotspot(hs)}
                  className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full border text-[11px] font-medium cursor-pointer shadow-lg transition-transform"
                  style={{
                    left: `${m.x}px`,
                    top: `${m.y}px`,
                    backgroundColor: active ? (isBio ? 'var(--accent-bio)' : 'var(--accent-geo)') : 'var(--bg-surface)',
                    borderColor: isBio ? 'var(--accent-bio)' : 'var(--accent-geo)',
                    color: active ? 'var(--accent-ink)' : 'var(--text-primary)',
                    transform: `translate(-50%, -50%) scale(${active ? 1.08 : 1})`
                  }}
                >
                  {isBio ? <Leaf className="w-3 h-3 shrink-0" /> : <Mountain className="w-3 h-3 shrink-0" />}
                  <span className="hidden sm:inline max-w-[140px] truncate">{tr(hs.name)}</span>
                </button>
              );
            })}
          </div>

          {autoTour && activeHotspot && (
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex justify-center">
              <div
                className="max-w-xl px-4 py-3 rounded-lg border text-center shadow-xl"
                style={{ backgroundColor: 'rgba(6, 20, 27, 0.9)', borderColor: 'var(--border-strong)' }}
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
            className="lg:col-span-4 border-t lg:border-t-0 lg:border-l p-4 flex flex-col justify-between gap-4 max-h-[480px] overflow-y-auto"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            {activeHotspot ? (
              <div className="space-y-3.5">
                <div className="h-32 rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
                  <SmartImage
                    src={island.coverImage}
                    alt={tr(activeHotspot.name)}
                    variant={activeHotspot.type === 'biology' ? 'plant' : island.biome}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="px-2 py-0.5 rounded text-[11px] font-mono uppercase"
                    style={{
                      backgroundColor: activeHotspot.type === 'biology' ? 'var(--bio-soft)' : 'var(--geo-soft)',
                      color: activeHotspot.type === 'biology' ? 'var(--accent-bio)' : 'var(--accent-geo)'
                    }}
                  >
                    {activeHotspot.type === 'biology' ? t.controls3D.biology : t.controls3D.geography}
                  </span>
                </div>
                <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {tr(activeHotspot.name)}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tr(activeHotspot.description)}
                </p>
              </div>
            ) : (
              <div className="py-10 text-center space-y-2">
                <MapPin className="w-6 h-6 mx-auto" style={{ color: 'var(--text-muted)' }} />
                <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {t.controls3D.hotspotHint}
                </div>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                  {t.controls3D.selectHotspot}
                </p>
              </div>
            )}

            {island.species?.length > 0 && (
              <div className="pt-3 border-t space-y-2" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                  {t.tabs.biology}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {island.species.slice(0, 4).map((sp) => (
                    <button
                      key={sp.id}
                      type="button"
                      onClick={() => onSelectSpecies({ ...sp, islandId: island.id, islandName: island.name })}
                      className="px-2.5 py-1 rounded border text-xs cursor-pointer transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-deep)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)'
                      }}
                    >
                      {tr(sp.name)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
