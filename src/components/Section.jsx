import useInView from '../hooks/useInView';

export default function Section({ id, badge, badgeColor, art, children, style }) {
  const [ref, inView] = useInView();

  return (
    <section id={id} ref={ref} className="section-card px-frame" style={{
      position: 'relative',
      background: 'var(--panel)',
      marginBottom: 44,
      opacity: inView ? 1 : 0,
      transform: inView ? 'translateY(0)' : 'translateY(20px)',
      transition: 'opacity 0.5s ease, transform 0.5s ease',
      ...style,
    }}>
      {art && <img src={art.src} width={art.w * 2} height={art.h * 2} alt="" aria-hidden="true" className={`section-art${art.hang ? ' section-art-hang' : ''}`} />}
      {badge && (
        <div style={{
          display: 'inline-block', fontFamily: "'VT323',monospace", fontSize: 20, lineHeight: 1,
          color: badgeColor, background: 'var(--chip-bg)',
          padding: '5px 10px', marginBottom: 18,
        }}>
          {badge}
        </div>
      )}
      {children}
    </section>
  );
}
