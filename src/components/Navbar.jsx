import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import Logo from './Logo';

export default function Navbar({ funMode, onToggleFun }) {
  const { theme, toggleTheme } = useTheme();
  const { lang, t, toggleLang } = useI18n();

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '16px 0', position: 'sticky', top: 0,
      background: 'var(--nav-bg)', backdropFilter: 'blur(8px)', zIndex: 10,
      borderBottom: '1px solid var(--border-soft)'
    }}>
      <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10 }}
        onMouseEnter={e => e.currentTarget.style.textDecoration = 'none'}>
        <Logo size={30} />
        <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.25 }}>
          <span style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--fg)', letterSpacing: '-0.01em' }}>
            Ta Quang Chien
          </span>
          <span style={{
            fontFamily: "'JetBrains Mono',monospace", fontSize: 11,
            color: 'var(--accent)', letterSpacing: '0.02em'
          }}>
            Wangchinn.t()
          </span>
        </span>
      </a>
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 14 }}>
        <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <a href="#about" style={{ color: 'var(--muted)', paddingBottom: 4, borderBottom: '2px solid transparent', transition: 'color 0.2s, border-color 0.25s' }}
          onMouseEnter={e => { e.target.style.color = 'var(--section-about)'; e.target.style.borderColor = 'var(--section-about)'; }}
          onMouseLeave={e => { e.target.style.color = ''; e.target.style.borderColor = 'transparent'; }}>
          {t.navAbout}
        </a>
        <a href="#work" style={{ color: 'var(--muted)', paddingBottom: 4, borderBottom: '2px solid transparent', transition: 'color 0.2s, border-color 0.25s' }}
          onMouseEnter={e => { e.target.style.color = 'var(--section-work)'; e.target.style.borderColor = 'var(--section-work)'; }}
          onMouseLeave={e => { e.target.style.color = ''; e.target.style.borderColor = 'transparent'; }}>
          {t.navWork}
        </a>
        <a href="#experience" style={{ color: 'var(--muted)', paddingBottom: 4, borderBottom: '2px solid transparent', transition: 'color 0.2s, border-color 0.25s' }}
          onMouseEnter={e => { e.target.style.color = 'var(--section-experience)'; e.target.style.borderColor = 'var(--section-experience)'; }}
          onMouseLeave={e => { e.target.style.color = ''; e.target.style.borderColor = 'transparent'; }}>
          {t.navExperience}
        </a>
        <a href="#contact" style={{ color: 'var(--muted)', paddingBottom: 4, borderBottom: '2px solid transparent', transition: 'color 0.2s, border-color 0.25s' }}
          onMouseEnter={e => { e.target.style.color = 'var(--section-contact)'; e.target.style.borderColor = 'var(--section-contact)'; }}
          onMouseLeave={e => { e.target.style.color = ''; e.target.style.borderColor = 'transparent'; }}>
          {t.navContact}
        </a>
        </div>
        <button onClick={toggleLang} style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--fg)',
          background: 'transparent', border: '1px solid var(--border)', borderRadius: 6,
          padding: '7px 12px', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
          transition: 'transform 0.15s, border-color 0.2s'
        }}
          onMouseEnter={e => e.target.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.target.style.borderColor = ''}
          onMouseDown={e => e.target.style.transform = 'scale(0.94)'}
          onMouseUp={e => e.target.style.transform = ''}>
          {lang === 'en' ? 'VI' : 'EN'}
        </button>
        <button onClick={toggleTheme} style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--fg)',
          background: 'transparent', border: '1px solid var(--border)', borderRadius: 6,
          padding: '7px 12px', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
          transition: 'transform 0.15s, border-color 0.2s'
        }}
          onMouseEnter={e => e.target.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.target.style.borderColor = ''}
          onMouseDown={e => e.target.style.transform = 'scale(0.94)'}
          onMouseUp={e => e.target.style.transform = ''}>
          {theme === 'dark' ? '☾ Dark' : '☀ Light'}
        </button>
        <button onClick={onToggleFun} style={{
          fontFamily: "'JetBrains Mono',monospace", fontSize: 12,
          color: funMode ? 'var(--accent)' : 'var(--muted)',
          background: 'transparent', border: '1px solid var(--border)', borderRadius: 6,
          padding: '7px 12px', cursor: 'pointer', whiteSpace: 'nowrap', flexShrink: 0,
          transition: 'transform 0.15s, border-color 0.2s'
        }}
          onMouseEnter={e => e.target.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.target.style.borderColor = ''}
          onMouseDown={e => e.target.style.transform = 'scale(0.94)'}
          onMouseUp={e => e.target.style.transform = ''}>
          {funMode ? '✦ Fun' : '✦ Off'}
        </button>
      </div>
    </nav>
  );
}
