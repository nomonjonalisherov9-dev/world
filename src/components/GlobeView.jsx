import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, X, Compass } from 'lucide-react';
import { createGlobeScene } from '../engine/globeBuilder';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export default function GlobeView({ navigate }) {
  const { islands, specialRegions, theme, t, tr } = useApp();
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const [markers, setMarkers] = useState([]);
  const [hoveredId, setHoveredId] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return undefined;
    const ctrl = createGlobeScene({
      container: el,
      islands,
      specialRegions,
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
    sceneRef.current?.updateIslands(islands, specialRegions);
  }, [islands, specialRegions]);

  const selectedItem =
    selected?.kind === 'special'
      ? specialRegions.find((r) => r.id === selected.id)
      : selected
      ? islands.find((i) => i.id === selected.id)
      : null;

  const handleSelectMarker = (item, kind) => {
    setSelected({ id: item.id, kind });
    sceneRef.current?.focusIsland(item);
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
          const isSpecial = m.kind === 'special';
          const item = isSpecial
            ? specialRegions.find((r) => r.id === m.id)
            : islands.find((i) => i.id === m.id);
          if (!item) return null;
          const isHovered = hoveredId === m.id;
          const isSelected = selected?.id === m.id;
          return (
            <div
              key={`${m.kind}-${m.id}`}
              className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${m.x}px`, top: `${m.y}px` }}
            >
              <button
                type="button"
                onMouseEnter={() => setHoveredId(m.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => handleSelectMarker(item, m.kind)}
                className="relative flex items-center justify-center w-7 h-7 rounded-full cursor-pointer focus:outline-none"
                aria-label={tr(item.name)}
              >
                {isSpecial ? (
                  <span
                    className="w-3.5 h-3.5 rotate-45 border-2 transition-transform"
                    style={{
                      backgroundColor: item.id === 'bermuda-triangle' ? 'var(--accent-primary)' : 'var(--accent-bio)',
                      borderColor: '#FFFFFF',
                      transform: `rotate(45deg) scale(${isHovered || isSelected ? 1.3 : 1})`
                    }}
                  />
                ) : (
                  <span
                    className="w-3 h-3 rounded-full border-2 transition-transform"
                    style={{
                      backgroundColor: isSelected ? 'var(--accent-geo)' : 'var(--accent-bio)',
                      borderColor: '#FFFFFF',
                      transform: isHovered || isSelected ? 'scale(1.35)' : 'scale(1)'
                    }}
                  />
                )}
              </button>
              {isHovered && !isSelected && (
                <div
                  className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-8 px-2.5 py-1 rounded border text-xs font-medium whitespace-nowrap shadow-lg"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isSpecial ? 'var(--accent-primary)' : 'var(--border-strong)',
                    color: 'var(--text-primary)'
                  }}
                >
                  {tr(item.name)}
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

      {selectedItem && (
        <div
          className="absolute bottom-3 left-3 right-3 sm:left-auto sm:right-3 sm:w-80 rounded-xl border overflow-hidden shadow-2xl"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        >
          <div className="relative h-28">
            <SmartImage src={selectedItem.coverImage} alt={tr(selectedItem.name)} variant={selectedItem.biome} />
            {selected?.kind === 'special' && (
              <span
                className="absolute top-2 left-2 px-2 py-0.5 rounded text-[10px] font-mono uppercase"
                style={{ backgroundColor: 'rgba(6, 20, 27, 0.86)', color: 'var(--accent-geo)' }}
              >
                {t.special.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-2 right-2 p-1 rounded border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-3.5 space-y-2.5">
            <div>
              <h4 className="font-semibold text-base leading-tight" style={{ color: 'var(--text-primary)' }}>
                {tr(selectedItem.name)}
              </h4>
              <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {selected?.kind === 'special'
                  ? tr(selectedItem.regionLabel)
                  : `${t.oceans[selectedItem.ocean]} · ${selectedItem.areaKm2.toLocaleString()} km²`}
              </p>
            </div>
            {selectedItem.species?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {selectedItem.species.slice(0, 2).map((sp) => (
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
              onClick={() =>
                navigate(
                  selected?.kind === 'special'
                    ? `/special/${selectedItem.id}`
                    : `/island/${selectedItem.id}`
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
            >
              <span>{selected?.kind === 'special' ? t.special.open3DScene : t.actions.open3DMap}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
