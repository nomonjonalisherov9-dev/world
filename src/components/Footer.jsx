import React from 'react';
import { Send, Shield } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Footer({ onOpenAdmin }) {
  const { t } = useApp();

  return (
    <footer
      className="border-t surface-transition"
      style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <img src="/saviconn.svg" alt="Pangea" className="w-6 h-6 rounded" />
              <span className="font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {t.brand}
              </span>
            </div>
            <p className="text-sm max-w-md" style={{ color: 'var(--text-secondary)' }}>
              {t.tagline}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {t.footer.storageNote}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm">
            <div>
              <div className="text-xs font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                {t.footer.authorLabel}
              </div>
              <div className="font-medium" style={{ color: 'var(--text-primary)' }}>
                Nomonjon Alisherov
              </div>
            </div>

            <a
              href="https://t.me/nomonjon_alisherov"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border text-sm font-medium transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--accent-primary)'
              }}
            >
              <Send className="w-4 h-4" />
              <span>@nomonjon_alisherov</span>
            </a>
          </div>
        </div>

        <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs" style={{ color: 'var(--text-muted)' }}>
          <span>
            © {new Date().getFullYear()} {t.brand} — Nomonjon Alisherov. {t.footer.rights}
          </span>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-[11px] font-mono cursor-pointer transition-colors"
            style={{
              backgroundColor: 'transparent',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)'
            }}
          >
            <Shield className="w-3 h-3" />
            <span>{t.footer.adminButton}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
