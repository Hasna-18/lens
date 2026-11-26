'use client';
import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Search,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Trophy,
  Handshake,
  Users,
  FileText,
  BookOpen,
  Lightbulb,
  Bell,
  X,
  Share2,
  Newspaper,
  Sparkles
} from 'lucide-react';

/* Shared font styling strictly matching Home & About */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const CATEGORIES = [
  'All',
  'Achievements',
  'Partnerships',
  'Research',
  'Initiatives',
  'Community',
  'Media',
  'Announcements'
];

// Fallback image from local public assets if a DB record lacks an image
const DEFAULT_CARD_IMAGE = '/events/conference.jpg';

// Robust date/time parser for sorting news latest-first
const parseToTimestamp = (dateStr) => {
  if (!dateStr) return 0;
  const t = Date.parse(dateStr);
  if (!isNaN(t)) return t;
  const parts = String(dateStr).trim().split(/[\s,./-]+/);
  if (parts.length >= 3) {
    if (!isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2])) {
      if (parts[2].length === 4) {
        const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
        if (!isNaN(d.getTime())) return d.getTime();
      }
    }
  }
  return 0;
};

const getItemTimestamp = (item) => {
  if (!item) return 0;
  if (item.createdAt || item.created_at) {
    const t = new Date(item.createdAt || item.created_at).getTime();
    if (!isNaN(t)) return t;
  }
  const dateT = parseToTimestamp(item.date);
  if (dateT > 0) return dateT;
  if (item.id && !isNaN(Number(item.id))) return Number(item.id);
  return 0;
};

const parseDateParts = (dateStr) => {
  if (!dateStr) return { day: '18', month: 'MAY', year: '2025' };
  try {
    const parts = dateStr.trim().split(/[\s,/-]+/);
    if (parts.length >= 3 && !isNaN(parts[0])) {
      return {
        day: parts[0].padStart(2, '0'),
        month: parts[1].slice(0, 3).toUpperCase(),
        year: parts[2]
      };
    }
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return {
        day: String(d.getDate() || 18).padStart(2, '0'),
        month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
        year: String(d.getFullYear())
      };
    }
  } catch (e) {}
  return { day: '18', month: 'MAY', year: '2025' };
};

/* Cohesive badge colors matching Home & About */
const getTagBadge = (tag, category) => {
  const t = (tag || category || '').toUpperCase();
  if (t.includes('PARTNER')) {
    return {
      label: 'PARTNERSHIP',
      className: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]'
    };
  }
  if (t.includes('FLAGSHIP') || t.includes('GIRL') || t.includes('CAMP') || t.includes('INITIAT')) {
    return {
      label: 'FLAGSHIP',
      className: 'bg-[#EDE9FE] text-[#7C3AED] border-[#DDD6FE]'
    };
  }
  if (t.includes('CONF') || t.includes('RESEARCH') || t.includes('PAPER')) {
    return {
      label: 'CONFERENCE',
      className: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]'
    };
  }
  if (t.includes('ACHIEVE') || t.includes('AWARD')) {
    return {
      label: 'ACHIEVEMENT',
      className: 'bg-[#CCFBF1] text-[#0D9488] border-[#99F6E4]'
    };
  }
  return {
    label: t || 'NEWS',
    className: 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
  };
};

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal states
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [subscribeModalOpen, setSubscribeModalOpen] = useState(false);
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscribeSuccess, setSubscribeSuccess] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function fetchNews() {
      try {
        setLoading(true);
        const res = await fetch('/api/news');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && isMounted) {
            setNewsList(data);
          }
        }
      } catch (err) {
        console.error("Error fetching news:", err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchNews();
    return () => { isMounted = false; };
  }, []);

  const handleSubscribeSubmit = (e) => {
    e.preventDefault();
    if (!subscriberEmail) return;
    setSubscribeSuccess(true);
    setTimeout(() => {
      setSubscribeSuccess(false);
      setSubscribeModalOpen(false);
      setSubscriberEmail('');
    }, 2500);
  };

  // 1. Sort all news so latest is first (by createdAt / parsed date / id DESC)
  const sortedNews = useMemo(() => {
    return [...newsList].sort((a, b) => {
      const timeA = getItemTimestamp(a);
      const timeB = getItemTimestamp(b);
      if (timeB !== timeA) return timeB - timeA;
      // Tie-breaker: ID descending (newer DB entries have higher IDs)
      return (Number(b.id) || 0) - (Number(a.id) || 0);
    });
  }, [newsList]);

  // 2. Filter news by category and search
  const filteredNews = useMemo(() => {
    return sortedNews.filter(item => {
      const matchesCategory = selectedCategory === 'All' ||
        (item.category && item.category.toLowerCase() === selectedCategory.toLowerCase()) ||
        (item.tag && item.tag.toLowerCase().includes(selectedCategory.toLowerCase()));
      const matchesSearch = !searchQuery ||
        (item.title && item.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.desc && item.desc.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (item.tag && item.tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [sortedNews, selectedCategory, searchQuery]);

  // Sidebar glance statistics matching mockup
  const glanceStats = useMemo(() => [
    {
      label: 'Total News',
      desc: 'All latest updates from LENSE',
      count: String(newsList.length || 3),
      icon: FileText,
      category: 'All'
    },
    {
      label: 'Achievements',
      desc: 'Recognitions and awards',
      count: String(newsList.filter(n => (n.category || n.tag || '').toLowerCase().includes('achievement')).length || 0),
      icon: Trophy,
      category: 'Achievements'
    },
    {
      label: 'Partnerships',
      desc: 'Collaborations and MoUs',
      count: String(newsList.filter(n => (n.category || n.tag || '').toLowerCase().includes('partner')).length || 1),
      icon: Handshake,
      category: 'Partnerships'
    },
    {
      label: 'Research Updates',
      desc: 'Publications and breakthroughs',
      count: String(newsList.filter(n => (n.category || n.tag || '').toLowerCase().includes('research')).length || 1),
      icon: BookOpen,
      category: 'Research'
    },
    {
      label: 'Initiatives',
      desc: 'Programs and projects',
      count: String(newsList.filter(n => (n.category || n.tag || '').toLowerCase().includes('initiat') || (n.tag || '').toLowerCase().includes('flagship')).length || 1),
      icon: Lightbulb,
      category: 'Initiatives'
    },
    {
      label: 'Community Stories',
      desc: 'People and impact',
      count: String(newsList.filter(n => (n.category || n.tag || '').toLowerCase().includes('communit')).length || 0),
      icon: Users,
      category: 'Community'
    },
  ], [newsList]);

  // Pagination: Max 10 items per page with latest first
  const itemsPerPage = 10;
  const totalNews = filteredNews.length;
  const totalPages = Math.ceil(totalNews / itemsPerPage) || 1;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, searchQuery]);

  const paginatedNews = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredNews.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredNews, currentPage, itemsPerPage]);

  const startIndex = totalNews > 0 ? (currentPage - 1) * itemsPerPage : 0;

  const handlePageChange = (page) => {
    if (typeof page === 'number' && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      if (typeof window !== 'undefined') {
        const el = document.getElementById('latest-news');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A202C] overflow-x-hidden selection:bg-[#0F1E36]/15 selection:text-[#0F1E36] relative" style={SANS}>
      
      {/* ========================================================================= */}
      {/* ORGANIC BACKGROUND CONTOURS & SOFT FLOWING WAVES (MATCHING HOME & MOCKUP) */}
      {/* ========================================================================= */}
      {/* Top right soft organic wave */}
      <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-40 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#EFE7D8]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      {/* Middle right soft organic wave */}
      <div className="absolute top-[35%] -right-20 w-[45vw] max-w-[620px] h-[650px] pointer-events-none opacity-30 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#EDE5D6]" fill="currentColor">
          <path d="M280,40 C410,60 530,150 550,280 C570,410 470,520 350,550 C230,580 110,510 60,400 C10,290 50,170 140,90 C190,50 230,30 280,40 Z" />
        </svg>
      </div>

      {/* Lower left soft wave */}
      <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#EFE7D8]" fill="currentColor">
          <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (MATCHING HOME & MOCKUP EDITORIAL STRUCTURE)              */}
      {/* ========================================================================= */}
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-8 sm:pb-12 overflow-hidden z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              
              {/* Eyebrow: LENSE NEWS & MEDIA ———— */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
                  LENSE NEWS &amp; MEDIA
                </span>
                <span className="w-8 sm:w-12 h-[1px] bg-slate-300"></span>
              </div>

              {/* Headline with Serif & Royal Blue Italic (Home Style) */}
              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[72px] leading-[1.06] font-normal text-[#0F1E36] tracking-tight"
              >
                Stories that<br />
                <span className="italic font-normal text-[#1E40AF]">inspire change.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
                Discover research breakthroughs, milestones, and stories from the LENSE community &mdash; where learning, innovation, and sustainability create a more impactful tomorrow.
              </p>

              {/* CTA Button: Explore All Stories → (Matching Home Primary Button) */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#latest-news"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore All Stories</span>
                  <ArrowRight size={14} className="text-white group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  onClick={() => setSubscribeModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0F1E36] border border-[#E2DCD3] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98] cursor-pointer"
                >
                  <Bell size={13} className="text-[#0F1E36]" />
                  <span>Subscribe</span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Image with Soft Blue Fluid Backdrop */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[580px] aspect-[16/11]">
                
                {/* Soft sky-blue curved fluid backdrop behind top-right of image */}
                <div className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 w-[88%] h-[88%] bg-[#D6E4F0] rounded-[36px] sm:rounded-[44px] pointer-events-none -rotate-1" />

                {/* Main students collaborating photograph */}
                <div className="relative w-full h-full rounded-[26px] sm:rounded-[34px] overflow-hidden shadow-[0_20px_45px_rgba(15,29,50,0.08)] border border-[#EAE5DC] bg-white group">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating and reading at LENSE"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0F1E36]/10 via-transparent to-transparent pointer-events-none" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SEARCH INPUT & CATEGORY FILTER ROW (MATCHING HOME CAPSULE BAR)         */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-4 sm:py-6">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 space-y-4">
          
          {/* Rounded White Pill Search Bar */}
          <div className="relative w-full">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news, topics, tags..."
              className="w-full pl-12 pr-6 py-3.5 sm:py-4 rounded-full bg-white border border-[#EAE5DC] text-xs sm:text-sm text-[#0F1E36] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/10 focus:border-[#0F1E36] shadow-[0_2px_12px_rgba(15,29,50,0.03)] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Category Filter Pills (Matching Home Offerings Capsule Style) */}
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#0F1E36] text-white shadow-sm'
                      : 'bg-white hover:bg-slate-50 text-[#4A5568] hover:text-[#0F1E36] border border-[#EAE5DC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. MAIN TWO-COLUMN CONTENT GRID: LATEST NEWS + KEY UPDATES SIDEBAR        */}
      {/* ========================================================================= */}
      <section id="latest-news" className="relative z-10 py-8 sm:py-12 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            
            {/* Left Column (8 cols): Latest News Feed */}
            <div className="lg:col-span-8 space-y-5">
              
              {/* Header with Title and Pagination Controls */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
                      NEWS &amp; INSIGHTS
                    </span>
                    <span className="w-8 sm:w-12 h-[1px] bg-slate-300"></span>
                  </div>

                  <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[42px] leading-tight font-normal text-[#0F1E36]">
                    Latest <span className="italic font-normal text-[#1E40AF]">News</span>
                  </h2>

                  <p className="text-slate-600 text-xs sm:text-sm font-normal mt-1">
                    Stories, milestones and updates from the LENSE community.
                  </p>
                </div>

                {/* Right side: Showing count and circular prev/next arrow buttons */}
                <div className="flex items-center gap-3 shrink-0 self-start sm:self-end">
                  <span className="text-xs text-slate-500 font-medium">
                    Showing {totalNews > 0 ? `${startIndex + 1}–${Math.min(startIndex + itemsPerPage, totalNews)}` : '0'} of {totalNews}
                  </span>
                  
                  {totalPages > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="w-8 h-8 rounded-full bg-white hover:bg-slate-50 disabled:opacity-35 text-[#0F1E36] border border-[#EAE5DC] flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="w-8 h-8 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] disabled:opacity-35 text-white flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed shadow-sm"
                        aria-label="Next Page"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* News Cards List */}
              {loading ? (
                <div className="py-20 text-center bg-white rounded-3xl border border-[#EAE5DC] shadow-sm">
                  <div className="inline-block animate-spin w-8 h-8 border-3 border-[#0F1E36]/20 border-t-[#0F1E36] rounded-full mb-3" />
                  <p className="text-sm font-serif text-[#0F1E36]">Loading stories...</p>
                </div>
              ) : filteredNews.length === 0 ? (
                <div className="py-16 text-center bg-white rounded-3xl border border-[#EAE5DC] p-8 shadow-sm space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-[#0F1E36]">
                    <FileText size={22} />
                  </div>
                  <h4 style={SERIF} className="text-xl font-normal text-[#0F1E36]">No stories found</h4>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Try clearing your search query or selecting another category filter.
                  </p>
                  <button
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                    className="px-5 py-2 rounded-full bg-[#0F1E36] text-white text-xs font-semibold hover:bg-[#1A2E4C] transition-colors cursor-pointer"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="space-y-4 sm:space-y-5">
                  {paginatedNews.map((item) => {
                    const badge = getTagBadge(item.tag, item.category);
                    const dateParts = parseDateParts(item.date);
                    // Image comes directly from the database record
                    const imageSrc = item.imageUrl || item.image_url || item.image || item.img || DEFAULT_CARD_IMAGE;

                    return (
                      <div
                        key={item.id}
                        className="bg-white rounded-2xl sm:rounded-3xl border border-[#EAE5DC] p-3.5 sm:p-4.5 shadow-[0_4px_25px_rgba(15,29,50,0.04)] hover:shadow-[0_8px_30px_rgba(15,29,50,0.08)] transition-all duration-300 flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch relative group"
                      >
                        {/* Left: Thumbnail with Floating Date Box */}
                        <div className="relative w-full sm:w-[230px] md:w-[250px] h-[160px] sm:h-auto shrink-0 rounded-xl sm:rounded-2xl overflow-hidden bg-stone-100 border border-[#EAE5DC]/60">
                          <img
                            src={imageSrc}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                            onError={(e) => {
                              e.currentTarget.src = DEFAULT_CARD_IMAGE;
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#0F1E36]/15 via-transparent to-transparent pointer-events-none" />

                          {/* Date Badge: Top Left of Thumbnail (Day / Month / Year) */}
                          <div className="absolute left-3 top-3 w-[52px] py-2 rounded-xl bg-white/95 backdrop-blur-md border border-[#EAE5DC] shadow-xs flex flex-col items-center justify-center select-none text-center">
                            <span className="text-lg font-bold text-[#0F1E36] leading-none">
                              {dateParts.day}
                            </span>
                            <span className="text-[9.5px] font-semibold text-[#64748B] tracking-wider uppercase mt-1 leading-none">
                              {dateParts.month}
                            </span>
                            <span className="text-[9px] text-slate-400 font-medium leading-none mt-0.5">
                              {dateParts.year}
                            </span>
                          </div>
                        </div>

                        {/* Right: Card Details */}
                        <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                          
                          <div>
                            {/* Top Row: Category Pill Badge + Three Dots Action */}
                            <div className="flex items-center justify-between gap-2 mb-2">
                              <span className={`inline-block px-3 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide uppercase border ${badge.className}`}>
                                {badge.label}
                              </span>

                              <button
                                onClick={() => setSelectedArticle(item)}
                                className="text-slate-400 hover:text-[#0F1E36] p-1 text-sm font-bold tracking-widest cursor-pointer transition-colors"
                                aria-label="Article options"
                              >
                                &bull;&bull;&bull;
                              </button>
                            </div>

                            {/* Title with Serif Font */}
                            <h3
                              onClick={() => setSelectedArticle(item)}
                              style={SERIF}
                              className="text-lg sm:text-[20px] font-normal text-[#0F1E36] leading-snug group-hover:text-[#1E40AF] transition-colors cursor-pointer line-clamp-2"
                            >
                              {item.title}
                            </h3>

                            {/* Description */}
                            <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal line-clamp-2 mt-1.5">
                              {item.desc}
                            </p>
                          </div>

                          {/* Bottom Row: Calendar Date + Separator + Read Story Link */}
                          <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-100 text-xs">
                            <div className="flex items-center gap-1.5 text-slate-500 font-normal">
                              <Calendar size={13} className="text-[#B45309]" />
                              <span>{item.date}</span>
                            </div>

                            <span className="w-12 h-[1px] bg-slate-200 hidden md:block" />

                            <button
                              onClick={() => setSelectedArticle(item)}
                              className="inline-flex items-center gap-1.5 font-medium text-[#0F1E36] group-hover:text-[#1E40AF] transition-colors cursor-pointer"
                            >
                              <span>Read Story</span>
                              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                            </button>
                          </div>

                        </div>

                      </div>
                    );
                  })}
                </div>

                {/* Bottom Pagination Bar (Active when totalNews > 10 / totalPages > 1) */}
                {totalPages > 1 && (
                  <nav
                    aria-label="News pagination"
                    className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#EAE5DC] mt-4"
                  >
                    <div className="text-xs text-slate-500 font-medium order-2 sm:order-1">
                      Showing <span className="font-semibold text-[#0F1E36]">{startIndex + 1}</span> to{' '}
                      <span className="font-semibold text-[#0F1E36]">
                        {Math.min(startIndex + itemsPerPage, totalNews)}
                      </span>{' '}
                      of <span className="font-semibold text-[#0F1E36]">{totalNews}</span> stories
                    </div>

                    <div className="flex items-center gap-1.5 sm:gap-2 order-1 sm:order-2">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-slate-50 disabled:opacity-35 text-[#0F1E36] border border-[#EAE5DC] text-xs font-medium transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
                      >
                        <ChevronLeft size={14} />
                        <span className="hidden xs:inline">Previous</span>
                      </button>

                      <div className="flex items-center gap-1">
                        {getPageNumbers().map((page, idx) => {
                          if (page === '...') {
                            return (
                              <span key={`ellipsis-${idx}`} className="w-8 h-8 flex items-center justify-center text-xs text-slate-400 select-none">
                                &hellip;
                              </span>
                            );
                          }
                          const isCurrent = page === currentPage;
                          return (
                            <button
                              key={page}
                              onClick={() => handlePageChange(page)}
                              className={`w-8 h-8 rounded-full text-xs font-semibold flex items-center justify-center transition-all cursor-pointer select-none ${
                                isCurrent
                                  ? 'bg-[#0F1E36] text-white shadow-sm'
                                  : 'bg-white hover:bg-slate-50 text-[#4A5568] hover:text-[#0F1E36] border border-[#EAE5DC]'
                              }`}
                              aria-current={isCurrent ? 'page' : undefined}
                            >
                              {page}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] disabled:opacity-35 text-white text-xs font-medium transition-all cursor-pointer disabled:cursor-not-allowed shadow-sm"
                      >
                        <span className="hidden xs:inline">Next</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </nav>
                )}
              </>
            )}

            </div>

            {/* Right Column (4 cols): Key Updates at a Glance Sidebar Widget */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-[#EBF3FA] rounded-3xl p-6 sm:p-7 border border-[#DCE7F0] shadow-sm relative overflow-hidden space-y-5">
                
                {/* Header & Newspaper Line Art Icon */}
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.24em] text-[#64748B] uppercase block">
                      NEWS AT A GLANCE
                    </span>
                    <h3 style={SERIF} className="text-2xl sm:text-3xl lg:text-[34px] leading-tight font-normal text-[#0F1E36]">
                      Key Updates<br />
                      <span className="italic font-normal text-[#1E40AF]">at a Glance.</span>
                    </h3>
                  </div>

                  {/* Clean Newspaper Line Art Illustration */}
                  <div className="w-13 h-13 rounded-2xl bg-white border border-[#DCE7F0] flex items-center justify-center text-[#0F1E36] shrink-0 shadow-xs">
                    <Newspaper size={26} strokeWidth={1.75} />
                  </div>
                </div>

                <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed font-normal">
                  Explore the latest stories, milestones and announcements from LENSE.
                </p>

                {/* 6 Metric Pill Rows (White rounded cards) */}
                <div className="space-y-2.5">
                  {glanceStats.map((stat, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedCategory(stat.category)}
                      className="bg-white rounded-2xl p-3 sm:p-3.5 border border-white/80 shadow-[0_2px_8px_rgba(15,29,50,0.02)] hover:shadow-xs flex items-center justify-between transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-[#0F1E36] shrink-0 group-hover:text-[#1E40AF] group-hover:scale-105 transition-all">
                          <stat.icon size={16} />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-[13px] font-semibold text-[#0F1E36] group-hover:text-[#1E40AF] transition-colors leading-tight">
                            {stat.label}
                          </h4>
                          <p className="text-[10.5px] sm:text-[11px] text-slate-500 font-normal leading-tight mt-0.5">
                            {stat.desc}
                          </p>
                        </div>
                      </div>

                      <span className="w-7 h-7 rounded-full bg-slate-100 text-[#0F1E36] text-xs font-bold flex items-center justify-center shrink-0">
                        {stat.count}
                      </span>
                    </div>
                  ))}
                </div>

                {/* View All News Full-Width Pill Button */}
                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="w-full py-3 sm:py-3.5 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>View All News</span>
                  <ArrowRight size={14} className="text-white" />
                </button>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. STAY INFORMED / NEVER MISS A STORY BANNER (MATCHING MOCKUP & HOME)     */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-6 sm:py-10 pb-16 sm:pb-20">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="bg-[#EBF3FA] rounded-3xl p-6 sm:p-8 lg:p-10 border border-[#DCE7F0] shadow-sm flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8 overflow-hidden">
            
            {/* Left: Thumbnail of latest news story / book vignette */}
            <div className="relative w-full lg:w-[260px] h-[130px] sm:h-[140px] rounded-2xl overflow-hidden shrink-0 border border-white/70 shadow-xs bg-white">
              <img
                src={sortedNews.length > 0 && sortedNews[0]?.imageUrl ? sortedNews[0].imageUrl : '/events/events_book_plant.jpg'}
                alt="Stay informed with LENSE"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = "/events/events_book_plant.jpg";
                }}
              />
            </div>

            {/* Middle: Headline & Narrative */}
            <div className="flex-1 space-y-1.5 text-center lg:text-left">
              <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.24em] text-[#64748B] uppercase block">
                STAY INFORMED
              </span>
              <h3 style={SERIF} className="text-2xl sm:text-3xl lg:text-[34px] leading-tight font-normal text-[#0F1E36]">
                Never miss a <span className="italic font-normal text-[#1E40AF]">story.</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal max-w-lg">
                Get the latest news, research updates, and community stories from LENSE.
              </p>
            </div>

            {/* Right: Vertical Separator & Subscribe for Updates Button */}
            <div className="flex items-center gap-6 shrink-0">
              <div className="w-[1px] h-12 bg-slate-300 hidden lg:block" />

              <button
                onClick={() => setSubscribeModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all cursor-pointer active:scale-[0.98]"
              >
                <Bell size={14} className="text-white" />
                <span>Subscribe for Updates</span>
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ARTICLE DETAIL READING MODAL                                           */}
      {/* ========================================================================= */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1E36]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-[#EAE5DC] shadow-2xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            <span className="inline-block px-3 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide uppercase bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A] mb-3">
              {selectedArticle.tag || selectedArticle.category || 'News Story'}
            </span>

            {/* Article Image from Database */}
            {selectedArticle.imageUrl && (
              <div className="w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-4 bg-stone-100 border border-[#EAE5DC]">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#0F1E36] leading-tight mb-3">
              {selectedArticle.title}
            </h3>

            <div className="flex items-center gap-3 text-xs text-slate-500 pb-4 border-b border-slate-100 mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#B45309]" />
                {selectedArticle.date}
              </span>
              <span>&bull;</span>
              <span>{selectedArticle.readTime || '4 min read'}</span>
            </div>

            <div className="space-y-4 text-sm text-slate-600 leading-relaxed font-normal">
              <p className="font-medium text-slate-800 text-base">
                {selectedArticle.desc}
              </p>
              <p>
                The Centre for Learning Engineering and Sustainability Education (LENSE) at the University of Kerala continues to advance frontier pedagogical strategies and sustainability-focused academic engagement across state and international corridors.
              </p>
              <p>
                Through active collaborations with partner institutions, teacher training workshops, and state-wide youth empowerment camps, LENSE develops scalable learning platforms that prepare educators and students for a rapidly evolving technological horizon.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                href={`/news/${selectedArticle.slug || selectedArticle.id}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs font-semibold tracking-wide transition-all"
              >
                <span>Full Article Page</span>
                <ArrowRight size={13} />
              </Link>

              <button
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied to clipboard!");
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-[#0F1E36] font-medium"
              >
                <Share2 size={13} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUBSCRIBE EMAIL MODAL                                                  */}
      {/* ========================================================================= */}
      {subscribeModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0F1E36]/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSubscribeModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full border border-[#EAE5DC] shadow-2xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSubscribeModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {subscribeSuccess ? (
              <div className="py-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={24} />
                </div>
                <h4 style={SERIF} className="text-2xl font-normal text-[#0F1E36]">Thank you!</h4>
                <p className="text-xs text-slate-600">
                  You have successfully subscribed to LENSE News updates.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubscribeSubmit} className="space-y-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-[#0F1E36] flex items-center justify-center">
                  <Bell size={18} />
                </div>
                <div>
                  <h4 style={SERIF} className="text-2xl font-normal text-[#0F1E36]">
                    Stay Updated
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Receive announcements, research breakthroughs, and upcoming events in your inbox.
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-700 block">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={subscriberEmail}
                    onChange={(e) => setSubscriberEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full px-4 py-3 rounded-xl border border-[#EAE5DC] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#0F1E36]/10 focus:border-[#0F1E36]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs font-semibold tracking-wide transition-all cursor-pointer shadow-sm"
                >
                  Confirm Subscription
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
