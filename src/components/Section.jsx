import useInView from '../hooks/useInView';

export default function Section({ id, badge, badgeColor, children, style }) {
  const [ref, inView] = useInView();

  return (
    <section id={id} ref={ref} className="section-card" style={{
      background: 'var(--card-bg)',
      border: '1px solid var(--border)',
      borderRadius: 14,
      marginBottom: 28,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease',
      ...style,
    }}>
      {badge && (
        <div style={{
          display: 'inline-block', fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
          color: badgeColor, background: 'var(--chip-bg)',
          padding: '4px 11px', borderRadius: 20, marginBottom: 16,
        }}>
          {badge}
        </div>
      )}
      {children}
    </section>
  );
}
