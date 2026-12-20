import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileText, Github, X } from 'lucide-react';
import { KineticProject } from '../data/portfolio';
import { Magnetic } from './Magnetic';
import { ProjectFrame } from './ProjectFrame';

interface ProjectCaseDrawerProps {
  project: KineticProject | null;
  onClose: () => void;
}

export function ProjectCaseDrawer({ project, onClose }: ProjectCaseDrawerProps) {
  useEffect(() => {
    if (!project) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Dimmed Glass Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050507]/85 backdrop-blur-md"
          />

          {/* Shared-Element Expanded Case Study Sheet */}
          <motion.div
            layoutId={`project-card-${project.id}`}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0F1014]/95 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
          >
            {/* Top Accent Hairline */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full"
              style={{
                background: `linear-gradient(90deg, transparent, ${project.accentHex}, transparent)`,
              }}
            />

            {/* Sticky Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono text-xs">
                <span style={{ color: project.accentHex }}>{project.number}</span>
                <span className="text-white/20">/</span>
                <span className="text-[#9A9AA6]">{project.story.year}</span>
                <span className="hidden text-white/20 sm:inline">•</span>
                <span className="hidden text-[#9A9AA6] sm:inline">{project.story.role}</span>
              </div>

              <Magnetic strength={0.28}>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:bg-white hover:text-[#0B0B0D]"
                >
                  <X className="h-4 w-4" />
                </button>
              </Magnetic>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-9">
              <p
                className="font-mono text-xs uppercase tracking-[0.16em]"
                style={{ color: project.accentHex }}
              >
                {project.badge}
              </p>

              <h2
                id="case-study-title"
                className="mt-2 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-5xl"
              >
                {project.title}
              </h2>

              <motion.div layoutId={`project-media-${project.id}`} className="mt-7">
                <ProjectFrame project={project} interactive={false} />
              </motion.div>

              {/* Key Metrics Row */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.story.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9A9AA6]">
                      {metric.label}
                    </div>
                    <div className="mt-1 font-display text-lg font-bold text-white">
                      {metric.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Concise Editorial Breakdown */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 md:grid-cols-3">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9AA6]">
                    Challenge
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4DC]">
                    {project.story.challenge}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9AA6]">
                    Engineering
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4DC]">
                    {project.story.solution}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#9A9AA6]">
                    Impact
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D4D4DC]">
                    {project.story.impact}
                  </p>
                </div>
              </div>

              {/* Stack & Action Links */}
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#D4D4DC]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Magnetic strength={0.22}>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/35"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </Magnetic>

                  {project.posterUrl && (
                    <Magnetic strength={0.22}>
                      <a
                        href={project.posterUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/35"
                      >
                        <FileText className="h-3.5 w-3.5" />
                        <span>A1 Poster PDF</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </Magnetic>
                  )}

                  {project.liveUrl && (
                    <Magnetic strength={0.22}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2 text-xs font-semibold text-[#0B0B0D] transition-transform hover:scale-[1.03]"
                      >
                        <span>Visit Live App</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </Magnetic>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
