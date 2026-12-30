import React, { useEffect, useRef } from 'react';

const WORDS = ['ANALYZE', 'DESIGN', 'BUILD', 'DELIVER'];
const FONT = { fontFamily: 'Inter, sans-serif', fontWeight: 800 };

const ARC_NODES = [
  { text: 'ANALYZE', offset: '15%' },
  { text: '●', offset: '27%' },
  { text: 'DESIGN', offset: '38%' },
  { text: '●', offset: '50%' },
  { text: 'BUILD', offset: '62%' },
  { text: '●', offset: '73%' },
  { text: 'DELIVER', offset: '85%' },
];

// Phone / tablet: a winding line that lights each word as it passes
const PATH_NODES = [
  { x: 750, y: 150, dot: 250, at: 0.04 },
  { x: 310, y: 690, dot: 800, dotX: 250, at: 0.22 },
  { x: 1210, y: 1240, dot: 1350, dotX: 1250, at: 0.45 },
  { x: 750, y: 1790, dot: 1900, at: 0.68 },
];

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

/**
 * Driven imperatively: the parent calls `setProgressRef.current(p)` with 0 → 1.
 * Desktop turns a word wheel up from below the fold; smaller screens draw the path.
 */
export default function KineticWheel({ setProgressRef }) {
  const rootRef = useRef(null);
  const arcRef = useRef(null);
  const pathRef = useRef(null);
  const wordRefs = useRef([]);

  useEffect(() => {
    let last = -1;
    setProgressRef.current = (p) => {
      if (p === last) return;
      last = p;
      const root = rootRef.current;
      if (!root) return;
      root.style.visibility = p > 0 ? 'visible' : 'hidden';
      root.style.opacity = Math.min(p * 4, 1).toFixed(3);
      arcRef.current.style.transform = `rotate(${(180 * (1 - p)).toFixed(2)}deg)`;

      const drawn = clamp01((p - 0.15) / 0.85);
      pathRef.current.style.strokeDashoffset = (1 - drawn).toFixed(4);
      wordRefs.current.forEach((el, i) => {
        const lit = clamp01((drawn - PATH_NODES[i].at) / 0.12);
        el.style.opacity = (0.25 + 0.75 * lit).toFixed(2);
      });
    };
    return () => {
      setProgressRef.current = null;
    };
  }, [setProgressRef]);

  return (
    <div
      ref={rootRef}
      role="img"
      aria-label="Analyze, Design, Build, Deliver"
      className="absolute inset-0"
      style={{ visibility: 'hidden' }}
    >
      <svg
        ref={arcRef}
        viewBox="0 0 3000 1500"
        className="hidden lg:block absolute left-0 w-full h-auto overflow-visible will-change-transform"
        style={{ bottom: '-18svh', transformOrigin: '50% 100%' }}
      >
        <path id="arc-path" d="M 400,1500 A 1100,1100 0 0,1 2600,1500" fill="none" />
        {ARC_NODES.map(({ text, offset }) => (
          <text
            key={offset}
            fill="#fff"
            dy={text === '●' ? -18 : 0}
            style={{ ...FONT, fontSize: text === '●' ? 50 : 100 }}
          >
            <textPath href="#arc-path" startOffset={offset} textAnchor="middle">
              {text}
            </textPath>
          </text>
        ))}
      </svg>

      <svg
        viewBox="0 0 1500 2000"
        preserveAspectRatio="xMidYMid meet"
        className="lg:hidden absolute inset-0 w-full h-full overflow-visible"
      >
        <path
          ref={pathRef}
          pathLength="1"
          d="M 750,250 C 750,550 250,500 250,800 C 250,1100 1250,1050 1250,1350 C 1250,1650 750,1600 750,1900 L 750,3000"
          fill="none"
          stroke="rgba(255,255,255,0.7)"
          strokeWidth="10"
          strokeDasharray="1"
          style={{ strokeDashoffset: 1 }}
        />
        {PATH_NODES.map(({ x, y, dot, dotX }, i) => (
          <g
            key={WORDS[i]}
            ref={(el) => {
              if (el) wordRefs.current[i] = el;
            }}
            style={{ opacity: 0.25 }}
          >
            <text x={x} y={y} fill="#fff" textAnchor="middle" dy=".3em" style={{ ...FONT, fontSize: 120 }}>
              {WORDS[i]}
            </text>
            <circle cx={dotX ?? x} cy={dot} r="18" fill="#fff" />
          </g>
        ))}
      </svg>
    </div>
  );
}
