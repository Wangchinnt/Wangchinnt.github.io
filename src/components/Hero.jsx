import { useI18n } from '../context/I18nContext';
import LabScene from './LabScene';
import { useTheme } from '../context/ThemeContext';
import portraitNight from '../assets/pixel/portrait.png';
import portraitDay from '../assets/pixel/portrait-day.png';

export default function Hero({ animated }) {
  const { t } = useI18n();
  const { theme } = useTheme();

  return (
    <section id="hero" className="hero">
      <div className="hero-grid">
        <div>
          <div style={{
            fontFamily: "'VT323',monospace", fontSize: 24, lineHeight: 1,
            color: 'var(--accent)', marginBottom: 20
          }}>
            {t.heroGreeting}
          </div>
          <h1 className="hero-title" style={{
            fontFamily: "'Pixelify Sans','Inter',sans-serif",
            lineHeight: 1.05, fontWeight: 700, margin: '0 0 20px', backgroundSize: '200% 200%',
            background: 'var(--hero-gradient)',
            WebkitBackgroundClip: 'text', backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'shimmer 4s ease infinite',
          }}>
            Ta Quang Chien
          </h1>
          <div style={{ fontSize: 22, color: 'var(--muted-strong)', fontWeight: 500, marginBottom: 24 }}>
            {t.heroRole}
          </div>
          <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 580, margin: '0 0 32px' }}>
            {t.heroBio}
          </p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <a href="#work" className="btn-accent px-btn" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'var(--accent)', color: 'var(--accent-contrast)',
              padding: '12px 22px', fontWeight: 600, fontSize: 14,
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
            }}>
              {t.heroViewProjects}
            </a>
            <a href="#contact" className="btn-outline px-btn" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              color: 'var(--fg)',
              padding: '12px 22px', fontWeight: 600, fontSize: 14,
              transition: 'transform 0.2s ease, border-color 0.2s ease',
            }}>
              {t.heroGetInTouch}
            </a>
          </div>
        </div>
        <div className="hero-avatar px-frame" style={{
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}>
          <img src={theme === 'dark' ? portraitNight : portraitDay} alt="Ta Quang Chien" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', imageRendering: 'pixelated' }} />
        </div>
      </div>
      <LabScene animated={animated} />
    </section>
  );
}
