import { useI18n } from '../context/I18nContext';
import Logo from './Logo';

const navItems = [
  { href: '#about', key: 'navAbout' },
  { href: '#work', key: 'navWork' },
  { href: '#experience', key: 'navExperience' },
  { href: '#contact', key: 'navContact' },
];

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer style={{ borderTop: '1px solid var(--border)', marginTop: 40 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 32px 28px' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
          gap: 32, flexWrap: 'wrap', marginBottom: 32
        }}>
          <div style={{ maxWidth: 320 }}>
            <a href="#hero" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <Logo size={28} />
              <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--fg)' }}>Ta Quang Chien</span>
            </a>
            <p style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--muted)', margin: 0 }}>
              {t.footerTagline}
            </p>
          </div>
          <nav style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13.5 }}>
            {navItems.map(item => (
              <a key={item.href} href={item.href} style={{ color: 'var(--muted)', transition: 'color 0.2s ease' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--fg)'}
                onMouseLeave={e => e.currentTarget.style.color = ''}>
                {t[item.key]}
              </a>
            ))}
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontFamily: "'JetBrains Mono',monospace", fontSize: 13 }}>
            <a href="mailto:tqchien@ictu.edu.vn" style={{ color: 'var(--muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = ''}>
              ✉ tqchien@ictu.edu.vn
            </a>
            <a href="https://github.com/Wangchinnt" target="_blank" rel="noreferrer" style={{ color: 'var(--muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = ''}>
              ⌥ github/Wangchinnt
            </a>
            <a href="https://linkedin.com/in/wangchinnt" target="_blank" rel="noreferrer" style={{ color: 'var(--muted)', transition: 'color 0.2s ease' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = ''}>
              in linkedin/wangchinnt
            </a>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid var(--border-soft)', paddingTop: 16,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          gap: 12, flexWrap: 'wrap',
          fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--muted)'
        }}>
          <span>{t.footer}</span>
          <span>{t.footerBuilt}</span>
        </div>
      </div>
    </footer>
  );
}
