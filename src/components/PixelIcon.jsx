// Tiny bitmap icons. One character = one pixel; letters index into COLORS, 'x' is currentColor.
const COLORS = { a: '#f0b25a', b: '#ad6a35', c: '#fbd486', s: '#c9d8e2', d: '#839fbe', r: '#c75a4d', t: '#3aa797' };

const ICONS = {
  heart: ['.xx...xx.', 'xxxx.xxxx', 'xxxxxxxxx', 'xxxxxxxxx', '.xxxxxxx.', '..xxxxx..', '...xxx...', '....x....'],
  detect: ['xxx...xxx', 'x.......x', 'x..xxx..x', '...xxx...', '....x....', '..xxxxx..', 'x.xxxxx.x', 'x.......x', 'xxx...xxx'],
  gamepad: ['.........', '.xxxxxxx.', 'xx.xxxxxx', 'x...xx.xx', 'xx.xxxx.x', 'xxxxxxxxx', 'xxx...xxx', 'xx.....xx'],
  trophy: ['..aaaaa..', 'aacaaabaa', 'a.caaab.a', 'aacaaabaa', '..caaab..', '...aab...', '....b....', '...aab...', '..bbbbb..'],
  medal: ['rr.....tt', '.rr...tt.', '..rr.tt..', '...sss...', '..ssssd..', '..ssddd..', '..ssddd..', '..sdddd..', '...ddd...'],
};

export default function PixelIcon({ name, size = 18 }) {
  const rows = ICONS[name];
  const w = rows[0].length;
  const top = (w - rows.length) / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${w} ${w}`} shapeRendering="crispEdges" aria-hidden="true" style={{ display: 'block' }}>
      {rows.flatMap((row, y) => [...row].map((ch, x) => ch !== '.' && (
        <rect key={`${x}-${y}`} x={x} y={y + Math.floor(top)} width="1" height="1" fill={COLORS[ch] || 'currentColor'} />
      )))}
    </svg>
  );
}
