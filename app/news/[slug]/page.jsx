'use client';
import React, { use, useState, useEffect, useLayoutEffect } from 'react';
import Link from 'next/link';
import { getFromCache, setInCache, fetchWithCache } from '../../../lib/clientCache';
import { DEFAULT_NEWS } from '../../../lib/defaultData';
import LoadingSpinner from '../../../components/LoadingSpinner';
import {
  Calendar,
  User,
  Clock,
  Share2,
  ArrowRight,
  ArrowLeft,
  MapPin,
  Users,
  Building2,
  FlaskConical,
  Quote,
  GraduationCap,
  Sparkles,
  Lightbulb,
  HeartHandshake,
  Layers,
  CheckCircle2,
  Facebook,
  Twitter,
  Linkedin,
  Mail,
  FileText,
  Bookmark,
  BookOpen,
  Check,
  X,
  Copy,
  MessageCircle,
  Instagram
} from 'lucide-react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const DEFAULT_IMG = '/events/workshop.jpg';

const Em = ({ children }) => (
  <em className="font-serif italic font-normal text-[#3C507D]">{children}</em>
);

function calculateReadTime(newsItem, detailsObj) {
  if (!newsItem) return '1 min read';
  const d = detailsObj || newsItem.details || {};
  const chunks = [
    newsItem.title,
    newsItem.desc,
    d.aboutText,
    d.content,
    d.overview,
    d.about,
    d.quote?.text,
    ...(Array.isArray(d.keyTakeaways)
      ? d.keyTakeaways.map((t) => (typeof t === 'string' ? t : t?.text))
      : [])
  ];
  const words = chunks
    .filter(Boolean)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

function pickRelatedOrLatest(list, currentNews, currentSlug) {
  const combined = [...(Array.isArray(list) ? list : []), ...(Array.isArray(DEFAULT_NEWS) ? DEFAULT_NEWS : [])];
  const seen = new Set();
  const others = [];
  for (const item of combined) {
    if (!item) continue;
    const itemId = String(item.id || '');
    const itemSlug = String(item.slug || '');
    if (
      (currentSlug && (itemId === currentSlug || itemSlug === currentSlug)) ||
      (currentNews?.id && itemId === String(currentNews.id)) ||
      (currentNews?.slug && itemSlug === String(currentNews.slug))
    ) {
      continue;
    }
    const key = itemSlug || itemId || item.title;
    if (!key || seen.has(key)) continue;
    seen.add(key);
    others.push(item);
  }

  const curCat = String(currentNews?.category || currentNews?.tag || '').trim().toLowerCase();
  const relevant = curCat
    ? others.filter((item) => {
        const c = `${item.category || ''} ${item.tag || ''}`.toLowerCase();
        return c.includes(curCat) || curCat.includes(String(item.category || '').trim().toLowerCase());
      })
    : [];

  if (relevant.length >= 3) {
    return { items: relevant.slice(0, 3), isFallbackLatest: false };
  }

  const usedKeys = new Set(relevant.map((i) => i.slug || i.id || i.title));
  const rest = others.filter((i) => !usedKeys.has(i.slug || i.id || i.title));
  return {
    items: [...relevant, ...rest].slice(0, 3),
    isFallbackLatest: relevant.length === 0
  };
}

export default function NewsDetailPage({ params }) {
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : params;
  const rawSlug = String(resolvedParams?.slug || resolvedParams?.id || '1');
  const newsSlug = (() => {
    try {
      return decodeURIComponent(rawSlug);
    } catch {
      return rawSlug;
    }
  })();

  const [news, setNews] = useState(() => {
    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    if (specific && (specific.title || specific.id)) return specific;
    const cachedList = getFromCache('clese_news_cache');
    if (Array.isArray(cachedList)) {
      const match = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
      if (match) return match;
    }
    return null;
  });

  const [loading, setLoading] = useState(() => {
    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    if (specific && (specific.title || specific.id)) return false;
    const cachedList = getFromCache('clese_news_cache');
    if (Array.isArray(cachedList) && cachedList.some((item) => String(item.id) === newsSlug || item.slug === newsSlug)) return false;
    return true;
  });

  const [error, setError] = useState(null);
  const [relatedState, setRelatedState] = useState(() => {
    const cachedList = getFromCache('clese_news_cache');
    const cur = getFromCache(`clese_news_${newsSlug}_cache`);
    return pickRelatedOrLatest(cachedList, cur, newsSlug);
  });
  const [copied, setCopied] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [igCopied, setIgCopied] = useState(false);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;
    let hasCached = Boolean(news && (news.title || news.id));

    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    const cachedList = getFromCache('clese_news_cache');

    if (specific && (specific.title || specific.id)) {
      hasCached = true;
      setNews(specific);
      setLoading(false);
    } else if (Array.isArray(cachedList)) {
      const match = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
      if (match) {
        hasCached = true;
        setNews(match);
        setLoading(false);
      }
    }

    if (Array.isArray(cachedList)) {
      const matched = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
      setRelatedState(pickRelatedOrLatest(cachedList, specific || matched || news, newsSlug));
    }

    async function fetchArticleAndRelated() {
      let currentDoc = specific || news;
      try {
        if (!hasCached) setLoading(true);
        const res = await fetch(`/api/news/${encodeURIComponent(newsSlug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data && isMounted) {
            currentDoc = data;
            setNews(data);
            setInCache(`clese_news_${newsSlug}_cache`, data);
            setError(null);
          }
        } else if (isMounted && !hasCached) {
          setError('News article not found');
        }
      } catch (err) {
        console.warn('News article background fetch notice:', err?.message || err);
        if (isMounted && !hasCached) setError('Error connecting to database');
      } finally {
        if (isMounted) setLoading(false);
      }

      try {
        const allData = await fetchWithCache('/api/news', 'clese_news_cache');
        if (Array.isArray(allData) && isMounted) {
          setRelatedState(pickRelatedOrLatest(allData, currentDoc, newsSlug));
        }
      } catch (err) {
        console.warn('Could not fetch related news from database', err);
      }
    }

    fetchArticleAndRelated();
    return () => { isMounted = false; };
  }, [newsSlug]);

  const copyCurrentUrl = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: news?.title || 'LEnSE News',
          text: news?.desc || news?.title || '',
          url
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    setShareModalOpen(true);
  };

  const renderIcon = (name, size = 18, className = '') => {
    const map = {
      Users,
      MapPin,
      Building2,
      FlaskConical,
      Lightbulb,
      Layers,
      Sparkles,
      GraduationCap,
      HeartHandshake,
      CheckCircle2,
      BookOpen
    };
    const IconComponent = map[name] || Sparkles;
    return <IconComponent size={size} className={className} />;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center font-sans px-6">
        <LoadingSpinner message="Loading News Story..." />
      </div>
    );
  }

  if (error || !news) {
    return (
      <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center p-4 font-sans">
        <div className="text-center space-y-5 max-w-md bg-[#ECE4D9]/80 p-8 sm:p-10 rounded-[2rem] border border-[#D9CBC2] shadow-[0_20px_50px_rgba(17,34,80,0.08)]">
          <div className="w-14 h-14 rounded-2xl bg-[#112250] flex items-center justify-center mx-auto text-[#E0C58F]">
            <FileText size={26} />
          </div>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-[#112250]">Article Not Found</h2>
          <p className="text-sm text-[#3C507D]">The requested news story could not be found or may have been moved.</p>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to All News</span>
          </Link>
        </div>
      </div>
    );
  }

  const coverImage = news.imageUrl || news.image_url || news.image || news.img || DEFAULT_IMG;
  const details = news.details || {};
  const stats = Array.isArray(details.stats) ? details.stats : [];
  const quote = details.quote || null;
  const gallery = Array.isArray(details.gallery) ? details.gallery : [];
  const keyTakeaways = Array.isArray(details.keyTakeaways) ? details.keyTakeaways : [];
  const computedReadTime = calculateReadTime(news, details);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <div className="min-h-screen bg-[#F5F0E9] text-[#112250] font-sans pb-24 selection:bg-[#E0C58F]/60">

      {/* ===================== 1. EDITORIAL HERO ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] overflow-hidden pt-24 sm:pt-28 pb-14 sm:pb-16">
        <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#3C507D]/40 blur-3xl pointer-events-none" />
        <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-8s] absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb & Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#D9CBC2]">
              <Link href="/" className="hover:text-[#E0C58F] transition-colors">Home</Link>
              <span className="text-[#E0C58F]/60">&gt;</span>
              <Link href="/news" className="hover:text-[#E0C58F] transition-colors">News</Link>
              <span className="text-[#E0C58F]/60">&gt;</span>
              <span className="text-[#E0C58F] font-semibold line-clamp-1 max-w-[200px] sm:max-w-md">
                {news.title}
              </span>
            </div>

            <Link
              href="/news"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5F0E9]/25 hover:border-[#E0C58F] text-xs font-medium text-[#F5F0E9] hover:text-[#E0C58F] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>All News</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F0E9]/10 border border-[#E0C58F]/40 text-[#E0C58F] text-[11px] font-semibold uppercase tracking-[0.18em]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                <span>{news.tag || news.category || 'LEnSE News & Updates'}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] tracking-tight font-medium text-[#F5F0E9]">
                {news.title}
              </h1>

              {news.desc && (
                <p className="text-[#D9CBC2] text-sm sm:text-base leading-[1.75] max-w-2xl">
                  {news.desc}
                </p>
              )}

              {/* Meta Bar */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-4 border-t border-[#F5F0E9]/15 text-xs text-[#D9CBC2]">
                {news.date && (
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-[#E0C58F]" />
                    <span className="font-semibold text-[#F5F0E9]">{news.date}</span>
                  </div>
                )}
                {news.author && (
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-[#E0C58F]" />
                    <span>{news.author}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#E0C58F]" />
                  <span>{computedReadTime}</span>
                </div>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E0C58F]/15 hover:bg-[#E0C58F] text-[#E0C58F] hover:text-[#112250] font-semibold transition-colors cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Right Framed Cover Photo */}
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute -inset-2 rounded-[1.75rem] border border-[#E0C58F]/40 pointer-events-none" />
                <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-[1.5rem] overflow-hidden bg-[#3C507D]/30 border border-[#F5F0E9]/15 shadow-[0_24px_56px_rgba(0,0,0,0.38)]">
                  <img
                    src={coverImage}
                    alt={news.title || 'News Story'}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = DEFAULT_IMG;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/45 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 2. SNAPSHOT STRIP ===================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="rounded-2xl sm:rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-2 sm:p-2.5 shadow-[0_14px_38px_rgba(17,34,80,0.08)]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/70">
            {[
              { label: 'Published Date', val: news.date || 'Recent Update', icon: Calendar },
              { label: 'Category', val: news.category || news.tag || 'STEM & Research', icon: GraduationCap },
              { label: 'Editorial Desk', val: news.author || 'LEnSE Communications', icon: Bookmark },
              { label: 'Reading Time', val: computedReadTime, icon: Clock }
            ].map((item, i) => (
              <div key={i} className="p-3 sm:p-3.5 flex items-center gap-3.5 hover:bg-[#ECE4D9]/50 rounded-xl sm:rounded-2xl transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#ECE4D9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
                  <item.icon size={17} strokeWidth={1.7} />
                </div>
                <div className="min-w-0">
                  <span className="text-[10.5px] uppercase tracking-wider text-[#3C507D] font-semibold block">
                    {item.label}
                  </span>
                  <h4 className="text-[13px] font-bold text-[#112250] leading-tight truncate mt-0.5">
                    {item.val}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== 3. MAIN CONTENT GRID ===================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-10">

            {/* Story Overview */}
            <section className="rounded-[2rem] bg-[#ECE4D9]/55 border border-[#D9CBC2] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-px bg-[#E0C58F]" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Article Overview</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
                The Full <Em>Story.</Em>
              </h2>
              <div className="space-y-4 text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line">
                <p>
                  {details.aboutText || details.content || details.overview || news.desc || 'No detailed story text provided.'}
                </p>
              </div>
            </section>

            {/* About the Initiative (if present) */}
            {details.about && (
              <section className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-px bg-[#E0C58F]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Background &amp; Vision</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
                  About the <Em>Initiative.</Em>
                </h2>
                <p className="text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line">
                  {details.about}
                </p>

                {stats.length > 0 && (
                  <div className="rounded-[2rem] bg-[#ECE4D9]/75 border border-[#D9CBC2] p-6 sm:p-8 mt-4">
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold text-[#112250] uppercase tracking-widest">
                        Key Impact Highlights
                      </span>
                      <span className="w-8 h-8 rounded-full bg-[#112250] flex items-center justify-center text-[#E0C58F]">
                        <Sparkles size={14} />
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:divide-x divide-[#D9CBC2]">
                      {stats.map((stat, idx) => (
                        <div key={idx} className="flex flex-col items-center text-center px-2">
                          <div className="w-11 h-11 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-3">
                            {renderIcon(stat.icon, 19)}
                          </div>
                          <span className="font-serif text-3xl sm:text-4xl font-medium text-[#112250] leading-none">
                            {stat.count}
                          </span>
                          <span className="text-xs text-[#3C507D] font-medium leading-tight mt-1.5">
                            {stat.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Quote / Perspectives */}
            {quote && quote.text && (
              <section className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-px bg-[#E0C58F]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Perspectives</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
                  Voices &amp; <Em>Acknowledgements.</Em>
                </h2>

                <div className="rounded-[2rem] bg-[#112250] text-[#F5F0E9] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-[0_20px_48px_rgba(17,34,80,0.16)]">
                  <div className="space-y-4 flex-1">
                    <Quote size={30} className="text-[#E0C58F] rotate-180 opacity-80" />
                    <blockquote className="font-serif text-lg sm:text-xl italic text-[#F5F0E9] leading-relaxed font-normal">
                      &ldquo;{quote.text}&rdquo;
                    </blockquote>
                    <div className="pt-1">
                      {quote.author && <p className="text-xs font-bold text-[#E0C58F]">— {quote.author}</p>}
                      {quote.role && <p className="text-[11px] text-[#D9CBC2]">{quote.role}</p>}
                    </div>
                  </div>

                  {quote.image && (
                    <div className="w-full md:w-44 h-36 rounded-2xl overflow-hidden shrink-0 border border-[#E0C58F]/35">
                      <img
                        src={quote.image}
                        alt={quote.author || 'Quote'}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = DEFAULT_IMG;
                        }}
                      />
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Gallery */}
            {gallery.length > 0 && (
              <section className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-px bg-[#E0C58F]" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Visual Highlights</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
                  Event <Em>Gallery.</Em>
                </h2>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {gallery.map((item, idx) => (
                    <div key={idx} className="h-28 sm:h-32 rounded-2xl overflow-hidden bg-[#ECE4D9] border border-[#D9CBC2] hover:border-[#112250] group transition-all duration-300 hover:-translate-y-1">
                      <img
                        src={item.img || item}
                        alt={item.alt || 'Gallery'}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = DEFAULT_IMG;
                        }}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

          </div>

          {/* Right Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Story Details */}
            <div className="rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] p-6 sm:p-7 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
                <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
                  Story Details
                </h3>
                <span className="w-2 h-2 rounded-full bg-[#E0C58F]" />
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Category', value: news.category || news.tag || 'News', icon: GraduationCap },
                  { label: 'Date', value: news.date || 'Recent', icon: Calendar },
                  { label: 'Author', value: news.author || 'LEnSE Communications', icon: User },
                  { label: 'Read Time', value: computedReadTime, icon: Clock }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
                      <item.icon size={16} strokeWidth={1.6} />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#3C507D] font-medium">{item.label}</span>
                      <span className="block text-[13px] font-bold text-[#112250] leading-snug">{item.value}</span>
                    </div>
                  </div>
                ))}

              </div>
            </div>

            {/* Key Takeaways */}
            {keyTakeaways.length > 0 && (
              <div className="rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
                    Key Takeaways
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-[#E0C58F]" />
                </div>

                <div className="space-y-3.5">
                  {keyTakeaways.map((text, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-7 h-7 rounded-lg bg-[#112250] flex items-center justify-center text-[#E0C58F] shrink-0 mt-0.5">
                        <CheckCircle2 size={14} />
                      </div>
                      <p className="text-[13px] text-[#3C507D] leading-snug font-medium pt-0.5">
                        {typeof text === 'string' ? text : text.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Related News (falls back to Latest 3 News when no category match exists) */}
            {relatedState.items.length > 0 && (
              <div className="rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
                    {relatedState.isFallbackLatest ? 'Latest News' : 'Related News'}
                  </h3>
                  <span className="w-2 h-2 rounded-full bg-[#E0C58F]" />
                </div>

                <div className="space-y-3">
                  {relatedState.items.map((article, idx) => {
                    const relImg = article.imageUrl || article.image_url || article.image || article.img || DEFAULT_IMG;
                    const relSlug = encodeURIComponent(String(article.slug || article.id));
                    return (
                      <Link
                        key={idx}
                        href={`/news/${relSlug}`}
                        className="flex items-center gap-3 group/art hover:bg-[#F5F0E9] p-2 rounded-2xl transition-colors"
                      >
                        <div className="w-14 h-12 rounded-xl overflow-hidden bg-[#D9CBC2]/45 shrink-0 border border-[#D9CBC2]">
                          <img
                            src={relImg}
                            alt={article.title}
                            className="w-full h-full object-cover group-hover/art:scale-105 transition-transform duration-500"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = DEFAULT_IMG;
                            }}
                          />
                        </div>
                        <div className="space-y-0.5 flex-1 min-w-0">
                          <h4 className="text-[13px] font-bold text-[#112250] leading-tight group-hover/art:text-[#3C507D] transition-colors line-clamp-2">
                            {article.title}
                          </h4>
                          <span className="text-[11px] text-[#3C507D] font-medium block">
                            {article.date}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-[#D9CBC2]">
                  <Link
                    href="/news"
                    className="w-full text-xs font-bold text-[#112250] hover:text-[#3C507D] flex items-center justify-center gap-2 transition-colors py-1 group"
                  >
                    <span>View All News &amp; Updates</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* ===================== 4. SHARE STORY POPUP MODAL ===================== */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#112250]/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
          onClick={() => setShareModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Share this story"
        >
          <div
            className="animate-ep-sheet motion-reduce:animate-none bg-[#F5F0E9] w-full sm:max-w-md rounded-t-[2rem] sm:rounded-[2rem] border border-[#D9CBC2] shadow-2xl p-6 sm:p-7 space-y-5 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#D9CBC2]">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C507D] block">
                  Share Story
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#112250] leading-tight mt-0.5 line-clamp-1">
                  {news.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                aria-label="Close share modal"
                className="w-9 h-9 rounded-full bg-[#ECE4D9] hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* App Grid */}
            <div className="grid grid-cols-3 gap-3">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${news.title || 'LEnSE News'}\n\n${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <MessageCircle size={18} />
                </span>
                <span className="text-xs font-semibold">WhatsApp</span>
              </a>

              <a
                href={`mailto:?subject=${encodeURIComponent(news.title || 'LEnSE News')}&body=${encodeURIComponent(`${news.desc || ''}\n\nRead full story:\n${shareUrl}`)}`}
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <Mail size={18} />
                </span>
                <span className="text-xs font-semibold">Email</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  copyCurrentUrl();
                  setIgCopied(true);
                  setTimeout(() => setIgCopied(false), 3500);
                  window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
                }}
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group cursor-pointer"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <Instagram size={18} />
                </span>
                <span className="text-xs font-semibold">Instagram</span>
              </button>

              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(news.title || '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <Twitter size={18} />
                </span>
                <span className="text-xs font-semibold">X / Twitter</span>
              </a>

              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <Linkedin size={18} />
                </span>
                <span className="text-xs font-semibold">LinkedIn</span>
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] transition-colors group"
              >
                <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                  <Facebook size={18} />
                </span>
                <span className="text-xs font-semibold">Facebook</span>
              </a>
            </div>

            {igCopied && (
              <p className="text-xs text-[#112250] bg-[#E0C58F]/35 border border-[#E0C58F] rounded-xl px-3.5 py-2 font-medium">
                Link copied! Paste it into your Instagram Story link or DM.
              </p>
            )}

            {/* Clickable Link + Copy Bar */}
            <div className="flex items-center gap-2 p-2 rounded-full bg-[#ECE4D9]/80 border border-[#D9CBC2]">
              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0 pl-3 text-xs font-medium text-[#112250] hover:text-[#3C507D] underline underline-offset-2 decoration-[#E0C58F] truncate"
              >
                {shareUrl}
              </a>
              <button
                type="button"
                onClick={copyCurrentUrl}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-colors shrink-0 cursor-pointer"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy Link'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
