export default function Logo({ size = 30 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block', flexShrink: 0 }}>
      <path fillRule="evenodd" fill="var(--accent)" d="M2 0h12v1h1v1h1v12h-1v1h-1v1H2v-1H1v-1H0V2h1V1h1zM2 1v1H1v12h1v1h12v-1h1V2h-1V1z" />
      <path fill="var(--accent)" d="M2 5h5v1H5v4H4V6H2z" />
      <path fill="var(--section-skills)" d="M10 5h4v1h-4zM9 6h1v3H9zM10 9h4v1h-4z" />
    </svg>
  );
}
