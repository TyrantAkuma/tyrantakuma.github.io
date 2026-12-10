'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const PortraitParticleField = dynamic(() => import('@/components/canvas/PortraitParticleField'), {
  ssr: false,
  loading: () => <div className="liquid-scene portrait-scene liquid-scene--loading" role="img" aria-label="Portrait grain field loading"><span>PORTRAIT / 01</span></div>,
});

export default function ObsidianHeroScene() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (isMobile) return null;

  if (prefersReducedMotion) {
    return (
      <div className="liquid-scene portrait-scene liquid-scene--still" role="img" aria-label="Monochrome portrait of Harshit Gupta">
        <img
          src="/images/harshit-portrait.jpg"
          alt="Harshit Gupta"
          className="still-portrait"
        />
        <span className="liquid-scene__caption">PORTRAIT // REDUCED MOTION</span>
      </div>
    );
  }
  return <PortraitParticleField />;
}
