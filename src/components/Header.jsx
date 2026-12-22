import React, { useState, useEffect } from 'react';
import { Search, Sun, Moon, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header({ currentPath, navigate, onOpenSearch }) {
  const { lang, setLang, theme, toggleTheme, t } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onOpenSearch]);

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/catalog', label: t.nav.catalog },
    { path: '/wildlife', label: t.nav.wildlife },
    { path: '/compare', label: t.nav.compare }
  ];

  const isActive = (path) => {
    if (path === '/') return currentPath === '/' || currentPath === '';
    return currentPath.startsWith(path);
  };

  return (
    <header
      className="sticky top-0 z-40 h-16 border-b surface-transition"
      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => {
            navigate('/');
            setMobileOpen(false);
          }}
          className="flex items-center gap-2.5 cursor-pointer focus:outline-none shrink-0"
        >
          <img src="/saviconn.svg" alt="Pangea" className="w-8 h-8 rounded-lg" />
          <span className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            {t.brand}
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className="px-3.5 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs sm:text-sm cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-deep)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)'
            }}
            aria-label={t.actions.search}
          >
            <Search className="w-4 h-4" />
            <span className="hidden lg:inline">{t.actions.search}</span>
            <kbd
              className="hidden sm:inline-block px-1.5 py-0.5 text-[11px] font-mono rounded border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              Ctrl+K
            </kbd>
          </button>

          <div
            className="hidden sm:flex items-center rounded-md border p-0.5"
            style={{ backgroundColor: 'var(--bg-deep)', borderColor: 'var(--border-subtle)' }}
          >
            {['uz', 'en', 'ru'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className="px-2 py-1 text-xs font-mono uppercase rounded cursor-pointer transition-colors"
                style={{
                  backgroundColor: lang === code ? 'var(--bg-elevated)' : 'transparent',
                  color: lang === code ? 'var(--text-primary)' : 'var(--text-muted)'
                }}
              >
                {code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-md border cursor-pointer transition-colors"
            style={{
              backgroundColor: 'var(--bg-deep)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-md border cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-deep)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)'
            }}
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden border-b px-4 py-4 space-y-3"
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setMobileOpen(false);
                  }}
                  className="text-left px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
                    color: active ? 'var(--text-primary)' : 'var(--text-secondary)'
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
            {['uz', 'en', 'ru'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                className="flex-1 py-1.5 text-xs font-mono uppercase rounded border cursor-pointer"
                style={{
                  backgroundColor: lang === code ? 'var(--bg-elevated)' : 'var(--bg-deep)',
                  borderColor: lang === code ? 'var(--border-strong)' : 'var(--border-subtle)',
                  color: lang === code ? 'var(--text-primary)' : 'var(--text-muted)'
                }}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
