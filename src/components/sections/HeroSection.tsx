'use client';

import { profileData } from '@/data/profile';
import ObsidianHeroScene from '@/components/canvas/ObsidianHeroScene';
import { ArrowDown, ArrowUpRight } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-section__ambient" aria-hidden="true" />
      <div className="hero-topline">
        <span><i /> {profileData.name} <b>—</b> COMPUTER SCIENCE / VIT CHENNAI</span>
        <span>CHENNAI, INDIA <b>·</b> 12°50′ N / 80°09′ E</span>
      </div>

      <div className="hero-stage">
        <div className="hero-stage__copy">
          <p className="eyebrow"><span>ENGINEER / BUILDER</span><span>01 — 07</span></p>
          <h1>Systems<br />with <em>feeling.</em></h1>
          <div className="hero-stage__foot">
            <p>Engineering practical technology across software, digital infrastructure and the physical world.</p>
            <div className="hero-actions">
              <a href="#work" className="hero-link">Explore selected work <ArrowUpRight size={15} /></a>
              <a href="#about" className="hero-link hero-link--quiet">About Harshit</a>
            </div>
            <div className="hero-mobile-spec" aria-label="Profile highlights">
              <div><span>INSTITUTION</span><strong>VIT CHENNAI · CSE</strong></div>
              <div><span>PATENT</span><strong>202641105832</strong></div>
              <div><span>FOCUS</span><strong>SYSTEMS &amp; ROBOTICS</strong></div>
            </div>
          </div>
        </div>
        <div className="hero-stage__art"><ObsidianHeroScene /></div>
        <div className="hero-index" aria-hidden="true"><span>FIG. 01</span><span>AN EXERCISE IN<br />FORM & FUNCTION</span></div>
      </div>

      <div className="hero-bottomline">
        <span>INSURTECH&nbsp; · &nbsp;SYSTEM DESIGN&nbsp; · &nbsp;ROBOTICS</span>
        <a href="#thesis">SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        <span>© 2026</span>
      </div>
    </section>
  );
}
