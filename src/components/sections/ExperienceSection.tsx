'use client';

import { experienceData } from '@/data/experience';
import { Calendar, MapPin, CheckCircle2 } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[#191919] bg-[#070707]"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#191919] pb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              06 // VERIFIED CHRONOLOGY
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#F1F1F1] uppercase">
              Experience & <br />
              Research Timeline.
            </h2>
          </div>
          <div className="font-mono text-xs text-[#858585] tracking-widest">
            CONTINUOUS TIMELINE // ZERO EXAGGERATION
          </div>
        </div>

        {/* TIMELINE LIST */}
        <div className="relative pl-6 sm:pl-10 border-l border-[#191919] space-y-16 max-w-4xl">
          {experienceData.map((item) => (
            <div key={item.id} className="relative group">
              {/* TIMELINE NODE PIN */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#050505] border-2 border-[#858585] group-hover:border-[#F1F1F1] group-hover:scale-125 transition-all" />

              {/* CARD CONTAINER */}
              <div className="bg-[#0c0c0c] border border-[#191919] p-6 sm:p-8 rounded-sm space-y-4 hover:border-[#303030] transition-colors">
                {/* TOP METADATA BAR */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#858585] border-b border-[#191919] pb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#C4C4C4]" />
                    <span className="text-[#F1F1F1] font-semibold">{item.period}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="px-2 py-0.5 bg-[#151515] border border-[#303030] font-mono text-[10px] text-[#C4C4C4] rounded-xs">
                      {item.type}
                    </span>
                    <div className="flex items-center gap-1 text-[11px]">
                      <MapPin className="w-3 h-3 text-[#858585]" />
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                {/* ROLE & ORG */}
                <div>
                  <h3 className="font-sans text-xl sm:text-2xl font-bold text-[#F1F1F1]">
                    {item.role}
                  </h3>
                  <div className="font-mono text-sm text-[#C4C4C4] mt-0.5">
                    {item.organization}
                  </div>
                  <p className="font-sans text-sm text-[#858585] mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* HIGHLIGHTS */}
                <ul className="space-y-2 pt-2">
                  {item.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-[#C4C4C4]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#858585] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {/* TECHNOLOGIES STRIP */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#191919]">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 bg-[#101010] border border-[#191919] font-mono text-[10px] text-[#858585] rounded-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
