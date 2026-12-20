import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useCursor } from '../context/CursorContext';

interface MorphingCursorProps {
  accentHex: string;
}

const MODE_LABELS: Record<string, string> = {
  case: 'VIEW CASE ↗',
  drag: 'DRAG ↔',
  toss: 'TOSS ME',
};

export function MorphingCursor({ accentHex }: MorphingCursorProps) {
  const { mode } = useCursor();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { stiffness: 520, damping: 36, mass: 0.4 });
  const y = useSpring(mouseY, { stiffness: 520, damping: 36, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isPill = mode === 'case' || mode === 'drag' || mode === 'toss';
  const isMagnetic = mode === 'magnetic';

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
      className="pointer-events-none fixed left-0 top-0 z-[100] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: isPill ? 'auto' : isMagnetic ? 42 : 18,
          height: isPill ? 36 : isMagnetic ? 42 : 18,
          borderRadius: 9999,
          backgroundColor: isPill
            ? '#F6F6F8'
            : isMagnetic
            ? 'rgba(255, 255, 255, 0.08)'
            : 'rgba(246, 246, 248, 0.9)',
          borderColor: isPill
            ? accentHex
            : isMagnetic
            ? accentHex
            : 'rgba(255, 255, 255, 0.2)',
        }}
        transition={{ type: 'spring', stiffness: 460, damping: 30 }}
        className="flex items-center justify-center border shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
        style={{ paddingLeft: isPill ? 14 : 0, paddingRight: isPill ? 14 : 0 }}
      >
        <AnimatePresence mode="wait">
          {isPill && (
            <motion.span
              key={mode}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.14 }}
              className="whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.14em] text-[#0B0B0D]"
            >
              {MODE_LABELS[mode]}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
