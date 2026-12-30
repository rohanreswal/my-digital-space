import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import SkillSphere from './SkillSphere';
import SplashCursor from './SplashCursor';
import { HERO_PILLS, PROFILE, SOCIALS } from '../data/portfolio';

const SOCIAL_ICON = {
  LinkedIn: Linkedin,
  GitHub: Github,
  Phone: Phone,
  Email: Mail,
};

// Letters rise one by one from behind a mask (pure CSS, runs on the compositor)
function RevealLine({ text, delay }) {
  return (
    <span aria-hidden="true" className="reveal-line">
      {[...text].map((char, i) => (
        <span
          key={i}
          className="reveal-char"
          style={{ animationDelay: `${(delay + i * 0.045).toFixed(3)}s` }}
        >
          {char === ' ' ? '\u00a0' : char}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Pure GPU parallax as you scroll past the hero
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const metaY = useTransform(scrollYProgress, [0, 1], [0, -45]);
  const ctaRotate = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <section
      ref={heroRef}
      style={{ height: 'var(--hero-h)' }}
      className="relative bg-black flex flex-col px-6 py-12 md:px-16 md:py-16 z-20 overflow-hidden"
    >
      {/* Ambient interactive fluid aura (desktop, pauses when offscreen) */}
      <div className="hidden lg:block absolute inset-0 z-0 pointer-events-none">
        <SplashCursor />
      </div>

      {/* Center pulsing status indicator (desktop) */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="absolute z-10 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 pointer-events-none"
        style={{ top: '2.25rem' }}
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
        </span>
        <span className="font-sans font-black text-[9px] tracking-[0.25em] uppercase text-white whitespace-nowrap">
          Now · {PROFILE.role} @ {PROFILE.company}
        </span>
      </motion.div>

      {/* Right vertical social links (desktop) */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
        className="absolute z-20 hidden md:flex flex-col items-center"
        style={{
          right: '64px',
          top: '112px',
          bottom: '194px',
          justifyContent: 'center',
          gap: '1.15rem',
        }}
      >
        <span className="w-[1px] h-8 bg-white/30 flex-shrink-0 [@media(max-height:700px)]:hidden" />
        {SOCIALS.map(({ label, href, external }) => (
          <a
            key={label}
            href={href}
            target={external ? '_blank' : undefined}
            rel={external ? 'noopener noreferrer' : undefined}
            title={label}
            className="group flex-shrink-0"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            <span className="font-sans font-black text-[10px] tracking-[0.22em] uppercase text-white/80 group-hover:text-white transition-colors duration-300">
              {label}
            </span>
          </a>
        ))}
        <span className="w-[1px] h-8 bg-white/30 flex-shrink-0 [@media(max-height:700px)]:hidden" />
      </motion.div>

      {/* Rotating circular "GET IN TOUCH" CTA (desktop) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{ bottom: '4rem', right: '4rem', rotate: ctaRotate }}
        className="absolute z-20 hidden md:flex items-center justify-center will-change-transform"
      >
        <style>{`
          @keyframes ctaSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .cta-ring { animation: ctaSpin var(--cta-spin-duration, 10s) linear infinite; transform-origin: center; }
          .cta-wrap:hover .cta-ring { --cta-spin-duration: 3s; }
          .cta-wrap { transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
          .cta-wrap:hover { transform: scale(1.08); }
        `}</style>
        <a
          href="#contact"
          className="cta-wrap group relative flex items-center justify-center w-[130px] h-[130px]"
          aria-label="Get in touch"
        >
          <svg viewBox="0 0 130 130" className="absolute inset-0 w-full h-full">
            <circle cx="65" cy="65" r="63" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
          </svg>
          <svg viewBox="0 0 130 130" className="cta-ring absolute inset-0 w-full h-full">
            <defs>
              <path
                id="cta-circle-path"
                d="M 65,65 m -48,0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
              />
            </defs>
            <text
              fill="rgba(255,255,255,0.9)"
              fontSize="9.5"
              fontWeight="800"
              letterSpacing="3.4"
              fontFamily="Inter, sans-serif"
            >
              <textPath href="#cta-circle-path">• GET IN TOUCH • GET IN TOUCH </textPath>
            </text>
          </svg>
          <span className="relative flex items-center justify-center w-14 h-14 rounded-full overflow-hidden">
            <span
              className="absolute inset-0 bg-white rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-in-out"
              style={{ transformOrigin: 'center' }}
            />
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              className="relative z-10 w-6 h-6 text-white group-hover:text-black transition-colors duration-300"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </span>
        </a>
      </motion.div>

      {/* Mobile: current role, skill sphere & vertical social icon bar */}
      <div className="h-[32px] w-full flex-shrink-0 md:hidden" />
      <div className="md:hidden z-10 flex flex-shrink-0 items-center gap-2 pr-16">
        <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-400" />
        </span>
        <span className="font-sans font-bold text-[10px] tracking-[0.1em] min-[360px]:tracking-[0.16em] whitespace-nowrap uppercase text-white/80">
          {PROFILE.role} @ {PROFILE.company}
        </span>
      </div>
      <div className="relative flex-1 min-h-0 my-3 flex flex-col items-end justify-center md:hidden pr-0 z-10 pointer-events-none">
        <div className="absolute inset-y-0 -left-6 right-7">
          <SkillSphere className="block h-full w-full pointer-events-auto" />
        </div>
        <div className="pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: 'easeOut' }}
            className="flex flex-col items-center gap-[clamp(0.75rem,2.8svh,1.5rem)]"
          >
            {SOCIALS.map(({ label, href, external }) => {
              const Icon = SOCIAL_ICON[label] || Mail;
              return (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="text-white hover:opacity-75 transition-opacity duration-300 block"
                >
                  <Icon size={18} strokeWidth={2.5} />
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Main monumental headline with subtle scroll parallax */}
      <motion.div
        style={{ y: titleY }}
        className="z-10 mt-auto mb-5 md:mb-8 will-change-transform"
      >
        <div className="w-fit">
          <a
            href="#contact"
            className="group relative overflow-hidden border border-white/30 px-5 py-3 flex items-center gap-3 hover:border-white transition-colors duration-500 w-fit mb-6 md:hidden"
          >
            <span className="absolute inset-0 bg-white translate-x-[-101%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
            <span className="relative font-sans font-black text-[10px] tracking-[0.25em] uppercase text-white group-hover:text-black transition-colors duration-300 z-10">
              Get in touch
            </span>
            <svg
              className="relative w-3 h-3 text-white group-hover:text-black transition-colors duration-300 z-10"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path d="M1 6h10M6 1l5 5-5 5" />
            </svg>
          </a>

          <h1
            aria-label="Driven by craft"
            className="hero-title font-sans font-bold leading-[0.86] tracking-tighter text-white uppercase text-left"
          >
            <RevealLine text="Driven" delay={0.1} />
            <RevealLine text="by craft" delay={0.28} />
          </h1>
        </div>
      </motion.div>

      {/* Bottom tagline + identity & focus pills */}
      <motion.div
        style={{ y: metaY }}
        className="z-10 grid grid-cols-1 md:grid-cols-12 w-full gap-6 mb-4 md:mb-0 md:pr-[150px] lg:pr-0 items-end will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0.01, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: 'easeOut' }}
          className="col-span-1 md:col-span-5 lg:col-span-4"
        >
          <div className="w-12 h-[2px] bg-white mb-5 md:hidden" />
          <p className="font-sans text-xs md:text-sm font-medium text-white/90 leading-relaxed tracking-wide uppercase text-left">
            Building pixel-perfect interfaces, fast PWA storefronts, and scalable React experiences
            focused on performance, SEO, and lasting clarity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0.01, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25, ease: 'easeOut' }}
          className="hidden md:flex md:col-span-6 md:col-start-6 lg:col-span-5 lg:col-start-6 flex-col gap-3"
        >
          <p className="font-sans text-[10px] md:text-xs font-black tracking-[0.25em] uppercase text-white/60">
            {PROFILE.name} — {PROFILE.headlineRole}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label="Focus areas">
            {HERO_PILLS.map((pill) => (
              <li
                key={pill}
                className="border border-white/30 rounded-full px-3 py-1 font-sans text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] text-white"
              >
                {pill}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
