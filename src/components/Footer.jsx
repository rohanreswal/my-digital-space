import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROFILE, SOCIALS } from '../data/portfolio';

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Footer() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  // Footer is uncovered from behind the Contact section instead of scrolling in
  const y = useTransform(scrollYProgress, [0, 1], ['-50%', '0%']);

  return (
    <footer ref={ref} className="relative z-0 bg-black text-white font-sans overflow-hidden">
      <motion.div
        style={{ y }}
        className="pt-24 md:pt-28 pb-10 min-h-[100svh] flex flex-col justify-between will-change-transform"
      >
      <motion.div
        className="px-6 md:px-12 lg:px-16 max-w-[1600px] mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-y-10 md:gap-x-12 shrink-0"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div variants={item} className="flex flex-col gap-1">
          <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-4 text-white/80">
            Identification
          </h3>
          <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide leading-relaxed">
            {PROFILE.name}
          </p>
          <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide leading-relaxed text-white/60">
            {PROFILE.role} @ {PROFILE.company}
          </p>
          <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide leading-relaxed text-white/60">
            {PROFILE.location}
          </p>
        </motion.div>

        <motion.div variants={item} className="flex flex-col gap-1">
          <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-4 text-white/80">
            Channels
          </h3>
          <div className="flex flex-col gap-2">
            {SOCIALS.map(({ label, href, external }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide hover:underline underline-offset-4 decoration-1 w-fit flex items-center gap-1"
              >
                {label} ↗
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div variants={item} className="flex flex-col h-full justify-between">
          <div className="flex flex-col gap-1">
            <h3 className="font-sans text-xs font-bold uppercase tracking-widest mb-4 text-white/80">
              Colophon
            </h3>
            <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide text-white/60">
              Built With: React / Tailwind / Framer / Lenis
            </p>
            <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide text-white/60">
              Typeface: Inter
            </p>
            <p className="font-sans text-xs md:text-sm font-medium uppercase tracking-wide text-white/60">
              Notice Period: Immediate Joiner
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <p className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest text-white">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity, scale }}
        className="w-full flex-1 flex flex-col justify-center items-center overflow-hidden select-none pt-10 px-4 will-change-transform"
      >
        <div className="font-sans font-black text-[22vw] leading-[0.8] tracking-tighter text-white uppercase flex items-start">
          {PROFILE.shortName}
          <span className="text-[4vw] font-medium mt-[1.5vw] ml-2 opacity-60">®</span>
        </div>
      </motion.div>
      </motion.div>
    </footer>
  );
}
