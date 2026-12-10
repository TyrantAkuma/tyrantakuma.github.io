'use client';

import { profileData } from '@/data/profile';
import { Cpu, ShieldCheck, Zap } from 'lucide-react';

export default function IntroSection() {
  const tenets = [
    {
      index: '01',
      title: 'Systems & Data',
      description:
        'Designing indexed relational schemas, bulk ingestion pipelines, and SQL anomaly queries that stay fast under real datasets.',
      icon: Cpu,
    },
    {
      index: '02',
      title: 'Security by Default',
      description:
        'Protecting sensitive data with AES-256 encryption, SHA-256 integrity checks, role-based access control, and parameterized queries.',
      icon: ShieldCheck,
    },
    {
      index: '03',
      title: 'Hardware & Firmware',
      description:
        'Integrating microcontrollers, sensors, and Embedded C firmware to bridge software logic with physical robotic prototypes.',
      icon: Zap,
    },
  ];

  return (
    <section
      id="thesis"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[#191919] bg-[#080808]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* LEFT RAIL: STICKY TECHNICAL LABELS */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-4">
              02 // FOCUS & DISCIPLINES
            </div>
            <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#F1F1F1] uppercase">
              Engineering <br />
              Focus.
            </h2>
          </div>

          <div className="mt-12 space-y-3 font-mono text-xs text-[#858585] tracking-wider border-l border-[#191919] pl-4">
            {profileData.disciplines.map((d) => (
              <div key={d} className="hover:text-[#F1F1F1] transition-colors">
                {d}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: EDITORIAL STATEMENT & TENETS */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-12">
          {/* LARGE EDITORIAL STATEMENT */}
          <div className="space-y-6">
            <p className="font-sans text-xl sm:text-2xl md:text-3xl font-light text-[#F1F1F1] leading-relaxed">
              I build practical systems at the intersection of{' '}
              <span className="font-semibold text-[#FFFFFF] underline decoration-[#303030] underline-offset-8">
                software engineering & system design
              </span>{' '}
              and{' '}
              <span className="font-semibold text-[#FFFFFF] underline decoration-[#303030] underline-offset-8">
                robotics & digital infrastructure
              </span>
              .
            </p>
            <p className="font-sans text-base sm:text-lg text-[#858585] leading-relaxed">
              {profileData.manifesto[1]}
            </p>
          </div>

          {/* 3 CORE TENETS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-[#191919]">
            {tenets.map((tenet) => {
              const Icon = tenet.icon;
              return (
                <div
                  key={tenet.index}
                  className="bg-[#101010] border border-[#191919] p-6 rounded-sm flex flex-col justify-between group hover:border-[#303030] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-mono text-xs text-[#858585] tracking-widest">
                        [{tenet.index}]
                      </span>
                      <Icon className="w-4 h-4 text-[#C4C4C4] group-hover:text-[#F1F1F1] transition-colors" />
                    </div>
                    <h3 className="font-sans text-base font-semibold text-[#F1F1F1] mb-2">
                      {tenet.title}
                    </h3>
                    <p className="font-sans text-xs text-[#858585] leading-relaxed">
                      {tenet.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
