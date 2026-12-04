'use client';
import React, { useState, useEffect, useLayoutEffect } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  MapPin,
  Users,
  School,
  ArrowRight,
  CheckCircle2,
  Award,
  HeartHandshake
} from 'lucide-react';
import { getFromCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
import LoadingSpinner from '../../components/LoadingSpinner';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Shared typography matching Home page */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const Wrap = ({ children, className = '' }) => (
  <div className={`relative max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

function SectionTag({ text, light = false, className = '' }) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <span className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
        {text}
      </span>
      <span className={`w-8 sm:w-12 h-[1.5px] ${light ? 'bg-[#E0C58F]/70' : 'bg-[#E0C58F]'}`} />
    </div>
  );
}

export default function InitiativesPage() {
  const [initiatives, setInitiatives] = useState(() => {
    const cached = getFromCache('clese_initiatives_cache');
    return Array.isArray(cached) && cached.length > 0 ? cached : [];
  });
  const [loading, setLoading] = useState(false);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;

    const cached = getFromCache('clese_initiatives_cache');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      setInitiatives(cached);
      setLoading(false);
    }

    fetchWithCache('/api/initiatives', 'clese_initiatives_cache')
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setInitiatives(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Initiatives fetch notice:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div
      className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] pb-20 sm:pb-24 relative"
      style={SANS}
    >
      {/* Organic Background Contours & Golden Flowing Waves (Home Theme) */}
      <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      <div className="absolute top-[16%] left-0 right-0 w-full h-[520px] pointer-events-none opacity-50 z-0 overflow-hidden">
        <svg viewBox="0 0 1440 400" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
          <path
            d="M-50,220 C280,380 480,100 850,250 C1200,380 1350,140 1500,200"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M-50,240 C300,390 500,120 860,260 C1220,390 1360,160 1500,220"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
        </svg>
      </div>

      {/* ============================================================ */}
      {/* 1. HERO SECTION (HOME EDITORIAL THEME)                       */}
      {/* ============================================================ */}
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-10 sm:pb-16 z-10">
        <Wrap>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">&gt;</span>
                <span className="text-[#112250] font-semibold">Initiatives</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
                  STATE-WIDE SOCIAL IMPACT &amp; CAMPS
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
              </div>

              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
              >
                Community &amp;<br />
                <span className="italic font-normal text-[#3C507D]">State Initiatives.</span>
              </h1>

              <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
                LEnSE operates on an inclusive, socially responsible model through state-wide STEM camps, girls&apos; empowerment, SIET gifted bootcamps, and global partnerships across Kerala.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#initiatives-section"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore Initiatives</span>
                  <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Request Camp</span>
                </Link>

                <div className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] shadow-xs">
                  <Sparkles size={14} className="text-[#112250]" />
                  <span>{initiatives.length > 0 ? `${initiatives.length}+` : '4+'} Active Programs</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-3 text-xs text-[#3C507D] font-medium border-t border-[#D9CBC2]/70 max-w-xl">
                <div className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#112250]" />
                  <span className="font-semibold text-[#112250]">14 Districts Covered</span>
                </div>
                <span className="text-[#D9CBC2]">•</span>
                <div className="flex items-center gap-2">
                  <School size={15} className="text-[#112250]" />
                  <span>School &amp; Tribal Outreach</span>
                </div>
                <span className="text-[#D9CBC2]">•</span>
                <div className="flex items-center gap-2">
                  <HeartHandshake size={15} className="text-[#112250]" />
                  <span>100% Social Reinvestment</span>
                </div>
              </div>
            </div>

            {/* Right Framed Outreach Image */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[600px] aspect-[4/3] sm:aspect-[16/11]">
                <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[106%] h-[106%] bg-[#3C507D]/10 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[40px] rounded-bl-[40px] pointer-events-none -rotate-2" />
                <div className="absolute -inset-2.5 sm:-inset-3 rounded-tl-[74px] rounded-br-[74px] rounded-tr-[32px] rounded-bl-[32px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                <div className="relative w-full h-full rounded-tl-[66px] rounded-br-[66px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
                  <img
                    src="https://images.pexels.com/photos/14314638/pexels-photo-14314638.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="State & Community STEM Initiatives"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => { e.currentTarget.src = '/events/training_showcase.jpg'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/15 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </Wrap>
      </section>

      {/* ============================================================ */}
      {/* 2. 4 QUICK PILLARS STRIP                                     */}
      {/* ============================================================ */}
      <Wrap className="mb-10 sm:mb-14 relative z-10">
        <div className="rounded-3xl bg-[#F5F0E9]/95 backdrop-blur-md border border-[#D9CBC2] p-2 sm:p-2.5 shadow-[0_6px_30px_rgba(17,34,80,0.06)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/50">
            {[
              { label: 'Coverage', val: '14 Districts of Kerala', icon: MapPin },
              { label: 'Outreach Impact', val: '2,000+ Gifted Students', icon: Users },
              { label: 'Teacher Training', val: '500+ STEM Educators', icon: School },
              { label: 'Equity Focus', val: '100% Free Rural Kits', icon: Award }
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-3.5 flex items-center gap-3.5 hover:bg-[#D9CBC2]/30 rounded-2xl transition-all duration-200 group cursor-default">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#F5F0E9] transition-all duration-200">
                  <item.icon size={18} strokeWidth={1.7} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.18em] text-[#3C507D] font-semibold block">
                    {item.label}
                  </span>
                  <span style={SANS} className="text-xs sm:text-[13px] font-medium text-[#112250] leading-tight truncate mt-0.5 block">
                    {item.val}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Wrap>

      <Wrap className="space-y-12 sm:space-y-16 relative z-10">

        {/* ============================================================ */}
        {/* 3. MAIN SECTION: INITIATIVES LIST                            */}
        {/* ============================================================ */}
        <div id="initiatives-section" className="scroll-mt-24 sm:scroll-mt-28 space-y-6 sm:space-y-8 relative z-20 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#D9CBC2]/70">
            <div className="space-y-1">
              <SectionTag text="STATE & NATIONAL IMPACT" />
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
                Key Outreach <span className="italic font-normal text-[#3C507D]">Initiatives.</span>
              </h2>
            </div>
            <Link
              href="/contact"
              className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] text-xs sm:text-[13px] font-medium tracking-wide text-[#112250] hover:bg-[#D9CBC2]/35 flex items-center gap-2 transition shadow-xs"
            >
              <span>Request School Partnership</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="space-y-6 sm:space-y-8">
            {loading && initiatives.length === 0 ? (
              <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-12 text-center shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
                <LoadingSpinner message="Loading outreach initiatives..." />
              </div>
            ) : initiatives.length === 0 ? (
              <div className="bg-[#F5F0E9] border border-[#D9CBC2] p-12 text-center rounded-3xl shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
                <p className="text-sm text-[#3C507D]">No initiatives found at this time.</p>
              </div>
            ) : (
              initiatives.map((item) => (
                <div
                  key={item.id || item.slug}
                  className="bg-[#F5F0E9] rounded-[2rem] border border-[#D9CBC2] hover:border-[#E0C58F] p-5 sm:p-7 lg:p-8 shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.09)] hover:-translate-y-1 transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center group"
                >
                  {/* Left Thumbnail */}
                  <div className="lg:col-span-5 h-56 sm:h-64 lg:h-72 rounded-2xl overflow-hidden bg-[#F5F0E9] relative border border-[#D9CBC2]/70">
                    <img
                      src={item.img || '/events/workshop.jpg'}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0 block"
                      onError={(e) => { e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                    />
                    <div className="absolute top-3.5 left-3.5 px-3 py-0.5 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md text-[#112250] text-[10px] font-bold uppercase tracking-wider border border-[#E0C58F] shadow-xs">
                      {item.tag || 'OUTREACH'}
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="lg:col-span-7 space-y-3.5 sm:space-y-4">
                    <div className="space-y-1">
                      {item.partner && (
                        <span className="text-[10px] sm:text-[11px] font-semibold text-[#3C507D] uppercase tracking-[0.2em] block">
                          Partner: {item.partner}
                        </span>
                      )}
                      <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] tracking-tight leading-snug group-hover:text-[#3C507D] transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed font-normal">
                      {item.desc}
                    </p>

                    {item.outcomes && (
                      <div className="p-3 sm:p-3.5 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2]/80 text-xs sm:text-[13px] text-[#112250] flex items-center gap-2.5">
                        <CheckCircle2 size={16} className="text-[#112250] shrink-0" />
                        <span className="font-normal">{item.outcomes}</span>
                      </div>
                    )}

                    {/* Stats Bar */}
                    {item.stats && item.stats.length > 0 && (
                      <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                        {item.stats.map((s, i) => (
                          <div key={i} className="p-2.5 sm:p-3 rounded-2xl bg-[#F5F0E9]/85 border border-[#D9CBC2]/70 text-center group-hover:border-[#E0C58F] transition-colors">
                            <span style={SERIF} className="block text-lg sm:text-xl font-normal leading-none text-[#112250]">{s.val}</span>
                            <span className="block text-[10px] sm:text-[11px] text-[#3C507D] font-normal mt-1">{s.label}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#D9CBC2]/60">
                      <span className="text-xs text-[#3C507D] flex items-center gap-1.5 font-normal">
                        <MapPin size={13} className="text-[#3C507D]" />
                        {item.locations || 'Across Kerala'}
                      </span>

                      <Link href="/contact" className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-[#112250] hover:text-[#3C507D] transition-colors group/link">
                        <span>Request Camp at Your School</span>
                        <ArrowRight size={13} className="group-hover/link:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4. BOTTOM PARTNERSHIP CTA BANNER (HOME NAVY BANNER THEME)    */}
        {/* ============================================================ */}
        <div className="pt-2">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(17,34,80,0.25)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" />

            <div className="md:col-span-8 space-y-3 sm:space-y-4 relative z-10">
              <SectionTag text="SCHOOL COLLABORATION" light />
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] tracking-tight leading-[1.15]">
                Partner with LEnSE for<br />
                <span className="italic font-normal text-[#E0C58F]">School STEM Camps.</span>
              </h2>
              <p className="text-[#D9CBC2] text-xs sm:text-sm leading-relaxed max-w-xl font-normal">
                Are you an educator, district administrator, or school principal? Invite LEnSE to conduct hands-on STEM workshops and activity bootcamps for your students.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] text-xs sm:text-[13px] font-medium tracking-wide transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Request Camp Partnership</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <div className="md:col-span-4 relative z-10 flex justify-center md:justify-end">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-[#F5F0E9]/10 backdrop-blur-md border border-[#F5F0E9]/20 shadow-2xl flex items-center justify-center text-[#E0C58F]">
                <HeartHandshake size={48} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>

      </Wrap>
    </div>
  );
}
