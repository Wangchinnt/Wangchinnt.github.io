import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';

const SECTION_IDS = ['hero', 'about', 'skills', 'work', 'experience', 'honors', 'contact'];

export default function Baymax({ enabled }) {
  const { t } = useI18n();
  const [activeSection, setActiveSection] = useState('hero');
  const [showBubble, setShowBubble] = useState(true);
  const debounceRef = useRef(null);
  const lastRef = useRef('hero');

  useEffect(() => {
    if (!enabled) return;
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
        if (best && best !== lastRef.current) {
          lastRef.current = best;
          if (debounceRef.current) clearTimeout(debounceRef.current);
          debounceRef.current = setTimeout(() => {
            setActiveSection(best);
            setShowBubble(false);
            requestAnimationFrame(() => setShowBubble(true));
          }, 400);
        }
      },
      { threshold: [0.25, 0.5] }
    );
    sections.forEach(s => observer.observe(s));
    return () => {
      observer.disconnect();
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  const comment = t.baymax?.[activeSection] || '';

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
        <svg width="56" height="68" viewBox="0 0 100 120" style={{ display: 'block', filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.25))' }}>
          <ellipse cx="32" cy="112" rx="16" ry="7" fill="#991b1b" />
          <ellipse cx="68" cy="112" rx="16" ry="7" fill="#991b1b" />
          <path d="M18 62 Q3 64 6 78 Q7 84 13 82" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" fill="none" />
          <path d="M82 62 Q97 64 94 78 Q93 84 87 82" stroke="#dc2626" strokeWidth="9" strokeLinecap="round" fill="none" />
          <ellipse cx="50" cy="70" rx="32" ry="38" fill="#dc2626" stroke="#b91c1c" strokeWidth="1.5" />
          <ellipse cx="44" cy="62" rx="18" ry="24" fill="#ef4444" opacity="0.25" />
          <ellipse cx="50" cy="28" rx="24" ry="26" fill="#dc2626" stroke="#b91c1c" strokeWidth="1.5" />
          <ellipse cx="44" cy="22" rx="14" ry="16" fill="#ef4444" opacity="0.2" />
          <path d="M36 50 Q50 57 64 50" stroke="#b91c1c" strokeWidth="1.5" fill="none" />
          <ellipse cx="44" cy="27" rx="4.5" ry="5" fill="#fff" />
          <ellipse cx="56" cy="27" rx="4.5" ry="5" fill="#fff" />
          <circle cx="44" cy="27" r="2.5" fill="#1a1a1a" />
          <circle cx="56" cy="27" r="2.5" fill="#1a1a1a" />
          <rect x="46" y="60" width="8" height="20" rx="3" fill="#fff" />
          <rect x="40" y="66" width="20" height="8" rx="3" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}
