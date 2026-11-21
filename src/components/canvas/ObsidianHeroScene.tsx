'use client';

import dynamic from 'next/dynamic';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const ProceduralSculpture = dynamic(() => import('@/components/canvas/ProceduralSculpture'), {
  ssr: false,
  loading: () => <div className="liquid-scene liquid-scene--loading" role="img" aria-label="Liquid-metal sculpture loading"><span>FORM / 01</span></div>,
});

export default function ObsidianHeroScene() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return <div className="liquid-scene liquid-scene--still" role="img" aria-label="Static silver liquid-metal sculpture"><div className="still-sculpture" /><span className="liquid-scene__caption">FIELD STUDY / 01</span></div>;
  }
  return <ProceduralSculpture />;
}
