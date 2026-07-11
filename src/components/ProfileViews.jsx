import { useEffect, useState } from 'react';
import { useI18n } from '../context/I18nContext';

const CACHE_KEY = 'profile-views';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes — a refresh within this window is not counted again
// Abacus is a free, CountAPI-compatible hit counter (countapi.xyz is defunct)
const HIT_URL = 'https://abacus.jasoncameron.dev/hit/wangchinnt-portfolio/profile-views';

export default function ProfileViews() {
  const { t } = useI18n();
  const [count, setCount] = useState(null);

  useEffect(() => {
    try {
      const cached = JSON.parse(localStorage.getItem(CACHE_KEY));
      if (cached && Date.now() - cached.ts < CACHE_TTL) {
        setCount(cached.value);
        return;
      }
    } catch { /* corrupted cache — fall through to fetch */ }

    let cancelled = false;
    fetch(HIT_URL)
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        if (cancelled || typeof data.value !== 'number') return;
        setCount(data.value);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ value: data.value, ts: Date.now() }));
        } catch { /* storage full/blocked — still show the count */ }
      })
      .catch(() => { /* fail silent — counter simply doesn't render */ });

    return () => { cancelled = true; };
  }, []);

  if (count === null) return null;

  return (
    <span>👁 {count.toLocaleString()} {t.profileViews}</span>
  );
}
