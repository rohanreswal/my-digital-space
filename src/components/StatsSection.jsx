import React, { useEffect, useRef, useState } from 'react';
import { STATS } from '../data/portfolio';

function AnimatedStat({ value, suffix, label, description }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / 1100, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="flex flex-col items-start">
      <span className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-white/85">
        {label}
      </span>
      <span className="font-sans text-7xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-none text-white tabular-nums">
        {count}
        {suffix}
      </span>
      <p className="mt-5 max-w-md font-sans text-sm md:text-base text-white/65 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="w-full bg-black text-white pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-16 md:mb-24">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-white/80">
            By the Numbers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-20 md:gap-y-28">
          {STATS.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
