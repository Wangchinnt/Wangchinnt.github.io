import useInView from '../hooks/useInView';
import { useI18n } from '../context/I18nContext';

const honorIcons = ['🏆', '🥈'];

export default function Honors() {
  const { t } = useI18n();
  const [ref, inView] = useInView();

  const honors = t.honors.map((h, i) => ({ ...h, icon: honorIcons[i] }));

  return (
    <section id="honors" ref={ref} style={{
      padding: '60px 0', borderTop: '1px solid var(--border)',
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    }}>
      <div style={{
        display: 'inline-block', fontFamily: "'JetBrains Mono',monospace", fontSize: 13,
        color: 'var(--section-honors)', background: 'var(--chip-bg)',
        padding: '5px 12px', borderRadius: 20, marginBottom: 24
      }}>
        {t.honorsBadge}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {honors.map((honor, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '34px 100px 1fr', gap: 16, alignItems: 'start',
            opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
          }}>
            <span style={{
              width: 34, height: 34, borderRadius: 9, background: 'var(--chip-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              transition: 'transform 0.2s ease',
            }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
              onMouseLeave={e => e.currentTarget.style.transform = ''}>
              {honor.icon}
            </span>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)', paddingTop: 8 }}>
              {honor.year}
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>{honor.title}</div>
              <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 2 }}>{honor.org}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
