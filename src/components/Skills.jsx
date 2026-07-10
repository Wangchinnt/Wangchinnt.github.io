import useInView from '../hooks/useInView';
import { useTheme } from '../context/ThemeContext';
import { useI18n } from '../context/I18nContext';

const huesDark = ['#6ee7c8', '#8fb8ff', '#f6b26b', '#f28fd0'];
const huesLight = ['#0d9488', '#3b6fd6', '#c2670f', '#b23f8f'];

function withColor(list, isDark) {
  const hues = isDark ? huesDark : huesLight;
  return list.map((label, i) => ({ label, color: hues[i % hues.length] }));
}

export default function Skills() {
  const { theme } = useTheme();
  const { t } = useI18n();
  const isDark = theme === 'dark';
  const [ref, inView] = useInView();

  const groupHueSets = isDark
    ? ['#6ee7c8', '#8fb8ff', '#f6b26b']
    : ['#0d9488', '#3b6fd6', '#c2670f'];

  const skills = [
    { label: t.skillGroupLabels[0], dot: groupHueSets[0], items: withColor(['Python', 'C# (Unity)', 'Java'], isDark) },
    { label: t.skillGroupLabels[1], dot: groupHueSets[1], items: withColor(['PyTorch', 'OpenCV', 'YOLO', 'Scikit-learn', 'NumPy', 'Pandas'], isDark) },
    { label: t.skillGroupLabels[2], dot: groupHueSets[2], items: withColor(['Git/GitHub', 'Docker', 'FastAPI', 'Linux/Bash', 'LaTeX'], isDark) },
  ];

  return (
    <section id="skills" ref={ref} style={{
      padding: '60px 0', borderTop: '1px solid var(--border)',
      opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(24px)',
      transition: 'opacity 0.6s ease, transform 0.6s ease',
    }}>
      <div style={{
        display: 'inline-block', fontFamily: "'JetBrains Mono',monospace", fontSize: 13,
        color: 'var(--section-skills)', background: 'var(--chip-bg)',
        padding: '5px 12px', borderRadius: 20, marginBottom: 24
      }}>
        {t.skillsBadge}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 32 }}>
        {skills.map((group, gi) => (
          <div key={gi} style={{
            opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)',
            transition: `opacity 0.5s ease ${gi * 0.1}s, transform 0.5s ease ${gi * 0.1}s`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{
                width: 8, height: 8, borderRadius: '50%',
                background: group.dot, display: 'inline-block'
              }} />
              <div style={{ fontSize: 14, fontWeight: 600 }}>{group.label}</div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {group.items.map((item, ii) => (
                <span key={ii} style={{
                  fontFamily: "'JetBrains Mono',monospace", fontSize: 12.5,
                  color: item.color, background: 'var(--chip-bg)',
                  border: '1px solid var(--border)', padding: '6px 10px', borderRadius: 5,
                  opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(12px)',
                  transition: `opacity 0.4s ease ${(gi * 0.1 + ii * 0.06)}s, transform 0.4s ease ${(gi * 0.1 + ii * 0.06)}s, border-color 0.2s`,
                  cursor: 'default',
                }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = item.color; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = ''; e.currentTarget.style.transform = ''; }}>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
