import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import pocoStrip from '../assets/pixel/poco-strip.png';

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

export default function Companion({ enabled }) {
  const { t } = useI18n();
  const [displayText, setDisplayText] = useState('');
  const [transitioning, setTransitioning] = useState(false);
  const debounceRef = useRef(null);
  const fadeRef = useRef(null);
  const lastRef = useRef('hero');

  useEffect(() => {
    if (!enabled) return;
    setDisplayText(t.companion?.[I18N_KEY[lastRef.current]] || '');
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
              setDisplayText(t.companion?.[I18N_KEY[best]] || '');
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
    <div className="companion-widget" style={{
      position: 'fixed', right: 24, bottom: 24,
      zIndex: 20, pointerEvents: 'none',
    }}>
      <div className="px-frame" style={{
        background: 'var(--panel)',
        padding: '12px 20px', width: 240,
        fontSize: 13.5, lineHeight: 1.5, color: 'var(--fg)',
        textAlign: 'left', position: 'absolute', bottom: 'calc(100% + 16px)', right: 3,
        transition: 'opacity 0.2s ease, transform 0.2s ease',
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'translateY(4px)' : 'translateY(0)',
      }}>
        <div className="companion-tail" />
        {displayText}
      </div>
      <div className="companion-sprite" style={{ backgroundImage: `url(${pocoStrip})` }} />
    </div>
  );
}
