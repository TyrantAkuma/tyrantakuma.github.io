'use client';

import { useState } from 'react';
import { profileData } from '@/data/profile';
import { ArrowUpRight, Copy, Check, Mail, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export default function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    if (profileData.contactEmail) {
      navigator.clipboard.writeText(profileData.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleCopyPhone = () => {
    if (profileData.phone) {
      navigator.clipboard.writeText(profileData.phone);
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 pb-12 px-4 sm:px-8 bg-[#050505] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto space-y-16">
        {/* TOP STATUS */}
        <div className="flex items-center justify-between font-mono text-xs text-[#858585] tracking-widest border-b border-[#191919] pb-4">
          <span>07 // TRANSMISSION ENDPOINT</span>
          <span>OPEN TO TECHNICAL COLLABORATION & VENTURE DIALOGUE</span>
        </div>

        {/* MONUMENTAL CALLOUT */}
        <div className="space-y-6">
          <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-[#F1F1F1] uppercase leading-none">
            Initiate Direct <br />
            <span className="text-[#858585]">Transmission.</span>
          </h2>
          <p className="font-sans text-base sm:text-xl text-[#C4C4C4] max-w-2xl leading-relaxed">
            Interested in discussing software engineering, system design, InsurTech, FinTech, robotics & embedded hardware, or early-stage technology ventures.
          </p>
        </div>

        {/* INTERACTIVE CONTACT CHIPS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
          {/* EMAIL CHIP */}
          {profileData.contactEmail && (
            <div className="bg-[#0c0c0c] border border-[#191919] p-4 rounded-sm flex items-center justify-between group hover:border-[#303030] transition-colors">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#858585]" />
                <div>
                  <div className="font-mono text-[10px] text-[#858585] tracking-widest">
                    DIRECT EMAIL
                  </div>
                  <a
                    href={`mailto:${profileData.contactEmail}`}
                    className="font-mono text-xs sm:text-sm text-[#F1F1F1] hover:underline"
                  >
                    {profileData.contactEmail}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="px-2.5 py-1 bg-[#151515] hover:bg-[#202020] border border-[#303030] rounded-xs font-mono text-[11px] text-[#C4C4C4] flex items-center gap-1.5 transition-colors"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* PHONE CHIP */}
          {profileData.phone && (
            <div className="bg-[#0c0c0c] border border-[#191919] p-4 rounded-sm flex items-center justify-between group hover:border-[#303030] transition-colors">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#858585]" />
                <div>
                  <div className="font-mono text-[10px] text-[#858585] tracking-widest">
                    PHONE // CELLULAR
                  </div>
                  <a
                    href="tel:+916280004260"
                    className="font-mono text-xs sm:text-sm text-[#F1F1F1] hover:underline"
                  >
                    {profileData.phone}
                  </a>
                </div>
              </div>
              <button
                onClick={handleCopyPhone}
                className="px-2.5 py-1 bg-[#151515] hover:bg-[#202020] border border-[#303030] rounded-xs font-mono text-[11px] text-[#C4C4C4] flex items-center gap-1.5 transition-colors"
                aria-label="Copy phone number"
              >
                {copiedPhone ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* PRIMARY ACTION BUTTONS */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
          <a
            href="https://www.linkedin.com/in/harshitgupta448/"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3.5 bg-[#F1F1F1] text-[#050505] font-mono text-xs font-bold tracking-widest rounded-sm hover:bg-[#C4C4C4] transition-all flex items-center justify-center gap-2"
          >
            <LinkedinIcon className="w-4 h-4 text-[#050505]" />
            <span>CONNECT ON LINKEDIN ↗</span>
          </a>

          <a
            href="https://github.com/tyrantakuma"
            target="_blank"
            rel="noreferrer"
            className="px-8 py-3.5 bg-[#101010] text-[#F1F1F1] border border-[#303030] font-mono text-xs font-bold tracking-widest rounded-sm hover:border-[#858585] transition-all flex items-center justify-center gap-2"
          >
            <GithubIcon className="w-4 h-4 text-[#F1F1F1]" />
            <span>EXPLORE GITHUB [@TYRANTAKUMA]</span>
          </a>
        </div>

        {/* SOCIAL CHANNELS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#191919] max-w-xl">
          {profileData.socials.map((s) => {
            const isGithub = s.label.toLowerCase().includes('github');
            const isLinkedin = s.label.toLowerCase().includes('linkedin');

            return (
              <a
                key={s.label}
                href={s.url}
                target="_blank"
                rel="noreferrer"
                className="bg-[#0c0c0c] border border-[#191919] p-4 rounded-sm hover:border-[#303030] transition-colors group flex flex-col justify-between"
              >
                <div className="flex items-center justify-between font-mono text-xs text-[#858585]">
                  <div className="flex items-center gap-2">
                    {isGithub && <GithubIcon className="w-3.5 h-3.5 text-[#858585] group-hover:text-[#F1F1F1] transition-colors" />}
                    {isLinkedin && <LinkedinIcon className="w-3.5 h-3.5 text-[#858585] group-hover:text-[#F1F1F1] transition-colors" />}
                    <span>{s.label.toUpperCase()}</span>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:text-[#F1F1F1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div className="font-mono text-xs text-[#F1F1F1] mt-3 font-semibold">
                  {s.handle}
                </div>
              </a>
            );
          })}
        </div>

        {/* COLOPHON & FOOTER */}
        <div className="pt-12 border-t border-[#191919] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 font-mono text-[11px] text-[#858585]">
          <div className="space-y-1">
            <div>
              COLOPHON // DESIGNED IN OBSIDIAN MONOCHROME · NEXT.JS 16 · THREE.JS · GSAP
            </div>
            <div>
              VELLORE INSTITUTE OF TECHNOLOGY, CHENNAI · LAT {profileData.coordinates}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#303030]">{'//'}</span>
            <span className="text-[#C4C4C4]">© 2026 HARSHIT GUPTA</span>
            <span className="text-[#303030]">{'//'}</span>
            <span>ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
