import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartImage from '../components/SmartImage';

export default function ComparePage({ navigate, onSelectSpecies }) {
  const { islands, compareIds, setCompareIds, t, tr } = useApp();

  const leftIsland = islands.find((i) => i.id === compareIds[0]) || islands[0];
  const rightIsland = islands.find((i) => i.id === compareIds[1]) || islands[1] || islands[0];

  if (!leftIsland || !rightIsland) return null;

  const maxArea = Math.max(leftIsland.areaKm2, rightIsland.areaKm2, 1);
  const maxElev = Math.max(leftIsland.elevationM, rightIsland.elevationM, 1);

  const renderBar = (val, max, color) => (
    <div className="mt-1.5 h-2 w-full rounded overflow-hidden" style={{ backgroundColor: 'var(--bg-deep)' }}>
      <div className="h-full rounded transition-all duration-500" style={{ width: `${Math.max(4, (val / max) * 100)}%`, backgroundColor: color }} />
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {t.compare.title}
        </h1>
        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {t.compare.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[
          { label: t.compare.leftLabel, island: leftIsland, idx: 0 },
          { label: t.compare.rightLabel, island: rightIsland, idx: 1 }
        ].map(({ label, island, idx }) => (
          <div
            key={idx}
            className="rounded-xl border overflow-hidden"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="p-4 border-b flex items-center justify-between gap-3" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {label}
              </span>
              <select
                value={island.id}
                onChange={(e) => {
                  const next = [...compareIds];
                  next[idx] = e.target.value;
                  setCompareIds(next);
                }}
                className="px-3 py-1.5 rounded-lg border text-sm font-medium"
                style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                {islands.map((item) => (
                  <option key={item.id} value={item.id}>{tr(item.name)}</option>
                ))}
              </select>
            </div>
            <div className="relative h-40">
              <SmartImage src={island.coverImage} alt={tr(island.name)} variant={island.biome} />
              <button
                type="button"
                onClick={() => navigate(`/island/${island.id}`)}
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
              >
                <span>{t.actions.open3DMap}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        className="rounded-xl border overflow-hidden divide-y"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.area}</span>
              <span className="font-mono font-semibold tabular-nums">{leftIsland.areaKm2.toLocaleString()} km²</span>
            </div>
            {renderBar(leftIsland.areaKm2, maxArea, 'var(--accent-primary)')}
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.area}</span>
              <span className="font-mono font-semibold tabular-nums">{rightIsland.areaKm2.toLocaleString()} km²</span>
            </div>
            {renderBar(rightIsland.areaKm2, maxArea, 'var(--accent-bio)')}
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.elevation}</span>
              <span className="font-mono font-semibold tabular-nums">{leftIsland.elevationM.toLocaleString()} m</span>
            </div>
            {renderBar(leftIsland.elevationM, maxElev, 'var(--accent-geo)')}
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.elevation}</span>
              <span className="font-mono font-semibold tabular-nums">{rightIsland.elevationM.toLocaleString()} m</span>
            </div>
            {renderBar(rightIsland.elevationM, maxElev, 'var(--accent-geo)')}
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6" style={{ borderColor: 'var(--border-subtle)' }}>
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.endemicRate}</span>
              <span className="font-mono font-semibold tabular-nums">{leftIsland.endemicPercent}%</span>
            </div>
            {renderBar(leftIsland.endemicPercent, 100, 'var(--accent-bio)')}
          </div>
          <div>
            <div className="flex justify-between text-sm">
              <span style={{ color: 'var(--text-muted)' }}>{t.passport.endemicRate}</span>
              <span className="font-mono font-semibold tabular-nums">{rightIsland.endemicPercent}%</span>
            </div>
            {renderBar(rightIsland.endemicPercent, 100, 'var(--accent-bio)')}
          </div>
        </div>

        {[
          { label: t.passport.ocean, left: t.oceans[leftIsland.ocean], right: t.oceans[rightIsland.ocean] },
          { label: t.passport.origin, left: t.origins[leftIsland.origin], right: t.origins[rightIsland.origin] },
          { label: t.passport.climate, left: tr(leftIsland.climate), right: tr(rightIsland.climate) },
          { label: t.passport.population, left: leftIsland.population, right: rightIsland.population },
          {
            label: t.passport.coordinates,
            left: `${leftIsland.coordinates.lat}°, ${leftIsland.coordinates.lng}°`,
            right: `${rightIsland.coordinates.lat}°, ${rightIsland.coordinates.lng}°`
          }
        ].map((row) => (
          <div key={row.label} className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-sm" style={{ borderColor: 'var(--border-subtle)' }}>
            <div className="flex items-center justify-between gap-3">
              <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
              <span className="font-medium text-right" style={{ color: 'var(--text-primary)' }}>{row.left}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span style={{ color: 'var(--text-muted)' }}>{row.label}</span>
              <span className="font-medium text-right" style={{ color: 'var(--text-primary)' }}>{row.right}</span>
            </div>
          </div>
        ))}

        <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6" style={{ borderColor: 'var(--border-subtle)' }}>
          {[leftIsland, rightIsland].map((isl, idx) => (
            <div key={idx} className="space-y-2">
              <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {t.compare.topSpecies}
              </div>
              <div className="flex flex-wrap gap-2">
                {(isl.species || []).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => onSelectSpecies({ ...sp, islandId: isl.id, islandName: isl.name })}
                    className="px-2.5 py-1 rounded border text-xs cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                  >
                    {tr(sp.name)}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
