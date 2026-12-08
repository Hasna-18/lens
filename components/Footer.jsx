'use client';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Linkedin, Youtube, Instagram, MapPin, Mail } from 'lucide-react';

export default function Footer() {

  return (
    <footer className="w-full relative z-20 font-sans">
      {/* Top Wave Graphic - Seamless transition from ivory page into Royal Blue footer */}
      <div className="w-full overflow-hidden leading-none text-[#112250]">
        <svg
          className="relative block w-full h-12 sm:h-20 lg:h-24 scale-y-105"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,45 C280,120 440,0 720,55 C1000,110 1220,10 1440,50 L1440,120 L0,120 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Main Footer Container (Royal Blue #112250) */}
      <div className="bg-[#112250] text-[#D9CBC2] pt-6 sm:pt-10 pb-8 sm:pb-12">
        <div className="max-w-[1280px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 sm:pb-12 border-b border-[#3C507D]/60">
            
            {/* Left Column: Brand & Tagline */}
            <div className="lg:col-span-3 space-y-2">
              <Link href="/" className="inline-flex items-center gap-2.5 group">
                <div className="w-7 h-7 rounded-lg border-2 border-[#E0C58F] flex items-center justify-center">
                  <div className="w-3 h-3 border-2 border-[#E0C58F] rounded-[2px]" />
                </div>
                <span className="font-serif tracking-[0.2em] text-xl font-bold text-[#F5F0E9]">LENSE</span>
              </Link>
              <p className="text-[12px] sm:text-[13px] text-[#D9CBC2] font-normal tracking-wide">
                Learn. Innovate. Grow.
              </p>
            </div>

            {/* Middle Column 1: Quick Links (Matches Mockup: Home, About, Courses, Contact) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-medium text-xs sm:text-sm text-[#F5F0E9] tracking-wide">Quick Links</h4>
              <ul className="space-y-2 text-xs sm:text-sm list-none p-0 m-0">
                {[
                  { name: 'Home', href: '/' },
                  { name: 'About', href: '/about' },
                  { name: 'Events', href: '/events' },
                  { name: 'Initiatives', href: '/initiatives' },
                  { name: 'Courses', href: '/academics' },
                  { name: 'Contact', href: '/contact' }
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-[#D9CBC2] hover:text-[#E0C58F] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Middle Column 2: Resources (Matches Mockup: Programs, Research, FAQ, Support) */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-medium text-xs sm:text-sm text-[#F5F0E9] tracking-wide">Resources</h4>
              <ul className="space-y-2 text-xs sm:text-sm list-none p-0 m-0">
                {[
                  { name: 'Programs', href: '/academics' },
                  { name: 'Research', href: '/initiatives' },
                  { name: 'FAQ', href: '/about' },
                  { name: 'Support', href: '/contact' }
                ].map((link, idx) => (
                  <li key={idx}>
                    <Link href={link.href} className="text-[#D9CBC2] hover:text-[#E0C58F] transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Contact & Campus */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-medium text-xs sm:text-sm text-[#F5F0E9] tracking-wide">Contact &amp; Campus</h4>
              <div className="space-y-2.5 text-xs sm:text-sm text-[#D9CBC2]">
                <p className="flex items-start gap-2 leading-relaxed">
                  <MapPin size={14} className="text-[#E0C58F] shrink-0 mt-1" />
                  <span>University of Kerala, Kariavattom, Thiruvananthapuram</span>
                </p>
                <a
                  href="mailto:lense@keralauniversity.ac.in"
                  className="flex items-center gap-2 text-[#D9CBC2] hover:text-[#E0C58F] transition-colors break-all"
                >
                  <Mail size={14} className="text-[#E0C58F] shrink-0" />
                  <span>lense@keralauniversity.ac.in</span>
                </a>
              </div>
              <div className="pt-1">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-xs font-semibold transition-colors"
                >
                  <span>Get in Touch</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Social Icons Bar (Matches Mockup) */}
          <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D9CBC2]">
            <p className="text-center sm:text-left text-[#D9CBC2]/80">
              &copy; 2026 LENSE. All rights reserved.
            </p>
            
            {/* Social Icons Cluster (LinkedIn, YouTube, X, Instagram) */}
            <div className="flex items-center gap-2">
              <a
                href="https://linkedin.com"
                aria-label="LinkedIn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#3C507D]/60 hover:bg-[#E0C58F] text-[#D9CBC2] hover:text-[#112250] flex items-center justify-center transition-all duration-200"
              >
                <Linkedin size={13} />
              </a>
              <a
                href="https://youtube.com"
                aria-label="YouTube"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#3C507D]/60 hover:bg-[#E0C58F] text-[#D9CBC2] hover:text-[#112250] flex items-center justify-center transition-all duration-200"
              >
                <Youtube size={13} />
              </a>
              <a
                href="https://twitter.com"
                aria-label="X (Twitter)"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#3C507D]/60 hover:bg-[#E0C58F] text-[#D9CBC2] hover:text-[#112250] flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                aria-label="Instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#3C507D]/60 hover:bg-[#E0C58F] text-[#D9CBC2] hover:text-[#112250] flex items-center justify-center transition-all duration-200"
              >
                <Instagram size={13} />
              </a>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
