export default function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6ee7c8" />
          <stop offset="60%" stopColor="#8fb8ff" />
          <stop offset="100%" stopColor="#f28fd0" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="29" height="29" rx="9" fill="none" stroke="url(#logo-gradient)" strokeWidth="2.5" />
      <text
        x="16" y="21.5" textAnchor="middle"
        fontFamily="'JetBrains Mono',monospace" fontSize="13" fontWeight="800"
        fill="url(#logo-gradient)"
      >
        TC
      </text>
    </svg>
  );
}
