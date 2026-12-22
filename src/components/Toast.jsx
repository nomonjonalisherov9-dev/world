import React from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;

  const isDanger = toast.tone === 'danger';

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div
        className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg border shadow-lg text-sm font-medium"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          borderColor: isDanger ? 'var(--accent-danger)' : 'var(--border-strong)',
          color: 'var(--text-primary)'
        }}
      >
        {isDanger ? (
          <AlertCircle className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-danger)' }} />
        ) : (
          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-bio)' }} />
        )}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}
