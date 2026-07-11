import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import Logo from './Logo';

const navItems = [
  { href: '#about', key: 'navAbout', color: 'var(--section-about)' },
  { href: '#work', key: 'navWork', color: 'var(--section-work)' },
  { href: '#experience', key: 'navExperience', color: 'var(--section-experience)' },
  { href: '#contact', key: 'navContact', color: 'var(--section-contact)' },
];

const navBtnStyle = {
  fontFamily: "'JetBrains Mono',monospace", color: 'var(--fg)',
  background: 'transparent', border: '1px solid var(--border)', borderRadius: 6,
  cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
  transition: 'transform 0.15s, border-color 0.2s',
};

export default function Navbar({ funMode, onToggleFun }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="site-nav" style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 0', position: 'sticky', top: 0,
      background: 'var(--nav-bg)', backdropFilter: 'blur(8px)', zIndex: 10,
      borderBottom: '1px solid var(--border-soft)'
    }}>
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Logo size={30} />
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.01em' }}>
            Ta Quang Chien
          </span>
          <span className="brand-sub" style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
            color: 'var(--accent)', letterSpacing: '0.02em'
          }}>
            Wangchinn.t()
          </span>
        </span>
      </a>
      <div className="nav-actions" style={{ display: 'flex', alignItems: 'center', fontSize: 14 }}>
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          {navItems.map(item => (
            <a key={item.href} href={item.href} className="nav-link" style={{ '--link-color': item.color }}>
              {t[item.key]}
            </a>
          ))}
        </div>
        <button onClick={toggleLang} className="nav-btn" style={navBtnStyle}>
          {lang === 'en' ? 'VI' : 'EN'}
        </button>
        <button onClick={toggleTheme} className="nav-btn" style={navBtnStyle}>
          {theme === 'dark' ? '☾ Dark' : '☀ Light'}
        </button>
        <button onClick={onToggleFun} className="nav-btn" style={{
          ...navBtnStyle,
          color: funMode ? 'var(--accent)' : 'var(--muted)',
        }}>
          {funMode ? '✦ Fun' : '✦ Off'}
        </button>
        <button
          onClick={() => setMenuOpen(o => !o)}
          className="nav-btn nav-burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          style={navBtnStyle}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-menu">
          {navItems.map(item => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              <span style={{
                width: 6, height: 6, borderRadius: '50%',
                background: item.color, flexShrink: 0
              }} />
              {t[item.key]}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
