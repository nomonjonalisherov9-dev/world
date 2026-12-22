import React, { useState } from 'react';
import { ArrowRight, Compass, Leaf, CheckCircle2, Sparkles, X, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SPECIAL_REGIONS } from '../data/special';
import GlobeView from '../components/GlobeView';
import SmartImage from '../components/SmartImage';
import { getIucnStyle } from '../components/SpeciesModal';

export default function HomePage({ navigate, onSelectSpecies }) {
  const { islands, allSpecies, quizResults, t, tr } = useApp();
  const [selectedSpecial, setSelectedSpecial] = useState(null);

  const rareSpecies = allSpecies
    .filter((sp) => ['CR', 'EN', 'VU'].includes(sp.iucn))
    .slice(0, 6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 space-y-6">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-md border text-[11px] font-mono uppercase tracking-wider"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--accent-primary)' }}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.15]" style={{ color: 'var(--text-primary)' }}>
            {t.hero.title}
          </h1>

          <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {t.hero.subtitle}
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/catalog')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold cursor-pointer transition-colors"
              style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
            >
              <span>{t.actions.exploreIslands}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/wildlife')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              <Leaf className="w-4 h-4" style={{ color: 'var(--accent-bio)' }} />
              <span>{t.actions.exploreWildlife}</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { value: `${islands.length} / 52`, label: t.hero.stats.islands },
              { value: `${allSpecies.length}+`, label: t.hero.stats.species },
              { value: '8', label: t.hero.stats.biomes },
              { value: '3', label: t.hero.stats.languages }
            ].map((st) => (
              <div
                key={st.label}
                className="p-3.5 rounded-xl border surface-transition"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xl font-mono font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                  {st.value}
                </div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <GlobeView navigate={navigate} />
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t.sections.featuredIslands}
            </h2>
            <p className="text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {t.sections.featuredSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/catalog')}
            className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{t.sections.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {islands.map((isl) => {
            const learned = (quizResults[isl.id] || 0) >= 60;
            const leadSpecies = isl.species?.[0];
            return (
              <article
                key={isl.id}
                onClick={() => navigate(`/island/${isl.id}`)}
                className="group rounded-xl border overflow-hidden cursor-pointer surface-transition flex flex-col"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="relative h-44 overflow-hidden">
                  <SmartImage src={isl.coverImage} alt={tr(isl.name)} variant={isl.biome} />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span
                      className="px-2.5 py-1 rounded text-[11px] font-mono uppercase"
                      style={{ backgroundColor: 'rgba(6, 20, 27, 0.82)', color: '#E6EBEA' }}
                    >
                      {t.biomes[isl.biome]}
                    </span>
                  </div>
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
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {tr(isl.name)}
                      </h3>
                      <span className="text-xs font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {isl.areaKm2.toLocaleString()} km²
                      </span>
                    </div>
                    <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                      {t.oceans[isl.ocean]} · {tr(isl.country)}
                    </p>
                    <p className="text-sm leading-relaxed line-clamp-2 pt-1" style={{ color: 'var(--text-secondary)' }}>
                      {tr(isl.shortDesc)}
                    </p>
                  </div>

                  <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-subtle)' }}>
                    {leadSpecies ? (
                      <span className="text-xs truncate" style={{ color: 'var(--accent-bio)' }}>
                        {tr(leadSpecies.name)}
                      </span>
                    ) : (
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        3D Atlas
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0" style={{ color: 'var(--accent-primary)' }}>
                      <span>3D</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {t.sections.megaRegions}
          </h2>
          <p className="text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            {t.sections.megaSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {SPECIAL_REGIONS.map((region) => (
            <div
              key={region.id}
              onClick={() => setSelectedSpecial(region)}
              className="rounded-xl border overflow-hidden cursor-pointer surface-transition grid grid-cols-1 sm:grid-cols-12"
              style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
              <div className="sm:col-span-5 h-44 sm:h-auto">
                <SmartImage src="" alt={tr(region.name)} variant={region.biome} />
              </div>
              <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono"
                    style={{ backgroundColor: 'var(--geo-soft)', color: 'var(--accent-geo)' }}
                  >
                    <Sparkles className="w-3 h-3" />
                    {t.sections.stage2Badge}
                  </span>
                  <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {tr(region.name)}
                  </h3>
                  <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                    {tr(region.regionLabel)} · {region.areaKm2.toLocaleString()} km²
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tr(region.shortDesc)}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>
                  <span>{t.actions.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {t.sections.wildlifeShowcase}
            </h2>
            <p className="text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
              {t.sections.wildlifeShowcaseSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/wildlife')}
            className="inline-flex items-center gap-1.5 text-sm font-medium cursor-pointer"
            style={{ color: 'var(--accent-primary)' }}
          >
            <span>{t.sections.viewAll}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rareSpecies.map((sp) => {
            const badge = getIucnStyle(sp.iucn);
            return (
              <div
                key={`${sp.islandId}-${sp.id}`}
                onClick={() => onSelectSpecies(sp)}
                className="p-4 rounded-xl border cursor-pointer surface-transition flex items-center gap-4"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border" style={{ borderColor: 'var(--border-subtle)' }}>
                  <SmartImage src={sp.image} alt={tr(sp.name)} variant={sp.category} />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold border"
                      style={{ backgroundColor: badge.bg, color: badge.color, borderColor: badge.border }}
                    >
                      {sp.iucn}
                    </span>
                    <span className="text-[11px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                      {tr(sp.islandName)}
                    </span>
                  </div>
                  <div className="font-semibold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
                    {tr(sp.name)}
                  </div>
                  <div className="text-xs italic truncate" style={{ color: 'var(--text-muted)' }}>
                    {sp.scientificName}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {selectedSpecial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70"
          onClick={() => setSelectedSpecial(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl border overflow-hidden"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-44">
              <SmartImage src="" alt={tr(selectedSpecial.name)} variant={selectedSpecial.biome} />
              <button
                type="button"
                onClick={() => setSelectedSpecial(null)}
                className="absolute top-3 right-3 p-2 rounded-lg border cursor-pointer"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <span
                className="inline-block px-2.5 py-1 rounded text-xs font-mono"
                style={{ backgroundColor: 'var(--geo-soft)', color: 'var(--accent-geo)' }}
              >
                {t.sections.stage2Badge}
              </span>
              <div>
                <h3 className="text-2xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {tr(selectedSpecial.name)}
                </h3>
                <p className="text-xs font-mono mt-1 flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                  <MapPin className="w-3.5 h-3.5" />
                  <span>
                    {tr(selectedSpecial.regionLabel)} · {selectedSpecial.coordinates.lat}°, {selectedSpecial.coordinates.lng}°
                  </span>
                </p>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {tr(selectedSpecial.shortDesc)}
              </p>
              <div className="space-y-2">
                {selectedSpecial.scientificFacts.map((f, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border text-sm"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {tr(f)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
