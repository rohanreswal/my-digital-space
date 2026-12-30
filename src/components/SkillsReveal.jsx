import React, { useCallback, useEffect, useRef } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import FlowingMenu from './FlowingMenu';
import { SKILL_CATEGORIES } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1];
const EXPAND = 1.2; // screens of scroll while the box grows to fullscreen
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

const easeInOut = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

/**
 * A line leaves the word wheel, draws itself into a small box, and the box opens up into
 * the full Skills section. The section is one sticky block; the "growing box" is only a
 * clip-path window onto content that is already laid out, so nothing reflows on scroll.
 */
export default function SkillsReveal() {
  const reduced = useReducedMotion();
  const sectionRef = useRef(null);
  const screenRef = useRef(null);
  const pathRef = useRef(null);
  const boxRef = useRef(null);
  const contentRef = useRef(null);
  const metrics = useRef(null);
  const { scrollY } = useScroll();

  const update = useCallback((y) => {
    const m = metrics.current;
    if (!m) return;
    const { top, vw, vh, height, boxW, boxH } = m;
    const content = contentRef.current;
    const box = boxRef.current;
    const t = y - top;

    const state = t < -vh ? 'before' : t > vh * EXPAND ? 'after' : 'live';
    if (state !== 'live' && m.state === state) return;
    m.state = state;

    pathRef.current.style.strokeDashoffset = (1 - clamp01((t + vh) / vh)).toFixed(4);

    const appear = clamp01((t + vh * 0.35) / (vh * 0.2));
    const grow = easeInOut(clamp01(t / (vh * EXPAND)));
    const w = boxW + (vw - boxW) * grow;
    const h = boxH + (vh - boxH) * grow;
    const x = (vw - w) / 2;
    const yTop = (vh - h) / 2;

    content.style.opacity = appear.toFixed(3);
    content.style.clipPath =
      grow >= 1
        ? 'none'
        : `inset(${yTop.toFixed(1)}px ${x.toFixed(1)}px ${(height - yTop - h).toFixed(1)}px ${x.toFixed(1)}px)`;

    const line = appear * Math.max(0, 1 - grow * 2);
    box.style.opacity = line.toFixed(3);
    if (line > 0) {
      box.style.width = `${w.toFixed(1)}px`;
      box.style.height = `${h.toFixed(1)}px`;
      box.style.transform = `translate3d(${x.toFixed(1)}px, ${yTop.toFixed(1)}px, 0)`;
    }
  }, []);

  const measure = useCallback(() => {
    if (reduced) return;
    const vw = document.documentElement.clientWidth;
    const vh = screenRef.current.offsetHeight;
    const boxW = Math.min(340, vw * 0.72);
    const boxH = Math.min(220, vh * 0.4);
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;

    let d;
    if (vw < 1024) {
      d = `M ${vw / 2},-10 L ${vw / 2},${vh / 2 - boxH / 2}`;
    } else {
      // Pick up exactly where the wheel's circle (r = 1100/3000 of the width) meets the fold
      const r = (1100 / 3000) * vw;
      const startX = vw / 2 - Math.sqrt(Math.max(r * r - (0.18 * vh) ** 2, 0));
      d = `M ${startX},0 A ${r},${r} 0 0,0 ${vw / 2 - boxW / 2},${vh / 2}`;
    }
    pathRef.current.setAttribute('d', d);
    pathRef.current.style.strokeWidth = vw < 1024 ? '4px' : '10px';

    metrics.current = { top, vw, vh, boxW, boxH, height: contentRef.current.offsetHeight };
    update(window.scrollY);
  }, [reduced, update]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(document.body);
    ro.observe(contentRef.current);
    if (screenRef.current) ro.observe(screenRef.current);
    return () => ro.disconnect();
  }, [measure]);

  useMotionValueEvent(scrollY, 'change', update);

  return (
    <section ref={sectionRef} aria-label="Skills" className="relative w-full bg-white">
      <span id="philosophy" className="absolute" style={{ top: reduced ? 0 : `${EXPAND * 100}svh` }} />

      <div className="sticky top-0">
        {!reduced && (
          <div
            ref={screenRef}
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[100svh] pointer-events-none"
          >
            <svg className="absolute inset-0 w-full h-full overflow-visible">
              <path
                ref={pathRef}
                pathLength="1"
                fill="none"
                stroke="#000"
                strokeDasharray="1"
                style={{ strokeDashoffset: 1 }}
              />
            </svg>
          </div>
        )}

        <div ref={contentRef} className="relative w-full min-h-[100svh] bg-white text-black font-sans">
        {/* Editorial Quote Block with staggered line slide-up */}
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-12 lg:px-16 pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 items-start">
            <div className="md:col-span-3 pt-1">
              <h2 className="text-xs font-bold uppercase tracking-[0.22em] text-black">
                Skills &amp; Philosophy
              </h2>
              <p className="mt-2.5 text-[11px] uppercase tracking-[0.18em] text-black/45 font-semibold">
                Hover or tap rows
              </p>
            </div>

            <div className="md:col-span-9">
              <blockquote className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[0.98] tracking-tight text-black overflow-hidden">
                <motion.span
                  initial={{ y: '40%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, ease: EASE }}
                  className="block"
                >
                  “Details are not the details.
                </motion.span>
                <motion.span
                  initial={{ y: '40%', opacity: 0 }}
                  whileInView={{ y: '0%', opacity: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.75, delay: 0.12, ease: EASE }}
                  className="block"
                >
                  They make the design.”
                </motion.span>
              </blockquote>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
                className="mt-6 text-sm sm:text-base font-semibold text-black/60 tracking-wide"
              >
                — Charles Eames
              </motion.p>
            </div>
          </div>
        </div>

        {/* Pure CSS GPU Marquee Skill Rows */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="w-full border-t border-b border-black relative overflow-hidden bg-white"
        >
          <FlowingMenu items={SKILL_CATEGORIES} marqueeBgColor="#000000" />
        </motion.div>

        {/* Clean quick-scan skill pills below */}
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 md:px-12 lg:px-16 py-12 sm:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SKILL_CATEGORIES.map((category, cIdx) => (
              <motion.div
                key={category.text}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: cIdx * 0.08, ease: EASE }}
                className="flex flex-col gap-3"
              >
                <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-black/45 border-b border-black/15 pb-2">
                  {category.text}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {category.items.map((skill) => (
                    <li
                      key={skill.name}
                      className="text-xs font-semibold text-black/85 border border-black/15 rounded-full px-2.5 py-1 bg-black/[0.02] hover:bg-black hover:text-white transition-colors duration-200"
                    >
                      {skill.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
        </div>

        {!reduced && (
          <div
            ref={boxRef}
            aria-hidden="true"
            className="absolute top-0 left-0 border-2 border-black pointer-events-none opacity-0"
          />
        )}
      </div>

      {/* Scroll distance for the expansion */}
      {!reduced && <div style={{ height: `${EXPAND * 100}svh` }} />}
    </section>
  );
}
