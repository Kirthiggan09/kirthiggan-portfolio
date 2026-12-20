import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { AMBIENT_PALETTES, AmbientThemeKey } from '../data/portfolio';

interface AmbientCanvasProps {
  themeKey: AmbientThemeKey;
}

export function AmbientCanvas({ themeKey }: AmbientCanvasProps) {
  const palette = AMBIENT_PALETTES[themeKey];

  const rawX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth * 0.5 : 600);
  const rawY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight * 0.3 : 300);

  const spotX = useSpring(rawX, { stiffness: 45, damping: 26, mass: 1.2 });
  const spotY = useSpring(rawY, { stiffness: 45, damping: 26, mass: 1.2 });

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!fine) return;

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0B0B0D]"
    >
      {/* Subtle architectural dot matrix */}
      <div className="spatial-noise absolute inset-0 opacity-65" />

      {/* Top Atmospheric Color-Morphing Wash */}
      <div
        className="absolute -top-40 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full blur-[130px] transition-colors duration-700"
        style={{ backgroundColor: palette.glowRgba }}
      />

      {/* Secondary Offset Ambient Mist */}
      <div
        className="absolute bottom-[-180px] right-[-120px] h-[520px] w-[520px] rounded-full blur-[140px] transition-colors duration-700"
        style={{ backgroundColor: palette.softRgba }}
      />

      {/* Interactive Slow-Moving Mouse-Following Spotlight Mist */}
      <motion.div
        style={{ x: spotX, y: spotY }}
        className="absolute left-0 top-0 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px] transition-colors duration-700"
      >
        <div
          className="h-full w-full rounded-full transition-colors duration-700"
          style={{
            background: `radial-gradient(circle, ${palette.glowRgba} 0%, ${palette.softRgba} 42%, transparent 72%)`,
          }}
        />
      </motion.div>
    </div>
  );
}
