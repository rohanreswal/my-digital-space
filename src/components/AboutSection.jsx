import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EDUCATION, EXPERIENCE, FOCUS_AREAS } from '../data/portfolio';

// Each block rises 80px and fades in while the Hero curtain lifts (0 → 1 = one screen of scroll)
function useCurtain(progress, start) {
  const y = useTransform(progress, [start, start + 0.4], [80, 0]);
  const opacity = useTransform(progress, [start, start + 0.3], [0, 1]);
  return { y, opacity };
}

export default function AboutSection() {
  const { scrollY } = useScroll();
  const curtain = useTransform(scrollY, (v) => v / window.innerHeight);

  const heading = useCurtain(curtain, 0);
  const experience = useCurtain(curtain, 0.1);
  const education = useCurtain(curtain, 0.2);
  const focus = useCurtain(curtain, 0.3);
  const lineScaleY = useTransform(curtain, [0.35, 1], [0, 1]);

  return (
    <section
      aria-label="About"
      className="relative min-h-[100svh] w-full bg-white text-black font-sans px-6 sm:px-10 md:px-12 lg:px-16 py-24 lg:py-20 flex items-center justify-center"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-12 w-full max-w-[1600px] mx-auto">
        <motion.div
          style={heading}
          className="md:col-span-3 pt-1 will-change-transform"
        >
          <h2 className="font-sans text-xs md:text-sm font-bold uppercase tracking-widest">
            Background &amp; Data
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.18em] text-black/50 font-semibold">
            Immediate Joiner
            <br />
            Delhi, India
          </p>
        </motion.div>

        <div className="md:col-span-9 flex flex-col gap-8 md:gap-9">
          {/* 01. Experience with scroll-drawn timeline */}
          <motion.div
            style={experience}
            className="flex flex-col gap-4"
          >
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide">
              01. Experience (4+ Years)
            </h3>
            <div className="relative pl-5 md:pl-7">
              {/* Background faint line */}
              <div
                aria-hidden="true"
                className="absolute left-0 top-2 bottom-2 w-[2px] bg-black/10"
              />
              {/* Scroll-drawn solid black line */}
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY, transformOrigin: '50% 0%' }}
                className="absolute left-0 top-2 bottom-2 w-[2px] bg-black will-change-transform"
              />

              <ol className="flex flex-col gap-6">
                {EXPERIENCE.map((job, idx) => (
                  <li
                    key={job.company}
                    className="relative"
                  >
                    <span
                      className={`absolute -left-[25px] md:-left-[33px] top-[0.45em] h-3 w-3 rounded-full ${
                        job.current ? 'bg-black' : 'bg-white border-2 border-black'
                      }`}
                      aria-hidden="true"
                    >
                      {job.current && (
                        <span className="absolute inset-0 rounded-full bg-black animate-ping opacity-40" />
                      )}
                    </span>
                    <p className="font-sans text-lg sm:text-xl md:text-2xl lg:text-[1.7rem] font-bold leading-tight tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1">
                      {job.role} | {job.company}
                      {job.current && (
                        <span className="font-sans text-[10px] font-black uppercase tracking-[0.2em] bg-black text-white px-2 py-1 leading-none">
                          Now
                        </span>
                      )}
                    </p>
                    <p className="font-sans text-sm sm:text-base md:text-lg text-black/65 leading-snug mt-1">
                      {job.period}
                      {job.location && ` | ${job.location}`}
                    </p>
                    <p className="font-sans text-xs sm:text-sm text-black/55 mt-1 leading-relaxed">
                      {job.note}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* 02. Education */}
          <motion.div
            style={education}
            className="flex flex-col gap-3"
          >
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide">
              02. Education
            </h3>
            <div className="flex flex-col gap-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="flex flex-col">
                  <p className="font-sans text-base sm:text-lg md:text-xl lg:text-[1.45rem] font-bold leading-tight tracking-tight">
                    {edu.institution}
                  </p>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-black/65 leading-snug mt-0.5">
                    {edu.degree} ({edu.period}){edu.detail && ` | ${edu.detail}`}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 03. Focus */}
          <motion.div
            style={focus}
            className="flex flex-col gap-3"
          >
            <h3 className="font-sans text-xs md:text-sm font-bold uppercase tracking-wide">
              03. Focus
            </h3>
            <ul className="flex flex-wrap gap-2 md:gap-3">
              {FOCUS_AREAS.map((item, idx) => (
                <li
                  key={item}
                  className="font-sans text-xs sm:text-sm md:text-base font-bold tracking-tight border-2 border-black px-3 py-1.5 md:px-4 md:py-2 hover:bg-black hover:text-white transition-colors duration-300"
                >
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
