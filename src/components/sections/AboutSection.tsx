'use client';

import { profileData } from '@/data/profile';
import { Award, BookOpen } from 'lucide-react';

export default function AboutSection() {
  const technicalSkills = [
    'Java Development',
    'Object-Oriented Programming (OOP)',
    'Python',
    'C++',
    'Java',
    'DSA',
    'Arduino',
  ];

  const ventureSkills = [
    'Start-up Ventures',
    'Early Stage Ventures',
    'Start-up Leadership',
    'Venture Capital',
    'Project Management',
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[#191919] bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* HEADER */}
        <div className="border-b border-[#191919] pb-8">
          <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
            05 // ABOUT & ENGINEERING PHILOSOPHY
          </div>
          <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#F1F1F1] uppercase">
            Hands-on Engineering, <br />
            Practical Systems.
          </h2>
        </div>

        {/* ASYMMETRIC MONOGRAPH GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* LEFT: TECHNICAL PROFILE CARD (5 COLS) */}
          <div className="lg:col-span-5 border border-[#303030] bg-[#0a0a0a] rounded-sm p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[#191919] pb-4">
              <span className="font-mono text-xs text-[#858585] tracking-widest">
                DOSSIER // {profileData.monogram}
              </span>
              <span className="font-mono text-[10px] text-[#C4C4C4]">
                LOCATION: {profileData.location}
              </span>
            </div>

            {/* MONOCHROMATIC GRAPHIC EMBLEM */}
            <div className="aspect-square bg-[#050505] border border-[#191919] rounded-sm p-6 flex flex-col justify-between relative overflow-hidden group">
              <div className="font-mono text-[10px] text-[#858585] tracking-widest">
                [VIT CHENNAI // ROBOTICS & SOFTWARE]
              </div>

              <div className="my-auto flex flex-col items-center justify-center space-y-4">
                <div className="w-20 h-20 rounded-sm border border-[#303030] bg-[#0a0a0a] flex items-center justify-center font-mono text-xl font-bold text-[#F1F1F1] group-hover:border-[#C4C4C4] transition-colors">
                  {profileData.monogram}
                </div>
                <div className="font-mono text-xs text-[#C4C4C4] tracking-widest text-center">
                  {profileData.name}
                  <br />
                  <span className="text-[10px] text-[#858585]">
                    CS UNDERGRADUATE @ VIT CHENNAI
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between font-mono text-[9px] text-[#858585] border-t border-[#191919] pt-2">
                <span>COORD: {profileData.coordinates}</span>
                <span>PATENT: 202641105832</span>
              </div>
            </div>

            {/* ACADEMIC CREDENTIALS */}
            <div className="bg-[#101010] border border-[#191919] p-4 rounded-sm space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F1F1F1]">
                <Award className="w-4 h-4 text-[#C4C4C4]" />
                <span className="font-semibold">{profileData.academic.degree}</span>
              </div>
              <p className="font-sans text-xs text-[#858585] leading-relaxed">
                {profileData.academic.institution}
              </p>
              <div className="font-mono text-[11px] text-[#C4C4C4] pt-1">
                {profileData.academic.status}
              </div>
            </div>

            {/* COMPLETED COURSEWORK */}
            <div className="bg-[#101010] border border-[#191919] p-4 rounded-sm space-y-2">
              <div className="flex items-center gap-2 font-mono text-xs text-[#F1F1F1]">
                <BookOpen className="w-4 h-4 text-[#C4C4C4]" />
                <span className="font-semibold">Completed Coursework</span>
              </div>
              <div className="space-y-1.5 pt-1">
                {profileData.courses.map((course) => (
                  <div key={course.name} className="text-xs font-sans text-[#858585] flex justify-between">
                    <span className="text-[#C4C4C4]">{course.name}</span>
                    <span className="font-mono text-[10px] text-[#858585]">{course.issuer}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: EDITORIAL PHILOSOPHY & SKILLS (7 COLS) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5 font-sans text-base sm:text-lg text-[#C4C4C4] leading-relaxed">
              <p>
                I am a Computer Science undergraduate at{' '}
                <strong className="text-[#F1F1F1]">Vellore Institute of Technology (VIT), Chennai</strong>,
                interested in technology-driven entrepreneurship, digital infrastructure, and hands-on engineering.
              </p>
              <p className="text-[#858585]">
                My primary focus is on software engineering and system design, with active exploration in robotics and embedded systems. I contributed to <strong className="text-[#F1F1F1]">Workers’ Connect</strong>, a published patent (Publication No. 202641105832) detailing real-time task coordination over telecom-based, non-IP channels.
              </p>
              <p className="text-[#858585]">
                I enjoy turning ideas into practical systems and learning through hands-on development. Having worked as a Web Developer Associate at The Entrepreneurship Network and currently serving as Member Technical at Robotics Club VITC, I aim to combine disciplined engineering with early-stage venture leadership.
              </p>
            </div>

            {/* VERIFIED SKILLS STRIP */}
            <div className="pt-6 border-t border-[#191919] space-y-6">
              <div className="font-mono text-xs text-[#858585] tracking-widest">
                {'// VERIFIED TECHNICAL SKILLS (VIT EDUCATION)'}
              </div>
              <div className="flex flex-wrap gap-2">
                {technicalSkills.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 bg-[#101010] border border-[#191919] font-mono text-xs text-[#F1F1F1] rounded-sm hover:border-[#858585] transition-colors"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="font-mono text-xs text-[#858585] tracking-widest pt-4">
                {'// VENTURE & MANAGEMENT SKILLS'}
              </div>
              <div className="flex flex-wrap gap-2">
                {ventureSkills.map((v) => (
                  <span
                    key={v}
                    className="px-3 py-1 bg-[#101010] border border-[#191919] font-mono text-xs text-[#C4C4C4] rounded-sm hover:border-[#858585] transition-colors"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
