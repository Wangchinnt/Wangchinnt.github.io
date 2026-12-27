import { useI18n } from '../context/I18nContext';
import Section from './Section';
import booksArt from '../assets/pixel/books.png';

export default function Experience() {
  const { t } = useI18n();

  return (
    <Section id="experience" badge={t.experienceBadge} badgeColor="var(--section-experience)" art={{ src: booksArt, w: 30, h: 24 }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {t.experience.map((job, i) => (
          <div key={i} className="xp-row" style={{
            padding: '22px 0', borderTop: '1px solid var(--border-soft)',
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
    </Section>
  );
}
