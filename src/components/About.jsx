import { useI18n } from '../context/I18nContext';
import Section from './Section';

export default function About() {
  const { t } = useI18n();

  return (
    <Section id="about" badge={t.aboutBadge} badgeColor="var(--section-about)">
      <p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--muted-strong)', maxWidth: 640, margin: '0 0 28px' }}>
        {t.aboutBio}
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 20, maxWidth: 640, marginBottom: 28 }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)' }}>
          2021 — 2025
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{t.degree}</div>
          <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 2 }}>{t.school}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 20, maxWidth: 640 }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)' }}>
          {t.languagesLabel}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
            color: 'var(--muted-strong)', background: 'var(--chip-bg)',
            border: '1px solid var(--border)', padding: '6px 10px', borderRadius: 5,
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--section-about)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
            🇻🇳 {t.langVi}
          </span>
          <span style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
            color: 'var(--muted-strong)', background: 'var(--chip-bg)',
            border: '1px solid var(--border)', padding: '6px 10px', borderRadius: 5,
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--section-about)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
            🇬🇧 {t.langEn}
          </span>
        </div>
      </div>
    </Section>
  );
}
