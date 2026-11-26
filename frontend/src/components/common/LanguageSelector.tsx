import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Language } from '../../i18n/translations';

interface LanguageSelectorProps {
  compact?: boolean;
}

export default function LanguageSelector({ compact }: LanguageSelectorProps) {
  const { language, setLanguage } = useAuth();

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {!compact && <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Language:</span>}
      <button
        onClick={() => setLanguage('ENGLISH')}
        style={{
          padding: compact ? '4px 8px' : '6px 12px',
          borderRadius: 'var(--radius-sm)',
          border: '1.5px solid',
          borderColor: language === 'ENGLISH' ? 'var(--color-primary)' : 'var(--color-border)',
          background: language === 'ENGLISH' ? 'var(--color-primary)' : 'white',
          color: language === 'ENGLISH' ? 'white' : 'var(--color-text-secondary)',
          cursor: 'pointer',
          fontSize: compact ? '0.75rem' : '0.85rem',
          fontWeight: 500,
          transition: 'all 0.2s',
        }}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('TELUGU')}
        style={{
          padding: compact ? '4px 8px' : '6px 12px',
          borderRadius: 'var(--radius-sm)',
          border: '1.5px solid',
          borderColor: language === 'TELUGU' ? 'var(--color-primary)' : 'var(--color-border)',
          background: language === 'TELUGU' ? 'var(--color-primary)' : 'white',
          color: language === 'TELUGU' ? 'white' : 'var(--color-text-secondary)',
          cursor: 'pointer',
          fontSize: compact ? '0.75rem' : '0.85rem',
          fontWeight: 500,
          transition: 'all 0.2s',
          fontFamily: 'Noto Sans Telugu, sans-serif',
        }}
      >
        తెలుగు
      </button>
    </div>
  );
}
