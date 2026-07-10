import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import Section from './Section';

const projectColorsDark = ['#f28fd0', '#8fb8ff', '#f6b26b'];
const projectColorsLight = ['#b23f8f', '#3b6fd6', '#c2670f'];
const projectIcons = ['♥', '◎', '★'];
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
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        {projects.map((proj, i) => (
          <div key={i} className="proj-card" style={{
            display: 'block',
            border: '1px solid var(--border)', borderTop: `3px solid ${proj.color}`,
            borderRadius: 10, background: 'var(--card-bg)',
            transition: 'box-shadow 0.25s ease, transform 0.25s ease',
            cursor: 'default',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}>
            <div className="proj-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, marginBottom: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{
                  width: 34, height: 34, borderRadius: 9, background: proj.color,
                  color: 'var(--accent-contrast)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 16, flexShrink: 0,
                  transition: 'transform 0.2s ease',
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.15)'}
                  onMouseLeave={e => e.currentTarget.style.transform = ''}>
                  {proj.icon}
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
                    padding: '4px 9px', borderRadius: 4,
                    transition: 'background 0.2s ease',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5 }}>
                <a href={proj.githubUrl} style={{ color: 'var(--fg)', transition: 'color 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.color = proj.color}
                  onMouseLeave={e => e.currentTarget.style.color = ''}>
                  ⌥ {t.code}
                </a>
                <a href={proj.demoUrl} style={{ color: proj.color, transition: 'opacity 0.2s ease' }}
                  onMouseEnter={e => e.currentTarget.style.opacity = '0.7'}
                  onMouseLeave={e => e.currentTarget.style.opacity = ''}>
                  ↗ {t.demo}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
