import React from 'react';
import { motion } from 'framer-motion';
import { NOW_COLUMNS, PROFILE, WORKFLOW_STEPS } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1];

export default function NowSection() {
  return (
    <section className="w-full bg-black text-white border-t border-white/20 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-12 mb-16 md:mb-24">
          <div className="md:col-span-3 pt-2">
            <h2 className="flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.22em]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-400" />
              </span>
              Right Now
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.85, ease: EASE }}
            className="md:col-span-9 font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[0.95] tracking-tight"
          >
            Building scalable PWA &amp; React experiences at{' '}
            <span className="underline decoration-2 underline-offset-[0.12em]">
              {PROFILE.company}
            </span>
            .
          </motion.p>
        </div>

        {/* How I Build Interactive Strip */}
        <div className="mb-20 md:mb-28">
          <div className="flex items-baseline justify-between mb-6">
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-white/60">
              How I Build
            </h3>
            <span className="font-mono text-[11px] tracking-widest text-white/40 hidden sm:inline">
              FIGMA → PRODUCTION
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/25">
            {WORKFLOW_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="group relative overflow-hidden border-r border-b border-white/25 p-6 md:p-7 min-h-[150px] flex flex-col justify-between cursor-default"
              >
                <span className="absolute inset-0 bg-white origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
                <span className="relative font-mono text-[11px] tracking-widest text-white/50 group-hover:text-black/50 transition-colors duration-300">
                  {String(idx + 1).padStart(2, '0')}
                  {idx < WORKFLOW_STEPS.length - 1 && <span aria-hidden="true"> →</span>}
                </span>
                <span className="relative mt-6 flex flex-col min-h-[76px]">
                  <span className="block font-sans text-xl md:text-2xl font-black uppercase tracking-tight group-hover:text-black transition-colors duration-300">
                    {item.step}
                  </span>
                  <span className="block mt-1.5 font-sans text-sm text-white/60 group-hover:text-black/70 transition-colors duration-300 leading-snug">
                    {item.detail}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Summary Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {NOW_COLUMNS.map((col, idx) => (
            <motion.div
              key={col.no}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: EASE }}
              className="flex flex-col"
            >
              <span className="font-mono text-[11px] tracking-widest text-white/50 mb-3">
                {col.no} //
              </span>
              <h4 className="font-sans text-2xl md:text-3xl font-black uppercase tracking-tight mb-5 pb-5 border-b border-white/25">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {col.points.map((pt) => (
                  <li key={pt} className="font-sans text-base text-white/75 leading-6">
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
