import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { Check } from 'lucide-react';
import { AmbientCanvas } from './components/AmbientCanvas';
import { GravityPlayground } from './components/GravityPlayground';
import { Hero } from './components/Hero';
import { HonorsAndFooter } from './components/HonorsAndFooter';
import { MorphingCursor } from './components/MorphingCursor';
import { Navbar } from './components/Navbar';
import { ProjectCaseDrawer } from './components/ProjectCaseDrawer';
import { ProjectStage } from './components/ProjectStage';
import { CursorProvider } from './context/CursorContext';
import {
  AMBIENT_PALETTES,
  AmbientThemeKey,
  KineticProject,
  portfolioData,
} from './data/portfolio';

export function App() {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [workInView, setWorkInView] = useState(false);
  const [selectedProject, setSelectedProject] = useState<KineticProject | null>(null);
  const [emailCopied, setEmailCopied] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const activeThemeKey: AmbientThemeKey = selectedProject
    ? selectedProject.themeKey
    : workInView
    ? portfolioData.projects[activeProjectIndex].themeKey
    : 'default';

  const activeAccentHex = AMBIENT_PALETTES[activeThemeKey].primary;

  const handleStageVisibility = useCallback((visible: boolean) => {
    setWorkInView(visible);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = portfolioData.contact.email;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const el = document.createElement('textarea');
        el.value = email;
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }
    } catch {
      // Visual confirmation still displayed
    }

    setEmailCopied(true);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setEmailCopied(false), 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CursorProvider>
        <div className="relative min-h-screen bg-[#0B0B0D] text-[#F6F6F8]">
          {/* Dynamic Color-Morphing Spatial Ambient Background */}
          <AmbientCanvas themeKey={activeThemeKey} />

          {/* Desktop Custom Spring Morphing Cursor */}
          <MorphingCursor accentHex={activeAccentHex} />

          <div className="relative z-10">
            <Navbar accentHex={activeAccentHex} />

            <main>
              <Hero accentHex={activeAccentHex} />

              <ProjectStage
                activeIndex={activeProjectIndex}
                onChangeIndex={setActiveProjectIndex}
                onSelectProject={setSelectedProject}
                onStageVisibility={handleStageVisibility}
              />

              <GravityPlayground accentHex={activeAccentHex} />

              <HonorsAndFooter
                accentHex={activeAccentHex}
                onCopyEmail={handleCopyEmail}
                emailCopied={emailCopied}
              />
            </main>
          </div>

          {/* Shared-Element Expanded Case Study Drawer */}
          <ProjectCaseDrawer
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />

          {/* Smooth Spring Copy Confirmation Toast */}
          <div
            aria-live="polite"
            className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
          >
            <AnimatePresence>
              {emailCopied && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  className="flex items-center gap-2.5 rounded-full border border-white/20 bg-[#14141A]/95 px-5 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-xl"
                >
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-[#0B0B0D]"
                    style={{ backgroundColor: activeAccentHex }}
                  >
                    <Check className="h-3 w-3" />
                  </span>
                  <span>Email copied</span>
                  <span className="font-mono text-[#9A9AA6]">
                    {portfolioData.contact.email}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </CursorProvider>
    </MotionConfig>
  );
}

export default App;
