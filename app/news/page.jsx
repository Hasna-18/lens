'use client';
import React, { useState, useEffect, useLayoutEffect, useMemo } from 'react';
import Link from 'next/link';
import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  Search,
  Calendar,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Handshake,
  Users,
  FileText,
  BookOpen,
  Lightbulb,
  Quote,
  X,
  Share2,
  Newspaper
} from 'lucide-react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Shared font styling strictly matching Home */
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

const DEFAULT_CARD_IMAGE = '/events/conference.jpg';

const FAMOUS_QUOTES = [
  {
    quote: 'A free press can, of course, be good or bad, but, most certainly without freedom, the press will never be anything but bad.',
    author: 'Albert Camus',
    role: 'Journalist, Author & Nobel Laureate',
    topic: 'Press & Truth'
  },
  {
    quote: 'Education is the most powerful weapon which you can use to change the world.',
    author: 'Nelson Mandela',
    role: 'Statesman & Nobel Peace Laureate',
    topic: 'Education'
  },
  {
    quote: 'The important thing is not to stop questioning. Curiosity has its own reason for existing.',
    author: 'Albert Einstein',
    role: 'Theoretical Physicist & Nobel Laureate',
    topic: 'Discovery'
  },
  {
    quote: 'One child, one teacher, one book, one pen can change the world.',
    author: 'Malala Yousafzai',
    role: 'Education Advocate & Nobel Peace Laureate',
    topic: 'Learning'
  },
  {
    quote: 'Dream, dream, dream. Dreams transform into thoughts and thoughts result in action.',
    author: 'Dr. A. P. J. Abdul Kalam',
    role: 'Aerospace Scientist & 11th President of India',
    topic: 'Innovation'
  },
  {
    quote: 'Science is a way of thinking much more than it is a body of knowledge.',
    author: 'Carl Sagan',
    role: 'Astrophysicist & Science Communicator',
    topic: 'STEM & Inquiry'
  },
  {
    quote: 'Live as if you were to die tomorrow. Learn as if you were to live forever.',
    author: 'Mahatma Gandhi',
    role: 'Leader & Thinker',
    topic: 'Lifelong Learning'
  }
];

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

/* Badge colors harmonized with Home offerings palette */
const getTagBadge = (tag, category) => {
  const t = (tag || category || '').toUpperCase();
  if (t.includes('PARTNER')) {
    return {
      label: 'PARTNERSHIP',
      className: 'bg-[#E0C58F]/35 text-[#112250] border-[#E0C58F]/70'
    };
  }
  if (t.includes('FLAGSHIP') || t.includes('GIRL') || t.includes('CAMP') || t.includes('INITIAT')) {
    return {
      label: 'FLAGSHIP',
      className: 'bg-[#112250]/10 text-[#112250] border-[#112250]/25'
    };
  }
  if (t.includes('CONF') || t.includes('RESEARCH') || t.includes('PAPER')) {
    return {
      label: 'CONFERENCE',
      className: 'bg-[#3C507D]/15 text-[#3C507D] border-[#3C507D]/30'
    };
  }
  if (t.includes('ACHIEVE') || t.includes('AWARD')) {
    return {
      label: 'ACHIEVEMENT',
      className: 'bg-[#D9CBC2]/45 text-[#112250] border-[#D9CBC2]/70'
    };
  }
  return {
    label: t || 'NEWS',
    className: 'bg-[#F5F0E9] text-[#3C507D] border-[#D9CBC2]'
  };
};

export default function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [newsList, setNewsList] = useState(() => {
    const cached = getFromCache('clese_news_cache');
    return Array.isArray(cached) && cached.length > 0 ? cached : [];
  });
  const [loading, setLoading] = useState(false);

  const [selectedArticle, setSelectedArticle] = useState(null);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quotePaused, setQuotePaused] = useState(false);

  useEffect(() => {
    if (quotePaused) return;
    const timer = setInterval(() => {
      setQuoteIndex((prev) => (prev === FAMOUS_QUOTES.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [quotePaused, quoteIndex]);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;

    const cached = getFromCache('clese_news_cache');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      setNewsList(cached);
      setLoading(false);
      cached.forEach((n) => {
        const s = n.slug || n.id;
        if (s) setInCache(`clese_news_${s}_cache`, n);
      });
    }

    fetchWithCache('/api/news', 'clese_news_cache')
      .then((data) => {
        if (Array.isArray(data) && isMounted) {
          setNewsList(data);
          setLoading(false);
          data.forEach((n) => {
            const s = n.slug || n.id;
            if (s) setInCache(`clese_news_${s}_cache`, n);
          });
        }
      })
      .catch((err) => {
        console.warn('News background fetch notice:', err?.message || err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');

    return () => { isMounted = false; };
  }, []);

  const handlePrevQuote = () => setQuoteIndex((prev) => (prev === 0 ? FAMOUS_QUOTES.length - 1 : prev - 1));
  const handleNextQuote = () => setQuoteIndex((prev) => (prev === FAMOUS_QUOTES.length - 1 ? 0 : prev + 1));

  const sortedNews = useMemo(() => {
    return [...newsList].sort((a, b) => {
      const timeA = getItemTimestamp(a);
      const timeB = getItemTimestamp(b);
      if (timeB !== timeA) return timeB - timeA;
      return (Number(b.id) || 0) - (Number(a.id) || 0);
    });
  }, [newsList]);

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
    <div className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] relative" style={SANS}>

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

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (HOME EDITORIAL THEME)                                    */}
      {/* ========================================================================= */}
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-8 sm:pb-12 overflow-hidden z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left Narrative Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">&gt;</span>
                <span className="text-[#112250] font-semibold">News</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
                  LENSE NEWS &amp; MEDIA
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              </div>

              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
              >
                Stories that<br />
                <span className="italic font-normal text-[#3C507D]">inspire change.</span>
              </h1>

              <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
                Discover research breakthroughs, milestones, and stories from the LENSE community &mdash; where learning, innovation, and sustainability create a more impactful tomorrow.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#latest-news"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore All Stories</span>
                  <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </a>

                <a
                  href="#inspiring-quotes"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-sm transition-all duration-200 group active:scale-[0.98]"
                >
                  <Quote size={13} className="text-[#112250]" />
                  <span>Inspiring Quotes</span>
                </a>
              </div>
            </div>

            {/* Right Column: Hero Image with Home Golden Contour Ring */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[580px] aspect-[16/11]">
                <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[106%] h-[106%] bg-[#3C507D]/10 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[40px] rounded-bl-[40px] pointer-events-none -rotate-2" />
                <div className="absolute -inset-2.5 sm:-inset-3 rounded-tl-[74px] rounded-br-[74px] rounded-tr-[32px] rounded-bl-[32px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                <div className="relative w-full h-full rounded-tl-[66px] rounded-br-[66px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating and reading at LENSE"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. SEARCH INPUT & CATEGORY FILTER ROW                                     */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-4 sm:py-6">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 space-y-4">

          <div className="relative w-full">
            <Search size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#3C507D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news, topics, tags..."
              className="w-full pl-12 pr-6 py-3.5 sm:py-4 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-xs sm:text-sm text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:ring-2 focus:ring-[#112250]/15 focus:border-[#112250] shadow-[0_4px_18px_rgba(17,34,80,0.04)] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-[#3C507D]/80 hover:text-[#112250] p-1 cursor-pointer"
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar py-1">
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer select-none ${
                    isSelected
                      ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
                      : 'bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2] hover:border-[#E0C58F]'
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

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2 border-b border-[#D9CBC2]/70">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                      NEWS &amp; INSIGHTS
                    </span>
                    <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
                  </div>

                  <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
                    Latest <span className="italic font-normal text-[#3C507D]">News</span>
                  </h2>

                  <p className="text-[#3C507D] text-xs sm:text-sm font-normal mt-1">
                    Stories, milestones and updates from the LENSE community.
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-start sm:self-end">
                  <span className="text-xs text-[#3C507D] font-medium">
                    Showing {totalNews > 0 ? `${startIndex + 1}–${Math.min(startIndex + itemsPerPage, totalNews)}` : '0'} of {totalNews}
                  </span>

                  {totalPages > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 disabled:opacity-35 text-[#112250] border border-[#D9CBC2] hover:border-[#E0C58F] flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
                        aria-label="Previous Page"
                      >
                        <ChevronLeft size={15} />
                      </button>
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="w-8 h-8 rounded-full bg-[#112250] hover:bg-[#3C507D] disabled:opacity-35 text-[#F5F0E9] flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed shadow-sm"
                        aria-label="Next Page"
                      >
                        <ChevronRight size={15} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {loading ? (
                <div className="py-10 text-center bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
                  <LoadingSpinner message="Loading stories..." />
                </div>
              ) : filteredNews.length === 0 ? (
                <div className="py-16 text-center bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-8 shadow-[0_6px_25px_rgba(17,34,80,0.04)] space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center mx-auto text-[#112250]">
                    <FileText size={22} />
                  </div>
                  <h4 style={SERIF} className="text-2xl font-normal text-[#112250]">No stories found</h4>
                  <p className="text-xs text-[#3C507D] max-w-sm mx-auto">
                    Try clearing your search query or selecting another category filter.
                  </p>
                  <button
                    onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                    className="px-5 py-2.5 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-semibold hover:bg-[#3C507D] transition-colors cursor-pointer"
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
                      const imageSrc = item.imageUrl || item.image_url || item.image || item.img || DEFAULT_CARD_IMAGE;
                      const targetSlug = item.slug || item.id;
                      const warmArticle = () => {
                        if (!targetSlug) return;
                        setInCache(`clese_news_${targetSlug}_cache`, item);
                        prefetchEndpoint(`/api/news/${encodeURIComponent(targetSlug)}`, `clese_news_${targetSlug}_cache`);
                      };

                      return (
                        <div
                          key={item.id}
                          onMouseEnter={warmArticle}
                          onFocus={warmArticle}
                          onTouchStart={warmArticle}
                          className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] hover:border-[#E0C58F] p-3.5 sm:p-4 shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_14px_35px_rgba(17,34,80,0.08)] transition-all duration-300 flex flex-col sm:flex-row gap-4 sm:gap-5 items-stretch relative group"
                        >
                          {/* Left: Thumbnail with Floating Date Box */}
                          <div className="relative w-full sm:w-[230px] md:w-[250px] h-[160px] sm:h-auto shrink-0 rounded-2xl overflow-hidden bg-[#F5F0E9] border border-[#D9CBC2]/60">
                            <img
                              src={imageSrc}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                              onError={(e) => {
                                e.currentTarget.src = DEFAULT_CARD_IMAGE;
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/15 via-transparent to-transparent pointer-events-none" />

                            <div className="absolute left-3 top-3 w-[52px] py-2 rounded-xl bg-[#F5F0E9]/95 backdrop-blur-md border border-[#D9CBC2] shadow-xs flex flex-col items-center justify-center select-none text-center">
                              <span style={SERIF} className="text-xl font-normal text-[#112250] leading-none">
                                {dateParts.day}
                              </span>
                              <span className="text-[9.5px] font-semibold text-[#3C507D] tracking-wider uppercase mt-1 leading-none">
                                {dateParts.month}
                              </span>
                              <span className="text-[9px] text-[#3C507D]/80 font-normal leading-none mt-0.5">
                                {dateParts.year}
                              </span>
                            </div>
                          </div>

                          {/* Right: Card Details */}
                          <div className="flex-1 min-w-0 flex flex-col justify-between py-1">
                            <div>
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase border ${badge.className}`}>
                                  {badge.label}
                                </span>

                                <button
                                  onClick={() => setSelectedArticle(item)}
                                  className="text-[#3C507D]/80 hover:text-[#112250] p-1 text-sm font-bold tracking-widest cursor-pointer transition-colors"
                                  aria-label="Article options"
                                >
                                  &bull;&bull;&bull;
                                </button>
                              </div>

                              <h3
                                onClick={() => setSelectedArticle(item)}
                                style={SERIF}
                                className="text-xl sm:text-2xl font-normal text-[#112250] tracking-tight leading-snug group-hover:text-[#3C507D] transition-colors cursor-pointer line-clamp-2"
                              >
                                {item.title}
                              </h3>

                              <p className="text-xs sm:text-sm text-[#3C507D] leading-relaxed font-normal line-clamp-2 mt-1.5">
                                {item.desc}
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#D9CBC2]/60 text-xs">
                              <div className="flex items-center gap-1.5 text-[#3C507D] font-normal">
                                <Calendar size={13} className="text-[#112250]" />
                                <span>{item.date}</span>
                              </div>

                              <span className="w-12 h-[1px] bg-[#D9CBC2] hidden md:block" />

                              <button
                                onClick={() => setSelectedArticle(item)}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#112250] group-hover:text-[#3C507D] transition-colors cursor-pointer"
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

                  {totalPages > 1 && (
                    <nav
                      aria-label="News pagination"
                      className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#D9CBC2]/70 mt-4"
                    >
                      <div className="text-xs text-[#3C507D] font-medium order-2 sm:order-1">
                        Showing <span className="font-semibold text-[#112250]">{startIndex + 1}</span> to{' '}
                        <span className="font-semibold text-[#112250]">
                          {Math.min(startIndex + itemsPerPage, totalNews)}
                        </span>{' '}
                        of <span className="font-semibold text-[#112250]">{totalNews}</span> stories
                      </div>

                      <div className="flex items-center gap-1.5 sm:gap-2 order-1 sm:order-2">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 disabled:opacity-35 text-[#112250] border border-[#D9CBC2] hover:border-[#E0C58F] text-xs font-medium transition-all cursor-pointer disabled:cursor-not-allowed shadow-xs"
                        >
                          <ChevronLeft size={14} />
                          <span className="hidden xs:inline">Previous</span>
                        </button>

                        <div className="flex items-center gap-1">
                          {getPageNumbers().map((page, idx) => {
                            if (page === '...') {
                              return (
                                <span key={`ellipsis-${idx}`} className="w-8 h-8 flex items-center justify-center text-xs text-[#3C507D]/80 select-none">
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
                                    ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
                                    : 'bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2] hover:border-[#E0C58F]'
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
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] disabled:opacity-35 text-[#F5F0E9] text-xs font-medium transition-all cursor-pointer disabled:cursor-not-allowed shadow-sm"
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

            {/* Right Column (4 cols): Key Updates at a Glance Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-[#F5F0E9] rounded-3xl p-6 sm:p-7 border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.06)] relative overflow-hidden space-y-5">

                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                        NEWS AT A GLANCE
                      </span>
                      <span className="w-6 h-[1.5px] bg-[#E0C58F]" />
                    </div>
                    <h3 style={SERIF} className="text-2xl sm:text-3xl leading-[1.15] font-normal text-[#112250] tracking-tight">
                      Key Updates<br />
                      <span className="italic font-normal text-[#3C507D]">at a Glance.</span>
                    </h3>
                  </div>

                  <div className="w-12 h-12 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
                    <Newspaper size={22} strokeWidth={1.75} />
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#3C507D] leading-relaxed font-normal">
                  Explore the latest stories, milestones and announcements from LENSE.
                </p>

                <div className="space-y-2.5">
                  {glanceStats.map((stat, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedCategory(stat.category)}
                      className="bg-[#F5F0E9]/70 hover:bg-[#D9CBC2]/35 rounded-2xl p-3 sm:p-3.5 border border-[#D9CBC2]/70 hover:border-[#E0C58F] flex items-center justify-between transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2]/70 flex items-center justify-center text-[#112250] shrink-0 group-hover:bg-[#112250] group-hover:text-[#F5F0E9] group-hover:border-[#112250] transition-all">
                          <stat.icon size={15} />
                        </div>
                        <div>
                          <span style={SANS} className="text-xs sm:text-[13px] font-medium text-[#112250] group-hover:text-[#3C507D] transition-colors leading-tight block">
                            {stat.label}
                          </span>
                          <p className="text-[11px] text-[#3C507D] font-normal leading-tight mt-0.5">
                            {stat.desc}
                          </p>
                        </div>
                      </div>

                      <span className="w-7 h-7 rounded-full bg-[#F5F0E9] border border-[#D9CBC2]/80 text-[#112250] text-xs font-medium flex items-center justify-center shrink-0">
                        {stat.count}
                      </span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
                  className="w-full py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>View All News</span>
                  <ArrowRight size={14} className="text-[#F5F0E9]" />
                </button>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. VOICES & FAMOUS QUOTES ON NEWS, KNOWLEDGE & LEARNING                   */}
      {/* ========================================================================= */}
      <section id="inspiring-quotes" className="relative z-10 py-6 sm:py-10 pb-16 sm:pb-20 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

          <div
            onMouseEnter={() => setQuotePaused(true)}
            onMouseLeave={() => setQuotePaused(false)}
            className="bg-[#112250] rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-9 lg:p-11 text-[#F5F0E9] shadow-[0_20px_50px_rgba(17,34,80,0.25)] overflow-hidden relative"
          >
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/35 rounded-full blur-3xl pointer-events-none" />
            <Quote size={150} strokeWidth={0.7} className="absolute -right-6 -bottom-8 text-[#E0C58F]/10 pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">

              {/* Stacked grid keeps box height fixed to the tallest quote at every breakpoint */}
              <div className="flex-1 max-w-3xl min-w-0 grid">
                {FAMOUS_QUOTES.map((q, idx) => {
                  const isActive = idx === quoteIndex;
                  return (
                    <div
                      key={q.author}
                      aria-hidden={!isActive}
                      className={`col-start-1 row-start-1 flex flex-col justify-between space-y-4 transition-all duration-500 ease-out ${
                        isActive
                          ? 'opacity-100 translate-y-0 pointer-events-auto'
                          : 'opacity-0 translate-y-2 pointer-events-none select-none'
                      }`}
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#E0C58F] uppercase">
                            VOICES &amp; PERSPECTIVES
                          </span>
                          <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]/70" />
                        </div>
                        <span className="px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#E0C58F]/20 text-[#E0C58F] border border-[#E0C58F]/50">
                          {q.topic}
                        </span>
                      </div>

                      <blockquote
                        style={SERIF}
                        className="text-xl sm:text-2xl lg:text-[30px] font-normal italic text-[#F5F0E9] leading-[1.35] tracking-tight"
                      >
                        &ldquo;{q.quote}&rdquo;
                      </blockquote>

                      <div className="flex items-center gap-3 pt-1">
                        <span className="w-8 h-[2px] bg-[#E0C58F] rounded-full shrink-0" />
                        <div>
                          <p className="text-sm sm:text-base font-semibold text-[#E0C58F] leading-tight">
                            {q.author}
                          </p>
                          <p className="text-xs text-[#D9CBC2] mt-0.5">
                            {q.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Quote Navigation Controls */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevQuote}
                    aria-label="Previous quote"
                    className="w-10 h-10 rounded-full border border-[#F5F0E9]/25 bg-[#F5F0E9]/10 hover:bg-[#E0C58F] hover:border-[#E0C58F] text-[#F5F0E9] hover:text-[#112250] flex items-center justify-center transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextQuote}
                    aria-label="Next quote"
                    className="w-10 h-10 rounded-full border border-[#F5F0E9]/25 bg-[#F5F0E9]/10 hover:bg-[#E0C58F] hover:border-[#E0C58F] text-[#F5F0E9] hover:text-[#112250] flex items-center justify-center transition-all cursor-pointer active:scale-95"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {FAMOUS_QUOTES.map((q, idx) => (
                    <button
                      key={q.author}
                      type="button"
                      onClick={() => setQuoteIndex(idx)}
                      aria-label={`Show quote by ${q.author}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        quoteIndex === idx
                          ? 'w-6 bg-[#E0C58F]'
                          : 'w-2 bg-[#F5F0E9]/30 hover:bg-[#F5F0E9]/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. ARTICLE DETAIL READING MODAL                                           */}
      {/* ========================================================================= */}
      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-[#112250]/65 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedArticle(null)}
        >
          <div
            className="bg-[#F5F0E9] rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-[#D9CBC2] shadow-2xl p-6 sm:p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 text-[#112250] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            <span className="inline-block px-3 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide uppercase bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]/70 mb-3">
              {selectedArticle.tag || selectedArticle.category || 'News Story'}
            </span>

            {selectedArticle.imageUrl && (
              <div className="w-full h-48 sm:h-56 rounded-2xl overflow-hidden mb-4 bg-[#F5F0E9] border border-[#D9CBC2]">
                <img
                  src={selectedArticle.imageUrl}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight mb-3">
              {selectedArticle.title}
            </h3>

            <div className="flex items-center gap-3 text-xs text-[#3C507D] pb-4 border-b border-[#D9CBC2]/60 mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-[#112250]" />
                {selectedArticle.date}
              </span>
              <span>&bull;</span>
              <span>{selectedArticle.readTime || '4 min read'}</span>
            </div>

            <div className="space-y-4 text-sm text-[#3C507D] leading-relaxed font-normal">
              <p className="font-medium text-[#112250] text-base">
                {selectedArticle.desc}
              </p>
              <p>
                The Centre for Learning Engineering and Sustainability Education (LENSE) at the University of Kerala continues to advance frontier pedagogical strategies and sustainability-focused academic engagement across state and international corridors.
              </p>
              <p>
                Through active collaborations with partner institutions, teacher training workshops, and state-wide youth empowerment camps, LENSE develops scalable learning platforms that prepare educators and students for a rapidly evolving technological horizon.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-[#D9CBC2]/60 flex items-center justify-between">
              <Link
                href={`/news/${selectedArticle.slug || selectedArticle.id}`}
                prefetch={true}
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide transition-all"
              >
                <span>Full Article Page</span>
                <ArrowRight size={13} />
              </Link>

              <button
                onClick={() => {
                  if (typeof navigator !== 'undefined' && navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#3C507D] hover:text-[#112250] font-medium cursor-pointer"
              >
                <Share2 size={13} />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
