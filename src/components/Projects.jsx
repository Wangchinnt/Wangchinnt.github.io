import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import Section from './Section';
import PixelIcon from './PixelIcon';
import droneStrip from '../assets/pixel/drone-strip.png';

const projectColorsDark = ['#f5a78c', '#a6bdd2', '#f0b25a'];
const projectColorsLight = ['#973f40', '#3a5380', '#824d2d'];
const projectIcons = ['heart', 'detect', 'gamepad'];
const projectStatic = [
  { githubUrl: 'https://github.com/Wangchinnt', demoUrl: '#', tags: ['rPPG', 'Computer Vision', 'Healthcare'] },
  { githubUrl: 'https://github.com/Wangchinnt', demoUrl: '#', tags: ['YOLOv11', 'MobileNetV3', 'RTX 3060'] },
  { githubUrl: 'https://github.com/Wangchinnt', demoUrl: '#', tags: ['Unity', 'C#', 'Firebase'] },
];

export default function Projects() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const colors = isDark ? projectColorsDark : projectColorsLight;

  const projects = t.projects.map((p, i) => ({ ...p, ...projectStatic[i], color: colors[i], icon: projectIcons[i] }));

  return (
    <Section id="work" badge={t.workBadge} badgeColor="var(--section-work)">
      <div className="section-drone" aria-hidden="true" style={{ backgroundImage: `url(${droneStrip})` }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {projects.map((proj, i) => (
          <div key={i} className="proj-card px-frame" style={{
            display: 'block',
            borderTop: `4px solid ${proj.color}`,
            background: 'var(--card-bg)', '--px-hover': proj.color,
            transition: 'transform 0.25s ease',
            cursor: 'default',
          }}>
            <div className="proj-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="icon-badge" style={{
                  width: 34, height: 34, background: proj.color,
                  color: 'var(--accent-contrast)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 16, flexShrink: 0,
                  transition: 'transform 0.2s ease',
                }}>
                  <PixelIcon name={proj.icon} />
                </span>
                <div style={{ fontSize: 19, fontWeight: 700 }}>{proj.name}</div>
              </div>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap' }}>
                {proj.period}
              </div>
            </div>
            <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 12, color: proj.color, marginBottom: 12 }}>
              {proj.topic}
            </div>
            <ul style={{ margin: '0 0 16px', paddingLeft: 18, fontSize: 14.5, lineHeight: 1.65, color: 'var(--muted)', maxWidth: 640 }}>
              {proj.points.map((point, pi) => <li key={pi}>{point}</li>)}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {proj.tags.map((tag, ti) => (
                  <span key={ti} style={{
                    fontFamily: "'JetBrains Mono',monospace", fontSize: 11.5,
                    color: proj.color, background: 'var(--accent-chip)',
                    padding: '4px 9px',
                    transition: 'background 0.2s ease',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5 }}>
                <a href={proj.githubUrl} className="hover-link" style={{ color: 'var(--fg)', transition: 'color 0.2s ease', '--hover-color': proj.color }}>
                  ⌥ {t.code}
                </a>
                {proj.demoUrl && proj.demoUrl !== '#' && (
                  <a href={proj.demoUrl} target="_blank" rel="noreferrer" className="hover-dim" style={{ color: proj.color, transition: 'opacity 0.2s ease' }}>
                    ↗ {t.demo}
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
