import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';
import Section from './Section';
import pointCloudArt from '../assets/pixel/point-cloud.png';

const huesDark = ['#63cbb2', '#a6bdd2', '#f0b25a', '#f5a78c'];
const huesLight = ['#1a6169', '#3a5380', '#824d2d', '#973f40'];

function withColor(list, isDark) {
  const hues = isDark ? huesDark : huesLight;
  return list.map((label, i) => ({ label, color: hues[i % hues.length] }));
}

export default function Skills() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';

  const groupHueSets = isDark
    ? huesDark
    : huesLight;

  const skills = [
    { label: t.skillGroupLabels[0], dot: groupHueSets[0], items: withColor(['Python', 'C# (Unity)', 'Java'], isDark) },
    { label: t.skillGroupLabels[1], dot: groupHueSets[1], items: withColor(['PyTorch', 'OpenCV', 'YOLO', 'Scikit-learn', 'NumPy', 'Pandas'], isDark) },
    { label: t.skillGroupLabels[2], dot: groupHueSets[2], items: withColor(['Git/GitHub', 'Docker', 'FastAPI', 'Linux/Bash', 'LaTeX'], isDark) },
  ];

  return (
    <Section id="skills" badge={t.skillsBadge} badgeColor="var(--section-skills)" art={{ src: pointCloudArt, w: 49, h: 58 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 32 }}>
        {skills.map((group, gi) => (
          <div key={gi}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{
                width: 8, height: 8,
                background: group.dot, display: 'inline-block'
              }} />
              <div style={{ fontSize: 14, fontWeight: 600 }}>{group.label}</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {group.items.map((item, ii) => (
                <span key={ii} className="hover-chip px-chip" style={{
                  fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
                  color: item.color, background: 'var(--chip-bg)',
                  padding: '6px 10px',
                  transition: 'transform 0.2s ease, border-color 0.2s ease',
                  cursor: 'default',
                  '--chip-hover': item.color,
                }}>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
