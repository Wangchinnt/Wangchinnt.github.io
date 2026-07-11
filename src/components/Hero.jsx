import { useI18n } from '../context/I18nContext';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section id="hero" className="hero-grid" style={{
      padding: '56px 0 64px', marginBottom: 8, animation: 'fadeUp 0.6s ease both',
    }}>
      <div>
        <div style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 14,
          color: 'var(--accent)', marginBottom: 20
        }}>
          {t.heroGreeting}
        </div>
        <h1 className="hero-title" style={{
          lineHeight: 1.05, fontWeight: 800, margin: '0 0 20px',
          letterSpacing: '-0.02em', backgroundSize: '200% 200%',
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
          <a href="#work" className="btn-accent" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: 'var(--accent-contrast)',
            padding: '12px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}>
            {t.heroViewProjects}
          </a>
          <a href="#contact" className="btn-outline" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid var(--border)', color: 'var(--fg)',
            padding: '12px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14,
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}>
            {t.heroGetInTouch}
          </a>
        </div>
      </div>
      <div className="hero-avatar" style={{
        borderRadius: 18, overflow: 'hidden',
        border: '2px solid var(--border)',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}>
        <img src={profileImg} alt="Ta Quang Chien" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </section>
  );
}
