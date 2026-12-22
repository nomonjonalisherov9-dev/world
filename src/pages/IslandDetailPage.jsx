import React, { useState, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Scale,
  Play,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Compass,
  BookOpen,
  Mountain,
  Leaf,
  ShieldAlert,
  HelpCircle,
  Layers
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import Island3DView from '../components/Island3DView';
import SmartImage from '../components/SmartImage';
import LightboxModal from '../components/LightboxModal';
import { getIucnStyle } from '../components/SpeciesModal';

function getYoutubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export default function IslandDetailPage({ islandId, navigate, onSelectSpecies }) {
  const { islands, quizResults, saveQuizResult, addToCompare, t, tr } = useApp();
  const island = islands.find((i) => i.id === islandId) || islands[0];

  const [activeTab, setActiveTab] = useState('overview');
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [autoTourSignal, setAutoTourSignal] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState({});
  const top3DRef = useRef(null);

  const similarIslands = useMemo(() => {
    if (!island) return [];
    return islands
      .filter((item) => item.id !== island.id)
      .sort((a, b) => {
        const aScore = (a.biome === island.biome ? 2 : 0) + (a.ocean === island.ocean ? 1 : 0);
        const bScore = (b.biome === island.biome ? 2 : 0) + (b.ocean === island.ocean ? 1 : 0);
        return bScore - aScore;
      })
      .slice(0, 3);
  }, [islands, island]);

  if (!island) return null;

  const ytEmbed = getYoutubeEmbedUrl(island.videoUrl);
  const isMp4 = island.videoUrl && /\.mp4($|\?)/i.test(island.videoUrl);
  const learned = (quizResults[island.id] || 0) >= 60;

  const passportItems = [
    { label: t.passport.ocean, value: t.oceans[island.ocean] },
    { label: t.passport.country, value: tr(island.country) },
    { label: t.passport.area, value: `${island.areaKm2.toLocaleString()} km²`, mono: true },
    { label: t.passport.elevation, value: `${island.elevationM.toLocaleString()} m`, mono: true },
    { label: t.passport.climate, value: tr(island.climate) },
    { label: t.passport.origin, value: t.origins[island.origin] },
    { label: t.passport.population, value: island.population, mono: true },
    { label: t.passport.endemicRate, value: `${island.endemicPercent}%`, mono: true },
    { label: t.passport.coordinates, value: `${island.coordinates.lat}°, ${island.coordinates.lng}°`, mono: true }
  ];

  const tabs = [
    { id: 'overview', label: t.tabs.overview, icon: BookOpen },
    { id: 'geography', label: t.tabs.geography, icon: Mountain },
    { id: 'biology', label: t.tabs.biology, icon: Leaf },
    { id: 'ecology', label: t.tabs.ecology, icon: ShieldAlert },
    { id: 'quiz', label: t.tabs.quiz, icon: HelpCircle },
    { id: 'similar', label: t.tabs.similar, icon: Layers }
  ];

  const quizList = island.quiz || [];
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
      saveQuizResult(island.id, Math.round((nextCorrect / quizList.length) * 100));
    }
  };

  const handleLaunchAutoTour = () => {
    setAutoTourSignal((n) => n + 1);
    top3DRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => navigate('/catalog')}
            className="inline-flex items-center gap-1.5 text-xs font-mono cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.actions.backToCatalog}</span>
          </button>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              {tr(island.name)}
            </h1>
            <span
              className="px-2.5 py-1 rounded text-xs font-mono uppercase"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}
            >
              {t.biomes[island.biome]}
            </span>
            {learned && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono"
                style={{ backgroundColor: 'var(--bio-soft)', color: 'var(--accent-bio)' }}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.filters.learned} ({quizResults[island.id]}%)
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            addToCompare(island.id);
            navigate('/compare');
          }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium cursor-pointer"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
        >
          <Scale className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
          <span>{t.actions.addToCompare}</span>
        </button>
      </div>

      <div ref={top3DRef}>
        <Island3DView
          island={island}
          autoTourSignal={autoTourSignal}
          onSelectSpecies={onSelectSpecies}
        />
      </div>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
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
              className={`text-sm font-medium mt-1 ${item.mono ? 'font-mono tabular-nums' : ''}`}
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
                title={tr(island.name)}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : isMp4 ? (
            <video src={island.videoUrl} controls className="w-full aspect-video bg-black" />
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
                  {t.controls3D.autoTour} · {tr(island.name)}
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
            {(island.gallery || []).slice(0, 4).map((img, idx) => (
              <button
                key={img.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-video rounded-lg overflow-hidden border text-left cursor-pointer"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <SmartImage src={img.src || ''} alt={tr(img.caption)} variant={img.theme || island.biome} />
                <div
                  className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 text-xs truncate"
                  style={{ backgroundColor: 'rgba(6, 20, 27, 0.82)', color: '#E6EBEA' }}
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
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <p className="text-base leading-relaxed max-w-4xl" style={{ color: 'var(--text-primary)' }}>
                {tr(island.overview)}
              </p>
              <div className="space-y-3">
                <h3 className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--accent-primary)' }}>
                  {t.islandPage.keyFacts}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {(island.facts || []).map((fact, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg border flex items-start gap-3"
                      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                    >
                      <span className="font-mono text-xs px-2 py-0.5 rounded shrink-0" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-primary)' }}>
                        0{idx + 1}
                      </span>
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {tr(fact)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'geography' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { title: t.islandPage.relief, body: tr(island.geography?.relief) },
                { title: t.islandPage.climateDetail, body: tr(island.geography?.climateDetail) },
                { title: t.islandPage.hydrology, body: tr(island.geography?.hydrology) }
              ].map((block) => (
                <div
                  key={block.title}
                  className="p-5 rounded-xl border space-y-2"
                  style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                >
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-geo)' }}>
                    {block.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {block.body}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'biology' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {(island.species || []).map((sp) => {
                const badge = getIucnStyle(sp.iucn);
                return (
                  <article
                    key={sp.id}
                    onClick={() => onSelectSpecies({ ...sp, islandId: island.id, islandName: island.name })}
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
              })}
            </div>
          )}

          {activeTab === 'ecology' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div
                className="p-5 rounded-xl border space-y-2"
                style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-danger)' }}>
                  {t.islandPage.threats}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tr(island.ecology?.threats)}
                </p>
              </div>
              <div
                className="p-5 rounded-xl border space-y-2"
                style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
              >
                <h3 className="text-sm font-semibold" style={{ color: 'var(--accent-bio)' }}>
                  {t.islandPage.conservation}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {tr(island.ecology?.conservation)}
                </p>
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

          {activeTab === 'similar' && (
            <div className="space-y-4">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {t.islandPage.similarSubtitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {similarIslands.map((sim) => (
                  <div
                    key={sim.id}
                    className="rounded-xl border overflow-hidden flex flex-col"
                    style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="h-32 cursor-pointer" onClick={() => navigate(`/island/${sim.id}`)}>
                      <SmartImage src={sim.coverImage} alt={tr(sim.name)} variant={sim.biome} />
                    </div>
                    <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-semibold text-base" style={{ color: 'var(--text-primary)' }}>
                          {tr(sim.name)}
                        </h4>
                        <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                          {t.biomes[sim.biome]} · {t.oceans[sim.ocean]}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            addToCompare(sim.id);
                            navigate('/compare');
                          }}
                          className="text-xs font-mono cursor-pointer"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {t.nav.compare}
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/island/${sim.id}`)}
                          className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          <span>3D</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={island.gallery || []}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
        onClose={() => setLightboxIdx(null)}
      />
    </div>
  );
}
