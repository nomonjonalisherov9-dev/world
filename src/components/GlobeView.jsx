import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, X, Compass } from 'lucide-react';
import { createGlobeScene } from '../engine/globeBuilder';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export default function GlobeView({ navigate }) {
  const { islands, theme, t, tr } = useApp();
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const [markers, setMarkers] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ctrl = createGlobeScene({
      container: el,
      islands,
      isLight: theme === 'light',
      onMarkersUpdate: (list) => setMarkers(list)
    });
    sceneRef.current = ctrl;
    return () => {
      ctrl.dispose();
      sceneRef.current = null;
    };
  }, [theme]);

  useEffect(() => {
    sceneRef.current?.updateIslands(islands);
  }, [islands]);

  const selectedIsland = islands.find((i) => i.id === selectedId) || null;

  const handleSelectMarker = (island) => {
    setSelectedId(island.id);
    sceneRef.current?.focusIsland(island);
  };

  return (
    <div
      className="relative w-full h-[430px] sm:h-[500px] rounded-xl border overflow-hidden"
      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
    >
      <div ref={containerRef} className="w-full h-full" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {markers.map((m) => {
          if (!m.visible) return null;
          const island = islands.find((i) => i.id === m.id);
          if (!island) return null;
          const isHovered = hoveredId === m.id;
          const isSelected = selectedId === m.id;
          return (
            <div
              key={m.id}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${m.x}px`, top: `${m.y}px` }}
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredId(m.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleSelectMarker(island)}
                className="relative flex items-center justify-center w-6 h-6 rounded-full cursor-pointer focus:outline-none"
                aria-label={tr(island.name)}
              >
                <span
                  className="w-3 h-3 rounded-full border-2 transition-transform"
                  style={{
                    backgroundColor: isSelected ? 'var(--accent-geo)' : 'var(--accent-bio)',
                    borderColor: '#FFFFFF',
                    transform: isHovered || isSelected ? 'scale(1.35)' : 'scale(1)'
                  }}
                />
              </button>
              {isHovered && !isSelected && (
                <div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-7 px-2.5 py-1 rounded border text-xs font-medium whitespace-nowrap shadow-lg"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {tr(island.name)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div
        className="pointer-events-none absolute top-3 left-3 px-3 py-1.5 rounded-md border flex items-center gap-2 text-xs font-mono"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-secondary)'
        }}
      >
        <Compass className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
        <span>{t.hero.globeHint}</span>
      </div>

      {selectedIsland && (
        <div
          className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-80 rounded-xl border overflow-hidden shadow-2xl"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        >
          <div className="relative h-28">
            <SmartImage src={selectedIsland.coverImage} alt={tr(selectedIsland.name)} variant={selectedIsland.biome} />
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              className="absolute top-2 right-2 p-1 rounded border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-3.5 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-semibold text-base leading-tight" style={{ color: 'var(--text-primary)' }}>
                  {tr(selectedIsland.name)}
                </h4>
                <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {t.oceans[selectedIsland.ocean]} · {selectedIsland.areaKm2.toLocaleString()} km²
                </p>
              </div>
            </div>
            {selectedIsland.species?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedIsland.species.slice(0, 2).map((sp) => (
                  <span
                    key={sp.id}
                    className="px-2 py-0.5 rounded text-[11px] font-medium"
                    style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
                  >
                    {tr(sp.name)}
                  </span>
                ))}
              </div>
            )}
            <button
              type="button"
              onClick={() => navigate(`/island/${selectedIsland.id}`)}
              className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
            >
              <span>{t.actions.open3DMap}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
