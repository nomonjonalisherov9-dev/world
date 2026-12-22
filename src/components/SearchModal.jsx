import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Globe, Leaf, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SearchModal({ open, onClose, navigate, onSelectSpecies }) {
  const { islands, specialRegions, allSpecies, t, tr } = useApp();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const matchedSpecials = specialRegions.filter((reg) => {
      if (!q) return true;
      const inMeta =
        tr(reg.name).toLowerCase().includes(q) ||
        tr(reg.shortDesc).toLowerCase().includes(q) ||
        tr(reg.regionLabel).toLowerCase().includes(q);
      const inHotspots = (reg.hotspots || []).some(
        (h) => tr(h.name).toLowerCase().includes(q) || tr(h.subtitle).toLowerCase().includes(q)
      );
      return inMeta || inHotspots;
    });

    const matchedIslands = islands.filter((isl) => {
      if (!q) return true;
      return (
        tr(isl.name).toLowerCase().includes(q) ||
        tr(isl.country).toLowerCase().includes(q) ||
        (t.biomes[isl.biome] || '').toLowerCase().includes(q)
      );
    });

    const matchedSpecies = allSpecies.filter((sp) => {
      if (!q) return false;
      return (
        tr(sp.name).toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        tr(sp.islandName).toLowerCase().includes(q)
      );
    });

    return {
      specials: matchedSpecials,
      islands: matchedIslands.slice(0, 6),
      species: matchedSpecies.slice(0, 8)
    };
  }, [query, islands, specialRegions, allSpecies, t, tr]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-black/65"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl border overflow-hidden shadow-2xl"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.actions.searchPlaceholder}
            className="w-full bg-transparent text-sm focus:outline-none"
            style={{ color: 'var(--text-primary)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {results.specials.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-mono uppercase" style={{ color: 'var(--accent-geo)' }}>
                {t.nav.special}
              </div>
              <div className="space-y-1">
                {results.specials.map((reg) => (
                  <button
                    key={reg.id}
                    type="button"
                    onClick={() => {
                      navigate(`/special/${reg.id}`);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-deep)' }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-geo)' }} />
                      <div className="truncate">
                        <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                          {tr(reg.name)}
                        </div>
                        <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                          {tr(reg.regionLabel)}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono shrink-0" style={{ color: 'var(--accent-geo)' }}>
                      3D VIP
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.islands.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {t.nav.catalog}
              </div>
              <div className="space-y-1">
                {results.islands.map((isl) => (
                  <button
                    key={isl.id}
                    type="button"
                    onClick={() => {
                      navigate(`/island/${isl.id}`);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-deep)' }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Globe className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-primary)' }} />
                      <div className="truncate">
                        <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                          {tr(isl.name)}
                        </div>
                        <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                          {tr(isl.country)} · {t.oceans[isl.ocean]}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono shrink-0" style={{ color: 'var(--accent-primary)' }}>
                      3D
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.species.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {t.nav.wildlife}
              </div>
              <div className="space-y-1">
                {results.species.map((sp) => (
                  <button
                    key={`${sp.islandId}-${sp.id}`}
                    type="button"
                    onClick={() => {
                      onSelectSpecies(sp);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-deep)' }}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Leaf className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-bio)' }} />
                      <div className="truncate">
                        <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                          {tr(sp.name)}
                        </div>
                        <div className="text-xs italic truncate" style={{ color: 'var(--text-muted)' }}>
                          {sp.scientificName} · {tr(sp.islandName)}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-secondary)' }}>
                      {sp.iucn}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.specials.length === 0 && results.islands.length === 0 && results.species.length === 0 && (
            <div className="py-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.filters.noResults}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
