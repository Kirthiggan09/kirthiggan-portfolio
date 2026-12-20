import { useEffect, useRef, useState } from 'react';
import {
  motion,
  PanInfo,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import { AmbientThemeKey, KineticProject, portfolioData } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { ProjectFrame } from './ProjectFrame';

interface ProjectStageProps {
  activeIndex: number;
  onChangeIndex: (index: number) => void;
  onSelectProject: (project: KineticProject) => void;
  onStageVisibility: (visible: boolean, theme: AmbientThemeKey) => void;
}

export function ProjectStage({
  activeIndex,
  onChangeIndex,
  onSelectProject,
  onStageVisibility,
}: ProjectStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { setMode, resetMode } = useCursor();
  const [didDrag, setDidDrag] = useState(false);

  const projects = portfolioData.projects;
  const activeProject = projects[activeIndex];

  // Velocity-based skew while dragging the carousel
  const dragX = useMotionValue(0);
  const dragVelocity = useVelocity(dragX);
  const rawSkew = useTransform(dragVelocity, [-1400, 0, 1400], [-6.5, 0, 6.5]);
  const skewX = useSpring(rawSkew, { stiffness: 280, damping: 28 });

  // Morph global page ambient color when the Work section is in view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        onStageVisibility(entry.isIntersecting, activeProject.themeKey);
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [activeProject.themeKey, onStageVisibility]);

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + projects.length) % projects.length);
  };

  const goNext = () => {
    onChangeIndex((activeIndex + 1) % projects.length);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 60;
    if (info.offset.x < -threshold || info.velocity.x < -450) {
      goNext();
    } else if (info.offset.x > threshold || info.velocity.x > 450) {
      goPrev();
    }
    window.setTimeout(() => setDidDrag(false), 120);
  };

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Header Row with Controls */}
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A9AA6]">
            Selected Work — Drag or Explore
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F6F6F8] sm:text-5xl">
            Featured Systems
          </h2>
        </div>

        {/* Magnetic Arrow Controls + Slide Counter */}
        <div className="flex items-center gap-3">
          <span className="mr-2 font-mono text-xs tabular-nums text-[#9A9AA6]">
            <span className="text-white">0{activeIndex + 1}</span> / 0{projects.length}
          </span>

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F6F6F8] transition-colors hover:border-white/35 hover:bg-white hover:text-[#0B0B0D]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          </Magnetic>

          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next project"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#F6F6F8] transition-colors hover:border-white/35 hover:bg-white hover:text-[#0B0B0D]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Kinetic Draggable Stage */}
      <div
        onMouseEnter={() => setMode('drag')}
        onMouseLeave={resetMode}
        className="relative overflow-hidden py-4"
      >
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.22}
          style={{ x: dragX, skewX }}
          onDragStart={() => setDidDrag(true)}
          onDragEnd={handleDragEnd}
          className="cursor-grab active:cursor-grabbing"
        >
          <motion.article
            key={activeProject.id}
            layoutId={`project-card-${activeProject.id}`}
            initial={{ opacity: 0, x: 48, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              if (!didDrag) onSelectProject(activeProject);
            }}
            onMouseEnter={(e) => {
              e.stopPropagation();
              setMode('case');
            }}
            onMouseLeave={() => setMode('drag')}
            className="group/stage relative grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/15 bg-white/[0.03] p-5 backdrop-blur-xl transition-colors duration-500 hover:border-white/25 sm:p-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Dynamic Top Edge Specular Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px transition-colors duration-700"
              style={{
                background: `linear-gradient(90deg, transparent, ${activeProject.accentHex}, transparent)`,
              }}
            />

            {/* Art-Directed Visual Presentation */}
            <motion.div
              layoutId={`project-media-${activeProject.id}`}
              className="lg:col-span-7"
            >
              <ProjectFrame project={activeProject} />
            </motion.div>

            {/* Concise Kinetic Metadata */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="font-mono text-xs font-semibold tracking-widest transition-colors duration-700"
                    style={{ color: activeProject.accentHex }}
                  >
                    {activeProject.number}
                  </span>
                  <span className="h-px w-8 bg-white/15" />
                  <span className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#9A9AA6]">
                    {activeProject.badge}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#F6F6F8] sm:text-4xl">
                  {activeProject.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-[#9A9AA6] sm:text-base">
                  {activeProject.summary}
                </p>

                {/* Tech Pills */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {activeProject.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-[#D4D4DC]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Action Strip */}
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProject(activeProject);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F6F6F8] px-5 py-2.5 text-xs font-semibold text-[#0B0B0D] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <span>Open Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-[#F6F6F8] transition-colors hover:border-white/35"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        </motion.div>
      </div>

      {/* Indicator Pills / Quick Project Switcher */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          {projects.map((proj, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`group flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] transition-all duration-300 ${
                  isActive
                    ? 'border-white/25 bg-white/10 text-white'
                    : 'border-white/10 bg-transparent text-[#71717A] hover:border-white/20 hover:text-[#D4D4DC]'
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full transition-colors duration-500"
                  style={{
                    backgroundColor: isActive ? proj.accentHex : 'rgba(255,255,255,0.2)',
                  }}
                />
                <span className="hidden sm:inline">{proj.title.split(' ')[0]}</span>
                <span className="sm:hidden">{proj.number}</span>
              </button>
            );
          })}
        </div>

        <span className="font-mono text-[11px] text-[#71717A]">
          Swipe or drag card to switch • Click to expand
        </span>
      </div>
    </section>
  );
}
