'use client';

import { Project } from '@/types';
import { projectsData } from '@/data/projects';
import { ArrowUpRight } from 'lucide-react';

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === 'telecom-nonip') return <div className="project-visual project-visual--network" aria-hidden="true"><span className="network-node network-node--a">CELL</span><span className="network-node network-node--b">TASK</span><span className="network-node network-node--c">WORKER</span><i /><i /><i /><b>NON-IP / SIGNAL PATH</b></div>;
  if (kind === 'network-log') return <div className="project-visual project-visual--logs" aria-hidden="true"><span>INGEST</span><span>NORMALIZE</span><span>QUERY</span><div className="log-bars">{[42, 70, 54, 88, 62, 76, 38, 92, 58, 72, 46, 83].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div><b>TRAFFIC / ANOMALY SIGNAL</b></div>;
  return <div className="project-visual project-visual--board" aria-hidden="true"><div className="board-chip"><span>µC</span></div><i /><i /><i /><b>INPUT → CONTROL → MOTION</b></div>;
}

interface SelectedWorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export default function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  return (
    <section
      id="work"
      className="relative py-24 sm:py-32 px-4 sm:px-8 border-b border-[#191919] bg-[#050505]"
    >
      <div className="max-w-7xl mx-auto space-y-20">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#191919] pb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              03 // SELECTED WORK
            </div>
            <h2 className="font-sans text-3xl sm:text-5xl font-bold tracking-tight text-[#F1F1F1] uppercase">
              Production Systems & <br />
              Robotic Frontiers.
            </h2>
          </div>
          <div className="font-mono text-xs text-[#858585] tracking-widest text-left md:text-right">
            3 VERIFIED SYSTEMS CATALOGED
            <br />
            ZERO PLACEHOLDER METRICS
          </div>
        </div>

        {/* PROJECTS LIST */}
        <div className="space-y-24">
          {projectsData.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={project.id}
                className="project-row grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                {/* PROJECT VISUAL PREVIEW / BLUEPRINT */}
                <div
                  className={`lg:col-span-6 order-2 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    onClick={() => onSelectProject(project)}
                    className="group relative cursor-pointer aspect-video project-preview p-6 overflow-hidden flex flex-col justify-between"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelectProject(project); } }}
                    aria-label={`Open ${project.title} project details`}
                  >
                    {/* TOP SCHEMATIC BADGE */}
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#858585] tracking-widest">
                      <span>FIELD NOTE / {String(index + 1).padStart(2, '0')}</span>
                      <span className="group-hover:text-[#F1F1F1] transition-colors">OPEN CASE STUDY ↗</span>
                    </div>

                    {/* ABSTRACT VECTOR SCHEMATIC ILLUSTRATION */}
                    <ProjectVisual kind={project.visual.blueprintDiagram} />

                    {/* BOTTOM STATS MINI-STRIP */}
                    <div className="flex items-center justify-between border-t border-[#191919] pt-3 font-mono text-[11px] text-[#858585]">
                      <span>{project.metrics[0].label}: <strong className="text-[#F1F1F1]">{project.metrics[0].value}</strong></span>
                      <span>STATUS: <strong className="text-[#C4C4C4]">{project.status}</strong></span>
                    </div>
                  </div>
                </div>

                {/* PROJECT DESCRIPTION & METADATA */}
                <div
                  className={`lg:col-span-6 order-1 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  } flex flex-col justify-between space-y-6`}
                >
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-[#858585] tracking-widest mb-2">
                      <span>[{index + 1 < 10 ? `0${index + 1}` : index + 1}]</span>
                      <span>{project.category}</span>
                      <span className="text-[#303030]">/</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#F1F1F1]">
                      {project.title}
                    </h3>
                    <p className="font-sans text-sm text-[#C4C4C4] mt-1 font-medium">
                      {project.subtitle}
                    </p>
                    <p className="font-sans text-sm text-[#858585] mt-4 leading-relaxed line-clamp-3">
                      {project.overview}
                    </p>
                  </div>

                  {/* METRIC PILLS */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="bg-[#101010] border border-[#191919] p-2.5 rounded-sm"
                      >
                        <div className="font-sans text-lg font-bold text-[#F1F1F1]">
                          {m.value}
                        </div>
                        <div className="font-mono text-[10px] text-[#858585] truncate">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* TECH STACK STRIP */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-0.5 bg-[#101010] border border-[#191919] font-mono text-[10px] text-[#858585] rounded-xs"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* ACTION CTA */}
                  <div className="pt-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#101010] border border-[#303030] text-[#F1F1F1] font-mono text-xs font-semibold rounded-sm hover:bg-[#F1F1F1] hover:text-[#050505] transition-all"
                    >
                      <span>INSPECT ARCHITECTURAL BRIEF</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
