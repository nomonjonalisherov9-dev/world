import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function BackgroundSlider() {
  const { sliderConfig, activeSlideIndex, setActiveSlideIndex, theme, t, tr } = useApp();
  const slides = sliderConfig.slides || [];
  const intervalMs = Math.max(4, Number(sliderConfig.intervalSeconds) || 20) * 1000;

  const [isPlaying, setIsPlaying] = useState(Boolean(sliderConfig.autoPlay));
  const [hovered, setHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setIsPlaying(Boolean(sliderConfig.autoPlay));
  }, [sliderConfig.autoPlay]);

  useEffect(() => {
    if (!isPlaying || hovered || slides.length <= 1) return undefined;
    const stepMs = 100;
    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (stepMs / intervalMs) * 100;
        if (next >= 100) {
          setActiveSlideIndex((idx) => (idx + 1) % slides.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => clearInterval(timer);
  }, [isPlaying, hovered, slides.length, intervalMs, setActiveSlideIndex]);

  if (!slides.length) return null;

  const safeIdx = activeSlideIndex % slides.length;
  const current = slides[safeIdx];

  const handleStep = (dir) => {
    setProgress(0);
    setActiveSlideIndex((idx) => (idx + dir + slides.length) % slides.length);
  };

  return (
    <section
      className="border-t surface-transition"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {t.slider.label}
            </span>
            <span className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
              {tr(current.name)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-1">
              {slides.map((sl, idx) => {
                const pal = sl[theme] || sl.dark;
                const active = idx === safeIdx;
                return (
                  <button
                    key={sl.id}
                    type="button"
                    onClick={() => {
                      setActiveSlideIndex(idx);
                      setProgress(0);
                    }}
                    title={tr(sl.name)}
                    className="w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer transition-transform"
                    style={{
                      backgroundColor: pal.bgApp,
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      transform: active ? 'scale(1.12)' : 'scale(1)'
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pal.accentPrimary }} />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(-1)}
              className="p-1.5 rounded border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              aria-label="Previous ambience"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              className="p-1.5 rounded border cursor-pointer"
              style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
              aria-label="Next ambience"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono cursor-pointer"
              style={{
                backgroundColor: isPlaying ? 'var(--bg-elevated)' : 'var(--bg-deep)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)'
              }}
            >
              {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
              <span className="hidden sm:inline">{isPlaying ? t.slider.active : t.slider.paused}</span>
            </button>
          </div>
        </div>

        <div className="mt-2.5 h-0.5 w-full rounded overflow-hidden" style={{ backgroundColor: 'var(--bg-deep)' }}>
          <div
            className="h-full transition-all duration-150"
            style={{ width: `${progress}%`, backgroundColor: 'var(--accent-primary)' }}
          />
        </div>
      </div>
    </section>
  );
}
