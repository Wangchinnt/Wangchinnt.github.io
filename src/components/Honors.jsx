import { useI18n } from '../context/I18nContext';
import Section from './Section';
import PixelIcon from './PixelIcon';

const honorIcons = ['trophy', 'medal'];

export default function Honors() {
  const { t } = useI18n();

  const honors = t.honors.map((h, i) => ({ ...h, icon: honorIcons[i] }));

  return (
    <Section id="honors" badge={t.honorsBadge} badgeColor="var(--section-honors)">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {honors.map((honor, i) => (
          <div key={i} className="honor-row">
            <span className="icon-badge" style={{
              width: 34, height: 34, background: 'var(--chip-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16,
              transition: 'transform 0.2s ease',
            }}>
              <PixelIcon name={honor.icon} />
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
    </Section>
  );
}
