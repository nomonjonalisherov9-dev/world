import React, { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartImage from '../components/SmartImage';
import { getIucnStyle } from '../components/SpeciesModal';

const PAGE_SIZE = 18;

export default function WildlifePage({ onSelectSpecies }) {
  const { islands, specialRegions, allSpecies, t, tr } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [islandId, setIslandId] = useState('all');
  const [redListOnly, setRedListOnly] = useState(false);
  const [endemicOnly, setEndemicOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [query, category, islandId, redListOnly, endemicOnly]);

  const sortedRegions = useMemo(() => {
    const combined = [...specialRegions, ...islands];
    return combined.sort((a, b) => tr(a.name).localeCompare(tr(b.name)));
  }, [specialRegions, islands, tr]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allSpecies.filter((sp) => {
      if (category !== 'all' && sp.category !== category) return false;
      if (islandId !== 'all' && sp.islandId !== islandId) return false;
      if (redListOnly && !['CR', 'EN', 'VU'].includes(sp.iucn)) return false;
      if (endemicOnly && !sp.endemic) return false;
      if (!q) return true;
      return (
        tr(sp.name).toLowerCase().includes(q) ||
        sp.scientificName.toLowerCase().includes(q) ||
        tr(sp.islandName).toLowerCase().includes(q)
      );
    });
  }, [allSpecies, query, category, islandId, redListOnly, endemicOnly, tr]);

  const visibleItems = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {t.nav.wildlife}
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            {t.sections.wildlifeShowcaseSubtitle}
          </p>
        </div>
        <span className="text-xs font-mono px-3 py-1 rounded border tabular-nums" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
          {visibleItems.length} / {filtered.length} ({allSpecies.length})
        </span>
      </div>

      <div
        className="p-4 rounded-xl border space-y-3"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.actions.searchPlaceholder}
              className="w-full bg-transparent text-sm focus:outline-none"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border text-sm"
            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <option value="all">{t.filters.category}: {t.filters.all}</option>
            {Object.entries(t.categories).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>

          <select
            value={islandId}
            onChange={(e) => setIslandId(e.target.value)}
            className="px-3 py-2 rounded-lg border text-sm"
            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <option value="all">{t.filters.island}: {t.filters.all}</option>
            {sortedRegions.map((reg) => (
              <option key={reg.id} value={reg.id}>{tr(reg.name)}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setRedListOnly((v) => !v)}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: redListOnly ? 'rgba(224, 108, 117, 0.16)' : 'var(--bg-deep)',
              borderColor: redListOnly ? 'var(--accent-danger)' : 'var(--border-subtle)',
              color: redListOnly ? 'var(--accent-danger)' : 'var(--text-secondary)'
            }}
          >
            {t.filters.redListOnly}
          </button>
          <button
            type="button"
            onClick={() => setEndemicOnly((v) => !v)}
            className="px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
            style={{
              backgroundColor: endemicOnly ? 'var(--bio-soft)' : 'var(--bg-deep)',
              borderColor: endemicOnly ? 'var(--accent-bio)' : 'var(--border-subtle)',
              color: endemicOnly ? 'var(--accent-bio)' : 'var(--text-secondary)'
            }}
          >
            {t.filters.endemicOnly}
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div
          className="py-16 text-center rounded-xl border text-sm"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          {t.filters.noResults}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visibleItems.map((sp) => {
              const badge = getIucnStyle(sp.iucn);
              return (
                <article
                  key={`${sp.islandId}-${sp.id}`}
                  onClick={() => onSelectSpecies(sp)}
                  className="rounded-xl border overflow-hidden cursor-pointer surface-transition flex flex-col"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="relative h-36">
                    <SmartImage src={sp.image} alt={tr(sp.name)} variant={sp.category} />
                    <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                      <span
                        className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold border"
                        style={{ backgroundColor: badge.bg, color: badge.color, borderColor: badge.border }}
                      >
                        {sp.iucn}
                      </span>
                      {sp.endemic && (
                        <span
                          className="px-2 py-0.5 rounded text-[11px] font-mono"
                          style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
                        >
                          {t.speciesModal.endemic}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {tr(sp.name)}
                      </h2>
                      <p className="text-xs font-mono italic" style={{ color: 'var(--text-muted)' }}>
                        {sp.scientificName}
                      </p>
                    </div>
                    <div className="pt-2 flex items-center justify-between text-xs" style={{ color: 'var(--text-secondary)' }}>
                      <span>{t.categories[sp.category]}</span>
                      <span className="font-mono truncate max-w-[160px]" style={{ color: 'var(--accent-primary)' }}>
                        {tr(sp.islandName)}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="px-6 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)'
                }}
              >
                {t.actions.loadMore} ({filtered.length - visibleCount})
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
