import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, ArrowRight, Scale, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartImage from '../components/SmartImage';

export default function CatalogPage({ navigate }) {
  const { islands, specialRegions, quizResults, addToCompare, t, tr } = useApp();
  const [query, setQuery] = useState('');
  const [ocean, setOcean] = useState('all');
  const [biome, setBiome] = useState('all');
  const [origin, setOrigin] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = islands.filter((isl) => {
      if (ocean !== 'all' && isl.ocean !== ocean) return false;
      if (biome !== 'all' && isl.biome !== biome) return false;
      if (origin !== 'all' && isl.origin !== origin) return false;
      if (!q) return true;
      const inIsland =
        tr(isl.name).toLowerCase().includes(q) ||
        tr(isl.country).toLowerCase().includes(q) ||
        tr(isl.shortDesc).toLowerCase().includes(q);
      const inSpecies = (isl.species || []).some(
        (sp) => tr(sp.name).toLowerCase().includes(q) || sp.scientificName.toLowerCase().includes(q)
      );
      return inIsland || inSpecies;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'area') return b.areaKm2 - a.areaKm2;
      if (sortBy === 'elevation') return b.elevationM - a.elevationM;
      if (sortBy === 'endemic') return b.endemicPercent - a.endemicPercent;
      return tr(a.name).localeCompare(tr(b.name));
    });
  }, [islands, query, ocean, biome, origin, sortBy, tr]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {t.nav.catalog}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {t.sections.featuredSubtitle}
        </p>
      </div>

      <div
        className="p-4 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-4"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
      >
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase" style={{ color: 'var(--accent-geo)' }}>
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.special.catalogBannerTitle}</span>
          </div>
          <p className="text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
            {t.special.catalogBannerDesc}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0">
          {specialRegions.map((reg) => (
            <button
              key={reg.id}
              type="button"
              onClick={() => navigate(`/special/${reg.id}`)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-deep)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              <span>{tr(reg.name)}</span>
              <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--accent-primary)' }} />
            </button>
          ))}
        </div>
      </div>

      <div
        className="p-4 rounded-xl border grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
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
          value={ocean}
          onChange={(e) => setOcean(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
          style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        >
          <option value="all">{t.filters.ocean}: {t.filters.all}</option>
          {Object.entries(t.oceans).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          value={biome}
          onChange={(e) => setBiome(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
          style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        >
          <option value="all">{t.filters.biome}: {t.filters.all}</option>
          {Object.entries(t.biomes).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
          style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        >
          <option value="all">{t.filters.origin}: {t.filters.all}</option>
          {Object.entries(t.origins).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-lg border text-sm"
          style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        >
          {Object.entries(t.sortOptions).map(([k, v]) => (
            <option key={k} value={k}>{t.filters.sort}: {v}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div
          className="py-16 text-center rounded-xl border text-sm"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
        >
          {t.filters.noResults}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((isl) => {
            const learned = (quizResults[isl.id] || 0) >= 60;
            return (
              <article
                key={isl.id}
                className="rounded-xl border overflow-hidden surface-transition flex flex-col"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div
                  className="relative h-44 cursor-pointer"
                  onClick={() => navigate(`/island/${isl.id}`)}
                >
                  <SmartImage src={isl.coverImage} alt={tr(isl.name)} variant={isl.biome} />
                  <span
                    className="absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-mono uppercase"
                    style={{ backgroundColor: 'rgba(6, 20, 27, 0.84)', color: '#E6EBEA' }}
                  >
                    {t.biomes[isl.biome]}
                  </span>
                  {learned && (
                    <span
                      className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono"
                      style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
                    >
                      <CheckCircle2 className="w-3 h-3" />
                      {t.filters.learned}
                    </span>
                  )}
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2
                          onClick={() => navigate(`/island/${isl.id}`)}
                          className="text-lg font-semibold cursor-pointer"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {tr(isl.name)}
                        </h2>
                        <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                          {t.oceans[isl.ocean]} · {t.origins[isl.origin]}
                        </div>
                      </div>
                      <div className="text-right font-mono text-xs tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                        <div>{isl.areaKm2.toLocaleString()} km²</div>
                        <div style={{ color: 'var(--text-muted)' }}>{isl.elevationM.toLocaleString()} m</div>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                      {tr(isl.shortDesc)}
                    </p>
                  </div>

                  <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                    <button
                      type="button"
                      onClick={() => addToCompare(isl.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded border text-xs cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                    >
                      <Scale className="w-3.5 h-3.5" />
                      <span>{t.nav.compare}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/island/${isl.id}`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                    >
                      <span>{t.actions.open3DMap}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
