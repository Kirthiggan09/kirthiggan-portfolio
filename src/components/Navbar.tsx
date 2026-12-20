import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface NavbarProps {
  accentHex: string;
}

export function Navbar({ accentHex }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-5 py-3 transition-all duration-500 ${
          scrolled
            ? 'border-white/15 bg-[#0B0B0D]/75 shadow-[0_16px_44px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-white/[0.02] backdrop-blur-md'
        }`}
      >
        {/* Left Wordmark */}
        <Magnetic strength={0.18}>
          <a
            href="#top"
            className="font-display text-base font-extrabold tracking-[-0.04em] text-[#F6F6F8] sm:text-lg"
          >
            KIRTHIGGAN
            <span className="transition-colors duration-700" style={{ color: accentHex }}>
              .
            </span>
          </a>
        </Magnetic>

        {/* Right Magnetic Links + Resume Pill */}
        <div className="flex items-center gap-4 sm:gap-7">
          {portfolioData.navLinks.map((item) => (
            <Magnetic key={item.href} strength={0.25}>
              <a
                href={item.href}
                className="text-xs font-medium text-[#9A9AA6] transition-colors duration-300 hover:text-white sm:text-sm"
              >
                {item.label}
              </a>
            </Magnetic>
          ))}

          <Magnetic strength={0.28}>
            <a
              href={portfolioData.brand.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-[#F6F6F8] transition-all duration-300 hover:border-white/35 hover:bg-white hover:text-[#0B0B0D] sm:px-4"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Magnetic>
        </div>
      </nav>
    </header>
  );
}
