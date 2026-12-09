import React from 'react';
import HeroParallax from '@/components/sections/HeroParallax';
import Stats from '@/components/sections/Stats';
import Sectors from '@/components/sections/Sectors';
import { Journey } from '@/components/sections/Journey';
import AudienceSplit from '@/components/sections/AudienceSplit';
import AboutCards from '@/components/sections/AboutCards';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import AIChat from '@/components/common/AIChat';
import StickyContact from '@/components/common/StickyContact';

const HomePage: React.FC = () => {
  return (
    <>
      <HeroParallax />
      <Stats />
      <Sectors />
      <Journey />
      <AudienceSplit />
      <AboutCards />
      <FAQ />
      <Contact />
      <AIChat />
      <StickyContact />
    </>
  );
};

export default HomePage;
