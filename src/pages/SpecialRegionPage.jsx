import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  Compass,
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Mountain,
  Leaf,
  Scale,
  Clock,
  HelpCircle,
  Layers,
  Trees,
  ShieldAlert,
  Sparkles,
  Eye
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import SpecialSceneViewer from '../components/SpecialSceneViewer';
import SmartImage from '../components/SmartImage';
import LightboxModal from '../components/LightboxModal';
import { getIucnStyle } from '../components/SpeciesModal';

function getYoutubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function SpecialRegionPage({ regionId, navigate, onSelectSpecies }) {
  const { specialRegions, quizResults, saveQuizResult, t, tr } = useApp();
  const region = specialRegions.find((r) => r.id === regionId) || specialRegions[0];
  const isBermuda = region?.id === 'bermuda-triangle';

  const [activeTab, setActiveTab] = useState('geography');
  const [selectedLayerId, setSelectedLayerId] = useState('emergent');
  const [forcedForestLayer, setForcedForestLayer] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [autoTourSignal, setAutoTourSignal] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const top3DRef = useRef(null);

  if (!region) return null;

  const ytEmbed = getYoutubeEmbedUrl(region.videoUrl);
  const isMp4 = region.videoUrl && /\.mp4($|\?)/i.test(region.videoUrl);
  const learned = (quizResults[region.id] || 0) >= 60;

  const passportItems = isBermuda
    ? [
        { label: t.special.bermuda.passport.region, value: tr(region.regionLabel) },
        { label: t.special.bermuda.passport.area, value: tr(region.areaLabel), mono: true },
        { label: t.special.bermuda.passport.depth, value: `~${region.maxDepthM.toLocaleString()} m`, mono: true },
        { label: t.special.bermuda.passport.vertices, value: tr(region.pointsLabel) },
        { label: t.special.bermuda.passport.status, value: tr(region.officialStatus) }
      ]
    : [
        { label: t.special.amazon.passport.region, value: tr(region.countriesLabel) },
        { label: t.special.amazon.passport.area, value: tr(region.areaLabel), mono: true },
        { label: t.special.amazon.passport.length, value: tr(region.riverLengthLabel), mono: true },
        { label: t.special.amazon.passport.climate, value: tr(region.climateLabel) },
        { label: t.special.amazon.passport.marajo, value: `~${region.marajoAreaKm2.toLocaleString()} km²`, mono: true }
      ];

  const tabs = isBermuda
    ? [
        { id: 'geography', label: t.special.bermuda.tabs.geography, icon: Mountain },
        { id: 'biology', label: t.special.bermuda.tabs.biology, icon: Leaf },
        { id: 'myths', label: t.special.bermuda.tabs.myths, icon: Scale },
        { id: 'timeline', label: t.special.bermuda.tabs.timeline, icon: Clock },
        { id: 'quiz', label: t.special.bermuda.tabs.quiz, icon: HelpCircle }
      ]
    : [
        { id: 'geography', label: t.special.amazon.tabs.geography, icon: Mountain },
        { id: 'layers', label: t.special.amazon.tabs.layers, icon: Layers },
        { id: 'fauna', label: t.special.amazon.tabs.fauna, icon: Leaf },
        { id: 'flora', label: t.special.amazon.tabs.flora, icon: Trees },
        { id: 'ecology', label: t.special.amazon.tabs.ecology, icon: ShieldAlert },
        { id: 'quiz', label: t.special.amazon.tabs.quiz, icon: HelpCircle }
      ];

  const quizList = region.quiz || [];
  const answeredCount = Object.keys(quizAnswers).length;
  const correctCount = quizList.reduce((acc, q, idx) => (quizAnswers[idx] === q.correctIndex ? acc + 1 : acc), 0);
  const allAnswered = quizList.length > 0 && answeredCount === quizList.length;
  const scorePercent = quizList.length ? Math.round((correctCount / quizList.length) * 100) : 0;

  const handleAnswer = (qIdx, optIdx) => {
    if (quizAnswers[qIdx] !== undefined) return;
    const next = { ...quizAnswers, [qIdx]: optIdx };
    setQuizAnswers(next);
    if (Object.keys(next).length === quizList.length) {
      const nextCorrect = quizList.reduce((acc, q, idx) => (next[idx] === q.correctIndex ? acc + 1 : acc), 0);
      saveQuizResult(region.id, Math.round((nextCorrect / quizList.length) * 100));
    }
  };

  const handleLaunchAutoTour = () => {
    setAutoTourSignal((n) => n + 1);
    top3DRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleViewLayerIn3D = (layerId) => {
    setForcedForestLayer({ layer: layerId, ts: Date.now() });
    top3DRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSpeciesCard = (sp) => {
    const badge = getIucnStyle(sp.iucn);
    return (
      <article
        key={sp.id}
        onClick={() =>
          onSelectSpecies({
            ...sp,
            islandId: region.id,
            islandName: region.name,
            regionType: 'special',
            routePath: `/special/${region.id}`
          })
        }
        className="rounded-xl border overflow-hidden cursor-pointer surface-transition flex flex-col"
        style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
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
        <div className="p-4 space-y-1.5">
          <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
            {tr(sp.name)}
          </h3>
          <p className="text-xs font-mono italic" style={{ color: 'var(--text-muted)' }}>
            {sp.scientificName}
          </p>
          <p className="text-xs pt-1 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
            {tr(sp.habitat)}
          </p>
        </div>
      </article>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 text-xs font-mono cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.nav.home}</span>
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono uppercase"
              style={{ backgroundColor: 'var(--geo-soft)', color: 'var(--accent-geo)' }}
            >
              <Sparkles className="w-3 h-3" />
              {t.special.badge}
            </span>
            <span
              className="px-2.5 py-1 rounded text-[11px] font-mono"
              style={{
                backgroundColor: isBermuda ? 'var(--accent-soft)' : 'var(--bio-soft)',
                color: isBermuda ? 'var(--accent-primary)' : 'var(--accent-bio)'
              }}
            >
              {isBermuda ? t.special.oceanBadge : t.special.basinBadge}
            </span>
            {learned && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono"
                style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.filters.learned} ({quizResults[region.id]}%)
              </span>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {tr(region.name)}
          </h1>
          <p className="text-sm max-w-3xl" style={{ color: 'var(--text-secondary)' }}>
            {tr(region.shortDesc)}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {specialRegions.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(`/special/${item.id}`)}
              className="px-3.5 py-2 rounded-lg border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: item.id === region.id ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                borderColor: item.id === region.id ? 'var(--accent-primary)' : 'var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              {tr(item.name)}
            </button>
          ))}
        </div>
      </div>

      <div ref={top3DRef}>
        <SpecialSceneViewer
          region={region}
          autoTourSignal={autoTourSignal}
          forcedForestLayer={forcedForestLayer}
          onSelectSpecies={onSelectSpecies}
        />
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {passportItems.map((item) => (
          <div
            key={item.label}
            className="p-3.5 rounded-xl border surface-transition"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          >
            <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
              {item.label}
            </div>
            <div
              className={`text-sm font-medium mt-1 leading-snug ${item.mono ? 'font-mono tabular-nums' : ''}`}
              style={{ color: 'var(--text-primary)' }}
            >
              {item.value}
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div
          className="lg:col-span-5 rounded-xl border overflow-hidden flex flex-col"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="px-4 py-3 border-b text-xs font-mono uppercase" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            {t.islandPage.videoTitle}
          </div>
          {ytEmbed ? (
            <div className="aspect-video w-full">
              <iframe
                src={ytEmbed}
                title={tr(region.name)}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : isMp4 ? (
            <video src={region.videoUrl} controls className="w-full aspect-video bg-black" />
          ) : (
            <div className="p-6 flex-1 flex flex-col justify-between gap-5" style={{ backgroundColor: 'var(--bg-deep)' }}>
              <div className="space-y-2">
                <div
                  className="w-11 h-11 rounded-lg border flex items-center justify-center"
                  style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--accent-primary)' }}
                >
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {t.controls3D.autoTour} · {tr(region.name)}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {t.islandPage.videoFallbackDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLaunchAutoTour}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
              >
                <Play className="w-4 h-4" />
                <span>{t.actions.startAutoTour}</span>
              </button>
            </div>
          )}
        </div>

        <div
          className="lg:col-span-7 rounded-xl border overflow-hidden flex flex-col"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="px-4 py-3 border-b text-xs font-mono uppercase" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            {t.islandPage.galleryTitle}
          </div>
          <div className="p-4 grid grid-cols-2 gap-3 flex-1">
            {(region.gallery || []).slice(0, 4).map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative aspect-video rounded-lg overflow-hidden border text-left cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <SmartImage src={img.src || ''} alt={tr(img.caption)} variant={img.theme || region.biome} />
                <div
                  className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 text-xs truncate"
                  style={{ backgroundColor: 'rgba(6, 20, 27, 0.84)', color: '#E6EBEA' }}
                >
                  {tr(img.caption)}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section
        className="rounded-xl border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      >
        <div
          className="px-3 py-2.5 border-b flex flex-wrap gap-1.5"
          style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}
              >
                <Icon className="w-4 h-4" style={{ color: active ? 'var(--accent-primary)' : 'var(--text-muted)' }} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="p-5 sm:p-6">
          {isBermuda && activeTab === 'geography' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: t.special.bermuda.gulfStreamTitle, body: tr(region.geography.gulfStream) },
                { title: t.special.bermuda.trenchTitle, body: tr(region.geography.trench) },
                { title: t.special.bermuda.trafficTitle, body: tr(region.geography.traffic) }
              ].map((block) => (
                <div
                  key={block.title}
                  className="p-5 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                >
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-primary)' }}>
                    {block.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {block.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {isBermuda && activeTab === 'biology' && (
            <div className="space-y-6">
              <p className="text-sm sm:text-base leading-relaxed max-w-4xl" style={{ color: 'var(--text-primary)' }}>
                {tr(region.biologySummary)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(region.species || []).map(renderSpeciesCard)}
              </div>
            </div>
          )}

          {isBermuda && activeTab === 'myths' && (
            <div className="space-y-4">
              {(region.mythsVsFacts || []).map((pair, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                >
                  <div className="space-y-1.5">
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[11px] font-mono uppercase"
                      style={{ backgroundColor: 'rgba(224, 108, 117, 0.16)', color: 'var(--accent-danger)' }}
                    >
                      {t.special.bermuda.mythLabel} 0{idx + 1}
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      {tr(pair.myth)}
                    </p>
                  </div>
                  <div className="space-y-1.5 md:border-l md:pl-4" style={{ borderColor: 'var(--border-subtle)' }}>
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[11px] font-mono uppercase"
                      style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
                    >
                      {t.special.bermuda.factLabel}
                    </span>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {tr(pair.fact)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {isBermuda && activeTab === 'timeline' && (
            <div className="relative pl-6 space-y-5 border-l ml-2" style={{ borderColor: 'var(--border-strong)' }}>
              {(region.timeline || []).map((ev, idx) => (
                <div
                  key={idx}
                  className="relative p-5 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                >
                  <span
                    className="absolute -left-[31px] top-6 w-3 h-3 rounded-full border-2"
                    style={{ backgroundColor: 'var(--accent-primary)', borderColor: 'var(--bg-surface)' }}
                  />
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded text-xs font-mono font-semibold" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}>
                      {ev.year}
                    </span>
                    <h3 className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {tr(ev.title)}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tr(ev.summary)}
                  </p>
                  <div className="pt-2 border-t text-xs sm:text-sm leading-relaxed" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}>
                    <span className="font-mono text-xs uppercase mr-2" style={{ color: 'var(--accent-bio)' }}>
                      {t.special.bermuda.scientificExplanation}:
                    </span>
                    {tr(ev.explanation)}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!isBermuda && activeTab === 'geography' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: t.special.amazon.journeyTitle, body: tr(region.geography.journey) },
                { title: t.special.amazon.meetingTitle, body: tr(region.geography.meetingOfWaters) },
                { title: t.special.amazon.floodTitle, body: tr(region.geography.floodAndFlyingRivers) }
              ].map((block) => (
                <div
                  key={block.title}
                  className="p-5 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                >
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-bio)' }}>
                    {block.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {block.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {!isBermuda && activeTab === 'layers' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-2.5">
                {(region.forestLayers || []).map((layer) => {
                  const active = selectedLayerId === layer.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className="w-full p-4 rounded-xl border text-left cursor-pointer transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-deep)',
                        borderColor: active ? 'var(--accent-bio)' : 'var(--border-subtle)'
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                          {tr(layer.name)}
                        </span>
                        <span className="font-mono text-xs tabular-nums" style={{ color: 'var(--accent-bio)' }}>
                          {layer.height}
                        </span>
                      </div>
                      <div className="text-xs font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                        {t.special.amazon.sunlight}: {layer.sunlight}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                {(() => {
                  const activeLayer = (region.forestLayers || []).find((l) => l.id === selectedLayerId) || region.forestLayers?.[0];
                  if (!activeLayer) return null;
                  return (
                    <div
                      className="p-6 rounded-xl border space-y-4"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-xl font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {tr(activeLayer.name)}
                        </h3>
                        <button
                          type="button"
                          onClick={() => handleViewLayerIn3D(activeLayer.id)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
                          style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{t.special.viewIn3D}</span>
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                          <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>{t.special.amazon.height}</div>
                          <div className="text-base font-mono font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>{activeLayer.height}</div>
                        </div>
                        <div className="p-3 rounded-lg border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                          <div className="text-[11px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>{t.special.amazon.sunlight}</div>
                          <div className="text-base font-mono font-semibold mt-0.5" style={{ color: 'var(--accent-geo)' }}>{activeLayer.sunlight}</div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {tr(activeLayer.desc)}
                      </p>
                      <div className="p-3.5 rounded-lg border" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                        <div className="text-[11px] font-mono uppercase mb-1" style={{ color: 'var(--accent-bio)' }}>
                          {t.special.amazon.layerWildlife}
                        </div>
                        <div className="text-sm" style={{ color: 'var(--text-primary)' }}>
                          {tr(activeLayer.wildlife)}
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {!isBermuda && activeTab === 'fauna' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(region.species || []).filter((sp) => sp.category !== 'plant').map(renderSpeciesCard)}
            </div>
          )}

          {!isBermuda && activeTab === 'flora' && (
            <div className="space-y-6">
              <p className="text-sm sm:text-base leading-relaxed max-w-4xl" style={{ color: 'var(--text-primary)' }}>
                {tr(region.floraSummary)}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {(region.species || []).filter((sp) => sp.category === 'plant').map(renderSpeciesCard)}
              </div>
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase" style={{ color: 'var(--accent-bio)' }}>
                  {t.special.amazon.extraFloraTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {(region.extraFlora || []).map((item) => (
                    <div
                      key={item.latin}
                      className="p-4 rounded-xl border space-y-1.5"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                    >
                      <h4 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                        {tr(item.name)}
                      </h4>
                      <p className="text-xs font-mono italic" style={{ color: 'var(--text-muted)' }}>
                        {item.latin}
                      </p>
                      <p className="text-xs leading-relaxed pt-1" style={{ color: 'var(--text-secondary)' }}>
                        {tr(item.desc)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {!isBermuda && activeTab === 'ecology' && (
            <div className="space-y-5">
              <div
                className="p-5 rounded-xl border space-y-2"
                style={{ backgroundColor: 'var(--geo-soft)', borderColor: 'var(--accent-geo)' }}
              >
                <h3 className="text-base font-semibold" style={{ color: 'var(--accent-geo)' }}>
                  {tr(region.ecology.lungsMythTitle)}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {tr(region.ecology.lungsMythBody)}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-danger)' }}>
                    {t.islandPage.threats}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tr(region.ecology.threats)}
                  </p>
                </div>
                <div className="p-5 rounded-xl border space-y-2" style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-bio)' }}>
                    {t.islandPage.conservation}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {tr(region.ecology.conservation)}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'quiz' && (
            <div className="space-y-5 max-w-3xl">
              {quizList.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const opts = tr(q.options);
                return (
                  <div
                    key={qIdx}
                    className="p-5 rounded-xl border space-y-3"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      {t.islandPage.quizProgress} {qIdx + 1} / {quizList.length}
                    </div>
                    <h3 className="text-base font-medium" style={{ color: 'var(--text-primary)' }}>
                      {tr(q.question)}
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {(Array.isArray(opts) ? opts : []).map((opt, optIdx) => {
                        const isPicked = chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let borderColor = 'var(--border-subtle)';
                        let bg = 'var(--bg-surface)';
                        if (chosen !== undefined) {
                          if (isCorrect) {
                            borderColor = 'var(--accent-bio)';
                            bg = 'var(--bio-soft)';
                          } else if (isPicked) {
                            borderColor = 'var(--accent-danger)';
                            bg = 'rgba(224, 108, 117, 0.16)';
                          }
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={chosen !== undefined}
                            onClick={() => handleAnswer(qIdx, optIdx)}
                            className="px-3.5 py-2.5 rounded-lg border text-left text-sm flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default"
                            style={{ backgroundColor: bg, borderColor, color: 'var(--text-primary)' }}
                          >
                            <span>{opt}</span>
                            {chosen !== undefined && isCorrect && (
                              <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-bio)' }} />
                            )}
                            {chosen !== undefined && isPicked && !isCorrect && (
                              <XCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-danger)' }} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <p className="text-xs leading-relaxed pt-1" style={{ color: 'var(--text-secondary)' }}>
                        {tr(q.explanation)}
                      </p>
                    )}
                  </div>
                );
              })}

              {allAnswered && (
                <div
                  className="p-5 rounded-xl border flex flex-wrap items-center justify-between gap-4"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)' }}
                >
                  <div>
                    <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      {t.islandPage.quizScore}
                    </div>
                    <div className="text-2xl font-mono font-bold tabular-nums" style={{ color: scorePercent >= 60 ? 'var(--accent-bio)' : 'var(--accent-geo)' }}>
                      {correctCount} / {quizList.length} ({scorePercent}%)
                    </div>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                      {scorePercent >= 60 ? t.islandPage.quizPassed : t.islandPage.quizTryAgain}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setQuizAnswers({})}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer"
                    style={{ backgroundColor: 'var(--accent-primary)', color: 'var(--accent-ink)' }}
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>{t.actions.retryQuiz}</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={region.gallery || []}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </div>
  );
}
