import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const links = [
    {
      label: 'LinkedIn',
      display: PROFILE.linkedinDisplay,
      href: PROFILE.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      display: PROFILE.githubDisplay,
      href: PROFILE.github,
      icon: Github,
      external: true,
    },
    {
      label: 'Phone',
      display: PROFILE.phone,
      href: PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'Location',
      display: PROFILE.location,
      href: '#contact',
      icon: MapPin,
      external: false,
      staticItem: true,
    },
  ];

  return (
    <section className="min-h-screen w-full bg-white text-black font-sans px-6 md:px-12 lg:px-16 py-24 overflow-hidden flex items-center justify-center relative">
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-y-14 lg:gap-x-16 max-w-[1400px] w-full mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <div className="lg:col-span-7 flex flex-col gap-9">
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 border border-black/20 rounded-full px-3.5 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Available Immediately
            </span>
            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase leading-[0.9] tracking-tight">
              Let&apos;s build
              <br />
              something
              <br />
              sharp <span className="inline-block">→</span>
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="max-w-xl text-lg md:text-xl text-black/65 leading-relaxed"
          >
            Looking for a Frontend or React.js Developer who cares about speed, clean components,
            and pixel-perfect polish? Open to on-site, hybrid, and remote roles.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="group relative overflow-hidden bg-black text-white px-6 py-4 flex items-center justify-between gap-6 sm:min-w-[340px]"
            >
              <span className="absolute inset-0 bg-neutral-800 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]" />
              <span className="relative font-bold text-sm sm:text-base md:text-lg tracking-tight break-all">
                {PROFILE.email}
              </span>
              <ArrowUpRight className="relative w-5 h-5 flex-shrink-0 group-hover:rotate-45 transition-transform duration-300" />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="border-2 border-black px-5 py-4 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-colors duration-300"
              aria-live="polite"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </motion.div>
        </div>

        <motion.div className="lg:col-span-5 flex flex-col justify-end" variants={itemVariants}>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-4 text-black/60">
            Elsewhere
          </h3>
          <ul className="flex flex-col border-t-2 border-black">
            {links.map(({ label, display, href, icon: Icon, external, staticItem }) => (
              <li key={label} className="border-b border-black/20">
                {staticItem ? (
                  <div className="flex items-center justify-between py-5 gap-4">
                    <span className="flex items-center gap-4">
                      <Icon size={22} />
                      <span className="flex flex-col">
                        <span className="text-xl md:text-2xl font-black uppercase tracking-tight">
                          {label}
                        </span>
                        <span className="text-sm text-black/55">{display}</span>
                      </span>
                    </span>
                  </div>
                ) : (
                  <a
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                    className="group flex items-center justify-between py-5 gap-4"
                  >
                    <span className="flex items-center gap-4">
                      <Icon size={22} />
                      <span className="flex flex-col">
                        <span className="text-xl md:text-2xl font-black uppercase tracking-tight">
                          {label}
                        </span>
                        <span className="text-sm text-black/55">{display}</span>
                      </span>
                    </span>
                    <ArrowUpRight className="w-6 h-6 opacity-40 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
