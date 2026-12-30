import React, { useEffect, useRef } from 'react';

const WORDS = [
  'React', 'Next.js', 'GraphQL', 'PWA', 'JavaScript', 'Tailwind', 'Shopify',
  'SEO', 'Figma', 'SASS', 'HTML5', 'CSS3', 'MUI', 'Git',
];
const DOTS = 90;
const IDLE_SPEED = 0.0045; // radians per 60fps frame
const TILT = 0.32;

// Evenly spread points on a unit sphere
function spread(count) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - ((i + 0.5) / count) * 2;
    const ring = Math.sqrt(1 - y * y);
    return [Math.cos(i * golden) * ring, y, Math.sin(i * golden) * ring];
  });
}

// Skill words on a slowly turning sphere; drag sideways to spin it.
// One 2D canvas that only draws while it is on screen.
export default function SkillSphere({ className = '' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const words = spread(WORDS.length);
    const dots = spread(DOTS);
    const cosT = Math.cos(TILT);
    const sinT = Math.sin(TILT);

    let width = 0;
    let height = 0;
    let angle = 0.6;
    let speed = still ? 0 : IDLE_SPEED;
    let grow = still ? 1 : 0;
    let visible = false;
    let dragging = false;
    let lastX = 0;
    let lastTime = 0;
    let raf = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const eased = 1 - Math.pow(1 - grow, 3);
      const fit = Math.min(height / 2 - 12, width / 2 - 36);
      if (fit < 60) return; // too cramped to read on very small phones
      const radius = fit * (0.7 + 0.3 * eased);
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const place = ([x, y, z]) => {
        const rx = x * cosA + z * sinA;
        const rz = z * cosA - x * sinA;
        const depth = y * sinT + rz * cosT;
        const scale = 1 / (1.25 - depth * 0.25);
        return {
          x: width / 2 + rx * radius * scale,
          y: height / 2 + (y * cosT - rz * sinT) * radius * scale,
          near: (depth + 1) / 2,
        };
      };

      ctx.fillStyle = '#fff';
      for (const dot of dots) {
        const p = place(dot);
        ctx.globalAlpha = (0.16 + p.near * 0.5) * eased;
        const size = 1 + p.near * 1.3;
        ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
      }

      const base = Math.max(10, Math.min(16, radius * 0.115));
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      words
        .map((point, i) => ({ ...place(point), text: WORDS[i] }))
        .sort((a, b) => a.near - b.near)
        .forEach((p) => {
          ctx.globalAlpha = (0.2 + p.near * p.near * 0.8) * eased;
          ctx.font = `700 ${(base * (0.72 + p.near * 0.4)).toFixed(1)}px Inter, system-ui, sans-serif`;
          ctx.fillText(p.text, p.x, p.y);
        });
      ctx.globalAlpha = 1;
    };

    const tick = (now) => {
      const step = lastTime ? Math.min((now - lastTime) / 16.67, 3) : 1;
      lastTime = now;
      grow = Math.min(1, grow + 0.016 * step);
      if (!dragging) {
        // A flick keeps its momentum, then settles back to the idle turn
        const idle = still ? 0 : Math.sign(speed || 1) * IDLE_SPEED;
        speed += (idle - speed) * Math.min(1, 0.04 * step);
        angle += speed * step;
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const update = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      lastTime = 0;
      if (!visible || !width || !height) return;
      if (still) draw();
      else raf = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width;
      height = entry.contentRect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      update();
    });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    resize.observe(canvas);
    onScreen.observe(canvas);

    const down = (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!dragging) return;
      const delta = (e.clientX - lastX) * 0.009;
      lastX = e.clientX;
      angle += delta;
      speed = Math.max(-0.12, Math.min(0.12, delta));
      if (still) draw();
    };
    const up = () => {
      dragging = false;
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      onScreen.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
    };
  }, []);

  // pan-y: vertical swipes still scroll the page
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{ touchAction: 'pan-y' }}
    />
  );
}
