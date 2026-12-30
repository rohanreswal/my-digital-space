import React, { useEffect, useRef, useState } from 'react';
import Hero from './Hero';
import AboutSection from './AboutSection';

/**
 * "Curtain" reveal: the black Hero lifts off a white About panel that is already
 * waiting underneath, then Selected Works slides up over About.
 *
 * Pinning is native `position: sticky` (no JS per frame) and works for any About height:
 *   1. About sticks to the top while the Hero scrolls away
 *   2. About scrolls normally if it is taller than the screen
 *   3. the whole block sticks by its bottom edge for one screen while Works covers it
 */
export default function HeroAbout() {
  const pinRef = useRef(null);
  const [pinHeight, setPinHeight] = useState(0);

  useEffect(() => {
    const el = pinRef.current;
    const ro = new ResizeObserver(() => setPinHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="relative">
      {/* Anchor targets live outside the sticky block so their offsets never move */}
      <span id="top" className="absolute top-0" />
      <span id="about" className="absolute" style={{ top: 'var(--hero-h)' }} />

      <div
        ref={pinRef}
        className="sticky bg-white"
        style={{ top: pinHeight ? `calc(100svh - ${pinHeight}px)` : undefined }}
      >
        <div className="absolute inset-x-0 top-0 z-20">
          <Hero />
        </div>
        <div className="sticky top-0 z-0">
          <AboutSection />
        </div>
        <div style={{ height: 'var(--hero-h)' }} />
      </div>

      {/* One screen of overlap, covered by Selected Works */}
      <div className="h-[100svh]" />
    </div>
  );
}
