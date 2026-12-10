'use client';

import { useState } from 'react';
import { experimentsData } from '@/data/experiments';
import { Experiment } from '@/types';
import { ExternalLink, Terminal, Activity, ArrowUpRight } from 'lucide-react';

export default function ExperimentsSection() {
  const [selectedFilter, setSelectedFilter] = useState<string>('ALL');
  const [activeExperiment, setActiveExperiment] = useState<Experiment>(experimentsData[0]);

  const filters = ['ALL', 'Systems', 'Robotics', 'Graphics', 'Distributed'];

  const filteredExperiments =
    selectedFilter === 'ALL'
      ? experimentsData
      : experimentsData.filter((e) => e.domain.toLowerCase() === selectedFilter.toLowerCase());

  return (
    <section
      id="experiments"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[#191919] bg-[#070707]"
    >
      <div className="max-w-7xl mx-auto space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#191919] pb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              04 // ENGINEERING EXPERIMENTS
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#F1F1F1] uppercase">
              Technical Lab & <br />
              Algorithmic Prototypes.
            </h2>
          </div>

          {/* DOMAIN FILTER TABS */}
          <div className="flex flex-wrap gap-1.5 bg-[#101010] p-1 border border-[#191919] rounded-sm">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-3 py-1 font-mono text-[11px] rounded-xs transition-colors ${
                  selectedFilter === f
                    ? 'bg-[#F1F1F1] text-[#050505] font-semibold'
                    : 'text-[#858585] hover:text-[#F1F1F1]'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* INTERACTIVE SPLIT: TABLE ON LEFT, TELEMETRY CONSOLE ON RIGHT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* EXPERIMENTS TABLE (7 COLS) */}
          <div className="lg:col-span-7 border border-[#191919] bg-[#0c0c0c] rounded-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#191919] bg-[#101010] font-mono text-[11px] text-[#858585]">
              <span>INDEX // EXPERIMENTAL SPECIFICATION</span>
              <span>DOMAIN</span>
            </div>

            <div className="divide-y divide-[#191919]">
              {filteredExperiments.map((exp) => {
                const isActive = activeExperiment.id === exp.id;
                return (
                  <div
                    key={exp.id}
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setActiveExperiment(exp)}
                    onClick={() => setActiveExperiment(exp)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveExperiment(exp);
                      }
                    }}
                    className={`p-4 sm:p-5 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-[#151515] border-l-2 border-l-[#F1F1F1]'
                        : 'hover:bg-[#101010]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#858585]">
                          {exp.index}
                        </span>
                        <h4 className="font-sans text-sm font-semibold text-[#F1F1F1]">
                          {exp.name}
                        </h4>
                      </div>
                      <p className="font-sans text-xs text-[#858585] line-clamp-1">
                        {exp.tagline}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 self-end sm:self-center">
                      <span className="px-2 py-0.5 bg-[#101010] border border-[#191919] font-mono text-[10px] text-[#C4C4C4] rounded-xs">
                        {exp.domain}
                      </span>
                      <ArrowUpRight
                        className={`w-4 h-4 text-[#858585] transition-transform ${
                          isActive ? 'text-[#F1F1F1] translate-x-0.5 -translate-y-0.5' : ''
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* TELEMETRY CONSOLE (5 COLS) */}
          <div className="lg:col-span-5 sticky top-24 border border-[#303030] bg-[#0e0e0e] rounded-sm p-6 space-y-6 shadow-xl">
            {/* CONSOLE HEADER */}
            <div className="flex items-center justify-between border-b border-[#191919] pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#F1F1F1]" />
                <span className="font-mono text-xs text-[#858585] tracking-widest">
                  LIVE TELEMETRY // {activeExperiment.index}
                </span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] text-[#C4C4C4]">
                <Activity className="w-3 h-3 text-[#F1F1F1]" />
                {activeExperiment.status}
              </span>
            </div>

            {/* DETAILS */}
            <div>
              <h3 className="font-sans text-xl font-bold text-[#F1F1F1]">
                {activeExperiment.name}
              </h3>
              <p className="font-sans text-xs text-[#C4C4C4] mt-2 leading-relaxed">
                {activeExperiment.description}
              </p>
            </div>

            {/* TELEMETRY METRIC READOUT */}
            <div className="bg-[#050505] border border-[#191919] p-4 rounded-sm space-y-2 font-mono">
              <div className="text-[10px] text-[#858585] tracking-widest">
                {'// BENCHMARK TELEMETRY'}
              </div>
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[#858585]">
                  {activeExperiment.telemetry.metric}:
                </span>
                <span className="text-base font-bold text-[#F1F1F1]">
                  {activeExperiment.telemetry.value}
                </span>
              </div>
              {activeExperiment.telemetry.complexity && (
                <div className="flex items-baseline justify-between border-t border-[#191919] pt-2">
                  <span className="text-[10px] text-[#858585]">Complexity:</span>
                  <span className="text-xs text-[#C4C4C4]">
                    {activeExperiment.telemetry.complexity}
                  </span>
                </div>
              )}
            </div>

            {/* STACK STRIP */}
            <div>
              <div className="font-mono text-[10px] text-[#858585] tracking-widest mb-2">
                {'// COMPILATION ENVIRONMENT'}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeExperiment.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 bg-[#151515] border border-[#191919] font-mono text-[10px] text-[#858585] rounded-xs"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* GITHUB LINK */}
            {activeExperiment.githubUrl && (
              <a
                href={activeExperiment.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full py-2.5 bg-[#151515] border border-[#303030] text-[#F1F1F1] font-mono text-xs flex items-center justify-center gap-2 rounded-sm hover:bg-[#F1F1F1] hover:text-[#050505] transition-colors"
              >
                <span>INSPECT REPOSITORY SOURCE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
