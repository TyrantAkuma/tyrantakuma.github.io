'use client';

import { useEffect } from 'react';
import { Project } from '@/types';
import { X, ExternalLink, FileText, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from '@/components/ui/Icons';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-[#050505]/85 backdrop-blur-xl animate-in fade-in duration-200"
    >
      {/* BACKDROP CLICK */}
      <div
        className="absolute inset-0"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* MODAL CONTAINER */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0c] border border-[#303030] rounded-sm flex flex-col shadow-2xl overflow-hidden z-10">
        {/* TOP STATUS HEADER */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#191919] bg-[#101010]/80">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#858585] tracking-widest">
              ARCHITECTURAL BRIEF // {project.slug.toUpperCase()}
            </span>
            <span className="px-2 py-0.5 bg-[#191919] border border-[#303030] font-mono text-[10px] text-[#C4C4C4] rounded-xs">
              {project.status}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#858585] hover:text-[#F1F1F1] hover:bg-[#191919] rounded-sm transition-colors"
            aria-label="Close Case Study"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* SCROLLABLE BODY */}
        <div className="overflow-y-auto px-6 sm:px-10 py-8 space-y-8">
          {/* TITLE & META */}
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-wider mb-2">
              {project.category} · {project.year} · {project.role}
            </div>
            <h2 id="modal-title" className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-[#F1F1F1]">
              {project.title}
            </h2>
            <p className="font-sans text-base text-[#C4C4C4] mt-2">
              {project.subtitle}
            </p>
          </div>

          {/* SYSTEM ARCHITECTURE BLUEPRINT (SVG DIAGRAM) */}
          <div className="border border-[#191919] bg-[#050505] p-5 rounded-sm">
            <div className="font-mono text-[11px] text-[#858585] tracking-widest mb-4 flex items-center justify-between">
              <span>{'// SYSTEM TOPOLOGY & EXECUTION PIPELINE'}</span>
              <span className="text-[#858585]">SPEC VER 3.2</span>
            </div>

            {project.visual.blueprintDiagram === 'telecom-nonip' && (
              <div className="py-4">
                <svg viewBox="0 0 700 130" className="w-full h-auto stroke-[#303030] fill-none">
                  <rect x="10" y="40" width="130" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="75" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    Worker Terminal
                  </text>
                  <text x="75" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Non-IP Cellular
                  </text>
                  <line x1="140" y1="65" x2="200" y2="65" stroke="#C4C4C4" strokeWidth="1.5" strokeDasharray="3 3" />

                  <rect x="200" y="25" width="170" height="80" rx="2" stroke="#F1F1F1" strokeWidth="1.5" fill="#101010" />
                  <text x="285" y="55" fill="#F1F1F1" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    Telecom Signaling
                  </text>
                  <text x="285" y="75" fill="#858585" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Real-Time Task Match
                  </text>
                  <line x1="370" y1="65" x2="430" y2="65" stroke="#C4C4C4" strokeWidth="1.5" strokeDasharray="3 3" />

                  <rect x="430" y="40" width="140" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="500" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    Task Allocation
                  </text>
                  <text x="500" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Matched Opportunity
                  </text>
                  <line x1="570" y1="65" x2="615" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <circle cx="640" cy="65" r="22" stroke="#858585" strokeWidth="1.5" />
                  <text x="640" y="68" fill="#F1F1F1" fontSize="8" fontFamily="monospace" textAnchor="middle">
                    PATENT
                  </text>
                </svg>
              </div>
            )}

            {project.visual.blueprintDiagram === 'network-log' && (
              <div className="py-4">
                <svg viewBox="0 0 700 130" className="w-full h-auto stroke-[#303030] fill-none">
                  <rect x="10" y="40" width="130" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="75" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    Raw Network Logs
                  </text>
                  <text x="75" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Server Traffic
                  </text>
                  <line x1="140" y1="65" x2="190" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <rect x="190" y="25" width="170" height="80" rx="2" stroke="#F1F1F1" strokeWidth="1.5" fill="#101010" />
                  <text x="275" y="55" fill="#F1F1F1" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    Python Parser
                  </text>
                  <text x="275" y="75" fill="#858585" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Extraction & Normalization
                  </text>
                  <line x1="360" y1="65" x2="410" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <rect x="410" y="40" width="140" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="480" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    MySQL Relational
                  </text>
                  <text x="480" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Indexed Schema
                  </text>
                  <line x1="550" y1="65" x2="600" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <circle cx="630" cy="65" r="24" stroke="#858585" strokeWidth="1.5" />
                  <text x="630" y="69" fill="#F1F1F1" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    SQL Anomaly
                  </text>
                </svg>
              </div>
            )}

            {project.visual.blueprintDiagram === 'embedded-arduino' && (
              <div className="py-4">
                <svg viewBox="0 0 700 130" className="w-full h-auto stroke-[#303030] fill-none">
                  <rect x="10" y="40" width="130" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="75" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    Sensor Signals
                  </text>
                  <text x="75" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Analog & Digital GPIO
                  </text>
                  <line x1="140" y1="65" x2="190" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <rect x="190" y="20" width="200" height="90" rx="2" stroke="#F1F1F1" strokeWidth="1.5" fill="#101010" />
                  <text x="290" y="48" fill="#F1F1F1" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
                    Arduino / MCU (C++)
                  </text>
                  <text x="290" y="68" fill="#858585" fontSize="10" fontFamily="monospace" textAnchor="middle">
                    Hardware Control Loop
                  </text>
                  <text x="290" y="86" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Robotics Club VITC
                  </text>
                  <line x1="390" y1="65" x2="440" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <rect x="440" y="40" width="130" height="50" rx="2" stroke="#858585" strokeWidth="1.5" />
                  <text x="505" y="65" fill="#F1F1F1" fontSize="11" fontFamily="monospace" textAnchor="middle">
                    Motor & Actuators
                  </text>
                  <text x="505" y="80" fill="#858585" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    Physical Output
                  </text>
                  <line x1="570" y1="65" x2="615" y2="65" stroke="#C4C4C4" strokeWidth="1.5" />

                  <circle cx="640" cy="65" r="22" stroke="#858585" strokeWidth="1.5" />
                  <text x="640" y="69" fill="#F1F1F1" fontSize="9" fontFamily="monospace" textAnchor="middle">
                    ROBOTICS
                  </text>
                </svg>
              </div>
            )}
          </div>

          {/* VERIFIABLE BENCHMARKS & METRICS */}
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              {'// VERIFIED BENCHMARKS'}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#101010] border border-[#191919] p-4 rounded-sm"
                >
                  <div className="font-sans text-2xl font-bold text-[#F1F1F1]">
                    {metric.value}
                  </div>
                  <div className="font-mono text-xs text-[#C4C4C4] mt-1 font-medium">
                    {metric.label}
                  </div>
                  {metric.subtext && (
                    <div className="font-sans text-[11px] text-[#858585] mt-1">
                      {metric.subtext}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* THE PROBLEM & SOLUTION BREAKDOWN */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="bg-[#101010] border border-[#191919] p-5 rounded-sm">
              <span className="font-mono text-xs text-[#858585] tracking-widest block mb-2">
                01 // THE CHALLENGE
              </span>
              <p className="font-sans text-sm text-[#C4C4C4] leading-relaxed">
                {project.architecture.problem}
              </p>
            </div>
            <div className="bg-[#101010] border border-[#191919] p-5 rounded-sm">
              <span className="font-mono text-xs text-[#858585] tracking-widest block mb-2">
                02 // THE ARCHITECTURE
              </span>
              <p className="font-sans text-sm text-[#C4C4C4] leading-relaxed">
                {project.architecture.solution}
              </p>
            </div>
          </div>

          {/* KEY ENGINEERING DECISIONS */}
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              {'// CRITICAL ENGINEERING DECISIONS'}
            </div>
            <ul className="space-y-3">
              {project.architecture.decisions.map((decision, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 bg-[#101010]/50 border border-[#191919] p-3.5 rounded-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C4C4C4] shrink-0 mt-0.5" />
                  <span className="font-sans text-sm text-[#C4C4C4] leading-relaxed">
                    {decision}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* TECHNOLOGIES USED */}
          <div>
            <div className="font-mono text-xs text-[#858585] tracking-widest mb-3">
              {'// TOOLCHAIN & SUBSTRATE'}
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-[#101010] border border-[#303030] font-mono text-xs text-[#F1F1F1] rounded-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="flex items-center justify-between px-6 sm:px-10 py-4 border-t border-[#191919] bg-[#101010]">
          <div className="flex items-center gap-4">
            {project.links.patent && (
              <a
                href={project.links.patent}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-[#F1F1F1] hover:text-[#C4C4C4] transition-colors"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>PATENT JOURNAL ↗</span>
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-[#C4C4C4] hover:text-[#F1F1F1] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>REPOSITORY</span>
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-[#C4C4C4] hover:text-[#F1F1F1] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>LIVE SYSTEM</span>
              </a>
            )}
            {project.links.paper && (
              <a
                href={project.links.paper}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-xs font-mono text-[#C4C4C4] hover:text-[#F1F1F1] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>RESEARCH PAPER</span>
              </a>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#F1F1F1] text-[#050505] font-mono text-xs font-semibold rounded-sm hover:bg-[#C4C4C4] transition-colors"
          >
            DISMISS BRIEF
          </button>
        </div>
      </div>
    </div>
  );
}
