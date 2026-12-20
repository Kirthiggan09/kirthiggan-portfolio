import { PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { Orbit, RotateCcw } from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface PillBody {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  angle: number;
  omega: number;
  dragging: boolean;
}

interface GravityPlaygroundProps {
  accentHex: string;
}

export function GravityPlayground({ accentHex }: GravityPlaygroundProps) {
  const { setMode, resetMode } = useCursor();
  const arenaRef = useRef<HTMLDivElement>(null);
  const pillRefs = useRef<Array<HTMLDivElement | null>>([]);
  const bodiesRef = useRef<PillBody[]>([]);
  const zeroGRef = useRef(false);
  const activeRef = useRef(false);
  const boundsRef = useRef({ w: 800, h: 440 });
  const dragStateRef = useRef<{
    index: number;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastTime: number;
    throwVx: number;
    throwVy: number;
  } | null>(null);

  const [zeroG, setZeroG] = useState(false);
  const [hasDropped, setHasDropped] = useState(false);

  const skills = portfolioData.playgroundSkills;

  const measureAndSpawn = useCallback((dropFromTop: boolean) => {
    const arena = arenaRef.current;
    if (!arena) return;

    const rect = arena.getBoundingClientRect();
    const arenaW = Math.max(280, rect.width);
    const arenaH = Math.max(320, rect.height);
    boundsRef.current = { w: arenaW, h: arenaH };

    const cols = arenaW < 560 ? 2 : 4;
    const bodies: PillBody[] = skills.map((skill, idx) => {
      const el = pillRefs.current[idx];
      const w = el ? el.offsetWidth : 152;
      const h = el ? el.offsetHeight : 52;

      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const cellW = (arenaW - 40) / cols;
      const baseX = 20 + col * cellW + Math.max(0, (cellW - w) * 0.5);
      const jitterX = (Math.random() - 0.5) * 26;
      const x = Math.max(12, Math.min(arenaW - w - 12, baseX + jitterX));
      const y = dropFromTop
        ? -70 - row * 78 - Math.random() * 40
        : Math.max(24, Math.min(arenaH - h - 24, 50 + row * 74));

      return {
        id: skill.id,
        x,
        y,
        vx: (Math.random() - 0.5) * 3.2,
        vy: dropFromTop ? 1.5 + Math.random() * 2.5 : (Math.random() - 0.5) * 2,
        w,
        h,
        angle: (Math.random() - 0.5) * 14,
        omega: (Math.random() - 0.5) * 0.9,
        dragging: false,
      };
    });

    bodiesRef.current = bodies;
    bodies.forEach((b, i) => {
      const el = pillRefs.current[i];
      if (el) {
        el.style.transform = `translate3d(${b.x}px, ${b.y}px, 0) rotate(${b.angle}deg)`;
        el.style.opacity = '1';
      }
    });
  }, [skills]);

  // Trigger initial gravity drop when scrolled into view
  useEffect(() => {
    const arena = arenaRef.current;
    if (!arena) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !activeRef.current) {
          activeRef.current = true;
          setHasDropped(true);
          measureAndSpawn(true);
        }
      },
      { threshold: 0.22 }
    );

    io.observe(arena);

    const ro = new ResizeObserver(() => {
      const rect = arena.getBoundingClientRect();
      const arenaW = Math.max(280, rect.width);
      const arenaH = Math.max(320, rect.height);
      boundsRef.current = { w: arenaW, h: arenaH };

      bodiesRef.current.forEach((b, idx) => {
        const el = pillRefs.current[idx];
        if (el) {
          b.w = el.offsetWidth;
          b.h = el.offsetHeight;
        }
        b.x = Math.max(8, Math.min(arenaW - b.w - 8, b.x));
        b.y = Math.min(arenaH - b.h - 8, b.y);
      });
    });

    ro.observe(arena);

    return () => {
      io.disconnect();
      ro.disconnect();
    };
  }, [measureAndSpawn]);

  // Core 60fps rigid-body physics loop
  useEffect(() => {
    let rafId = 0;

    const step = () => {
      const bodies = bodiesRef.current;
      const { w: arenaW, h: arenaH } = boundsRef.current;

      if (activeRef.current && bodies.length > 0 && !document.hidden) {
        const isZeroG = zeroGRef.current;
        const gravity = isZeroG ? 0 : 0.52;
        const drag = isZeroG ? 0.996 : 0.992;
        const bounce = isZeroG ? 0.88 : 0.56;
        const pad = 10;

        // 2 substeps for crisp stable stacking & collisions
        for (let sub = 0; sub < 2; sub++) {
          const dt = 0.5;

          for (let i = 0; i < bodies.length; i++) {
            const b = bodies[i];
            if (b.dragging) continue;

            b.vy += gravity * dt;
            b.vx *= Math.pow(drag, dt);
            b.vy *= Math.pow(drag, dt);

            b.x += b.vx * dt;
            b.y += b.vy * dt;
            b.angle += b.omega * dt;
            b.omega *= isZeroG ? 0.995 : 0.94;

            // Gentle angular leveling when resting under gravity
            if (!isZeroG && Math.abs(b.vy) < 0.8 && b.y + b.h >= arenaH - pad - 4) {
              b.angle *= 0.93;
              b.vx *= 0.92;
            }

            // Left / Right walls
            if (b.x < pad) {
              b.x = pad;
              b.vx = Math.abs(b.vx) * bounce;
              b.omega += b.vy * 0.04;
            } else if (b.x + b.w > arenaW - pad) {
              b.x = arenaW - pad - b.w;
              b.vx = -Math.abs(b.vx) * bounce;
              b.omega -= b.vy * 0.04;
            }

            // Floor
            if (b.y + b.h > arenaH - pad) {
              b.y = arenaH - pad - b.h;
              if (Math.abs(b.vy) > 1.1) {
                b.vy = -Math.abs(b.vy) * bounce;
                b.omega += b.vx * 0.06;
              } else {
                b.vy = 0;
              }
            }

            // Ceiling (active once inside the box or during Zero-G)
            if (b.y < pad && (isZeroG || b.vy < 0)) {
              b.y = pad;
              b.vy = Math.abs(b.vy) * bounce;
            }
          }

          // Pill-to-pill AABB separation + elastic impulse
          for (let pass = 0; pass < 2; pass++) {
            for (let i = 0; i < bodies.length; i++) {
              for (let j = i + 1; j < bodies.length; j++) {
                const a = bodies[i];
                const b = bodies[j];

                const aCx = a.x + a.w * 0.5;
                const aCy = a.y + a.h * 0.5;
                const bCx = b.x + b.w * 0.5;
                const bCy = b.y + b.h * 0.5;

                const dx = bCx - aCx;
                const dy = bCy - aCy;

                const overlapX = (a.w + b.w) * 0.5 + 4 - Math.abs(dx);
                const overlapY = (a.h + b.h) * 0.5 + 4 - Math.abs(dy);

                if (overlapX > 0 && overlapY > 0) {
                  let nx = 0;
                  let ny = 0;
                  let overlap = 0;

                  if (overlapX < overlapY) {
                    nx = dx >= 0 ? 1 : -1;
                    overlap = overlapX;
                  } else {
                    ny = dy >= 0 ? 1 : -1;
                    overlap = overlapY;
                  }

                  // Separate overlapping bodies
                  if (a.dragging && !b.dragging) {
                    b.x += nx * overlap;
                    b.y += ny * overlap;
                  } else if (!a.dragging && b.dragging) {
                    a.x -= nx * overlap;
                    a.y -= ny * overlap;
                  } else if (!a.dragging && !b.dragging) {
                    a.x -= nx * overlap * 0.5;
                    a.y -= ny * overlap * 0.5;
                    b.x += nx * overlap * 0.5;
                    b.y += ny * overlap * 0.5;
                  }

                  // Relative velocity along normal
                  const rvx = b.vx - a.vx;
                  const rvy = b.vy - a.vy;
                  const velAlongNormal = rvx * nx + rvy * ny;

                  if (velAlongNormal < 0) {
                    const restitution = isZeroG ? 0.85 : 0.42;
                    const impulse = (-(1 + restitution) * velAlongNormal) / 2;

                    if (!a.dragging) {
                      a.vx -= impulse * nx;
                      a.vy -= impulse * ny;
                      a.omega -= (nx * rvy - ny * rvx) * 0.03;
                    }
                    if (!b.dragging) {
                      b.vx += impulse * nx;
                      b.vy += impulse * ny;
                      b.omega += (nx * rvy - ny * rvx) * 0.03;
                    }
                  }
                }
              }
            }
          }
        }

        // Write GPU transforms directly to DOM (zero React re-renders!)
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const el = pillRefs.current[i];
          if (el) {
            const clampedAngle = Math.max(-28, Math.min(28, b.angle));
            b.angle = clampedAngle;
            el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) rotate(${clampedAngle.toFixed(1)}deg)`;
          }
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleToggleZeroG = () => {
    setZeroG((prev) => {
      const next = !prev;
      zeroGRef.current = next;
      if (next) {
        // Give every pill a playful weightless orbital nudge
        bodiesRef.current.forEach((b) => {
          b.vx = (Math.random() - 0.5) * 6.5;
          b.vy = -2.2 - Math.random() * 4.2;
          b.omega = (Math.random() - 0.5) * 2.2;
        });
      }
      return next;
    });
  };

  const handleReset = () => {
    zeroGRef.current = false;
    setZeroG(false);
    activeRef.current = true;
    setHasDropped(true);
    measureAndSpawn(true);
  };

  const handlePillPointerDown = (index: number, e: PointerEvent<HTMLDivElement>) => {
    const arena = arenaRef.current;
    const body = bodiesRef.current[index];
    if (!arena || !body) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    body.dragging = true;
    body.vx = 0;
    body.vy = 0;
    body.omega = 0;

    dragStateRef.current = {
      index,
      pointerId: e.pointerId,
      offsetX: px - body.x,
      offsetY: py - body.y,
      lastX: px,
      lastY: py,
      lastTime: performance.now(),
      throwVx: 0,
      throwVy: 0,
    };
  };

  const handlePillPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    const arena = arenaRef.current;
    if (!drag || !arena || drag.pointerId !== e.pointerId) return;

    const body = bodiesRef.current[drag.index];
    if (!body) return;

    const rect = arena.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(8, now - drag.lastTime);

    const instVx = ((px - drag.lastX) / dt) * 16;
    const instVy = ((py - drag.lastY) / dt) * 16;

    drag.throwVx = drag.throwVx * 0.45 + instVx * 0.55;
    drag.throwVy = drag.throwVy * 0.45 + instVy * 0.55;
    drag.lastX = px;
    drag.lastY = py;
    drag.lastTime = now;

    const { w: arenaW, h: arenaH } = boundsRef.current;
    body.x = Math.max(8, Math.min(arenaW - body.w - 8, px - drag.offsetX));
    body.y = Math.max(8, Math.min(arenaH - body.h - 8, py - drag.offsetY));
    body.angle = Math.max(-18, Math.min(18, drag.throwVx * 0.9));
  };

  const handlePillPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const body = bodiesRef.current[drag.index];
    if (body) {
      body.dragging = false;
      body.vx = Math.max(-24, Math.min(24, drag.throwVx));
      body.vy = Math.max(-24, Math.min(24, drag.throwVy));
      body.omega = Math.max(-4, Math.min(4, drag.throwVx * 0.25));
    }
    dragStateRef.current = null;
  };

  return (
    <section id="playground" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A9AA6]">
            Interactive Physics Sandbox
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F6F6F8] sm:text-5xl">
            Tech Stack — Grab &amp; Toss.
          </h2>
        </div>

        {/* Zero-G & Reset Gravity Corner Controls */}
        <div className="flex items-center gap-2.5">
          <Magnetic strength={0.24}>
            <button
              type="button"
              onClick={handleToggleZeroG}
              aria-pressed={zeroG}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs font-medium transition-all duration-300 ${
                zeroG
                  ? 'border-white bg-white text-[#0B0B0D]'
                  : 'border-white/15 bg-white/[0.04] text-[#D4D4DC] hover:border-white/35 hover:text-white'
              }`}
            >
              <Orbit className="h-3.5 w-3.5" />
              <span>Zero-G: {zeroG ? 'ON' : 'OFF'}</span>
            </button>
          </Magnetic>

          <Magnetic strength={0.24}>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-xs font-medium text-[#D4D4DC] transition-all duration-300 hover:border-white/35 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Gravity</span>
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Physics Arena */}
      <div
        ref={arenaRef}
        onMouseEnter={() => setMode('toss')}
        onMouseLeave={resetMode}
        className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-white/15 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:h-[460px]"
      >
        {/* Subtle Ambient Floor Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-20 blur-3xl transition-colors duration-700"
          style={{ backgroundColor: accentHex }}
        />

        {/* Quiet Background Prompt */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center"
        >
          <span className="font-display text-3xl font-extrabold tracking-[-0.04em] text-white/[0.04] sm:text-6xl">
            {zeroG ? 'ZERO GRAVITY ACTIVE' : 'DRAG • FLING • BOUNCE'}
          </span>
        </div>

        {/* Status Corner Tag */}
        <div className="pointer-events-none absolute left-5 top-4 font-mono text-[10px] tracking-[0.16em] text-[#71717A]">
          {zeroG ? 'GRAVITY: 0.00 m/s²' : 'GRAVITY: 9.81 m/s²'} • 10 BODIES
        </div>

        {/* Interactive Physics Skill Pills */}
        {skills.map((skill, idx) => (
          <div
            key={skill.id}
            ref={(el) => {
              pillRefs.current[idx] = el;
            }}
            onPointerDown={(e) => handlePillPointerDown(idx, e)}
            onPointerMove={handlePillPointerMove}
            onPointerUp={handlePillPointerUp}
            onPointerCancel={handlePillPointerUp}
            style={{
              opacity: hasDropped ? 1 : 0,
              backgroundColor: skill.tint,
              borderColor: skill.border,
              willChange: 'transform',
            }}
            className="absolute left-0 top-0 inline-flex cursor-grab touch-none select-none items-center gap-2.5 rounded-full border px-5 py-3 shadow-[0_14px_30px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl active:cursor-grabbing sm:px-6 sm:py-3.5"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: skill.accent,
                boxShadow: `0 0 10px ${skill.accent}`,
              }}
            />
            <span className="whitespace-nowrap font-display text-sm font-bold tracking-[-0.01em] text-[#F6F6F8] sm:text-base">
              {skill.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
