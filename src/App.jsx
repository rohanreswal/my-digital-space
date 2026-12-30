import React from 'react';
import BrandMark from './components/BrandMark';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import NavMenu from './components/NavMenu';
import HeroAbout from './components/HeroAbout';
import SelectedWorks from './components/SelectedWorks';
import SkillsReveal from './components/SkillsReveal';
import StatsSection from './components/StatsSection';
import NowSection from './components/NowSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen relative bg-black selection:bg-white selection:text-black overflow-x-clip">
      {/* Persistent chrome */}
      <ScrollProgress />
      <BrandMark />
      <CustomCursor />
      <NavMenu />

      {/* Each -mt-[100svh] slides a section over the one still pinned beneath it */}
      <main className="relative z-20 w-full">
        <HeroAbout />

        <div id="work" className="bg-black text-white relative z-10 -mt-[100svh]">
          <SelectedWorks />
        </div>

        <div className="relative z-20 -mt-[100svh]">
          <SkillsReveal />
        </div>

        <div className="bg-black text-white relative z-20">
          <StatsSection />
          <div id="now">
            <NowSection />
          </div>
        </div>

        <div id="contact" className="relative z-20 bg-white text-black">
          <ContactSection />
        </div>
      </main>

      {/* Footer, uncovered from beneath Contact */}
      <Footer />
    </div>
  );
}
