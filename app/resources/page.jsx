'use client';
import React, { useState, useMemo, useEffect, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Download,
  FileText,
  Search,
  BookOpen,
  Users,
  ArrowRight,
  Sparkles,
  Calendar,
  SlidersHorizontal,
  X,
  Globe,
  Lightbulb,
  Eye,
  CheckCircle2
} from 'lucide-react';
import PublicationCover, { THEME_PRESETS } from '../../components/PublicationCover';
import LoadingSpinner from '../../components/LoadingSpinner';
import { getFromCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Shared typography matching Home page */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const RES_CSS = `
@keyframes rs-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes rs-line  { from { transform: translateY(108%); } to { transform: none; } }
@keyframes rs-pop   { from { opacity: 0; transform: translateY(16px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes rs-arch  { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }
@keyframes rs-draw  { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes rs-marq  { to { transform: translateX(-50%); } }
@keyframes rs-spin  { to { transform: rotate(360deg); } }
@keyframes rs-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-36px,26px); } }
@keyframes rs-ping  { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }

.rs-rise  { animation: rs-rise .8s cubic-bezier(.22,1,.36,1) both; }
.rs-line  { animation: rs-line 1s cubic-bezier(.22,1,.36,1) both; }
.rs-pop   { animation: rs-pop .55s cubic-bezier(.22,1,.36,1) both; }
.rs-arch  { animation: rs-arch .9s cubic-bezier(.22,1,.36,1) both; }
.rs-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: rs-draw 1.2s cubic-bezier(.65,0,.35,1) 1s forwards; }
.rs-marq  { animation: rs-marq 42s linear infinite; }
.rs-marq:hover { animation-play-state: paused; }
.rs-spin  { animation: rs-spin 55s linear infinite; }
.rs-drift { animation: rs-drift 16s ease-in-out infinite; }
.rs-ping  { animation: rs-ping 2s ease-out infinite; }

.rs-shine { position: relative; overflow: hidden; }
.rs-shine::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 32%, rgba(255,255,255,.45) 50%, transparent 68%);
  transform: translateX(-130%); transition: transform .9s ease;
}
.rs-shine:hover::after { transform: translateX(130%); }

.rs-spot { position: relative; }
.rs-spot::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: radial-gradient(340px circle at var(--sx, 50%) var(--sy, 50%), rgba(224,197,143,.24), transparent 62%);
  opacity: 0; transition: opacity .35s ease;
}
.rs-spot:hover::after { opacity: 1; }

.rs-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { scrollbar-width: none; }

@media (prefers-reduced-motion: reduce) {
  .rs-rise,.rs-line,.rs-pop,.rs-arch,.rs-marq,.rs-spin,.rs-drift,.rs-ping { animation: none !important; }
  .rs-draw { stroke-dashoffset: 0; animation: none !important; }
  .rs-shine::after { display: none; }
}
`;

function ScrollProgressBar() {
  const barRef = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = barRef.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent" aria-hidden="true">
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#E0C58F] via-[#F2D9A6] to-[#E0C58F] transition-transform duration-75"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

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

const CATEGORIES = [
  { id: 'All', label: 'All' },
  { id: 'Reports', label: 'Reports' },
  { id: 'Brochures', label: 'Brochures' },
  { id: 'Submissions', label: 'Submissions' },
  { id: 'Courseware', label: 'Courseware' },
  { id: 'Toolkits', label: 'Toolkits' },
  { id: 'Guides', label: 'Guides' }
];

function formatResourcesList(data) {
  if (!Array.isArray(data)) return [];
  return data.map(d => {
    const catLower = (d.category || '').toLowerCase();
    const themeKey = d.themeColor || d.theme_color || (
      catLower.includes('guide') ? 'cyan' :
        catLower.includes('toolkit') ? 'amber' :
          catLower.includes('course') ? 'lime' :
            catLower.includes('brochure') ? 'crimson' :
              catLower.includes('submission') ? 'indigo' : 'emerald'
    );
    const themePreset = THEME_PRESETS[themeKey] || THEME_PRESETS.emerald;

    const downloadTarget = d.downloadUrl || d.download_url || '';
    const hasDownload = Boolean(downloadTarget && downloadTarget !== '#' && downloadTarget.trim() !== '');

    return {
      id: d.id,
      category: d.category || 'General',
      badgeStyle: themePreset.badgeStyle,
      type: d.type || 'PDF',
      size: d.size || 'N/A',
      title: d.title || 'Untitled Resource',
      desc: d.desc || '',
      date: d.date || '',
      downloadUrl: downloadTarget || '#',
      status: hasDownload ? 'download' : 'coming_soon',
      coverType: d.coverType || d.cover_type || (
        catLower.includes('guide') ? 'guide' :
          catLower.includes('toolkit') ? 'toolkit' :
            catLower.includes('course') ? 'courseware' :
              catLower.includes('brochure') ? 'brochure' :
                catLower.includes('submission') ? 'submission' : 'report'
      ),
      themeColor: themeKey,
      customBadge: d.customBadge || d.custom_badge || '',
      coverImage: d.coverImage || d.cover_image || '/campus_building.jpg',
      coverTitle: d.coverTitle || d.cover_title || '',
      coverSubtitle: d.coverSubtitle || d.cover_subtitle || '',
      coverDate: d.coverDate || d.cover_date || ''
    };
  });
}

export default function AcademicResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default');
  const [resourcesList, setResourcesList] = useState(() => {
    const cached = getFromCache('clese_resources_cache');
    return Array.isArray(cached) && cached.length > 0 ? formatResourcesList(cached) : [];
  });
  const [loading, setLoading] = useState(false);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;

    const cached = getFromCache('clese_resources_cache');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      setResourcesList(formatResourcesList(cached));
      setLoading(false);
    }

    fetchWithCache('/api/resources', 'clese_resources_cache', formatResourcesList)
      .then((formatted) => {
        if (isMounted && Array.isArray(formatted)) {
          setResourcesList(formatted);
          setLoading(false);
        }
      })
      .catch((e) => {
        console.warn('Resources fetch notice:', e?.message || e);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');

    return () => { isMounted = false; };
  }, []);

  const filteredResources = useMemo(() => {
    return resourcesList.filter((res) => {
      const matchCat = activeCategory === 'All' || res.category.toLowerCase() === activeCategory.toLowerCase();
      const matchSearch =
        searchQuery.trim() === '' ||
        res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        res.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    }).sort((a, b) => {
      if (sortOrder === 'az') return a.title.localeCompare(b.title);
      if (sortOrder === 'za') return b.title.localeCompare(a.title);
      return 0;
    });
  }, [resourcesList, activeCategory, searchQuery, sortOrder]);

  const scrollToCatalog = () => {
    const el = document.getElementById('resources-catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 selection:text-[#112250] pb-20 sm:pb-24 relative"
      style={SANS}
    >
      <style dangerouslySetInnerHTML={{ __html: RES_CSS }} />
      <ScrollProgressBar />

      {/* Organic Background Contours & Golden Flowing Waves (Home Theme) */}
      <div className="rs-drift absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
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
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-16 z-10">
        <Wrap>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="rs-rise flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#3C507D]" style={{ animationDelay: '.05s' }}>
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">/</span>
                <span className="text-[#112250] font-semibold">Resources</span>
                <span className="inline-flex items-center gap-2 ml-1 px-3 py-1 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[11px] text-[#112250]">
                  <span className="relative flex w-2 h-2">
                    <span className="rs-ping absolute inset-0 rounded-full bg-[#E0C58F]" />
                    <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
                  </span>
                  Open Repository
                </span>
              </div>

              <div className="rs-rise flex items-center gap-2" style={{ animationDelay: '.12s' }}>
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
                  OPEN REPOSITORY &amp; ARCHIVES
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
              </div>

              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="rs-line block" style={{ animationDelay: '.18s' }}>
                    Academic Resources &amp;
                  </span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.14em] pr-2">
                    <span className="rs-line block italic font-normal text-[#3C507D]" style={{ animationDelay: '.34s' }}>
                      Downloads.
                    </span>
                  </span>
                  <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path className="rs-draw" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>

              <p className="rs-rise text-[#3C507D]/85 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal" style={{ animationDelay: '.5s' }}>
                Access peer-reviewed toolkits, digital courseware, conference proceedings, STEM learning frameworks, educator handbooks, and institutional reports published by LEnSE.
              </p>

              <div className="rs-rise flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: '.62s' }}>
                <button
                  onClick={scrollToCatalog}
                  className="rs-shine inline-flex items-center justify-center gap-2.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-[0_14px_30px_rgba(17,34,80,0.16)] hover:-translate-y-0.5 transition-all duration-300 group active:scale-[0.98] cursor-pointer"
                >
                  <BookOpen size={14} />
                  <span>Explore Catalog</span>
                  <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight size={14} />
                  </span>
                </button>

                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FDFBF7] border border-[#D9CBC2] hover:border-[#E0C58F] text-xs sm:text-sm font-medium text-[#112250] shadow-xs transition-colors">
                  <FileText size={14} className="text-[#3C507D]" />
                  <span>{resourcesList.length > 0 ? `${resourcesList.length}+` : '12+'} Publications</span>
                </div>
              </div>

              <div className="rs-rise flex flex-wrap items-center gap-4 sm:gap-6 pt-3 text-xs text-[#3C507D] font-normal border-t border-[#D9CBC2]/70 max-w-xl" style={{ animationDelay: '.74s' }}>
                <div className="flex items-center gap-2">
                  <Globe size={15} className="text-[#112250]" />
                  <span className="font-medium text-[#112250]">Open Access</span>
                </div>
                <span className="text-[#D9CBC2]">•</span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={15} className="text-[#112250]" />
                  <span>Verified PDFs</span>
                </div>
                <span className="text-[#D9CBC2]">•</span>
                <div className="flex items-center gap-2">
                  <Sparkles size={15} className="text-[#112250]" />
                  <span>University of Kerala</span>
                </div>
              </div>
            </div>

            {/* Right Framed Repository Image */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="rs-arch relative w-full max-w-[600px] aspect-[4/3] sm:aspect-[16/11]" style={{ animationDelay: '.28s' }}>
                <svg
                  className="rs-spin pointer-events-none absolute -top-10 -right-8 w-40 h-40 text-[#E0C58F]/60 hidden sm:block z-0"
                  viewBox="0 0 120 120"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
                  <circle cx="60" cy="6" r="3" fill="#112250" />
                </svg>

                <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[106%] h-[106%] bg-[#3C507D]/10 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[40px] rounded-bl-[40px] pointer-events-none -rotate-2" />
                <div className="absolute -inset-2.5 sm:-inset-3 rounded-tl-[74px] rounded-br-[74px] rounded-tr-[32px] rounded-bl-[32px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                <div className="rs-shine relative w-full h-full rounded-tl-[66px] rounded-br-[66px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_24px_56px_rgba(17,34,80,0.12)] border border-[#D9CBC2] bg-[#ECE4D9] group">
                  <img
                    src="https://images.pexels.com/photos/7944412/pexels-photo-7944412.jpeg"
                    alt="Academic Resources & Literature"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/campus_building.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/20 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </Wrap>
      </section>

      {/* Gold Sand Architectural Marquee Ribbon */}
      <div className="relative z-10 overflow-hidden bg-[#E0C58F] text-[#112250] border-y border-[#112250]/10 py-3 mb-10 sm:mb-14">
        <div className="rs-marq flex w-max items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 shrink-0">
              <span>Peer-Reviewed Toolkits</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              <span>Digital Courseware</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              <span>Conference Proceedings</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              <span>STEM Learning Frameworks</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              <span>Educator Handbooks</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              <span>Institutional Reports</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
            </div>
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. 4 QUICK PILLARS STRIP                                     */}
      {/* ============================================================ */}
      <Wrap className="mb-10 sm:mb-14 relative z-10">
        <div className="rounded-3xl bg-[#FDFBF7]/95 backdrop-blur-md border border-[#D9CBC2] p-2 sm:p-2.5 shadow-[0_12px_34px_rgba(17,34,80,0.06)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/50">
            {[
              { label: 'Access Type', val: 'Free & Open Public Domain', icon: Globe },
              { label: 'Total Catalog', val: `${resourcesList.length > 0 ? resourcesList.length : '12'}+ Curated Documents`, icon: FileText },
              { label: 'Primary Formats', val: 'Digital PDF & Teaching Toolkits', icon: BookOpen },
              { label: 'Institutional Center', val: 'CLESE / LEnSE Kerala', icon: Sparkles }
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

      <Wrap className="space-y-10 sm:space-y-14 relative z-10">

        {/* ============================================================ */}
        {/* 3. SEARCH & CATEGORY FILTER DOCK                             */}
        {/* ============================================================ */}
        <div id="resources-catalog" className="scroll-mt-28">
          <div className="bg-[#FDFBF7]/95 backdrop-blur-md rounded-3xl border border-[#D9CBC2] p-3 sm:p-5 shadow-[0_12px_34px_rgba(17,34,80,0.06)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory.toLowerCase() === cat.id.toLowerCase();
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-medium tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${isActive
                        ? 'rs-shine bg-[#112250] text-[#F5F0E9] shadow-sm'
                        : 'bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D] hover:text-[#112250] hover:border-[#112250]/40 hover:-translate-y-0.5'
                        }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Search & Sort */}
              <div className="flex items-center gap-2.5 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-80">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3C507D]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search resources..."
                    className="w-full pl-10 pr-8 py-2.5 rounded-full bg-[#F5F0E9]/60 border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder:text-[#3C507D]/65 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250] cursor-pointer"
                      aria-label="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                {/* Sorter Button */}
                <button
                  onClick={() => {
                    if (sortOrder === 'default') setSortOrder('az');
                    else if (sortOrder === 'az') setSortOrder('za');
                    else setSortOrder('default');
                  }}
                  className={`p-2.5 rounded-full border transition-all shadow-xs cursor-pointer ${sortOrder !== 'default'
                    ? 'bg-[#112250] border-[#112250] text-[#F5F0E9]'
                    : 'bg-[#F5F0E9] border-[#D9CBC2] text-[#112250] hover:border-[#E0C58F]'
                    }`}
                  title={`Sort: ${sortOrder === 'az' ? 'A to Z' : sortOrder === 'za' ? 'Z to A' : 'Default'}`}
                  aria-label="Toggle sort order"
                >
                  <SlidersHorizontal size={16} />
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4. DOWNLOADABLE RESOURCES 3-COLUMN GRID                      */}
        {/* ============================================================ */}
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]/70">
            <div className="space-y-1">
              <SectionTag text="PUBLICATIONS & REPOSITORY" />
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
                Curated <span className="italic font-normal text-[#3C507D]">Publications.</span>
              </h2>
            </div>
            <span className="text-xs font-medium text-[#3C507D]">
              Showing {filteredResources.length} {filteredResources.length === 1 ? 'material' : 'materials'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full py-16">
                <LoadingSpinner message="Fetching academic resources..." />
              </div>
            ) : filteredResources.length === 0 ? (
              <div className="col-span-full text-center py-20 bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-8 shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
                <div className="w-12 h-12 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#112250] flex items-center justify-center mx-auto mb-3">
                  <BookOpen size={22} />
                </div>
                <h4 style={SERIF} className="text-2xl font-normal text-[#112250] mb-1">No resources found</h4>
                <p className="text-xs text-[#3C507D] max-w-sm mx-auto mb-4">
                  No materials matched your search &quot;{searchQuery}&quot;. Try clearing filters or searching for another keyword.
                </p>
                <button
                  onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                  className="px-5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide transition shadow-sm cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredResources.map((res, idx) => (
                <div
                  key={res.id}
                  onMouseMove={spot}
                  style={{ animationDelay: `${Math.min(idx, 8) * 65}ms` }}
                  className="rs-pop rs-spot bg-[#FDFBF7] hover:bg-[#112250] rounded-3xl border border-[#D9CBC2] hover:border-[#E0C58F]/70 p-4 sm:p-5 shadow-[0_10px_28px_rgba(17,34,80,0.05)] hover:shadow-[0_24px_50px_rgba(17,34,80,0.18)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Top animated gold accent bar */}
                  <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E0C58F] via-[#F2D9A6] to-[#E0C58F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 z-20" />

                  {/* Card Content Split */}
                  <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch relative z-10">
                    <div className="col-span-4 flex items-center justify-center">
                      <div className="w-full max-w-[115px] sm:max-w-[125px] aspect-[1/1.38] rounded-xl overflow-hidden shadow-md group-hover:scale-[1.04] group-hover:-rotate-1 transition-transform duration-500">
                        <PublicationCover
                          type={res.coverType}
                          theme={res.themeColor}
                          title={res.title}
                          coverTitle={res.coverTitle}
                          coverSubtitle={res.coverSubtitle}
                          date={res.date}
                          coverDate={res.coverDate}
                          customBadge={res.customBadge}
                          coverImage={res.coverImage}
                        />
                      </div>
                    </div>

                    <div className="col-span-8 flex flex-col justify-between space-y-1.5">
                      <div>
                        <div className="flex items-center justify-between gap-1 flex-wrap mb-1.5">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E0C58F]/35 group-hover:bg-[#E0C58F] text-[#112250] border border-[#E0C58F] transition-colors duration-300">
                            {res.category}
                          </span>
                          <span className="text-[10.5px] font-normal text-[#3C507D]/80 group-hover:text-[#F5F0E9]/70 transition-colors duration-300">
                            {res.type} • {res.size}
                          </span>
                        </div>

                        <h3 style={SERIF} className="text-lg sm:text-xl font-medium text-[#112250] tracking-tight group-hover:text-[#F5F0E9] transition-colors duration-300 leading-snug line-clamp-2">
                          {res.title}
                        </h3>

                        <p className="text-xs sm:text-[13px] text-[#3C507D] group-hover:text-[#F5F0E9]/80 leading-relaxed font-normal line-clamp-3 mt-1 transition-colors duration-300">
                          {res.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 mt-3 border-t border-[#D9CBC2]/60 group-hover:border-[#F5F0E9]/15 flex items-center justify-between relative z-10 gap-2 transition-colors duration-300">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#3C507D] group-hover:text-[#F5F0E9]/75 font-normal shrink-0 transition-colors duration-300">
                      <Calendar size={12} className="text-[#3C507D] group-hover:text-[#E0C58F] transition-colors duration-300" />
                      <span>{res.date}</span>
                    </div>

                    {res.status === 'download' ? (
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={`/api/resources/download?id=${res.id}&mode=preview`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-full bg-[#F5F0E9] group-hover:bg-[#F5F0E9]/10 border border-[#D9CBC2] group-hover:border-[#F5F0E9]/25 hover:border-[#E0C58F] text-[#112250] group-hover:text-[#F5F0E9] text-[11px] font-medium flex items-center gap-1.5 transition-colors duration-300 cursor-pointer"
                          title={`Preview ${res.title} in browser`}
                        >
                          <Eye size={12} />
                          <span>Preview</span>
                        </a>

                        <a
                          href={`/api/resources/download?id=${res.id}&mode=download`}
                          download
                          className="rs-shine px-3.5 py-1.5 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] hover:bg-[#3C507D] text-[#F5F0E9] group-hover:text-[#112250] text-[11px] font-semibold flex items-center gap-1.5 transition-all duration-300 shadow-xs hover:scale-105 active:scale-95 cursor-pointer"
                          title={`Download ${res.title}`}
                        >
                          <Download size={11} />
                          <span>Download</span>
                        </a>
                      </div>
                    ) : (
                      <span className="px-3 py-1 rounded-full bg-[#F5F0E9] group-hover:bg-[#F5F0E9]/10 text-[#3C507D] group-hover:text-[#E0C58F] border border-[#D9CBC2]/70 group-hover:border-[#E0C58F]/40 text-[10.5px] font-medium flex items-center gap-1 opacity-90 select-none transition-colors duration-300">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ============================================================ */}
        {/* 5. BOTTOM VALUE BANNER (HOME NAVY BANNER THEME)              */}
        {/* ============================================================ */}
        <div className="pt-2">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-7 sm:p-10 lg:p-12 shadow-[0_24px_56px_rgba(17,34,80,0.25)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
            <div className="rs-grain absolute inset-0 pointer-events-none" />
            <div className="rs-drift absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="rs-drift absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />
            <svg
              className="rs-spin pointer-events-none -bottom-10 -right-10 w-44 h-44 text-[#E0C58F]/20 absolute hidden md:block"
              viewBox="0 0 120 120"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
            </svg>

            <div className="md:col-span-6 space-y-3 relative z-10">
              <SectionTag text="KNOWLEDGE FOR TOMORROW" light />
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] tracking-tight leading-[1.15]">
                &ldquo;Knowledge shared today<br />
                <span className="italic font-normal text-[#E0C58F]">builds a more equitable and sustainable tomorrow.&rdquo;</span>
              </h2>
            </div>

            <div className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-3 relative z-10">
              {[
                { title: 'Open Access', desc: 'for everyone', icon: BookOpen },
                { title: 'Stronger', desc: 'Communities', icon: Users },
                { title: 'Innovative', desc: 'Education', icon: Lightbulb },
                { title: 'Sustainable', desc: 'Impact', icon: Globe }
              ].map((item, i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md border border-[#F5F0E9]/15 hover:border-[#E0C58F] text-center flex flex-col items-center justify-center transition-all duration-200 group">
                  <div className="w-10 h-10 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center mb-2 transition-all">
                    <item.icon size={17} strokeWidth={1.6} />
                  </div>
                  <span style={SANS} className="text-xs sm:text-[13px] font-medium text-[#F5F0E9] leading-tight">{item.title}</span>
                  <p className="text-[11px] text-[#D9CBC2] font-normal leading-tight mt-0.5">{item.desc}</p>
                </div>
              ))}
            </div>

          </div>
        </div>

      </Wrap>
    </div>
  );
}
