import React, { useState } from 'react';

/**
 * Zero-JS-animation flowing skill rows: pure CSS GPU-composited marquee
 * on hover (desktop) or tap (touch), eliminating GSAP resize/layout thrashing.
 */
export default function FlowingMenu({ items, marqueeBgColor = '#000000' }) {
  return (
    <nav className="menu" aria-label="Skill categories">
      {items.map((item, idx) => (
        <MenuRow
          key={item.text}
          {...item}
          marqueeBgColor={marqueeBgColor}
          isFirst={idx === 0}
        />
      ))}
    </nav>
  );
}

function MenuRow({ text, items, marqueeBgColor, isFirst }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className={`menu__item ${isOpen ? 'is-open' : ''}`}
      style={{ borderTop: isFirst ? 'none' : '1px solid #000000' }}
    >
      <button
        type="button"
        className="menu__item-link w-full text-left"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="menu__item-text">{text}</span>
        <span className="ml-auto flex items-center gap-3">
          <span className="hidden sm:inline font-mono text-[11px] font-bold tracking-[0.18em] text-black/45">
            {String(items.length).padStart(2, '0')}
          </span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="menu__item-arrow flex-shrink-0"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </span>
      </button>

      <div
        className="marquee"
        style={{ backgroundColor: marqueeBgColor }}
        onClick={() => setIsOpen(false)}
      >
        <div className="marquee__css-track">
          {[0, 1].map((dup) => (
            <div className="marquee__part" key={dup} aria-hidden={dup === 1 ? 'true' : undefined}>
              {items.map((skill, sIdx) => (
                <div className="marquee__icon-box" key={`${dup}-${sIdx}`}>
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      className={`marquee__icon ${skill.invert ? 'invert-dark' : ''}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="inline-flex items-center justify-center px-2.5 py-1 border border-white/50 rounded font-mono text-xs font-bold text-white tracking-wider">
                      {skill.badge || '●'}
                    </span>
                  )}
                  <span className="marquee__text">{skill.name}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
