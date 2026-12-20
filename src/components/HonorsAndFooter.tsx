import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { Magnetic } from './Magnetic';

interface HonorsAndFooterProps {
  accentHex: string;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function HonorsAndFooter({
  accentHex,
  onCopyEmail,
  emailCopied,
}: HonorsAndFooterProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
  const { honors, contact } = portfolioData;

  const footerLinks = [
    { label: 'GitHub', href: contact.githubUrl, icon: Github, external: true },
    { label: 'LinkedIn', href: contact.linkedinUrl, icon: Linkedin, external: true },
    { label: contact.phone, href: `tel:${contact.phone}`, icon: Phone, external: false },
    { label: 'Resume (PDF)', href: contact.resumeUrl, icon: FileText, external: true },
  ];

  return (
    <>
      {/* Kinetic Honors Strip */}
      <section className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A9AA6]">
              Recognition
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#F6F6F8] sm:text-5xl">
              Selected Honors
            </h2>
          </div>
          <span className="font-mono text-xs text-[#71717A]">01 — 04</span>
        </div>

        <ul className="border-t border-white/10">
          {honors.map((item) => {
            const isHovered = hoveredRow === item.number;
            return (
              <li
                key={item.number}
                onMouseEnter={() => setHoveredRow(item.number)}
                onMouseLeave={() => setHoveredRow(null)}
                className="relative overflow-hidden border-b border-white/10 py-6 transition-colors sm:py-7"
              >
                {/* Smooth Sweeping Highlight Bar */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ scaleX: 0, opacity: 0 }}
                      animate={{ scaleX: 1, opacity: 1 }}
                      exit={{ scaleX: 0, opacity: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                      style={{
                        transformOrigin: 'left center',
                        background: `linear-gradient(90deg, ${item.accentHex}28, ${item.accentHex}0D 55%, transparent)`,
                      }}
                      className="pointer-events-none absolute inset-0"
                    />
                  )}
                </AnimatePresence>

                {/* Subtle Left Vertical Accent Bar */}
                <motion.span
                  aria-hidden="true"
                  animate={{ scaleY: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  style={{ backgroundColor: item.accentHex }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px]"
                />

                <motion.div
                  animate={{ x: isHovered ? 12 : 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="relative flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-6"
                >
                  <div className="flex flex-wrap items-baseline gap-4 sm:gap-7">
                    <span
                      className="font-mono text-xs font-semibold transition-colors duration-300"
                      style={{ color: isHovered ? item.accentHex : '#71717A' }}
                    >
                      {item.number}
                    </span>

                    <span className="font-display text-lg font-bold tracking-[-0.02em] text-[#F6F6F8] sm:text-2xl">
                      {item.award}
                    </span>

                    <span className="text-sm text-[#9A9AA6] sm:text-base">{item.event}</span>
                  </div>

                  <span className="pl-9 font-mono text-xs italic text-[#9A9AA6] sm:pl-0">
                    {item.project}
                  </span>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Bold Minimalist Magnetic Footer */}
      <footer
        id="contact"
        className="relative mx-auto max-w-6xl border-t border-white/10 px-5 pb-16 pt-24 sm:px-8 sm:pt-32"
      >
        <div className="max-w-4xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A9AA6]">
            Get in Touch
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.5rem,7.2vw,5.6rem)] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#F6F6F8]">
            {contact.cta}
          </h2>

          {/* Click-to-Copy Email Pill */}
          <div className="mt-10">
            <Magnetic strength={0.22}>
              <button
                type="button"
                onClick={onCopyEmail}
                className="group inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-[#F6F6F8] backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white hover:text-[#0B0B0D] sm:px-7 sm:py-4 sm:text-base"
              >
                <span
                  className="h-2 w-2 rounded-full transition-colors duration-700"
                  style={{ backgroundColor: accentHex }}
                />
                <span className="font-mono">{contact.email}</span>
                {emailCopied ? (
                  <Check className="h-4 w-4 text-emerald-400 group-hover:text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" />
                )}
              </button>
            </Magnetic>
          </div>
        </div>

        {/* Magnetic Social & Resource Links */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {footerLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Magnetic key={link.label} strength={0.25}>
                  <a
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-[#D4D4DC] transition-colors hover:border-white/35 hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 opacity-80" />
                    <span>{link.label}</span>
                    {link.external && <ArrowUpRight className="h-3 w-3 opacity-60" />}
                  </a>
                </Magnetic>
              );
            })}
          </div>

          <p className="font-mono text-[11px] text-[#71717A]">
            © 2026 KIRTHIGGAN SARAVANAN • KUALA LUMPUR
          </p>
        </div>
      </footer>
    </>
  );
}
