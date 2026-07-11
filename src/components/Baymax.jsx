import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';

const SECTION_IDS = ['hero', 'about', 'skills', 'work', 'experience', 'honors', 'contact'];

const I18N_KEY = {
  hero: 'hero',
  about: 'about',
  skills: 'skills',
  work: 'projects',
  experience: 'experience',
  honors: 'honors',
  contact: 'contact',
};

export default function Baymax({ enabled }) {
  const { t } = useI18n();
  const [displayText, setDisplayText] = useState('');
  const [transitioning, setTransitioning] = useState(false);
  const debounceRef = useRef(null);
  const fadeRef = useRef(null);
  const lastRef = useRef('hero');

  useEffect(() => {
    if (!enabled) return;
    setDisplayText(t.baymax?.[I18N_KEY[lastRef.current]] || '');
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
          if (fadeRef.current) clearTimeout(fadeRef.current);
          debounceRef.current = setTimeout(() => {
            setTransitioning(true);
            fadeRef.current = setTimeout(() => {
              setDisplayText(t.baymax?.[I18N_KEY[best]] || '');
              setTransitioning(false);
            }, 200);
          }, 150);
        }
      },
      { threshold: [0.25, 0.5] }
    );
    sections.forEach(s => observer.observe(s));
    return () => {
      observer.disconnect();
      if (debounceRef.current) clearTimeout(debounceRef.current);
      if (fadeRef.current) clearTimeout(fadeRef.current);
    };
  }, [enabled, t]);

  if (!enabled) return null;

  return (
    <div className="baymax-widget" style={{
      position: 'fixed', right: 24, bottom: 24,
      zIndex: 20, pointerEvents: 'none',
    }}>
      <div style={{
        background: 'var(--nav-bg)', backdropFilter: 'blur(12px)',
        border: '1px solid var(--border)', borderRadius: 14,
        padding: '12px 20px', width: 240,
        fontSize: 13.5, lineHeight: 1.5, color: 'var(--fg)',
        textAlign: 'left', position: 'absolute', bottom: 'calc(100% + 10px)', right: 0,
        transition: 'opacity 0.2s ease, transform 0.2s ease',
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'translateY(4px)' : 'translateY(0)',
      }}>
        <div style={{
          position: 'absolute', bottom: -6, right: 22,
          width: 12, height: 12, background: 'var(--nav-bg)',
          borderRight: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
          transform: 'rotate(45deg)',
        }} />
        {displayText}
      </div>
      <div style={{
        animation: 'baymaxBounce 2.5s ease-in-out infinite',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        width: 62, height: 62,
      }}>
        <svg viewBox="0 0 200 220" style={{ width: 62, height: 68, display: 'block' }}>
          <defs>
            <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ef4444"/>
              <stop offset="100%" stopColor="#b91c1c"/>
            </linearGradient>
            <linearGradient id="vg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#29b6f6"/>
              <stop offset="50%" stopColor="#4fc3f7"/>
              <stop offset="100%" stopColor="#29b6f6"/>
            </linearGradient>
          </defs>
          <ellipse cx="100" cy="98" rx="72" ry="68" fill="#d4d4d4"/>
          <ellipse cx="100" cy="95" rx="72" ry="66" fill="#fafafa" stroke="#e5e5e5" strokeWidth="1"/>
          <path d="M 28 85 C 28 30, 68 20, 100 18 C 132 20, 172 30, 172 85 C 172 60, 150 48, 100 45 C 50 48, 28 60, 28 85 Z" fill="url(#ag)"/>
          <path d="M 55 55 Q 100 40 145 55" fill="none" stroke="#b91c1c" strokeWidth="2"/>
          <ellipse cx="25" cy="100" rx="10" ry="16" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <ellipse cx="175" cy="100" rx="10" ry="16" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <rect x="50" y="88" width="100" height="18" rx="9" fill="#111827"/>
          <rect x="55" y="92" width="90" height="10" rx="5" fill="url(#vg)" opacity="0.8"/>
          <rect x="60" y="93" width="80" height="3" rx="1.5" fill="white" opacity="0.3"/>
          <ellipse cx="50" cy="116" rx="14" ry="10" fill="#f5f5f5"/>
          <ellipse cx="150" cy="116" rx="14" ry="10" fill="#f5f5f5"/>
          <path d="M 85 130 Q 100 136 115 130" fill="none" stroke="#d4d4d4" strokeWidth="1.5" strokeLinecap="round"/>
          <rect x="86" y="157" width="28" height="10" rx="4" fill="#e5e5e5"/>
          <path d="M 70 165 L 130 165 C 135 185, 130 200, 120 215 L 80 215 C 70 200, 65 185, 70 165 Z" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <circle cx="100" cy="188" r="9" fill="#fafafa" opacity="0.9"/>
          <circle cx="100" cy="188" r="5" fill="#b91c1c"/>
          <ellipse cx="62" cy="172" rx="12" ry="8" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <ellipse cx="138" cy="172" rx="12" ry="8" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <ellipse cx="48" cy="180" rx="7" ry="10" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <ellipse cx="152" cy="180" rx="7" ry="10" fill="url(#ag)" stroke="#b91c1c" strokeWidth="1"/>
          <ellipse cx="82" cy="62" rx="20" ry="8" fill="white" opacity="0.35" transform="rotate(-12 82 62)"/>
        </svg>
      </div>
    </div>
  );
}
