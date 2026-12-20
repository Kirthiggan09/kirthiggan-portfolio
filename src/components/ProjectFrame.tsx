import { KineticProject } from '../data/portfolio';

interface ProjectFrameProps {
  project: KineticProject;
  interactive?: boolean;
}

export function ProjectFrame({ project, interactive = true }: ProjectFrameProps) {
  const hoverZoom = interactive
    ? 'transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/stage:scale-[1.04]'
    : '';

  if (project.frameStyle === 'browser') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#12131A]/90 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        {/* Soft Ambient Cobalt Backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 opacity-45 blur-3xl"
          style={{ backgroundColor: project.accentHex }}
        />

        {/* Minimal Floating Browser Chrome */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="rounded-full border border-white/10 bg-[#0B0B0D]/70 px-3 py-0.5 font-mono text-[10px] text-[#9A9AA6]">
            {project.browserUrl}
          </div>
          <div className="w-8" />
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B0B0D]">
          <img
            src={project.image}
            alt={project.imageAlt}
            draggable={false}
            className={`h-full w-full object-cover contrast-[1.04] ${hoverZoom}`}
          />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10" />
        </div>
      </div>
    );
  }

  if (project.frameStyle === 'bezel') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2.5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-8 -z-10 opacity-45 blur-3xl"
          style={{ backgroundColor: project.accentHex }}
        />
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B0B0D]">
          <img
            src={project.image}
            alt={project.imageAlt}
            draggable={false}
            className={`h-full w-full object-cover object-left contrast-[1.04] ${hoverZoom}`}
          />
          <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/15" />
        </div>
      </div>
    );
  }

  // 'studio' presentation stage for CropShield AI / Agromadani Rover
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#111316]/90 p-2.5 shadow-[0_32px_70px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 opacity-45 blur-3xl"
        style={{ backgroundColor: project.accentHex }}
      />
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#0B0B0D]">
        <img
          src={project.image}
          alt={project.imageAlt}
          draggable={false}
          className={`h-full w-full object-cover contrast-[1.05] saturate-[1.05] ${hoverZoom}`}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/45 via-transparent to-transparent" />
        <div className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/15" />
      </div>
    </div>
  );
}
