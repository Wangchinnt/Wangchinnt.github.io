import { useTheme } from '../context/ThemeContext';
import cityNight from '../assets/pixel/city-night.png';
import cityDay from '../assets/pixel/city-day.png';
import roomNight from '../assets/pixel/room-night.webp';
import roomDay from '../assets/pixel/room-day.webp';
import roomNightLoop from '../assets/pixel/room-night-loop.webp';
import roomDayLoop from '../assets/pixel/room-day-loop.webp';
import rainFar from '../assets/pixel/rain-far.png';
import rainNear from '../assets/pixel/rain-near.png';

// Decorative hero artwork: full-bleed Taipei skyline with the research room in front.
// Everything is drawn at 1 art pixel = var(--px) CSS pixels so the pixel grid stays aligned.
export default function LabScene({ animated }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const still = isDark ? roomNight : roomDay;
  const loop = isDark ? roomNightLoop : roomDayLoop;

  return (
    <div className="lab-scene" aria-hidden="true" style={{ backgroundImage: `url(${isDark ? cityNight : cityDay})` }}>
      {isDark && animated && (
        <>
          <div className="lab-rain lab-rain-far" style={{ backgroundImage: `url(${rainFar})` }} />
          <div className="lab-rain lab-rain-near" style={{ backgroundImage: `url(${rainNear})` }} />
        </>
      )}
      <picture>
        {animated && <source srcSet={still} media="(prefers-reduced-motion: reduce)" />}
        <img className="lab-room" src={animated ? loop : still} width="380" height="322" alt="" />
      </picture>
    </div>
  );
}
