import { MouseEvent, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface HeroProps {
  accentHex: string;
}

export function Hero({ accentHex }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { brand } = portfolioData;
  const [glare, setGlare] = useState({ x: 50, y: 30, active: false });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawShiftX = useMotionValue(0);
  const rawShiftY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });
  const shiftX = useSpring(rawShiftX, { stiffness: 180, damping: 22 });
  const shiftY = useSpring(rawShiftY, { stiffness: 180, damping: 22 });

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 16);
    rawRotateX.set((0.5 - py) * 14);
    rawShiftX.set((px - 0.5) * 12);
    rawShiftY.set((py - 0.5) * 10);
    setGlare({ x: px * 100, y: py * 100, active: true });
  };

  const handlePortraitLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawShiftX.set(0);
    rawShiftY.set(0);
    setGlare((prev) => ({ ...prev, active: false }));
  };

  const splitEase = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[92vh] max-w-6xl items-center px-5 pb-20 pt-32 sm:px-8 sm:pt-36"
    >
      <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
        {/* Left Kinetic Typography Stage */}
        <div className="lg:col-span-8">
          {/* Top Status Pill */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: splitEase }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md"
          >
            <span
              className="h-2 w-2 rounded-full transition-colors duration-700"
              style={{
                backgroundColor: accentHex,
                boxShadow: `0 0 12px ${accentHex}`,
              }}
            />
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-[#C8C8D2] sm:text-[11px]">
              {brand.statusBadge}
            </span>
          </motion.div>

          {/* Massive Staggered Split-Text Reveal Headline */}
          <h1 className="mt-7 font-display text-[clamp(2.85rem,8.4vw,6.4rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-[#F6F6F8]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.08, ease: splitEase }}
                className="block"
              >
                {brand.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={prefersReducedMotion ? false : { y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.95, delay: 0.18, ease: splitEase }}
                className="block bg-gradient-to-r from-white via-white to-white/55 bg-clip-text text-transparent"
              >
                {brand.lastName}
              </motion.span>
            </span>
          </h1>

          {/* One Sharp Subtitle Line */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: splitEase }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#9A9AA6] sm:text-lg"
          >
            {brand.subtitle}
          </motion.p>

          {/* Magnetic Primary CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.42, ease: splitEase }}
            className="mt-10"
          >
            <Magnetic strength={0.26}>
              <a
                href="#work"
                className="group inline-flex items-center gap-3 rounded-full bg-[#F6F6F8] px-7 py-3.5 text-sm font-semibold text-[#0B0B0D] shadow-[0_12px_36px_-10px_rgba(255,255,255,0.28)] transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Explore Selected Work</span>
                <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Stylized 3D Mouse-Tilt Parallax Portrait Card */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.24, ease: splitEase }}
          className="mx-auto w-full max-w-[290px] sm:max-w-[320px] lg:col-span-4 lg:ml-auto lg:mr-0"
          style={{ perspective: 1100 }}
        >
          <motion.div
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            style={{
              rotateX,
              rotateY,
              x: shiftX,
              y: shiftY,
              transformStyle: 'preserve-3d',
            }}
            className="relative overflow-hidden rounded-3xl bg-[#14141A] p-2 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/15"
          >
            {/* Soft Ambient Rim Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-2xl transition-colors duration-700"
              style={{ backgroundColor: accentHex }}
            />

            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#181820]">
              <img
                src={brand.portraitUrl}
                alt={brand.portraitAlt}
                width={420}
                height={560}
                className="h-full w-full object-cover object-top contrast-[1.06] saturate-[1.03] transition-transform duration-700 ease-out hover:scale-[1.03]"
              />

              {/* Inner Glass Rim & Specular Glare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[20px] ring-1 ring-inset ring-white/20"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: glare.active ? 0.45 : 0.14,
                  background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.45), transparent 55%)`,
                  mixBlendMode: 'overlay',
                }}
              />

              {/* Subtle Bottom Fade + Minimalist Caption */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B0B0D]/90 via-[#0B0B0D]/30 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-white/80">
                <span>KUALA LUMPUR, MY</span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
