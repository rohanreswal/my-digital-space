import React, { useCallback, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import KineticWheel from './KineticWheel';
import { PROJECTS } from '../data/portfolio';

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

const STACK = {
  baseScale: 0.92,
  scaleStep: 0.012,
  perspective: 1500,
  voidDepth: 3000,
  exit: 1.2, // screens of scroll for the "fly into the void" exit
  tail: 3.2, // screens between exit start and the end of the stage (exit + cover + viewport)
};

/** Sets a style only when it changed, so buried cards cost nothing while scrolling. */
function setStyle(el, prop, value) {
  if (el && el.style[prop] !== value) el.style[prop] = value;
}

function ProjectCard({ project, total }) {
  return (
    <article className="star-border project-card group w-full" data-active="false">
      <span className="star-border__glow" aria-hidden="true" />
      <div className="star-border__inner flex flex-col justify-center">
        <div data-card-content className="p-4 sm:p-7 lg:p-9 flex flex-col gap-4 lg:gap-6">
          <div className="flex items-start md:items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-start md:items-center gap-3 sm:gap-6 min-w-0">
              <span className="font-black text-4xl sm:text-5xl lg:text-7xl leading-[0.85] tracking-tighter text-white tabular-nums flex-shrink-0">
                {project.id}
              </span>
              <div className="min-w-0">
                <h3 className="text-sm sm:text-lg lg:text-xl font-black uppercase tracking-tight text-white leading-snug">
                  {project.title}
                  {project.tag && (
                    <span className="inline-block align-middle ml-2 px-2 py-0.5 text-[10px] font-black tracking-[0.18em] bg-white text-black rounded-full">
                      {project.tag}
                    </span>
                  )}
                </h3>
                <p className="text-[11px] sm:text-[13px] font-medium text-white/60 mt-1">
                  {project.stack}
                </p>
              </div>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.cta}: ${project.title}`}
              className="star-border star-border--button flex-shrink-0 hover:scale-105 transition-transform duration-300"
            >
              <span className="star-border__glow" aria-hidden="true" />
              <span className="star-border__inner flex items-center gap-2 p-3 md:px-6 md:py-3 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
                <span className="hidden md:inline">{project.cta}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-4 md:gap-6 lg:gap-8 items-center">
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              data-cursor="View"
              className="project-card__media block overflow-hidden rounded-[18px] sm:rounded-[26px] lg:rounded-[36px] bg-neutral-950 border border-white/15"
            >
              <img
                src={project.image}
                srcSet={`${project.image.replace('.webp', '-720.webp')} 720w, ${project.image} 1280w`}
                sizes="(min-width: 1200px) 620px, (min-width: 768px) 52vw, 92vw"
                width="1280"
                height="800"
                alt=""
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                loading="lazy"
                decoding="async"
              />
            </a>

            <div className="flex flex-col gap-4 lg:gap-5 md:px-2">
              <p className="text-[13px] sm:text-[15px] lg:text-lg leading-relaxed text-white/85">
                {project.description}
              </p>
              <div className="flex items-center justify-between gap-3 pt-3 lg:pt-4 border-t border-white/15 font-mono text-[11px]">
                <span className="uppercase tracking-[0.14em] text-white/55 truncate">
                  {project.domain}
                </span>
                <span className="text-white/40 tabular-nums flex-shrink-0">
                  {project.id} / {String(total).padStart(3, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function Marquee() {
  const { scrollY } = useScroll();
  // Banner leans with scroll speed and springs back upright when you stop
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 220, damping: 40 });
  const skewX = useTransform(velocity, [-2500, 0, 2500], [9, 0, -9]);

  return (
    <div className="w-full h-[25vh] lg:h-[70vh] border-b border-white/20 overflow-hidden flex items-center bg-black">
      <motion.div style={{ skewX }} className="marquee-selected-works">
        <div className="marquee-selected-works__track">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="marquee-selected-works__segment"
              aria-hidden={idx > 0 ? 'true' : undefined}
            >
              <span className="marquee-selected-works__text">Selected Works</span>
              <span className="marquee-selected-works__dash">—</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Scroll choreography:
 *   cards pin and stack → the finished stack flies away into the void →
 *   the ANALYZE/DESIGN/BUILD/DELIVER wheel turns in → Skills slides over it.
 *
 * Pinning is native `position: sticky`. The scroll handler reads no layout; it only
 * writes transform/opacity from numbers cached in `measure()`.
 */
export default function SelectedWorks() {
  const reduced = useReducedMotion();
  const stageRef = useRef(null);
  const cardsRef = useRef(null);
  const tailRef = useRef(null);
  const screenRef = useRef(null);
  const wheelRef = useRef(null);
  const slots = useRef([]);
  const metrics = useRef(null);
  const { scrollY } = useScroll();

  const update = useCallback((y) => {
    const m = metrics.current;
    if (!m) return;
    const { vh, stacked, pins, tops, exitStart } = m;
    const last = pins.length - 1;
    const p = clamp01((y - exitStart) / (vh * STACK.exit));

    // Same result as translateZ(-3000px) under a 1500px perspective, but flat 2D per card
    const eased = p ** 1.5;
    const shrink = stacked
      ? ((1 - eased) * STACK.perspective) / (STACK.perspective + STACK.voidDepth * eased)
      : 1;

    slots.current.forEach((slot, i) => {
      const card = slot.firstElementChild;
      const covered = i < last ? clamp01((y - pins[i]) / (pins[i + 1] - pins[i])) : 0;
      if (stacked) {
        const depth = 1 - covered * (1 - STACK.baseScale - i * STACK.scaleStep);
        const dy = (tops[i] - vh / 2) * (shrink - 1);
        setStyle(
          card,
          'transform',
          `translate3d(0px, ${dy.toFixed(1)}px, 0px) scale(${(depth * shrink).toFixed(4)})`,
        );
      }
      const active = y > pins[i] - vh && covered < 1 && p < 1;
      if (card.dataset.active !== String(active)) card.dataset.active = String(active);
    });

    if (stacked) {
      setStyle(cardsRef.current, 'opacity', String(+(1 - p ** 2.5).toFixed(3)));
      setStyle(cardsRef.current, 'visibility', p >= 1 ? 'hidden' : 'visible');
    }
    wheelRef.current?.(p);
  }, []);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const items = slots.current;
    if (!stage || !items.length) return;

    const vw = document.documentElement.clientWidth;
    const vh = screenRef.current.offsetHeight; // 100svh: stable while mobile toolbars collapse
    const n = items.length;

    let h = 0;
    items.forEach((s) => {
      h = Math.max(h, s.querySelector('[data-card-content]').offsetHeight + 4);
    });
    h = Math.ceil(h);

    // Stack only if a whole card plus the peeking edges fits on screen
    const peek = Math.min(vw >= 1024 ? 18 : 8, Math.floor((vh - h - 16) / (n - 1)));
    const stacked = !reduced && peek >= 3;
    const top0 = Math.max(8, Math.min((vh - h) / 2, vh - h - 8 - peek * (n - 1)));
    const gap = vw >= 1024 ? 100 : 56;

    const tops = items.map((_, i) => top0 + peek * i);
    items.forEach((s, i) => {
      s.style.position = stacked ? 'sticky' : 'relative';
      s.style.top = stacked ? `${tops[i]}px` : '';
      s.style.height = `${h}px`;
      s.style.marginBottom = i < n - 1 ? `${gap}px` : '0px';
      if (!stacked) s.firstElementChild.style.transform = '';
    });
    if (!stacked) {
      cardsRef.current.style.opacity = '';
      cardsRef.current.style.visibility = '';
    }

    const cardsTop = stage.getBoundingClientRect().top + window.scrollY + stage.firstElementChild.offsetHeight;
    const lastBottom = stacked ? tops[n - 1] + h : vh * 0.6;
    const pins = items.map((_, i) => cardsTop + i * (h + gap) - (stacked ? tops[i] : vh * 0.3));
    const exitStart = cardsTop + n * h + (n - 1) * gap - lastBottom;

    // Keeps the cards' sticky container alive until the next section has covered the wheel
    tailRef.current.style.height = `${Math.round(vh * STACK.tail - lastBottom)}px`;

    metrics.current = { vh, stacked, pins, tops, exitStart };
    update(window.scrollY);
  }, [reduced, update]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(screenRef.current);
    ro.observe(document.body); // anything above changing height moves our offsets
    slots.current.forEach((s) => ro.observe(s.querySelector('[data-card-content]')));
    return () => ro.disconnect();
  }, [measure]);

  useMotionValueEvent(scrollY, 'change', update);

  return (
    <section aria-label="Selected works" className="bg-black text-white font-sans relative">
      <Marquee />

      <div ref={stageRef} className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-12 pb-10 lg:pb-16 flex flex-wrap items-end justify-between gap-4"
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/50">
              Live Production Builds · 2022 – Present
            </p>
            <p className="mt-2 text-sm sm:text-base text-white/75 max-w-xl">
              Real-world storefronts, corporate websites, and responsive interfaces shipped with
              React, Next.js, GraphQL, Shopify, and modern CSS.
            </p>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">
            {String(PROJECTS.length).padStart(2, '0')} Live Sites
          </span>
        </motion.div>

        <div ref={cardsRef} className="relative z-10 px-3 sm:px-6 lg:px-8">
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              ref={(el) => {
                if (el) slots.current[idx] = el;
              }}
              className="w-full max-w-[1200px] mx-auto"
            >
              <ProjectCard project={project} total={PROJECTS.length} />
            </div>
          ))}
          <div ref={tailRef} className="pointer-events-none" aria-hidden="true" />
        </div>

        {/* Wheel stays pinned from the exit until Skills has fully covered it */}
        <div className="absolute inset-x-0 bottom-0 h-[320svh] pointer-events-none">
          <div ref={screenRef} className="sticky top-0 h-[100svh] overflow-hidden">
            <KineticWheel setProgressRef={wheelRef} />
          </div>
        </div>
      </div>
    </section>
  );
}
