'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { profileData } from '@/data/profile';
import { ArrowUpRight, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [utcTime, setUtcTime] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setUtcTime(
        now.toUTCString().slice(17, 25) + ' UTC'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'WORK', href: '#work', index: '01' },
    { label: 'LAB', href: '#experiments', index: '02' },
    { label: 'ABOUT', href: '#about', index: '03' },
    { label: 'TIMELINE', href: '#experience', index: '04' },
    { label: 'CONTACT', href: '#contact', index: '05' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-8 py-4 sm:py-5 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-md border-b border-[#191919]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* LOGO & STATUS */}
          <Link
            href="#"
            className="flex items-center gap-3 group"
          aria-label="Harshit Gupta home"
          >
            <div className="nav-monogram">
              [{profileData.monogram}]
            </div>
            <div className="hidden sm:flex flex-col">
              <span className="font-mono text-[11px] font-medium tracking-widest text-[#F1F1F1]">
                {profileData.name}
              </span>
              <div className="flex items-center gap-1.5 font-mono text-[9px] text-[#858585] tracking-widest">
                <span className="nav-status-dot" />
                <span className="text-[#858585] tabular-nums">{utcTime || 'SYS_ACTIVE'}</span>
              </div>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION LINKS */}
          <nav
            className="hidden md:flex items-center gap-1 bg-[#101010]/90 border border-[#191919] px-2 py-1 rounded-sm"
            aria-label="Primary Navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="px-3 py-1 text-[11px] font-mono tracking-widest text-[#858585] hover:text-[#F1F1F1] hover:bg-[#191919] rounded-xs transition-colors flex items-center gap-1.5"
              >
                <span className="text-[9px] text-[#858585]">{item.index}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* ACTION BUTTONS & TERMINAL STATUS */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="#contact"
              className="group relative inline-flex items-center gap-2 px-4 py-1.5 bg-[#F1F1F1] text-[#050505] font-mono text-xs font-semibold tracking-wider rounded-sm hover:bg-[#C4C4C4] transition-all"
            >
              <span>CONTACT</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#C4C4C4] hover:text-[#F1F1F1] bg-[#101010] border border-[#191919] rounded-sm"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* MOBILE FULLSCREEN OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#050505]/98 backdrop-blur-xl flex flex-col justify-between p-8 pt-24 md:hidden">
          <div className="flex flex-col gap-6">
            <div className="font-mono text-xs text-[#858585] tracking-widest border-b border-[#191919] pb-3">
              {'// INDEX NAVIGATION'}
            </div>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-[#191919] pb-4"
              >
                <span className="font-sans text-2xl font-semibold tracking-tight text-[#F1F1F1]">
                  {item.label}
                </span>
                <span className="font-mono text-xs text-[#858585]">{item.index}</span>
              </a>
            ))}
          </div>

          <div className="pt-8 border-t border-[#191919] flex flex-col gap-4">
            <div className="font-mono text-xs text-[#858585] tracking-widest">
              STATUS: {profileData.statusMessage}
            </div>
            <a
              href={`mailto:${profileData.contactEmail}`}
              className="w-full py-3 bg-[#F1F1F1] text-[#050505] font-mono text-xs font-bold text-center rounded-sm"
              onClick={() => setMobileMenuOpen(false)}
            >
              SEND DIRECT TRANSMISSION
            </a>
          </div>
        </div>
      )}
    </>
  );
}
