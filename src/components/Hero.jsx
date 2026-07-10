import { useI18n } from '../context/I18nContext';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section id="hero" style={{
      padding: '50px 0 64px', marginBottom: 44, minHeight: '100vh', animation: 'fadeUp 0.6s ease both',
      display: 'grid', gridTemplateColumns: '1fr 200px', gap: 40, alignItems: 'center'
    }}>
      <div>
        <div style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 14,
          color: 'var(--accent)', marginBottom: 20
        }}>
          {t.heroGreeting}
        </div>
        <h1 style={{
          fontSize: 60, lineHeight: 1.05, fontWeight: 800, margin: '0 0 20px',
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
          <a href="#work" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'var(--accent)', color: 'var(--accent-contrast)',
            padding: '12px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14,
            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(110,231,200,0.3)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
            {t.heroViewProjects}
          </a>
          <a href="#contact" style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid var(--border)', color: 'var(--fg)',
            padding: '12px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14,
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--accent)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
            {t.heroGetInTouch}
          </a>
          <a href="./TaQuangChien_CV.pdf" download style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px dashed var(--border)', color: 'var(--muted)',
            padding: '12px 22px', borderRadius: 6, fontWeight: 600, fontSize: 14,
            transition: 'transform 0.2s ease, border-color 0.2s ease',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.borderColor = 'var(--muted-strong)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.borderColor = ''; }}>
            {t.heroDownloadCV}
          </a>
        </div>
      </div>
      <div style={{
        width: 200, height: 200, borderRadius: 16, overflow: 'hidden',
        border: '2px solid var(--border)', justifySelf: 'end',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
        <img src={profileImg} alt="Ta Quang Chien" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </section>
  );
}
