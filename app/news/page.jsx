'use client';
import React, { useState, useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import Link from 'next/link';
import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
import LoadingSpinner from '../../components/LoadingSpinner';
import {
  Search, Calendar, ArrowRight, ChevronLeft, ChevronRight,
  FileText, Quote, X, Share2, Newspaper, Check
} from 'lucide-react';

/*
  Brand tokens (same as Home)
  ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9
  Uses the same animate-ep-* utilities already defined for Home in tailwind config.
*/
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const SHINE_CLS = "relative overflow-hidden after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_32%,rgba(245,240,233,.45)_50%,transparent_68%)] after:-translate-x-[130%] after:transition-transform after:duration-[900ms] hover:after:translate-x-[130%] motion-reduce:after:hidden";
const SPOT_CLS = "relative after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(320px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.28),transparent_62%)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100";
const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const SCROLL_CLS = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
const FOCUS_RING_CLS = '[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#E0C58F] [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-[#E0C58F] [&_button:focus-visible]:outline-offset-[3px] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-[#E0C58F] [&_input:focus-visible]:outline-offset-[3px]';

const CATEGORIES = ['All', 'Achievements', 'Partnerships', 'Research', 'Initiatives', 'Community', 'Media', 'Announcements'];
const DEFAULT_CARD_IMAGE = '/events/conference.jpg';
const HERO_IMG = 'https://images.pexels.com/photos/159632/school-children-happy-food-159632.jpeg';

const FAMOUS_QUOTES = [
  { quote: 'Learning gives creativity, creativity leads to thinking, thinking provides knowledge and knowledge makes you great.', author: 'Dr. A.P.J. Abdul Kalam', role: 'Aerospace Scientist & 11th President of India', topic: 'Creativity & Knowledge' },
  { quote: 'Education is the most powerful weapon which you can use to change the world.', author: 'Nelson Mandela', role: 'Statesman & Nobel Peace Laureate', topic: 'Education' },
  { quote: 'Education, therefore, is a process of living and not a preparation for future living.', author: 'John Dewey', role: 'Philosopher & Educational Reformer', topic: 'Living Learning' },
  { quote: 'When learning is purposeful, creativity blossoms. When the creativity blossoms, thinking emanates.', author: 'Dr. A.P.J. Abdul Kalam', role: 'Aerospace Scientist & 11th President of India', topic: 'Purposeful Learning' },
  { quote: 'Development that meets the needs of the present without compromising the ability of future generations to meet their own needs.', author: 'World Commission on Environment and Development (Brundtland Commission)', role: 'United Nations Commission', topic: 'Sustainability' },
  { quote: 'Thinking leads to action. Knowledge without action is useless and irrelevant.', author: 'Dr. A.P.J. Abdul Kalam', role: 'Aerospace Scientist & 11th President of India', topic: 'Knowledge in Action' }
];

/* ---------- helpers ---------- */
const parseToTimestamp = (dateStr) => {
  if (!dateStr) return 0;
  const t = Date.parse(dateStr);
  if (!isNaN(t)) return t;
  const parts = String(dateStr).trim().split(/[\s,./-]+/);
  if (parts.length >= 3 && !isNaN(parts[0]) && !isNaN(parts[1]) && !isNaN(parts[2]) && parts[2].length === 4) {
    const d = new Date(Number(parts[2]), Number(parts[1]) - 1, Number(parts[0]));
    if (!isNaN(d.getTime())) return d.getTime();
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
      return { day: parts[0].padStart(2, '0'), month: parts[1].slice(0, 3).toUpperCase(), year: parts[2] };
    }
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return {
        day: String(d.getDate() || 18).padStart(2, '0'),
        month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
        year: String(d.getFullYear())
      };
    }
  } catch (e) { }
  return { day: '18', month: 'MAY', year: '2025' };
};

const getTagBadge = (tag, category) => {
  const t = (tag || category || '').toUpperCase();
  if (t.includes('PARTNER')) return { label: 'Partnership', className: 'bg-[#E0C58F]/40 text-[#112250] border-[#E0C58F]/70' };
  if (t.includes('FLAGSHIP') || t.includes('GIRL') || t.includes('CAMP') || t.includes('INITIAT')) return { label: 'Flagship', className: 'bg-[#112250]/10 text-[#112250] border-[#112250]/25' };
  if (t.includes('CONF') || t.includes('RESEARCH') || t.includes('PAPER')) return { label: 'Research', className: 'bg-[#3C507D]/15 text-[#3C507D] border-[#3C507D]/30' };
  if (t.includes('ACHIEVE') || t.includes('AWARD')) return { label: 'Achievement', className: 'bg-[#D9CBC2]/50 text-[#112250] border-[#D9CBC2]' };
  return { label: tag || category || 'News', className: 'bg-[#F5F0E9] text-[#3C507D] border-[#D9CBC2]' };
};

const imgOf = (item) => item.imageUrl || item.image_url || item.image || item.img || DEFAULT_CARD_IMAGE;

/* ---------- motion primitives (same as Home) ---------- */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { threshold, rootMargin: '0px 0px -6% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}

function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '' }) {
  const [ref, shown] = useInView(0.1);
  const hidden = { up: 'translate3d(0,30px,0)', left: 'translate3d(-40px,0,0)', right: 'translate3d(40px,0,0)', scale: 'scale(.95)', fade: 'none' }[variant];
  return (
    <Tag ref={ref} className={className} style={{ opacity: shown ? 1 : 0, transform: shown ? 'none' : hidden, transition: 'opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)', transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

function RevealText({ as: Tag = 'h2', parts, className = '', delay = 0 }) {
  const [ref, shown] = useInView(0.2);
  let w = 0;
  return (
    <Tag ref={ref} className={className}>
      {parts.map((p, pi) => p.t.split(' ').filter(Boolean).map((word) => {
        const i = w++;
        return (
          <React.Fragment key={`${pi}-${i}`}>
            <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.06em]">
              <span className={`inline-block ${p.c || ''}`} style={{ transform: shown ? 'translateY(0)' : 'translateY(112%)', transition: 'transform 1s cubic-bezier(.22,1,.36,1)', transitionDelay: `${delay + i * 60}ms` }}>{word}</span>
            </span>{' '}
          </React.Fragment>
        );
      }))}
    </Tag>
  );
}

function Eyebrow({ children, light = false }) {
  const [ref, shown] = useInView(0.5);
  return (
    <div ref={ref} className="flex items-center gap-3 mb-4">
      <span className="h-px bg-[#E0C58F] block" style={{ width: shown ? 32 : 0, transition: 'width .9s cubic-bezier(.22,1,.36,1)' }} />
      <span className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`} style={{ opacity: shown ? 1 : 0, transform: shown ? 'none' : 'translateX(-10px)', transition: 'opacity .7s ease .25s, transform .7s cubic-bezier(.22,1,.36,1) .25s' }}>
        {children}
      </span>
    </div>
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

/* ---------- page ---------- */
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
  const [copied, setCopied] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [quotePaused, setQuotePaused] = useState(false);

  useEffect(() => {
    if (quotePaused) return;
    const timer = setInterval(() => setQuoteIndex((p) => (p === FAMOUS_QUOTES.length - 1 ? 0 : p + 1)), 5000);
    return () => clearInterval(timer);
  }, [quotePaused, quoteIndex]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setSelectedArticle(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useIsoLayoutEffect(() => {
    let alive = true;
    const warm = (data) => data.forEach((n) => { const s = n.slug || n.id; if (s) setInCache(`clese_news_${s}_cache`, n); });

    const cached = getFromCache('clese_news_cache');
    if (Array.isArray(cached) && cached.length > 0) { setNewsList(cached); setLoading(false); warm(cached); }

    fetchWithCache('/api/news', 'clese_news_cache')
      .then((data) => { if (Array.isArray(data) && alive) { setNewsList(data); warm(data); } })
      .catch((err) => console.warn('News background fetch notice:', err?.message || err))
      .finally(() => { if (alive) setLoading(false); });

    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');
    return () => { alive = false; };
  }, []);

  const sortedNews = useMemo(() => [...newsList].sort((a, b) => {
    const tA = getItemTimestamp(a), tB = getItemTimestamp(b);
    if (tB !== tA) return tB - tA;
    return (Number(b.id) || 0) - (Number(a.id) || 0);
  }), [newsList]);

  const filteredNews = useMemo(() => {
    const q = searchQuery.toLowerCase();
    const cat = selectedCategory.toLowerCase();
    return sortedNews.filter((item) => {
      const matchesCategory = selectedCategory === 'All' ||
        (item.category && item.category.toLowerCase() === cat) ||
        (item.tag && item.tag.toLowerCase().includes(cat));
      const matchesSearch = !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.tag && item.tag.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [sortedNews, selectedCategory, searchQuery]);

  const countBy = (...keys) => newsList.filter((n) => {
    const s = `${n.category || ''} ${n.tag || ''}`.toLowerCase();
    return keys.some((k) => s.includes(k));
  }).length;

  const glanceStats = useMemo(() => [
    { label: 'Total News', count: newsList.length, category: 'All' },
    { label: 'Achievements', count: countBy('achievement'), category: 'Achievements' },
    { label: 'Partnerships', count: countBy('partner'), category: 'Partnerships' },
    { label: 'Research Updates', count: countBy('research'), category: 'Research' },
    { label: 'Initiatives', count: countBy('initiat', 'flagship'), category: 'Initiatives' },
    { label: 'Community Stories', count: countBy('communit'), category: 'Community' }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  ], [newsList]);

  const itemsPerPage = 10;
  const totalNews = filteredNews.length;
  const totalPages = Math.ceil(totalNews / itemsPerPage) || 1;
  useEffect(() => { setCurrentPage(1); }, [selectedCategory, searchQuery]);
  const startIndex = totalNews > 0 ? (currentPage - 1) * itemsPerPage : 0;
  const paginatedNews = useMemo(() => filteredNews.slice(startIndex, startIndex + itemsPerPage), [filteredNews, startIndex]);

  const handlePageChange = (page) => {
    if (typeof page === 'number' && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      document.getElementById('latest-news')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 7) { for (let i = 1; i <= totalPages; i++) pages.push(i); return pages; }
    pages.push(1);
    if (currentPage > 3) pages.push('...');
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  const warmArticle = (item) => {
    const s = item.slug || item.id;
    if (!s) return;
    setInCache(`clese_news_${s}_cache`, item);
    prefetchEndpoint(`/api/news/${encodeURIComponent(s)}`, `clese_news_${s}_cache`);
  };

  const copyLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      const slug = selectedArticle?.slug || selectedArticle?.id;
      navigator.clipboard.writeText(`${window.location.origin}/news/${slug}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const inputActive = 'bg-[#112250] text-[#F5F0E9] border-[#112250] shadow-sm';
  const inputIdle = 'bg-[#F5F0E9] text-[#3C507D] border-[#D9CBC2] hover:border-[#E0C58F] hover:text-[#112250]';

  return (
    <div className={`min-h-screen font-sans bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 ${FOCUS_RING_CLS}`}>

      {/* ===================== 1. HERO (Static HERO_IMG, No Gold Marquee) ===================== */}
      <section className="relative isolate overflow-hidden bg-[#112250] text-[#F5F0E9]">
        <div className={`${GRAIN_CLS} pointer-events-none absolute inset-0`} />
        <div className="animate-ep-drift motion-reduce:animate-none pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,#3C507D_0%,transparent_65%)]" />
        <div className="animate-ep-drift motion-reduce:animate-none pointer-events-none absolute -left-40 bottom-0 h-[440px] w-[440px] rounded-full bg-[#E0C58F]/10 blur-[120px] [animation-delay:-8s]" />

        <div className="relative flex flex-col lg:min-h-[calc(100svh-68px)] lg:max-h-[820px] lg:flex-row lg:items-center">

          {/* Desktop: big swept static photograph (same curve language as Home) */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] overflow-visible lg:block">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="news-hero-lens" clipPathUnits="objectBoundingBox">
                  <path d="M 0.29 0 C 0.14 0.17, 0.02 0.39, 0.03 0.62 C 0.04 0.82, 0.12 0.94, 0.22 1 L 1 1 L 1 0 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="group pointer-events-auto relative h-full w-full overflow-hidden bg-[#112250] [clip-path:url(#news-hero-lens)]">
              <img
                src={HERO_IMG}
                alt="Students collaborating and reading at LEnSE"
                fetchPriority="high"
                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = DEFAULT_CARD_IMAGE; }}
                className="h-full w-full object-cover object-[58%_35%] brightness-[1.04] saturate-[1.06] transition-transform duration-[2500ms] ease-out motion-safe:group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112250]/70 via-transparent to-[#112250]/45" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgba(17,34,80,0.65),transparent_48%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(224,197,143,0.12),transparent_58%)]" />
            </div>
          </div>

          {/* Top-right institution mark */}
          <div className="animate-ep-pop motion-reduce:animate-none [animation-delay:.85s] pointer-events-none absolute right-8 top-8 z-20 hidden items-center gap-3 text-right lg:flex xl:right-14">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0C58F]/35 bg-[#112250]/65 text-[#E0C58F] backdrop-blur-md">
              <Newspaper size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E9]">University of Kerala</p>
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#E0C58F]">News &amp; Media</p>
            </div>
          </div>

          {/* Editorial copy */}
          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-12 lg:py-20">
            <div className="max-w-[560px] lg:max-w-[46%]">

              <nav aria-label="Breadcrumb" className="animate-ep-rise motion-reduce:animate-none [animation-delay:.02s] mb-5 flex items-center gap-2 text-xs font-medium text-[#D9CBC2]">
                <Link href="/" className="transition-colors hover:text-[#E0C58F]">Home</Link>
                <span className="text-[#E0C58F]/60">/</span>
                <span className="text-[#E0C58F]">News</span>
              </nav>

              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.08s] mb-6 flex items-center gap-3">
                <span className="h-px w-9 shrink-0 bg-[#E0C58F]" />
                <span className="text-xs font-medium tracking-wide text-[#E0C58F] sm:text-sm">LEnSE news &amp; media</span>
              </div>

              <h1 className="font-serif text-[clamp(2.75rem,4.6vw,4.85rem)] font-medium leading-[1.01] tracking-[-0.03em]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.18s] block text-[#F5F0E9]">Stories that</span>
                </span>
                <span className="relative mt-1 inline-block">
                  <span className="block overflow-hidden pb-[0.14em] pr-2">
                    <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.34s] block italic font-normal">
                      <span className="bg-gradient-to-r from-[#E0C58F] via-[#F5F0E9] to-[#E0C58F] bg-[length:250%_100%] bg-clip-text text-transparent animate-ep-shim motion-reduce:animate-none">
                        inspire change.
                      </span>
                    </span>
                  </span>
                  <svg className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full max-w-[330px]" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-ep-draw motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>

              <p className="animate-ep-rise motion-reduce:animate-none [animation-delay:.5s] mt-6 max-w-[490px] text-base leading-[1.78] text-[#D9CBC2] sm:text-lg">
                Research breakthroughs, milestones and stories from the LEnSE community, where learning, innovation and sustainability create a more impactful tomorrow.
              </p>

              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.65s] mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <a href="#latest-news" className={`${SHINE_CLS} group inline-flex items-center gap-4 rounded-full bg-[#E0C58F] py-2 pl-6 pr-2 text-sm font-semibold text-[#112250] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5F0E9] hover:shadow-[0_14px_36px_rgba(224,197,143,0.22)]`}>
                  <span>Explore all stories</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#112250] text-[#E0C58F]">
                    <ArrowRight size={16} className="rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile: large swept static photograph */}
          <div className="relative mt-2 h-[320px] w-full overflow-visible sm:h-[400px] lg:hidden">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="news-hero-lens-mob" clipPathUnits="objectBoundingBox">
                  <path d="M 0 0.28 C 0.30 0.08, 0.66 0.02, 1 0.05 L 1 1 L 0 1 Z" />
                </clipPath>
              </defs>
            </svg>
            <div className="group relative h-full w-full overflow-hidden bg-[#112250] [clip-path:url(#news-hero-lens-mob)]">
              <img src={HERO_IMG} alt="Students collaborating and reading at LEnSE" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = DEFAULT_CARD_IMAGE; }} className="h-full w-full object-cover object-[50%_28%] brightness-[1.04] saturate-[1.06]" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-transparent to-[#112250]/40" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 2. SEARCH + FILTERS (sticky band) ===================== */}
      <section className="relative z-30 bg-[#ECE4D9] border-b border-[#D9CBC2] lg:sticky lg:top-0">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
          <div className="relative w-full lg:max-w-sm shrink-0">
            <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news, topics, tags..."
              aria-label="Search news"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-sm text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:border-[#112250] transition-colors"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#3C507D] hover:text-[#112250] cursor-pointer" aria-label="Clear search"><X size={15} /></button>
            )}
          </div>
          <div className={`flex items-center gap-2 overflow-x-auto ${SCROLL_CLS} py-1`}>
            {CATEGORIES.map((c) => (
              <button key={c} onClick={() => setSelectedCategory(c)} aria-pressed={selectedCategory === c}
                className={`px-4 py-2 rounded-full text-[13px] font-medium whitespace-nowrap border transition-all duration-200 cursor-pointer ${selectedCategory === c ? inputActive : inputIdle}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 3. FEED + MINIMAL TEXT SIDEBAR ===================== */}
      <section id="latest-news" className="relative py-16 sm:py-24 scroll-mt-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

            <div className="lg:col-span-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-5 border-b border-[#D9CBC2]">
                <div>
                  <Eyebrow>News &amp; insights</Eyebrow>
                  <RevealText as="h2" className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                    parts={[{ t: 'Latest ' }, { t: 'news.', c: 'italic font-normal text-[#3C507D]' }]} />
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-xs text-[#3C507D] font-medium">
                    Showing {totalNews > 0 ? `${startIndex + 1}–${Math.min(startIndex + itemsPerPage, totalNews)}` : '0'} of {totalNews}
                  </span>
                  {totalPages > 1 && (
                    <div className="flex items-center gap-1.5">
                      <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} aria-label="Previous page"
                        className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"><ChevronLeft size={16} /></button>
                      <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} aria-label="Next page"
                        className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] disabled:opacity-35 disabled:pointer-events-none flex items-center justify-center transition-colors cursor-pointer"><ChevronRight size={16} /></button>
                    </div>
                  )}
                </div>
              </div>

              {loading ? (
                <div className="py-12 text-center rounded-3xl bg-[#ECE4D9]/70 border border-[#D9CBC2]"><LoadingSpinner message="Loading stories..." /></div>
              ) : filteredNews.length === 0 ? (
                <div className="py-16 text-center rounded-3xl border border-dashed border-[#3C507D]/40 p-8 space-y-3">
                  <FileText size={28} className="mx-auto text-[#3C507D]" />
                  <h3 className="font-serif text-3xl font-medium tracking-tight text-[#112250]">No stories found</h3>
                  <p className="text-sm text-[#3C507D] max-w-sm mx-auto">Clear your search or choose another category to see more stories.</p>
                  <button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }} className="px-6 py-3 rounded-full bg-[#112250] text-[#F5F0E9] text-sm font-semibold hover:bg-[#3C507D] transition-colors cursor-pointer">Reset filters</button>
                </div>
              ) : (
                <>
                  <div key={`${selectedCategory}-${currentPage}-${searchQuery}`} className="animate-ep-pop motion-reduce:animate-none space-y-5">
                    {paginatedNews.map((item, idx) => {
                      const badge = getTagBadge(item.tag, item.category);
                      const dp = parseDateParts(item.date);
                      const slug = item.slug || item.id;
                      const href = `/news/${encodeURIComponent(String(slug))}`;

                      return (
                        <Reveal key={item.id} variant="up" delay={(idx % 3) * 70}>
                          <article onMouseEnter={() => warmArticle(item)} onFocus={() => warmArticle(item)} onTouchStart={() => warmArticle(item)} onMouseMove={spot}
                            className={`${SPOT_CLS} group flex flex-col sm:flex-row gap-4 sm:gap-5 p-3.5 sm:p-4 rounded-3xl bg-[#ECE4D9]/65 hover:bg-[#112250] border border-[#D9CBC2]/70 hover:border-[#112250] hover:shadow-[0_24px_55px_rgba(17,34,80,0.2)] hover:-translate-y-1 transition-all duration-300`}>
                            <Link href={href} prefetch={true} aria-label={item.title} className="relative block w-full sm:w-[240px] h-[180px] sm:h-auto shrink-0 rounded-2xl overflow-hidden bg-[#D9CBC2]">
                              <img src={imgOf(item)} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = DEFAULT_CARD_IMAGE; }} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/35 via-transparent to-transparent" />
                              <div className="absolute left-3 top-3 w-14 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none">
                                <span className="font-serif block text-2xl">{dp.day}</span>
                                <span className="block text-[10px] font-semibold mt-1">{dp.month}</span>
                                <span className="block text-[9px] mt-0.5 opacity-70">{dp.year}</span>
                              </div>
                            </Link>

                            <div className="flex-1 min-w-0 flex flex-col py-1">
                              <div className="flex items-center justify-between gap-2 mb-2">
                                <span className={`inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold border transition-colors duration-300 group-hover:bg-[#E0C58F]/20 group-hover:text-[#E0C58F] group-hover:border-[#E0C58F]/50 ${badge.className}`}>{badge.label}</span>
                                <button type="button" onClick={() => setSelectedArticle(item)} aria-label={`Quick preview of ${item.title}`}
                                  className="px-3 py-1 rounded-full text-[11px] font-semibold text-[#3C507D] border border-[#D9CBC2] group-hover:text-[#D9CBC2] group-hover:border-[#F5F0E9]/25 hover:!bg-[#E0C58F] hover:!text-[#112250] hover:!border-[#E0C58F] transition-colors cursor-pointer">Quick view</button>
                              </div>
                              <Link href={href} prefetch={true}>
                                <h3 className="font-serif text-2xl sm:text-[1.65rem] font-medium tracking-tight leading-snug line-clamp-2 text-[#112250] transition-colors duration-300 group-hover:text-[#E0C58F]">{item.title}</h3>
                              </Link>
                              <p className="mt-1.5 text-sm text-[#3C507D] leading-relaxed line-clamp-2 transition-colors duration-300 group-hover:text-[#D9CBC2]">{item.desc}</p>
                              <div className="mt-auto pt-4 flex items-center text-xs">
                                <span className="flex items-center gap-1.5 text-[#3C507D] transition-colors duration-300 group-hover:text-[#D9CBC2]"><Calendar size={13} />{item.date}</span>
                              </div>
                            </div>
                          </article>
                        </Reveal>
                      );
                    })}
                  </div>

                  {totalPages > 1 && (
                    <nav aria-label="News pagination" className="mt-10 pt-6 border-t border-[#D9CBC2] flex flex-col sm:flex-row items-center justify-between gap-4">
                      <p className="text-xs text-[#3C507D] font-medium order-2 sm:order-1">
                        Showing <b className="text-[#112250]">{startIndex + 1}</b> to <b className="text-[#112250]">{Math.min(startIndex + itemsPerPage, totalNews)}</b> of <b className="text-[#112250]">{totalNews}</b> stories
                      </p>
                      <div className="flex items-center gap-1.5 order-1 sm:order-2">
                        <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#D9CBC2] text-xs font-medium hover:bg-[#112250] hover:text-[#F5F0E9] hover:border-[#112250] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"><ChevronLeft size={14} /><span className="hidden xs:inline">Previous</span></button>
                        {getPageNumbers().map((p, i) => p === '...' ? (
                          <span key={`e${i}`} className="w-9 h-9 flex items-center justify-center text-xs text-[#3C507D]">&hellip;</span>
                        ) : (
                          <button key={p} onClick={() => handlePageChange(p)} aria-current={p === currentPage ? 'page' : undefined}
                            className={`w-9 h-9 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${p === currentPage ? inputActive : inputIdle}`}>{p}</button>
                        ))}
                        <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages} className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-medium hover:bg-[#3C507D] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"><span className="hidden xs:inline">Next</span><ChevronRight size={14} /></button>
                      </div>
                    </nav>
                  )}
                </>
              )}
            </div>

            {/* Minimal Text-Only Sidebar with Per-Item Royal Blue Hover Sweep */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <Reveal variant="right">
                <div
                  onMouseMove={spot}
                  className={`${SPOT_CLS} rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] p-6 sm:p-7 shadow-[0_12px_36px_rgba(17,34,80,0.05)] hover:shadow-[0_22px_50px_rgba(17,34,80,0.1)] transition-all duration-500`}
                >
                  <Eyebrow>Topics</Eyebrow>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#112250] leading-tight pb-4 border-b border-[#D9CBC2]">
                    Key <span className="italic font-normal text-[#3C507D]">updates.</span>
                  </h3>

                  <ul className="mt-2 space-y-1">
                    {glanceStats.map((s) => {
                      const active = selectedCategory === s.category;
                      return (
                        <li key={s.label}>
                          <button
                            type="button"
                            onClick={() => { setSelectedCategory(s.category); document.getElementById('latest-news')?.scrollIntoView({ behavior: 'smooth' }); }}
                            aria-pressed={active}
                            className="group relative w-full overflow-hidden rounded-xl px-3.5 py-3 flex items-center justify-between text-left border-b border-[#D9CBC2]/60 last:border-b-0 transition-colors cursor-pointer"
                          >
                            <span
                              aria-hidden="true"
                              className={`absolute inset-y-0 left-0 bg-[#112250] transition-[width] duration-300 ease-out motion-reduce:transition-none ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
                            />
                            <span
                              className={`relative z-10 text-base font-medium tracking-tight transition-all duration-300 ${
                                active
                                  ? 'text-[#F5F0E9] translate-x-1'
                                  : 'text-[#3C507D] group-hover:text-[#F5F0E9] group-hover:translate-x-1.5'
                              }`}
                            >
                              {s.label}
                            </span>
                            <span
                              className={`relative z-10 font-serif text-xl font-medium tabular-nums transition-all duration-300 ${
                                active
                                  ? 'text-[#E0C58F] scale-110'
                                  : 'text-[#112250]/75 group-hover:text-[#E0C58F] group-hover:scale-110'
                              }`}
                            >
                              {s.count}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>

    
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ===================== 4. QUOTES ===================== */}
      <section id="inspiring-quotes" className="relative py-16 sm:py-24 bg-[#ECE4D9] scroll-mt-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div onMouseEnter={() => setQuotePaused(true)} onMouseLeave={() => setQuotePaused(false)}
              className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-7 sm:p-12 lg:p-16 shadow-[0_28px_60px_rgba(17,34,80,0.2)]">
              <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" />
              <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-7s] absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />
              <Quote size={200} strokeWidth={0.6} className="absolute -right-8 -bottom-10 text-[#E0C58F]/10 pointer-events-none" aria-hidden="true" />

              <div className="relative z-10">
                <Eyebrow light>Voices &amp; perspectives</Eyebrow>
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                  <div className="grid flex-1 max-w-3xl min-w-0" aria-live="polite">
                    {FAMOUS_QUOTES.map((q, idx) => {
                      const on = idx === quoteIndex;
                      return (
                        <figure key={`${idx}-${q.author}`} aria-hidden={!on}
                          className={`col-start-1 row-start-1 flex flex-col justify-between transition-all duration-700 ease-out ${on ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none select-none'}`}>
                          <span className="self-start px-3 py-0.5 rounded-full text-[11px] font-semibold bg-[#E0C58F]/20 text-[#E0C58F] border border-[#E0C58F]/50">{q.topic}</span>
                          <blockquote className="font-serif mt-5 text-2xl sm:text-3xl lg:text-4xl italic leading-[1.3] tracking-tight">&ldquo;{q.quote}&rdquo;</blockquote>
                          <figcaption className="mt-6 flex items-center gap-3">
                            <span className="w-8 h-[2px] bg-[#E0C58F] rounded-full shrink-0" />
                            <span>
                              <span className="block text-base font-semibold text-[#E0C58F] leading-tight">{q.author}</span>
                              <span className="block text-xs text-[#D9CBC2] mt-0.5">{q.role}</span>
                            </span>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>

                  <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 shrink-0">
                    <div className="flex items-center gap-2">
                      {[{ l: 'Previous quote', I: ChevronLeft, f: () => setQuoteIndex((p) => (p === 0 ? FAMOUS_QUOTES.length - 1 : p - 1)) }, { l: 'Next quote', I: ChevronRight, f: () => setQuoteIndex((p) => (p === FAMOUS_QUOTES.length - 1 ? 0 : p + 1)) }].map(({ l, I, f }) => (
                        <button key={l} type="button" onClick={f} aria-label={l} className="w-11 h-11 rounded-full border border-[#F5F0E9]/25 bg-[#F5F0E9]/10 hover:bg-[#E0C58F] hover:border-[#E0C58F] hover:text-[#112250] flex items-center justify-center transition-colors cursor-pointer active:scale-95"><I size={18} /></button>
                      ))}
                    </div>
                    <div className="flex items-center gap-1.5">
                      {FAMOUS_QUOTES.map((q, idx) => (
                        <button key={`${idx}-${q.author}`} type="button" onClick={() => setQuoteIndex(idx)} aria-label={`Show quote by ${q.author}`}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${quoteIndex === idx ? 'w-6 bg-[#E0C58F]' : 'w-2 bg-[#F5F0E9]/30 hover:bg-[#F5F0E9]/60'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== 5. QUICK VIEW MODAL ===================== */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/80 backdrop-blur-sm p-4" onClick={() => setSelectedArticle(null)} role="dialog" aria-modal="true" aria-label={selectedArticle.title}>
          <div className="animate-ep-sheet motion-reduce:animate-none relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelectedArticle(null)} aria-label="Close" className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#F5F0E9]/90 hover:bg-[#D9CBC2]/60 flex items-center justify-center transition-colors cursor-pointer"><X size={18} /></button>

            {imgOf(selectedArticle) && (
              <div className="w-full h-52 sm:h-64 rounded-2xl overflow-hidden mb-5 bg-[#D9CBC2]">
                <img src={imgOf(selectedArticle)} alt="" onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = DEFAULT_CARD_IMAGE; }} className="w-full h-full object-cover" />
              </div>
            )}
            <span className="inline-block px-3 py-0.5 rounded-full text-[11px] font-semibold bg-[#E0C58F]/40 text-[#112250] border border-[#E0C58F]/70 mb-3">
              {selectedArticle.tag || selectedArticle.category || 'News story'}
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight pr-8">{selectedArticle.title}</h3>
            <div className="mt-3 flex items-center gap-3 text-xs text-[#3C507D] pb-4 border-b border-[#D9CBC2]">
              <span className="flex items-center gap-1.5"><Calendar size={13} />{selectedArticle.date}</span>
              <span>&bull;</span>
              <span>{selectedArticle.readTime || '4 min read'}</span>
            </div>
            <div className="mt-4 space-y-4 text-sm text-[#3C507D] leading-relaxed">
              <p className="font-medium text-[#112250] text-base">{selectedArticle.desc}</p>
              <p>The Centre for Learning Engineering and Sustainability Education (LEnSE) at the University of Kerala continues to advance pedagogical strategies and sustainability-focused academic engagement across state and international corridors.</p>
              <p>Through collaborations with partner institutions, teacher training workshops and state-wide youth camps, LEnSE builds scalable learning platforms that prepare educators and students for an evolving technological horizon.</p>
            </div>
            <div className="mt-6 pt-5 border-t border-[#D9CBC2] flex items-center justify-between gap-3">
              <Link href={`/news/${encodeURIComponent(String(selectedArticle.slug || selectedArticle.id))}`} prefetch={true} onClick={() => setSelectedArticle(null)}
                className={`${SHINE_CLS} group inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold transition-colors`}>
                <span>Read full article</span>
                <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5"><ArrowRight size={15} /></span>
              </Link>
              <button onClick={copyLink} className="inline-flex items-center gap-1.5 text-sm text-[#3C507D] hover:text-[#112250] font-medium cursor-pointer" aria-live="polite">
                {copied ? <Check size={15} /> : <Share2 size={15} />}
                <span>{copied ? 'Link copied' : 'Share'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
