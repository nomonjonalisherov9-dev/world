import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import SmartImage from './SmartImage';
import { useApp } from '../context/AppContext';

export default function LightboxModal({ items, activeIndex, onChangeIndex, onClose }) {
  const { tr } = useApp();

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length, onChangeIndex, onClose]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-xl border overflow-hidden"
        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-video">
          <SmartImage src={current.src || ''} alt={tr(current.caption)} variant={current.theme || 'tropical'} />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-lg border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <X className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-lg border cursor-pointer"
            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
        <div className="px-5 py-3 flex items-center justify-between text-sm" style={{ color: 'var(--text-primary)' }}>
          <span>{tr(current.caption)}</span>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            {activeIndex + 1} / {items.length}
          </span>
        </div>
      </div>
    </div>
  );
}
