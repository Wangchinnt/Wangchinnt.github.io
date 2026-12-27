import { useI18n } from '../context/I18nContext';
import Section from './Section';
import suitcaseArt from '../assets/pixel/suitcase.png';

export default function About() {
  const { t } = useI18n();

  return (
    <Section id="about" badge={t.aboutBadge} badgeColor="var(--section-about)" art={{ src: suitcaseArt, w: 35, h: 44 }}>
      <p style={{ fontSize: 19, lineHeight: 1.7, color: 'var(--muted-strong)', maxWidth: 640, margin: '0 0 28px' }}>
        {t.aboutBio}
      </p>
      <div className="meta-row" style={{ maxWidth: 640, marginBottom: 28 }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)' }}>
          2021 — 2025
        </div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{t.degree}</div>
          <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 2 }}>{t.school}</div>
        </div>
      </div>
      <div className="meta-row" style={{ maxWidth: 640 }}>
        <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)' }}>
          {t.languagesLabel}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <span className="hover-chip px-chip" style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
            color: 'var(--muted-strong)', background: 'var(--chip-bg)',
            padding: '6px 10px',
            transition: 'transform 0.2s ease, border-color 0.2s ease',
            '--chip-hover': 'var(--section-about)',
          }}>
            🇻🇳 {t.langVi}
          </span>
          <span className="hover-chip px-chip" style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
            color: 'var(--muted-strong)', background: 'var(--chip-bg)',
            padding: '6px 10px',
            transition: 'transform 0.2s ease, border-color 0.2s ease',
            '--chip-hover': 'var(--section-about)',
          }}>
            🇬🇧 {t.langEn}
          </span>
        </div>
      </div>
    </Section>
  );
}
