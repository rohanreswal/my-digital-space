import React from 'react';
import { PROFILE } from '../data/portfolio';

export default function BrandMark() {
  return (
    <a
      href="#top"
      aria-label={`${PROFILE.name} — Back to top`}
      className="fixed top-6 left-6 md:top-8 md:left-10 z-50 mix-blend-difference select-none"
    >
      <span className="font-sans font-black text-2xl md:text-4xl tracking-tighter text-white flex items-start leading-none">
        {PROFILE.shortName}
        <span className="text-xs md:text-lg font-medium ml-1 -mt-1 md:-mt-2">®</span>
      </span>
    </a>
  );
}
