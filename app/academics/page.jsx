'use client';
import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { getFromCache, fetchWithCache } from '../../lib/clientCache';
import {
  Leaf,
  Home,
  Download,
  FileText,
  Search,
  BookOpen,
  Users,
  Info,
  ArrowRight,
  Sparkles,
  Layers, 
  Calendar,
  SlidersHorizontal,
  X,
  Globe,
  Lightbulb
} from 'lucide-react';

// ============================================================================
// 1. DATA DEFINITIONS & SHOWCASE RESOURCES
// ============================================================================

const CATEGORIES = [
  { id: 'All', label: 'All' },
  { id: 'Reports', label: 'Reports' },
  { id: 'Brochures', label: 'Brochures' },
  { id: 'Submissions', label: 'Submissions' },
  { id: 'Courseware', label: 'Courseware' },
  { id: 'Toolkits', label: 'Toolkits' },
  { id: 'Guides', label: 'Guides' }
];

// (Static data removed - all resources are fetched live from database via /api/resources)

// ============================================================================
// 2. REALISTIC PUBLICATION COVER COMPONENT (LIGHT & DARK GLASS STYLING)
// ============================================================================

function PublicationCover({ type }) {
  switch (type) {
    case 'report':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F5F0E9] dark:bg-[#112250]/90 p-3 flex flex-col justify-between shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group-hover:shadow-md transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/30 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">Annual</span>
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">Report</span>
            <span className="text-[8px] font-sans text-[#3C507D] dark:text-[#E0C58F] tracking-wider block pt-0.5 font-medium">2024 - 2025</span>
          </div>

          {/* Layered Topo Contours filling bottom area */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none overflow-hidden">
            <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="w-full h-full">
              <path d="M0,32 Q25,12 52,28 T100,18 L100,80 L0,80 Z" fill="#D9CBC2" className="opacity-60 dark:opacity-20" />
              <path d="M0,44 Q30,24 60,38 T100,28 L100,80 L0,80 Z" fill="#E0C58F" className="opacity-50 dark:opacity-30" />
              <path d="M0,54 Q35,38 72,50 T100,42 L100,80 L0,80 Z" fill="#3C507D" className="opacity-75 dark:opacity-65" />
              <path d="M0,66 Q40,52 75,62 T100,56 L100,80 L0,80 Z" fill="#112250" className="dark:fill-[#112250]" />
            </svg>
          </div>

          <div className="relative z-10 self-center">
            <span className="px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30">
              LEnSE
            </span>
          </div>
        </div>
      );

    case 'guide':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F5F0E9] dark:bg-[#112250]/90 p-3 flex flex-col justify-between shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group-hover:shadow-md transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/30 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span className="text-xl font-bold font-serif text-[#112250] dark:text-[#F5F0E9] block leading-none">AI</span>
            <span className="text-[10.5px] font-sans font-semibold text-[#3C507D] dark:text-[#D9CBC2] leading-tight block">in Education</span>
            <span className="text-[7.5px] font-sans text-[#3C507D] dark:text-[#E0C58F] block pt-0.5 font-medium">A Practical Guide</span>
          </div>

          {/* Concentric Wave Ripples */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none overflow-hidden flex items-end justify-center">
            <div className="w-[140%] aspect-square rounded-full bg-gradient-to-t from-[#112250] dark:from-[#112250] via-[#3C507D] dark:via-[#3C507D] to-[#E0C58F] dark:to-[#E0C58F]/60 translate-y-[45%] flex items-center justify-center p-3">
              <div className="w-[75%] h-[75%] rounded-full border border-[#F5F0E9]/35 dark:border-[#E0C58F]/30" />
            </div>
          </div>

          <div className="relative z-10 self-center">
            <span className="px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30">
              LEnSE
            </span>
          </div>
        </div>
      );

    case 'toolkit':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F5F0E9] dark:bg-[#112250]/90 p-3 flex flex-col justify-between shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group-hover:shadow-md transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/30 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span className="text-[13px] font-sans font-extrabold text-[#112250] dark:text-[#F5F0E9] tracking-wide block leading-tight">STEM</span>
            <span className="text-[9.5px] font-sans font-semibold text-[#3C507D] dark:text-[#E0C58F] block">Activity Toolkit</span>
          </div>
          
          {/* 3 Intersecting Floating Bubbles */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto py-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-[#112250]/85 dark:bg-[#3C507D]/70 backdrop-blur-xs flex items-center justify-center text-[#E0C58F] shadow-xs border border-[#E0C58F]/30">
                <Sparkles size={11} />
              </div>
              <div className="w-6 h-6 rounded-full bg-[#3C507D]/90 dark:bg-[#E0C58F]/25 backdrop-blur-xs flex items-center justify-center text-[#F5F0E9] dark:text-[#E0C58F] shadow-xs border border-[#F5F0E9]/20">
                <BookOpen size={11} />
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-[#112250]/85 dark:bg-[#3C507D]/70 backdrop-blur-xs flex items-center justify-center text-[#E0C58F] shadow-xs border border-[#E0C58F]/30">
              <Layers size={11} />
            </div>
          </div>

          <div className="relative z-10 self-center">
            <span className="px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30">
              LEnSE
            </span>
          </div>
        </div>
      );

    case 'courseware':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F5F0E9] dark:bg-[#112250]/90 p-3 flex flex-col justify-between shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group-hover:shadow-md transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/30 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">Learning</span>
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">Module</span>
            <span className="text-[8px] font-sans text-[#3C507D] dark:text-[#E0C58F] font-semibold block pt-0.5">FYUGP Sem II</span>
          </div>
          
          {/* Flowing Landscape Hills */}
          <div className="absolute inset-0 pointer-events-none flex items-end">
            <svg viewBox="0 0 100 80" className="w-full h-1/2" preserveAspectRatio="none" fill="none">
              <path d="M0,40 Q30,10 65,35 T100,20 L100,80 L0,80 Z" fill="#D9CBC2" className="opacity-55 dark:opacity-20" />
              <path d="M0,50 Q45,25 75,55 T100,45 L100,80 L0,80 Z" fill="#E0C58F" className="opacity-55 dark:opacity-30" />
              <path d="M0,62 Q35,45 70,60 T100,52 L100,80 L0,80 Z" fill="#3C507D" className="opacity-85 dark:opacity-65" />
            </svg>
          </div>

          <div className="relative z-10 self-center">
            <span className="px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30">
              FYUGP
            </span>
          </div>
        </div>
      );

    case 'submission':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden bg-[#F5F0E9] dark:bg-[#112250]/90 p-3 flex flex-col justify-between shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group-hover:shadow-md transition-all duration-300">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/30 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title with Line */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">Call</span>
            <span className="text-[13px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-tight block">for Papers</span>
            <div className="w-7 h-[2px] bg-[#3C507D] dark:bg-[#E0C58F] rounded-full mt-1.5 opacity-80" />
          </div>
          
          {/* Abstract Rising Wave */}
          <div className="absolute inset-0 pointer-events-none flex items-end">
            <svg viewBox="0 0 100 80" className="w-full h-1/2" preserveAspectRatio="none" fill="none">
              <path d="M0,42 C30,18 65,58 100,32 L100,80 L0,80 Z" fill="#3C507D" className="opacity-50 dark:opacity-35" />
              <path d="M0,55 C40,35 75,65 100,48 L100,80 L0,80 Z" fill="#112250" className="opacity-95 dark:opacity-75" />
            </svg>
          </div>

          <div className="relative z-10 self-center">
            <span className="px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30">
              SIET
            </span>
          </div>
        </div>
      );

    case 'brochure':
      return (
        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/25 select-none group group-hover:shadow-md transition-all duration-300 bg-[#F5F0E9] dark:bg-[#112250]/90 p-2.5 flex flex-col justify-between">
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/10 dark:from-[#112250]/40 via-[#F5F0E9]/25 dark:via-[#F5F0E9]/10 to-transparent pointer-events-none z-20" />
          
          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1">
            <span className="text-[11.5px] font-sans font-extrabold text-[#112250] dark:text-[#F5F0E9] leading-tight block">SIET 2025</span>
            <span className="text-[9.5px] font-sans font-medium text-[#3C507D] dark:text-[#E0C58F] leading-tight block">Conference</span>
          </div>

          {/* Arched Architectural Window */}
          <div className="relative w-full h-[85px] rounded-t-full overflow-hidden border border-[#F5F0E9]/90 dark:border-[#E0C58F]/35 shadow-xs my-auto">
            <img
              src="/campus_building.jpg"
              alt="SIET 2025 Conference"
              className="w-full h-full object-cover object-bottom group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/55 dark:from-[#112250]/75 via-transparent to-transparent" />
          </div>

          <span className="relative z-10 self-center px-2.5 py-0.5 rounded-full bg-[#112250]/85 dark:bg-[#112250]/90 backdrop-blur-xs text-[#F5F0E9] dark:text-[#E0C58F] text-[7.5px] font-bold tracking-widest uppercase border border-[#E0C58F]/30 shadow-xs">
            BROCHURE
          </span>
        </div>
      );

    default:
      return (
        <div className="w-full h-full min-h-[160px] rounded-xl bg-[#D9CBC2]/35 dark:bg-[#3C507D]/30 flex items-center justify-center text-[#3C507D] dark:text-[#D9CBC2]">
          <BookOpen size={24} />
        </div>
      );
  }
}

// ============================================================================
// 3. MAIN PAGE COMPONENT
// ============================================================================

function formatAcademicsList(data) {
  if (!Array.isArray(data)) return [];
  return data.map(d => {
    const catLower = (d.category || '').toLowerCase();
    
    let bStyle = 'bg-[#112250]/10 text-[#112250] dark:bg-[#112250]/70 dark:text-[#E0C58F] border border-[#112250]/25 dark:border-[#E0C58F]/35';
    if (catLower.includes('guide')) {
      bStyle = 'bg-[#3C507D]/15 text-[#112250] dark:bg-[#3C507D]/60 dark:text-[#F5F0E9] border border-[#3C507D]/30 dark:border-[#D9CBC2]/30';
    } else if (catLower.includes('toolkit')) {
      bStyle = 'bg-[#E0C58F]/35 text-[#112250] dark:bg-[#E0C58F]/20 dark:text-[#E0C58F] border border-[#E0C58F]/60 dark:border-[#E0C58F]/40';
    } else if (catLower.includes('course')) {
      bStyle = 'bg-[#D9CBC2]/50 text-[#112250] dark:bg-[#D9CBC2]/15 dark:text-[#D9CBC2] border border-[#D9CBC2] dark:border-[#D9CBC2]/30';
    } else if (catLower.includes('submission')) {
      bStyle = 'bg-[#112250] text-[#F5F0E9] dark:bg-[#3C507D]/70 dark:text-[#E0C58F] border border-[#3C507D]/50 dark:border-[#E0C58F]/30';
    } else if (catLower.includes('brochure')) {
      bStyle = 'bg-[#E0C58F]/45 text-[#112250] dark:bg-[#E0C58F]/25 dark:text-[#E0C58F] border border-[#E0C58F] dark:border-[#E0C58F]/40';
    }

    const downloadTarget = d.downloadUrl || d.download_url || '';
    const hasDownload = Boolean(downloadTarget && downloadTarget !== '#' && downloadTarget.trim() !== '');

    return {
      id: d.id,
      category: d.category || 'General',
      badgeStyle: bStyle,
      type: d.type || 'PDF',
      size: d.size || 'N/A',
      title: d.title || 'Untitled Resource',
      desc: d.desc || '',
      date: d.date || '',
      downloadUrl: downloadTarget || '#',
      status: hasDownload ? 'download' : 'coming_soon',
      coverType: catLower.includes('guide') ? 'guide' :
                 catLower.includes('toolkit') ? 'toolkit' :
                 catLower.includes('course') ? 'courseware' :
                 catLower.includes('brochure') ? 'brochure' :
                 catLower.includes('submission') ? 'submission' : 'report'
    };
  });
}

export default function AcademicResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default'); // default, az, za
  const [howToUseModalOpen, setHowToUseModalOpen] = useState(false);
  const [resourcesList, setResourcesList] = useState(() => {
    const cached = getFromCache('clese_resources_cache');
    return Array.isArray(cached) && cached.length > 0 ? formatAcademicsList(cached) : [];
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetchWithCache('/api/resources', 'clese_resources_cache', formatAcademicsList)
      .then((formatted) => {
        if (Array.isArray(formatted) && isMounted) {
          setResourcesList(formatted);
          setLoading(false);
        }
      })
      .catch((e) => {
        console.warn('Academics fetch notice:', e?.message || e);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => { isMounted = false; };
  }, []);

  // Filter and search logic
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
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0E9] dark:bg-[#112250] text-[#112250] dark:text-[#F5F0E9] font-sans pb-28 pt-24 sm:pt-28 relative overflow-hidden selection:bg-[#E0C58F]/30 transition-colors duration-300">
      
      {/* Ambient soft background glows */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[6%] -left-36 w-[550px] h-[550px] bg-[#E0C58F]/25 dark:bg-[#3C507D]/25 rounded-full blur-3xl" />
        <div className="absolute top-[18%] right-0 w-[550px] h-[550px] bg-[#D9CBC2]/35 dark:bg-[#3C507D]/20 rounded-full blur-3xl" />
        <div className="absolute top-[60%] -right-40 w-[650px] h-[650px] bg-[#D9CBC2]/30 dark:bg-[#3C507D]/25 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#E0C58F]/20 dark:bg-[#3C507D]/20 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-20">

        {/* =================================================================== */}
        {/* 1. HERO SECTION - SEAMLESS BLEND TO BG */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center pt-2 relative">
          
          {/* Left Content Column */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-6 z-10 lg:-ml-2 xl:-ml-6">
            
            {/* Breadcrumb Trail */}
            <div className="flex items-center gap-2 text-xs font-medium text-[#3C507D] dark:text-[#D9CBC2]">
              <Link href="/" className="hover:text-[#112250] dark:hover:text-[#F5F0E9] transition-colors flex items-center gap-1.5">
                <Home size={14} className="text-[#3C507D] dark:text-[#E0C58F]" />
                <span>Home</span>
              </Link>
              <span className="text-[#3C507D]/60 dark:text-[#D9CBC2]/60">&gt;</span>
              <span className="text-[#112250] dark:text-[#E0C58F] font-semibold">Academic Resources</span>
            </div>

            {/* Tagline Badge */}
            <div className="text-[11px] font-bold tracking-[0.22em] text-[#3C507D] dark:text-[#E0C58F] uppercase">
              KNOWLEDGE SHAPES TOMORROW
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-serif font-normal text-[#112250] dark:text-[#F5F0E9] leading-[1.05] tracking-tight">
              Resources &amp;<br />
              <span className="italic font-normal text-[#3C507D] dark:text-[#E0C58F]">Downloads</span>
            </h1>

            {/* Subtext Paragraph */}
            <p className="text-[#3C507D] dark:text-[#D9CBC2] text-sm sm:text-[14.5px] leading-[1.7] max-w-lg font-normal">
              Access digital courseware, conference proceedings, STEM learning toolkits, educator handbooks, and institutional reports published by LEnSE.
            </p>

            {/* Dual CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                onClick={scrollToCatalog}
                className="px-6 py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] dark:bg-[#E0C58F] dark:hover:bg-[#F5F0E9] text-[#F5F0E9] dark:text-[#112250] text-xs font-semibold tracking-wide flex items-center gap-2.5 transition-all shadow-md cursor-pointer hover:scale-[1.02]"
              >
                <BookOpen size={15} />
                <span>Explore Resources</span>
                <ArrowRight size={14} />
              </button>

              <button
                onClick={() => setHowToUseModalOpen(true)}
                className="px-5 py-3 rounded-full bg-[#F5F0E9]/85 dark:bg-[#3C507D]/45 hover:bg-[#F5F0E9] dark:hover:bg-[#3C507D]/70 backdrop-blur-xl border border-[#D9CBC2] dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#F5F0E9] text-xs font-medium flex items-center gap-2 transition-all shadow-xs cursor-pointer hover:scale-[1.02]"
              >
                <Info size={15} className="text-[#3C507D] dark:text-[#E0C58F]" />
                <span>How to Use</span>
              </button>
            </div>

            {/* 4 Value Pillars Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5 pt-5 border-t border-[#D9CBC2]/80 dark:border-[#D9CBC2]/20 mt-2">
              <div className="flex items-center gap-2.5">
                <BookOpen size={20} strokeWidth={1.5} className="text-[#3C507D] dark:text-[#E0C58F] shrink-0" />
                <div className="flex flex-col text-xs leading-tight">
                  <span className="font-semibold text-[#112250] dark:text-[#F5F0E9]">Learn</span>
                  <span className="text-[#3C507D] dark:text-[#D9CBC2] font-normal">today</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Users size={20} strokeWidth={1.5} className="text-[#3C507D] dark:text-[#E0C58F] shrink-0" />
                <div className="flex flex-col text-xs leading-tight">
                  <span className="font-semibold text-[#112250] dark:text-[#F5F0E9]">Share</span>
                  <span className="text-[#3C507D] dark:text-[#D9CBC2] font-normal">knowledge</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Leaf size={20} strokeWidth={1.5} className="text-[#3C507D] dark:text-[#E0C58F] shrink-0" />
                <div className="flex flex-col text-xs leading-tight">
                  <span className="font-semibold text-[#112250] dark:text-[#F5F0E9]">Create</span>
                  <span className="text-[#3C507D] dark:text-[#D9CBC2] font-normal">impact</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Globe size={20} strokeWidth={1.5} className="text-[#3C507D] dark:text-[#E0C58F] shrink-0" />
                <div className="flex flex-col text-xs leading-tight">
                  <span className="font-semibold text-[#112250] dark:text-[#F5F0E9]">Build a</span>
                  <span className="text-[#3C507D] dark:text-[#D9CBC2] font-normal whitespace-nowrap">sustainable future</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Visual with Organic Blended Aesthetic */}
          <div className="lg:col-span-7 xl:col-span-7 relative w-full">
            
            {/* Soft Ambient Aura behind campus visual */}
            <div className="absolute -inset-4 bg-gradient-to-tr from-[#E0C58F]/25 via-[#3C507D]/10 to-transparent rounded-tl-[10rem] rounded-[4rem] blur-2xl -z-10 pointer-events-none opacity-80 dark:opacity-40" />

            {/* Outer Circular Curved Text Arc (Top Left of Campus Photo) */}
            <div className="absolute -top-16 -left-16 sm:-top-20 sm:-left-20 w-64 h-64 sm:w-72 sm:h-72 pointer-events-none z-10 select-none hidden md:block">
              <svg viewBox="0 0 240 240" className="w-full h-full">
                <defs>
                  <path
                    id="heroOrbitArc"
                    d="M 40,120 A 80,80 0 0,1 200,120"
                    fill="none"
                  />
                </defs>
                <path
                  d="M 48,120 A 72,72 0 1,1 192,120 A 72,72 0 1,1 48,120"
                  fill="none"
                  stroke="#3C507D"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
                <text className="text-[8.5px] font-sans font-semibold uppercase tracking-[0.22em] fill-[#3C507D] dark:fill-[#E0C58F]">
                  <textPath href="#heroOrbitArc" startOffset="50%" textAnchor="middle">
                    — LEARNING — ENGINEERING — SUSTAINABILITY •
                  </textPath>
                </text>
              </svg>
            </div>

            {/* Campus Frame Container with Mockup's Sweeping Arch & Gradients that Blend to BG */}
            <div className="relative w-full h-[460px] sm:h-[530px] lg:h-[560px] rounded-tl-[6rem] sm:rounded-tl-[8rem] lg:rounded-tl-[9rem] rounded-tr-[3.5rem] rounded-br-[3.5rem] rounded-bl-[3.5rem] overflow-hidden shadow-2xl border border-[#F5F0E9]/70 dark:border-[#D9CBC2]/20 select-none group z-20">
              
              {/* Campus Architecture Image */}
              <img
                src="/campus_building.jpg"
                alt="LEnSE Campus Architecture - Sustainable Learning Tomorrow"
                className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] group-hover:scale-105 transition-transform duration-1000"
                onError={(e) => {
                  e.currentTarget.src = "/home/bg.png";
                }}
              />

              {/* Seamless Blending Gradients to Page Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] dark:from-[#112250] via-[#F5F0E9]/60 dark:via-[#112250]/65 via-[18%] to-transparent to-[50%] pointer-events-none z-10" />
              <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[#F5F0E9] dark:from-[#112250] via-[#F5F0E9]/40 dark:via-[#112250]/50 to-transparent pointer-events-none z-10" />
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-[#F5F0E9]/50 dark:from-[#112250]/60 to-transparent pointer-events-none z-10" />

              {/* Overlaid Frosted Glass Quote Card */}
              <div className="absolute top-6 sm:top-8 left-6 sm:left-8 z-20 pointer-events-auto rounded-2xl sm:rounded-3xl bg-[#F5F0E9]/85 dark:bg-[#112250]/85 backdrop-blur-2xl p-5 sm:p-6 shadow-[0_16px_40px_rgba(17,34,80,0.08)] dark:shadow-[0_16px_40px_rgba(17,34,80,0.5)] border border-[#F5F0E9] dark:border-[#E0C58F]/30 max-w-[210px] sm:max-w-[230px]">
                <p className="font-serif italic text-lg sm:text-xl text-[#112250] dark:text-[#E0C58F] leading-snug tracking-tight">
                  “Open Knowledge<br />
                  for a Brighter<br />
                  Tomorrow”
                </p>
                <div className="w-8 h-[2px] bg-[#3C507D] dark:bg-[#E0C58F] mt-2.5 rounded-full opacity-85" />
              </div>

              {/* Building Facade Typography Overlay (Top Right) */}
              <div className="absolute top-8 sm:top-10 right-8 sm:right-10 z-20 pointer-events-none hidden sm:flex flex-col gap-0.5 text-right">
                <span className="text-xs sm:text-[13px] font-sans font-medium text-[#112250] dark:text-[#F5F0E9] drop-shadow-[0_1px_2px_rgba(245,240,233,0.75)] dark:drop-shadow-[0_1px_2px_rgba(17,34,80,0.75)]">Education</span>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-[#112250] dark:text-[#F5F0E9] drop-shadow-[0_1px_2px_rgba(245,240,233,0.75)] dark:drop-shadow-[0_1px_2px_rgba(17,34,80,0.75)]">Innovation</span>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-[#112250] dark:text-[#F5F0E9] drop-shadow-[0_1px_2px_rgba(245,240,233,0.75)] dark:drop-shadow-[0_1px_2px_rgba(17,34,80,0.75)]">Sustainability</span>
                <span className="text-xs sm:text-[13px] font-sans font-medium text-[#112250] dark:text-[#F5F0E9] drop-shadow-[0_1px_2px_rgba(245,240,233,0.75)] dark:drop-shadow-[0_1px_2px_rgba(17,34,80,0.75)]">Impact</span>
                <div className="w-6 h-[2px] bg-[#112250] dark:bg-[#E0C58F] self-end mt-1 rounded-full opacity-80" />
              </div>

              {/* Floating Glass Pill Banner at bottom right */}
              <div className="absolute bottom-6 right-6 left-6 sm:left-auto z-20 pointer-events-auto">
                <div className="px-5 py-3 rounded-full bg-[#F5F0E9]/85 dark:bg-[#112250]/85 backdrop-blur-2xl border border-[#F5F0E9] dark:border-[#E0C58F]/30 shadow-[0_16px_40px_rgba(17,34,80,0.12)] dark:shadow-[0_16px_40px_rgba(17,34,80,0.6)] flex items-center justify-between gap-4 group/pill hover:bg-[#F5F0E9] dark:hover:bg-[#3C507D] transition-all">
                  <div className="flex flex-col text-xs sm:text-[12.5px] font-serif italic text-[#112250] dark:text-[#F5F0E9] font-medium leading-tight">
                    <span>Empowering Educators.</span>
                    <span>Inspiring Learners.</span>
                    <span>Building a Sustainable Future.</span>
                  </div>
                  <button
                    onClick={scrollToCatalog}
                    className="w-8 h-8 rounded-full bg-[#D9CBC2]/45 hover:bg-[#112250] hover:text-[#F5F0E9] text-[#112250] dark:bg-[#3C507D]/60 dark:text-[#F5F0E9] dark:hover:bg-[#E0C58F] dark:hover:text-[#112250] flex items-center justify-center group-hover/pill:scale-105 transition-all shrink-0 cursor-pointer shadow-xs"
                    title="Explore resources"
                  >
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* =================================================================== */}
        {/* 2. SEARCH & CATEGORY FILTER CONTROLS */}
        {/* =================================================================== */}
        <div id="resources-catalog" className="scroll-mt-32 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Clean Text Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory.toLowerCase() === cat.id.toLowerCase();
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#112250] dark:bg-[#E0C58F] text-[#F5F0E9] dark:text-[#112250] shadow-md'
                        : 'bg-[#F5F0E9]/85 dark:bg-[#3C507D]/40 backdrop-blur-xl hover:bg-[#F5F0E9] dark:hover:bg-[#3C507D]/70 text-[#3C507D] dark:text-[#D9CBC2] border border-[#D9CBC2] dark:border-[#D9CBC2]/20 shadow-xs'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            {/* Right Search Input & Sorter */}
            <div className="flex items-center gap-2.5 w-full lg:w-auto">
              <div className="relative flex-1 sm:w-80">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3C507D]/70 dark:text-[#D9CBC2]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search resources..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#F5F0E9]/85 dark:bg-[#3C507D]/40 backdrop-blur-xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 text-xs font-medium text-[#112250] dark:text-[#F5F0E9] placeholder:text-[#3C507D]/70 dark:placeholder:text-[#D9CBC2]/70 focus:outline-none focus:ring-2 focus:ring-[#3C507D]/30 dark:focus:ring-[#E0C58F]/40 shadow-xs"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250] dark:text-[#D9CBC2] dark:hover:text-[#F5F0E9]"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              {/* Sort Toggle Button */}
              <button
                onClick={() => {
                  if (sortOrder === 'default') setSortOrder('az');
                  else if (sortOrder === 'az') setSortOrder('za');
                  else setSortOrder('default');
                }}
                className={`p-2.5 rounded-full border border-[#D9CBC2] dark:border-[#D9CBC2]/20 transition-colors shadow-xs cursor-pointer ${
                  sortOrder !== 'default'
                    ? 'bg-[#112250] dark:bg-[#E0C58F] text-[#F5F0E9] dark:text-[#112250]'
                    : 'bg-[#F5F0E9]/85 dark:bg-[#3C507D]/40 backdrop-blur-xl text-[#3C507D] dark:text-[#D9CBC2] hover:bg-[#D9CBC2]/35'
                }`}
                title={`Sort: ${sortOrder === 'az' ? 'A to Z' : sortOrder === 'za' ? 'Z to A' : 'Default'}`}
              >
                <SlidersHorizontal size={16} />
              </button>
            </div>

          </div>
        </div>

        {/* =================================================================== */}
        {/* 3. DOWNLOADABLE RESOURCES 3-COLUMN GRID - GLASSMORPHISM CARDS */}
        {/* =================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="rounded-2xl sm:rounded-[1.6rem] bg-[#F5F0E9]/85 dark:bg-[#3C507D]/35 backdrop-blur-2xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 p-4 sm:p-5 shadow-[0_8px_32px_rgba(17,34,80,0.05)] dark:shadow-[0_8px_32px_rgba(17,34,80,0.4)] animate-pulse flex flex-col justify-between"
              >
                <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
                  <div className="col-span-4 flex items-center justify-center">
                    <div className="w-full max-w-[115px] sm:max-w-[125px] aspect-[1/1.38] rounded-xl bg-[#D9CBC2]/60 dark:bg-[#112250]/50" />
                  </div>
                  <div className="col-span-8 space-y-2 py-1">
                    <div className="flex justify-between items-center">
                      <div className="h-4 w-16 rounded bg-[#D9CBC2]/60 dark:bg-[#112250]/50" />
                      <div className="h-3 w-12 rounded bg-[#D9CBC2]/45 dark:bg-[#112250]/40" />
                    </div>
                    <div className="h-4 w-5/6 rounded bg-[#D9CBC2]/60 dark:bg-[#112250]/60 mt-2" />
                    <div className="h-4 w-2/3 rounded bg-[#D9CBC2]/60 dark:bg-[#112250]/60" />
                    <div className="h-3 w-full rounded bg-[#D9CBC2]/40 dark:bg-[#112250]/35 mt-3" />
                    <div className="h-3 w-4/5 rounded bg-[#D9CBC2]/40 dark:bg-[#112250]/35" />
                  </div>
                </div>
                <div className="pt-3 mt-3 border-t border-[#D9CBC2]/60 dark:border-[#D9CBC2]/15 flex items-center justify-between">
                  <div className="h-3 w-20 rounded bg-[#D9CBC2]/50 dark:bg-[#112250]/40" />
                  <div className="h-6 w-20 rounded-full bg-[#D9CBC2]/60 dark:bg-[#112250]/60" />
                </div>
              </div>
            ))
          ) : filteredResources.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-[#F5F0E9]/80 dark:bg-[#3C507D]/35 backdrop-blur-2xl rounded-[2.5rem] border border-[#D9CBC2] dark:border-[#D9CBC2]/20 p-8 shadow-sm">
              <BookOpen size={36} className="mx-auto text-[#3C507D] dark:text-[#D9CBC2] mb-3 opacity-60" />
              <h4 className="text-lg font-serif text-[#112250] dark:text-[#F5F0E9] mb-1">No resources found</h4>
              <p className="text-xs text-[#3C507D] dark:text-[#D9CBC2] max-w-sm mx-auto mb-4">
                No materials matched your search &quot;{searchQuery}&quot;. Try clearing filters or searching for another keyword.
              </p>
              <button
                onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
                className="px-5 py-2 rounded-full bg-[#112250] dark:bg-[#E0C58F] text-[#F5F0E9] dark:text-[#112250] text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredResources.map((res) => (
              <div
                key={res.id}
                className="rounded-2xl sm:rounded-[1.6rem] bg-[#F5F0E9]/85 dark:bg-[#3C507D]/35 backdrop-blur-2xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 p-4 sm:p-5 shadow-[0_8px_32px_rgba(17,34,80,0.05)] dark:shadow-[0_8px_32px_rgba(17,34,80,0.4)] hover:bg-[#F5F0E9] dark:hover:bg-[#3C507D]/50 hover:shadow-[0_16px_40px_rgba(17,34,80,0.12)] dark:hover:shadow-[0_16px_40px_rgba(224,197,143,0.14)] hover:-translate-y-1 hover:border-[#3C507D]/50 dark:hover:border-[#E0C58F]/45 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Subtle glass reflection highlight on top edge */}
                <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5F0E9]/90 dark:via-[#E0C58F]/30 to-transparent pointer-events-none" />
                
                {/* Ambient glowing radial blob in card corner */}
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#E0C58F]/15 dark:bg-[#E0C58F]/10 rounded-full blur-2xl pointer-events-none group-hover:scale-150 transition-transform duration-500" />

                {/* Horizontal split inside each card */}
                <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch relative z-10">
                  
                  {/* Left Column: Document Preview Cover */}
                  <div className="col-span-4 sm:col-span-4 flex items-center justify-center">
                    <div className="w-full max-w-[115px] sm:max-w-[125px] aspect-[1/1.38]">
                      <PublicationCover type={res.coverType} />
                    </div>
                  </div>

                  {/* Right Column: Information & Meta */}
                  <div className="col-span-8 sm:col-span-8 flex flex-col justify-between space-y-1.5">
                    <div>
                      {/* Category Badge & Size */}
                      <div className="flex items-center justify-between gap-1 flex-wrap mb-1">
                        <span className={`px-2 py-0.5 rounded text-[9.5px] font-bold uppercase tracking-wider ${res.badgeStyle}`}>
                          {res.category}
                        </span>
                        <span className="text-[10px] font-medium text-[#3C507D] dark:text-[#D9CBC2]">
                          {res.type} • {res.size}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="text-[13.5px] sm:text-[14px] font-serif font-bold text-[#112250] dark:text-[#F5F0E9] leading-[1.3] group-hover:text-[#3C507D] dark:group-hover:text-[#E0C58F] transition-colors line-clamp-3">
                        {res.title}
                      </h3>

                      {/* Summary */}
                      <p className="text-[11px] sm:text-[11.5px] text-[#3C507D] dark:text-[#D9CBC2] leading-relaxed font-normal line-clamp-3 mt-1.5">
                        {res.desc}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Bottom Card Footer: Date & Action Button */}
                <div className="pt-3 mt-2.5 border-t border-[#D9CBC2]/70 dark:border-[#D9CBC2]/15 flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-1.5 text-[10.5px] text-[#3C507D] dark:text-[#D9CBC2] font-medium">
                    <Calendar size={12} className="text-[#3C507D] dark:text-[#E0C58F]" />
                    <span>{res.date}</span>
                  </div>

                  {res.status === 'download' ? (
                    <a
                      href={res.downloadUrl}
                      download
                      className="px-3.5 py-1.5 rounded-full bg-[#112250] hover:bg-[#3C507D] dark:bg-[#E0C58F] dark:hover:bg-[#F5F0E9] text-[#F5F0E9] dark:text-[#112250] text-[11px] font-semibold flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
                      title={`Download ${res.title}`}
                    >
                      <span>Download</span>
                      <Download size={11} />
                    </a>
                  ) : (
                    <span className="px-3 py-1 rounded-full bg-[#D9CBC2]/45 dark:bg-[#112250]/50 text-[#3C507D] dark:text-[#D9CBC2] dark:border dark:border-[#D9CBC2]/20 text-[10.5px] font-medium flex items-center gap-1 opacity-90 select-none">
                      Coming Soon
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* =================================================================== */}
        {/* 4. BOTTOM VALUE BANNER ("KNOWLEDGE SHARED TODAY") - GLASSMORPHISM */}
        {/* =================================================================== */}
        <div className="rounded-[2.2rem] sm:rounded-[2.8rem] bg-[#F5F0E9]/85 dark:bg-[#3C507D]/35 backdrop-blur-2xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 p-6 sm:p-8 lg:p-10 shadow-[0_12px_40px_rgba(17,34,80,0.05)] dark:shadow-[0_12px_40px_rgba(17,34,80,0.4)] relative overflow-hidden transition-all duration-300">
          
          {/* Top subtle highlight reflection */}
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#F5F0E9]/90 dark:via-[#E0C58F]/30 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: Heading Quote */}
            <div className="lg:col-span-6 space-y-3">
              <h2 className="text-2xl sm:text-[28px] lg:text-[30px] font-serif italic text-[#112250] dark:text-[#F5F0E9] leading-snug">
                “Knowledge shared today<br />
                builds a more equitable and sustainable tomorrow.”
              </h2>
              <div className="w-10 h-[2.5px] bg-[#3C507D] dark:bg-[#E0C58F] rounded-full" />
            </div>

            {/* Right Column: 4 Feature Highlights */}
            <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="w-10 h-10 rounded-full bg-[#E0C58F]/30 dark:bg-[#112250]/70 dark:border dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#E0C58F] flex items-center justify-center shadow-xs">
                  <BookOpen size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-[#112250] dark:text-[#F5F0E9] font-semibold leading-tight block">
                  Open Access
                </span>
                <span className="text-[11px] text-[#3C507D] dark:text-[#D9CBC2] leading-tight block">
                  for everyone
                </span>
              </div>

              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="w-10 h-10 rounded-full bg-[#E0C58F]/30 dark:bg-[#112250]/70 dark:border dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#E0C58F] flex items-center justify-center shadow-xs">
                  <Users size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-[#112250] dark:text-[#F5F0E9] font-semibold leading-tight block">
                  Stronger
                </span>
                <span className="text-[11px] text-[#3C507D] dark:text-[#D9CBC2] leading-tight block">
                  Communities
                </span>
              </div>

              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="w-10 h-10 rounded-full bg-[#E0C58F]/30 dark:bg-[#112250]/70 dark:border dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#E0C58F] flex items-center justify-center shadow-xs">
                  <Lightbulb size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-[#112250] dark:text-[#F5F0E9] font-semibold leading-tight block">
                  Innovative
                </span>
                <span className="text-[11px] text-[#3C507D] dark:text-[#D9CBC2] leading-tight block">
                  Education
                </span>
              </div>

              <div className="flex flex-col items-center text-center space-y-1.5">
                <div className="w-10 h-10 rounded-full bg-[#E0C58F]/30 dark:bg-[#112250]/70 dark:border dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#E0C58F] flex items-center justify-center shadow-xs">
                  <Globe size={18} strokeWidth={1.5} />
                </div>
                <span className="text-xs text-[#112250] dark:text-[#F5F0E9] font-semibold leading-tight block">
                  Sustainable
                </span>
                <span className="text-[11px] text-[#3C507D] dark:text-[#D9CBC2] leading-tight block">
                  Impact
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* =================================================================== */}
      {/* 5. "HOW TO USE" MODAL */}
      {/* =================================================================== */}
      {howToUseModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112250]/70 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-xl bg-[#F5F0E9]/95 dark:bg-[#112250] backdrop-blur-2xl border border-[#D9CBC2] dark:border-[#E0C58F]/30 rounded-[2.5rem] p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2] dark:border-[#D9CBC2]/20">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#E0C58F]/30 dark:bg-[#3C507D]/60 text-[#112250] dark:text-[#E0C58F] flex items-center justify-center border border-[#E0C58F]/50 dark:border-[#E0C58F]/30">
                  <Info size={18} />
                </div>
                <div>
                  <h3 className="text-lg font-serif font-bold text-[#112250] dark:text-[#F5F0E9]">
                    How to Use LEnSE Academic Resources
                  </h3>
                  <span className="text-[11px] text-[#3C507D] dark:text-[#D9CBC2]">
                    Open Academic Repository • University of Kerala
                  </span>
                </div>
              </div>
              <button
                onClick={() => setHowToUseModalOpen(false)}
                className="w-8 h-8 rounded-full bg-[#D9CBC2]/45 dark:bg-[#3C507D]/50 text-[#3C507D] hover:text-[#112250] dark:text-[#D9CBC2] dark:hover:text-[#F5F0E9] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4 text-xs sm:text-[13px] text-[#3C507D] dark:text-[#D9CBC2] leading-relaxed">
              <div className="p-3.5 rounded-2xl bg-[#D9CBC2]/25 dark:bg-[#3C507D]/35 border border-[#D9CBC2] dark:border-[#D9CBC2]/20">
                <strong className="text-[#112250] dark:text-[#F5F0E9] block mb-1">Accessing Publications &amp; Guides:</strong>
                <ul className="list-disc list-inside space-y-1 pl-1">
                  <li>Click <strong>&quot;Download&quot;</strong> on any published resource to receive the complete PDF/Toolkit.</li>
                  <li>Resources labeled <strong>&quot;Coming Soon&quot;</strong> are currently undergoing committee peer review.</li>
                  <li>Use the category filters and keyword search to quickly locate specific curriculum materials.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <strong className="text-[#112250] dark:text-[#F5F0E9] block">Licensing &amp; Open Access:</strong>
                <p>
                  All materials are released under the Creative Commons Attribution 4.0 (CC-BY) license. Educators and researchers are free to share, adapt, and build upon these materials with attribution.
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#E0C58F]/30 dark:bg-[#3C507D]/55 text-[#112250] dark:text-[#E0C58F] flex items-center justify-between gap-3 border border-[#E0C58F]/60 dark:border-[#E0C58F]/30">
                <span className="font-semibold text-xs">
                  Have a suggestion or contribution?
                </span>
                <Link
                  href="/contact"
                  className="px-4 py-2 rounded-full bg-[#112250] dark:bg-[#E0C58F] text-[#F5F0E9] dark:text-[#112250] text-[11px] font-semibold flex items-center gap-1.5 shrink-0"
                >
                  <span>Contact Committee</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setHowToUseModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#D9CBC2]/55 dark:bg-[#3C507D]/55 text-[#112250] dark:text-[#F5F0E9] text-xs font-semibold cursor-pointer hover:opacity-90"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
