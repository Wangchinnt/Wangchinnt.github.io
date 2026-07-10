import useInView from '../hooks/useInView';
import { useI18n } from '../context/I18nContext';

export default function Experience() {
  const { t } = useI18n();
  const [ref, inView] = useInView();

  return (
    <section id="experience" ref={ref} style={{
      padding: '60px 0', borderTop: '1px solid var(--border)',
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    }}>
      <div style={{
        display: 'inline-block', fontFamily: "'JetBrains Mono',monospace", fontSize: 13,
        color: 'var(--section-experience)', background: 'var(--chip-bg)',
        padding: '5px 12px', borderRadius: 20, marginBottom: 28
      }}>
        {t.experienceBadge}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {t.experience.map((job, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '140px 1fr', gap: 24,
            padding: '22px 0', borderTop: '1px solid var(--border-soft)',
            opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
          }}>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, color: 'var(--muted)' }}>
              {job.period}
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4 }}>
                {job.role} <span style={{ color: 'var(--muted)', fontWeight: 400 }}>— {job.company}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 14.5, lineHeight: 1.6, color: 'var(--muted)', maxWidth: 560 }}>
                {job.points.map((point, pi) => <li key={pi}>{point}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
