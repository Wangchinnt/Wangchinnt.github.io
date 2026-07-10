import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';

const SECTION_IDS = ['hero', 'about', 'skills', 'work', 'experience', 'honors', 'contact'];

export default function Baymax({ enabled, onSectionChange }) {
  const { t } = useI18n();
  const [activeSection, setActiveSection] = useState('hero');
  const [showBubble, setShowBubble] = useState(true);
  const prevSection = useRef('hero');

  useEffect(() => {
    if (!enabled) { setActiveSection('hero'); return; }
    const sections = SECTION_IDS.map(id => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        let best = null;
        let bestRatio = 0;
        for (const entry of entries) {
          if (entry.intersectionRatio > bestRatio) {
            bestRatio = entry.intersectionRatio;
            best = entry.target.id;
          }
        }
        if (best && best !== prevSection.current) {
          prevSection.current = best;
          setActiveSection(best);
          setShowBubble(false);
          requestAnimationFrame(() => setShowBubble(true));
          if (onSectionChange) onSectionChange(best);
        }
      },
      { threshold: [0, 0.15, 0.3, 0.5, 0.7, 1] }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, [enabled, onSectionChange]);

  if (!enabled) return null;

  const sectionKey = activeSection === 'hero' ? 'hero'
    : activeSection === 'about' ? 'about'
    : activeSection === 'skills' ? 'skills'
    : activeSection === 'work' ? 'work'
    : activeSection === 'experience' ? 'experience'
    : activeSection === 'honors' ? 'honors'
    : activeSection === 'contact' ? 'contact'
    : 'hero';

  const comment = t.baymax?.[sectionKey] || '';

  return (
    <div style={{
      position: 'fixed', left: 24, bottom: 24,
      zIndex: 20, display: 'flex', alignItems: 'flex-end', gap: 12,
      pointerEvents: 'none',
    }}>
      <div style={{
        background: 'var(--card-bg)', backdropFilter: 'blur(12px)',
        border: '1px solid var(--border)', borderRadius: 14,
        padding: '10px 16px', maxWidth: 240,
        fontSize: 13.5, lineHeight: 1.45, color: 'var(--fg)',
        opacity: showBubble ? 1 : 0,
        transform: showBubble ? 'translateX(0) scale(1)' : 'translateX(-8px) scale(0.9)',
        transition: 'opacity 0.35s ease, transform 0.35s ease',
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', right: -6, bottom: 20,
          width: 12, height: 12, background: 'var(--card-bg)',
          borderRight: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          transform: 'rotate(-45deg)',
        }} />
        {comment}
      </div>
      <div style={{
        animation: 'baymaxBounce 2.5s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="48" height="56" viewBox="0 0 48 56" fill="none" style={{ display: 'block', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.2))' }}>
          <ellipse cx="24" cy="38" rx="20" ry="17" fill="var(--accent-contrast)" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="24" cy="18" r="12" fill="var(--accent-contrast)" stroke="var(--border)" strokeWidth="1.5" />
          <circle cx="20" cy="16" r="1.5" fill="var(--fg)" />
          <circle cx="28" cy="16" r="1.5" fill="var(--fg)" />
          <line x1="13" y1="34" x2="5" y2="26" stroke="var(--accent-contrast)" strokeWidth="5" strokeLinecap="round" />
          <line x1="35" y1="34" x2="43" y2="26" stroke="var(--accent-contrast)" strokeWidth="5" strokeLinecap="round" />
          <path d="M20 44 Q24 48 28 44" stroke="var(--accent)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="46" r="4" fill="var(--accent)" opacity="0.5" />
        </svg>
      </div>
    </div>
  );
}
