'use client';

import { useState } from 'react';
import Navbar from '@/components/navigation/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import IntroSection from '@/components/sections/IntroSection';
import SelectedWorkSection from '@/components/sections/SelectedWorkSection';
import ExperimentsSection from '@/components/sections/ExperimentsSection';
import AboutSection from '@/components/sections/AboutSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ContactSection from '@/components/sections/ContactSection';
import ProjectModal from '@/components/ui/ProjectModal';
import CustomCursor from '@/components/ui/CustomCursor';
import { useLenis } from '@/hooks/useLenis';
import { Project } from '@/types';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Initialize Lenis smooth scroll
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#050505] text-[#F1F1F1] selection:bg-[#303030] selection:text-[#FFFFFF]">
      {/* NOISE TEXTURE OVERLAY */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* CUSTOM RETRACTILE CURSOR */}
      <CustomCursor />

      {/* FIXED NAVIGATION */}
      <Navbar />

      {/* MAIN CONTENT RUNTIME */}
      <main className="relative z-10 flex flex-col">
        {/* SECTION 01: HERO MONOGRAPH */}
        <HeroSection />

        {/* SECTION 02: THE THESIS & DISCIPLINES */}
        <IntroSection />

        {/* SECTION 03: SELECTED WORK (CASE STUDIES) */}
        <SelectedWorkSection onSelectProject={setSelectedProject} />

        {/* SECTION 04: TECHNICAL EXPERIMENTS & LAB */}
        <ExperimentsSection />

        {/* SECTION 05: ABOUT & PHILOSOPHY */}
        <AboutSection />

        {/* SECTION 06: VERIFIED CHRONOLOGY */}
        <ExperienceSection />

        {/* SECTION 07: DIRECT TRANSMISSION & COLOPHON */}
        <ContactSection />
      </main>

      {/* INTERACTIVE ARCHITECTURAL CASE STUDY MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
