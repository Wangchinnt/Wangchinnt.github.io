import { useEffect, useRef } from 'react';

const COLORS = ['#f5a78c', '#a6bdd2', '#63cbb2', '#f0b25a', '#afbf94'];
const MOTE_COLORS = ['#63cbb2', '#a6bdd2', '#f5a78c', '#f0b25a'];

export default function FunEffects({ enabled }) {
  const lastTimeRef = useRef(0);

  useEffect(() => {
    if (!enabled) return;
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;';
    document.body.appendChild(container);

    const handleMove = (e) => {
      const now = Date.now();
      if (now - lastTimeRef.current < 40) return;
      lastTimeRef.current = now;

      const el = document.createElement('div');
      const size = 4 * (1 + Math.floor(Math.random() * 2));
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      el.style.cssText = `
        position:fixed; left:${e.clientX}px; top:${e.clientY}px;
        width:${size}px; height:${size}px;
        background:${color}; pointer-events:none;
        animation:sparkleAnim ${0.5 + Math.random() * 0.4}s ease-out forwards;
      `;
      el.addEventListener('animationend', () => el.remove());
      container.appendChild(el);
    };

    window.addEventListener('mousemove', handleMove);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      container.remove();
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const container = document.createElement('div');
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:-1;overflow:hidden;';
    document.body.appendChild(container);

    for (let i = 0; i < 14; i++) {
      const mote = document.createElement('div');
      const size = 4 * (1 + Math.floor(Math.random() * 2));
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = 10 + Math.random() * 15;
      const delay = Math.random() * -20;
      mote.style.cssText = `
        position:absolute; left:${x}%; top:${y}%;
        width:${size}px; height:${size}px; opacity:0.35;
        background:${MOTE_COLORS[i % MOTE_COLORS.length]};
        animation:floatMote ${duration}s ease-in-out ${delay}s infinite alternate;
      `;
      container.appendChild(mote);
    }

    return () => container.remove();
  }, [enabled]);

  return null;
}
