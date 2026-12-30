import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import { NAV_ITEMS, PROFILE, SOCIALS } from '../data/portfolio';

const EASE_CURTAIN = [0.76, 0, 0.24, 1];
const EASE_EXPO = [0.16, 1, 0.3, 1];

const overlayVariants = {
  closed: {
    clipPath: 'inset(0% 0% 100% 0%)',
    transition: { duration: 0.9, ease: EASE_CURTAIN },
  },
  open: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 0.9, ease: EASE_CURTAIN },
  },
};

const linkVariants = {
  closed: {
    y: 40,
    opacity: 0,
    transition: { duration: 0.5, ease: EASE_CURTAIN },
  },
  open: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.85, delay: 0.32 + i * 0.08, ease: EASE_EXPO },
  }),
};

const metaVariants = {
  closed: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.4, ease: EASE_CURTAIN },
  },
  open: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.5 + i * 0.07, ease: 'easeOut' },
  }),
};

export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.touchAction = '';
      lenis?.start();
    };
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        if (lenis) {
          lenis.scrollTo(target, { duration: 1.1 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 380);
  };

  return (
    <>
      <div
        className="fixed top-6 right-6 md:top-8 md:right-10 z-[200]"
        style={{ transform: 'translateZ(0)', willChange: 'transform' }}
      >
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="flex flex-col items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-black transition-transform duration-300 hover:scale-105 relative"
          style={{
            boxShadow: '0 0 0 1px rgba(255, 255, 255, 0.6)',
            WebkitFontSmoothing: 'antialiased',
          }}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 7, scaleX: 0.85 } : { rotate: 0, y: 0, scaleX: 1 }}
            transition={{ duration: 0.5, ease: EASE_CURTAIN }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ top: '35%' }}
          />
          <motion.span
            animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.35, ease: EASE_CURTAIN }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ top: '50%', marginTop: '-0.75px' }}
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7, scaleX: 0.85 } : { rotate: 0, y: 0, scaleX: 1 }}
            transition={{ duration: 0.5, ease: EASE_CURTAIN }}
            className="absolute block h-[1.5px] w-[22px] bg-white origin-center"
            style={{ bottom: '35%' }}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            variants={overlayVariants}
            initial="closed"
            animate="open"
            exit="closed"
            aria-label="Primary navigation"
            className="fixed inset-0 z-[100] bg-black text-white flex flex-col justify-between px-8 md:px-16 pt-[clamp(1.5rem,10svh,6rem)] pb-[clamp(1rem,5svh,3.5rem)] overflow-y-auto"
            data-lenis-prevent
          >
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-4 pr-16">
              <p className="text-xs md:text-sm text-white/70 uppercase tracking-[0.22em] font-bold flex items-center gap-2">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400" />
                {PROFILE.availability}
              </p>
            </div>

            <ul className="flex flex-col justify-center gap-1 md:gap-2 my-auto">
              {NAV_ITEMS.map((item, i) => (
                <li key={item.href} className="overflow-hidden border-b border-white/10 last:border-b-0">
                  <motion.a
                    custom={i}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="group flex items-baseline gap-4 md:gap-8 py-[clamp(0.2rem,1.3svh,1rem)] text-[clamp(1.5rem,min(12vw,9svh),6rem)] font-black uppercase tracking-tighter leading-none hover:translate-x-4 transition-transform duration-300"
                  >
                    <span className="font-mono text-xs md:text-sm font-bold text-white/40 group-hover:text-white transition-colors">
                      {item.number}
                    </span>
                    <span className="group-hover:text-white/75 transition-colors">{item.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 pt-[clamp(0.5rem,2.5svh,1.5rem)] border-t border-white/15">
              <motion.div
                custom={0}
                variants={metaVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="flex flex-col gap-1"
              >
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/45">
                  Based In
                </span>
                <span className="text-sm font-medium text-white/90">{PROFILE.location}</span>
              </motion.div>

              <motion.div
                custom={1}
                variants={metaVariants}
                initial="closed"
                animate="open"
                exit="closed"
                className="flex flex-wrap md:justify-end gap-x-6 gap-y-2 items-end"
              >
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.external ? '_blank' : undefined}
                    rel={s.external ? 'noopener noreferrer' : undefined}
                    className="text-xs font-black uppercase tracking-[0.2em] text-white/75 hover:text-white underline-offset-4 hover:underline transition-colors"
                  >
                    {s.label} ↗
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
