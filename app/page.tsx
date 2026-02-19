'use client';

import { useEffect } from 'react';
import HeroCanvasAnimation from '@/components/HeroCanvasAnimation';
import ServiceShowcase from '@/components/ServiceShowcase';
import PillarSection from '@/components/PillarSection';
import FinalCTA from '@/components/FinalCTA';

export default function Home() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <main>
      <HeroCanvasAnimation />
      <ServiceShowcase />
      <PillarSection />
      <FinalCTA />
    </main>
  );
}
