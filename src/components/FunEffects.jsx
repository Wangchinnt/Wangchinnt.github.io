import { useEffect, useRef } from 'react';

const COLORS = ['#f28fd0', '#8fb8ff', '#6ee7c8', '#f6b26b', '#c084fc'];
const BLOB_COLORS = [
  'rgba(110,231,200,0.07)',
  'rgba(143,184,255,0.07)',
  'rgba(242,111,208,0.07)',
  'rgba(246,178,107,0.07)',
];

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
      const size = 4 + Math.random() * 6;
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      el.style.cssText = `
        position:fixed; left:${e.clientX}px; top:${e.clientY}px;
        width:${size}px; height:${size}px; border-radius:50%;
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
    container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;';
    document.body.appendChild(container);

    for (let i = 0; i < 5; i++) {
      const blob = document.createElement('div');
      const size = 80 + Math.random() * 180;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const duration = 10 + Math.random() * 15;
      const delay = Math.random() * -20;
      blob.style.cssText = `
        position:absolute; left:${x}%; top:${y}%;
        width:${size}px; height:${size}px; border-radius:50%;
        background:${BLOB_COLORS[i % BLOB_COLORS.length]};
        filter:blur(50px);
        animation:floatBlob ${duration}s ease-in-out ${delay}s infinite alternate;
      `;
      container.appendChild(blob);
    }

    return () => container.remove();
  }, [enabled]);

  return null;
}
