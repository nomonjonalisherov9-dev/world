import React, { useEffect } from 'react';
import { X, MapPin, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import SmartImage from './SmartImage';

export function getIucnStyle(code) {
  if (code === 'CR' || code === 'EN') {
    return { bg: 'rgba(224, 108, 117, 0.16)', color: 'var(--accent-danger)', border: 'var(--accent-danger)' };
  }
  if (code === 'VU' || code === 'NT') {
    return { bg: 'var(--geo-soft)', color: 'var(--accent-geo)', border: 'var(--accent-geo)' };
  }
  return { bg: 'var(--bio-soft)', color: 'var(--accent-bio)', border: 'var(--accent-bio)' };
}

export default function SpeciesModal({ species, onClose, navigate }) {
  const { t, tr } = useApp();

  useEffect(() => {
    if (!species) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [species, onClose]);

  if (!species) return null;

  const badge = getIucnStyle(species.iucn);

  const infoRows = [
    { label: t.speciesModal.habitat, value: tr(species.habitat) },
    { label: t.speciesModal.diet, value: tr(species.diet) },
    { label: t.speciesModal.sizeWeight, value: tr(species.sizeWeight) },
    { label: t.speciesModal.lifespan, value: tr(species.lifespan) },
    { label: t.speciesModal.population, value: tr(species.population) },
    { label: t.speciesModal.threats, value: tr(species.threats) }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border overflow-hidden my-auto max-h-[90vh] flex flex-col"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 shrink-0">
          <SmartImage src={species.image} alt={tr(species.name)} variant={species.category} />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-lg border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
            aria-label={t.actions.close}
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
            <span
              className="px-2.5 py-1 rounded text-xs font-mono font-semibold border"
              style={{ backgroundColor: badge.bg, color: badge.color, borderColor: badge.border }}
            >
              {species.iucn} · {t.iucn[species.iucn]}
            </span>
            {species.endemic && (
              <span
                className="px-2.5 py-1 rounded text-xs font-mono font-medium"
                style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
              >
                {t.speciesModal.endemic}
              </span>
            )}
            <span
              className="px-2.5 py-1 rounded text-xs font-mono"
              style={{ backgroundColor: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
            >
              {t.categories[species.category]}
            </span>
          </div>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div>
            <h3 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {tr(species.name)}
            </h3>
            <p className="text-sm font-mono italic mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {species.scientificName}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {infoRows.map((row) => (
              <div
                key={row.label}
                className="p-3 rounded-lg border"
                style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-[11px] font-mono uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                  {row.label}
                </div>
                <div className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {row.value}
                </div>
              </div>
            ))}
          </div>

          {species.facts?.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono uppercase" style={{ color: 'var(--accent-primary)' }}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.speciesModal.facts}</span>
              </div>
              <ul className="space-y-2">
                {species.facts.map((f, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-lg border text-sm leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {tr(f)}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {species.islandId && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <MapPin className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
                <span>{tr(species.islandName)}</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  navigate(species.routePath || `/island/${species.islandId}`);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
              >
                <span>{species.regionType === 'special' ? t.special.open3DScene : t.actions.viewIsland}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
