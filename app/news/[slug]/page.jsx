// 'use client';
// import React, { use, useState, useEffect, useLayoutEffect, useRef } from 'react';
// import Link from 'next/link';
// import { getFromCache, setInCache, fetchWithCache } from '../../../lib/clientCache';
// import { DEFAULT_NEWS } from '../../../lib/defaultData';
// import LoadingSpinner from '../../../components/LoadingSpinner';
// import {
//   Calendar,
//   User,
//   Clock,
//   Share2,
//   ArrowRight,
//   ArrowLeft,
//   ArrowUpRight,
//   Home,
//   MapPin,
//   Users,
//   Building2,
//   FlaskConical,
//   Quote,
//   GraduationCap,
//   Sparkles,
//   Lightbulb,
//   HeartHandshake,
//   Layers,
//   CheckCircle2,
//   Facebook,
//   Twitter,
//   Linkedin,
//   Mail,
//   FileText,
//   Bookmark,
//   BookOpen,
//   Check,
//   X,
//   Copy,
//   MessageCircle,
//   Instagram
// } from 'lucide-react';

// const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
// const TW_SHINE =
//   "relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:bg-[linear-gradient(110deg,transparent_32%,rgba(255,255,255,.5)_50%,transparent_68%)] after:-translate-x-[130%] hover:after:translate-x-[130%] after:transition-transform after:duration-[900ms] after:ease-linear motion-reduce:after:hidden";
// const TW_SPOT =
//   "relative after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:rounded-[inherit] after:bg-[radial-gradient(320px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.34),transparent_62%)] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300";
// const DEFAULT_IMG = '/events/workshop.jpg';

// const spot = (e) => {
//   const r = e.currentTarget.getBoundingClientRect();
//   e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
//   e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
// };

// const Em = ({ children }) => (
//   <em className="font-serif italic font-normal text-[#3C507D]">{children}</em>
// );

// function useInView(threshold = 0.15) {
//   const ref = useRef(null);
//   const [shown, setShown] = useState(false);
//   useEffect(() => {
//     const el = ref.current;
//     if (!el) return;
//     const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
//     if (reduce || typeof IntersectionObserver === 'undefined') {
//       setShown(true);
//       return;
//     }
//     if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
//       setShown(true);
//       return;
//     }
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShown(true);
//           io.disconnect();
//         }
//       },
//       { threshold, rootMargin: '0px 0px -6% 0px' }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, [threshold]);
//   return [ref, shown];
// }

// function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '' }) {
//   const [ref, shown] = useInView(0.12);
//   const hidden = {
//     up: 'translate3d(0,28px,0)',
//     left: 'translate3d(-32px,0,0)',
//     right: 'translate3d(32px,0,0)',
//     scale: 'scale(.95)',
//     fade: 'none'
//   }[variant];
//   return (
//     <Tag
//       ref={ref}
//       className={className}
//       style={{
//         opacity: shown ? 1 : 0,
//         transform: shown ? 'none' : hidden,
//         transition: 'opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)',
//         transitionDelay: `${delay}ms`
//       }}
//     >
//       {children}
//     </Tag>
//   );
// }

// function Eyebrow({ children, light = false }) {
//   const [ref, shown] = useInView(0.4);
//   return (
//     <div ref={ref} className="flex items-center gap-3 mb-3">
//       <span
//         className="h-px bg-[#E0C58F] block"
//         style={{ width: shown ? 32 : 0, transition: 'width .9s cubic-bezier(.22,1,.36,1)' }}
//       />
//       <span
//         className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}
//         style={{
//           opacity: shown ? 1 : 0,
//           transform: shown ? 'none' : 'translateX(-10px)',
//           transition: 'opacity .7s ease .2s, transform .7s cubic-bezier(.22,1,.36,1) .2s'
//         }}
//       >
//         {children}
//       </span>
//     </div>
//   );
// }

// function calculateReadTime(newsItem, detailsObj) {
//   if (!newsItem) return '1 min read';
//   const d = detailsObj || newsItem.details || {};
//   const chunks = [
//     newsItem.title,
//     newsItem.desc,
//     d.aboutText,
//     d.content,
//     d.overview,
//     d.about,
//     d.quote?.text,
//     ...(Array.isArray(d.keyTakeaways)
//       ? d.keyTakeaways.map((t) => (typeof t === 'string' ? t : t?.text))
//       : [])
//   ];
//   const words = chunks
//     .filter(Boolean)
//     .join(' ')
//     .trim()
//     .split(/\s+/)
//     .filter(Boolean).length;
//   const mins = Math.max(1, Math.ceil(words / 200));
//   return `${mins} min read`;
// }

// function pickRelatedOrLatest(list, currentNews, currentSlug) {
//   const combined = [...(Array.isArray(list) ? list : []), ...(Array.isArray(DEFAULT_NEWS) ? DEFAULT_NEWS : [])];
//   const seen = new Set();
//   const others = [];
//   for (const item of combined) {
//     if (!item) continue;
//     const itemId = String(item.id || '');
//     const itemSlug = String(item.slug || '');
//     if (
//       (currentSlug && (itemId === currentSlug || itemSlug === currentSlug)) ||
//       (currentNews?.id && itemId === String(currentNews.id)) ||
//       (currentNews?.slug && itemSlug === String(currentNews.slug))
//     ) {
//       continue;
//     }
//     const key = itemSlug || itemId || item.title;
//     if (!key || seen.has(key)) continue;
//     seen.add(key);
//     others.push(item);
//   }

//   const curCat = String(currentNews?.category || currentNews?.tag || '').trim().toLowerCase();
//   const relevant = curCat
//     ? others.filter((item) => {
//         const c = `${item.category || ''} ${item.tag || ''}`.toLowerCase();
//         return c.includes(curCat) || curCat.includes(String(item.category || '').trim().toLowerCase());
//       })
//     : [];

//   if (relevant.length >= 3) {
//     return { items: relevant.slice(0, 3), isFallbackLatest: false };
//   }

//   const usedKeys = new Set(relevant.map((i) => i.slug || i.id || i.title));
//   const rest = others.filter((i) => !usedKeys.has(i.slug || i.id || i.title));
//   return {
//     items: [...relevant, ...rest].slice(0, 3),
//     isFallbackLatest: relevant.length === 0
//   };
// }

// export default function NewsDetailPage({ params }) {
//   const resolvedParams = params && typeof params.then === 'function' ? use(params) : params;
//   const rawSlug = String(resolvedParams?.slug || resolvedParams?.id || '1');
//   const newsSlug = (() => {
//     try {
//       return decodeURIComponent(rawSlug);
//     } catch {
//       return rawSlug;
//     }
//   })();

//   const [news, setNews] = useState(() => {
//     const specific = getFromCache(`clese_news_${newsSlug}_cache`);
//     if (specific && (specific.title || specific.id)) return specific;
//     const cachedList = getFromCache('clese_news_cache');
//     if (Array.isArray(cachedList)) {
//       const match = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
//       if (match) return match;
//     }
//     return null;
//   });

//   const [loading, setLoading] = useState(() => {
//     const specific = getFromCache(`clese_news_${newsSlug}_cache`);
//     if (specific && (specific.title || specific.id)) return false;
//     const cachedList = getFromCache('clese_news_cache');
//     if (Array.isArray(cachedList) && cachedList.some((item) => String(item.id) === newsSlug || item.slug === newsSlug)) return false;
//     return true;
//   });

//   const [error, setError] = useState(null);
//   const [relatedState, setRelatedState] = useState(() => {
//     const cachedList = getFromCache('clese_news_cache');
//     const cur = getFromCache(`clese_news_${newsSlug}_cache`);
//     return pickRelatedOrLatest(cachedList, cur, newsSlug);
//   });
//   const [copied, setCopied] = useState(false);
//   const [shareModalOpen, setShareModalOpen] = useState(false);
//   const [igCopied, setIgCopied] = useState(false);
//   const [progress, setProgress] = useState(0);

//   useEffect(() => {
//     let raf = 0;
//     const onScroll = () => {
//       if (raf) return;
//       raf = requestAnimationFrame(() => {
//         raf = 0;
//         const h = document.documentElement;
//         const max = h.scrollHeight - h.clientHeight;
//         setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
//       });
//     };
//     onScroll();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     return () => {
//       if (raf) cancelAnimationFrame(raf);
//       window.removeEventListener('scroll', onScroll);
//     };
//   }, []);

//   useIsomorphicLayoutEffect(() => {
//     let isMounted = true;
//     let hasCached = Boolean(news && (news.title || news.id));

//     const specific = getFromCache(`clese_news_${newsSlug}_cache`);
//     const cachedList = getFromCache('clese_news_cache');

//     if (specific && (specific.title || specific.id)) {
//       hasCached = true;
//       setNews(specific);
//       setLoading(false);
//     } else if (Array.isArray(cachedList)) {
//       const match = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
//       if (match) {
//         hasCached = true;
//         setNews(match);
//         setLoading(false);
//       }
//     }

//     if (Array.isArray(cachedList)) {
//       const matched = cachedList.find((item) => String(item.id) === newsSlug || item.slug === newsSlug);
//       setRelatedState(pickRelatedOrLatest(cachedList, specific || matched || news, newsSlug));
//     }

//     async function fetchArticleAndRelated() {
//       let currentDoc = specific || news;
//       try {
//         if (!hasCached) setLoading(true);
//         const res = await fetch(`/api/news/${encodeURIComponent(newsSlug)}`);
//         if (res.ok) {
//           const data = await res.json();
//           if (data && isMounted) {
//             currentDoc = data;
//             setNews(data);
//             setInCache(`clese_news_${newsSlug}_cache`, data);
//             setError(null);
//           }
//         } else if (isMounted && !hasCached) {
//           setError('News article not found');
//         }
//       } catch (err) {
//         console.warn('News article background fetch notice:', err?.message || err);
//         if (isMounted && !hasCached) setError('Error connecting to database');
//       } finally {
//         if (isMounted) setLoading(false);
//       }

//       try {
//         const allData = await fetchWithCache('/api/news', 'clese_news_cache');
//         if (Array.isArray(allData) && isMounted) {
//           setRelatedState(pickRelatedOrLatest(allData, currentDoc, newsSlug));
//         }
//       } catch (err) {
//         console.warn('Could not fetch related news from database', err);
//       }
//     }

//     fetchArticleAndRelated();
//     return () => { isMounted = false; };
//   }, [newsSlug]);

//   const copyCurrentUrl = () => {
//     if (typeof window !== 'undefined' && navigator.clipboard) {
//       navigator.clipboard.writeText(window.location.href);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2500);
//     }
//   };

//   const handleShare = async () => {
//     if (typeof window === 'undefined') return;
//     const url = window.location.href;
//     if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
//       try {
//         await navigator.share({
//           title: news?.title || 'LEnSE News',
//           text: news?.desc || news?.title || '',
//           url
//         });
//         return;
//       } catch (err) {
//         if (err?.name === 'AbortError') return;
//       }
//     }
//     setShareModalOpen(true);
//   };

//   const renderIcon = (name, size = 18, className = '') => {
//     const map = {
//       Users,
//       MapPin,
//       Building2,
//       FlaskConical,
//       Lightbulb,
//       Layers,
//       Sparkles,
//       GraduationCap,
//       HeartHandshake,
//       CheckCircle2,
//       BookOpen
//     };
//     const IconComponent = map[name] || Sparkles;
//     return <IconComponent size={size} className={className} />;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center font-sans px-6">
//         <LoadingSpinner message="Loading News Story..." />
//       </div>
//     );
//   }

//   if (error || !news) {
//     return (
//       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center p-4 font-sans">
//         <div className="text-center space-y-5 max-w-md bg-[#ECE4D9]/80 p-8 sm:p-10 rounded-[2rem] border border-[#D9CBC2] shadow-[0_20px_50px_rgba(17,34,80,0.08)]">
//           <div className="w-14 h-14 rounded-2xl bg-[#112250] flex items-center justify-center mx-auto text-[#E0C58F]">
//             <FileText size={26} />
//           </div>
//           <h2 className="font-serif text-3xl font-medium tracking-tight text-[#112250]">Article Not Found</h2>
//           <p className="text-sm text-[#3C507D]">The requested news story could not be found or may have been moved.</p>
//           <Link
//             href="/news"
//             className={`${TW_SHINE} group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(17,34,80,0.18)]`}
//           >
//             <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
//             <span>Back to All News</span>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const coverImage = news.imageUrl || news.image_url || news.image || news.img || DEFAULT_IMG;
//   const details = news.details || {};
//   const stats = Array.isArray(details.stats) ? details.stats : [];
//   const quote = details.quote || null;
//   const gallery = Array.isArray(details.gallery) ? details.gallery : [];
//   const keyTakeaways = Array.isArray(details.keyTakeaways) ? details.keyTakeaways : [];
//   const computedReadTime = calculateReadTime(news, details);
//   const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

//   let mainTitle = news.title || '';
//   let highlightTitle = '';
//   const titleWords = mainTitle.trim().split(/\s+/).filter(Boolean);
//   if (titleWords.length >= 4) {
//     mainTitle = titleWords.slice(0, -2).join(' ');
//     highlightTitle = titleWords.slice(-2).join(' ');
//   } else if (titleWords.length >= 2) {
//     mainTitle = titleWords.slice(0, -1).join(' ');
//     highlightTitle = titleWords.slice(-1).join(' ');
//   }

//   return (
//     <div className="min-h-screen bg-[#F5F0E9] text-[#112250] font-sans pb-16 selection:bg-[#E0C58F]/60">

//       {/* Reading progress */}
//       <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
//         <div className="h-full bg-[#E0C58F] origin-left" style={{ transform: `scaleX(${progress})` }} />
//       </div>

//       {/* ===================== 1. EDITORIAL HERO (LIGHT THEME) ===================== */}
//       <section className="relative bg-gradient-to-b from-[#ECE4D9]/90 via-[#F5F0E9] to-[#F5F0E9] text-[#112250] overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-[#D9CBC2]">
//         <img
//           src={coverImage}
//           alt=""
//           aria-hidden="true"
//           onError={(e) => { e.currentTarget.style.display = 'none'; }}
//           className="absolute inset-0 w-full h-full object-cover opacity-[0.06] scale-110 blur-3xl pointer-events-none select-none"
//         />
//         <div className="absolute inset-0 bg-gradient-to-b from-[#ECE4D9]/70 via-[#F5F0E9]/85 to-[#F5F0E9] pointer-events-none" />
//         <div
//           className="absolute inset-0 pointer-events-none opacity-75"
//           style={{
//             backgroundImage:
//               'linear-gradient(to right, rgba(17,34,80,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,34,80,0.035) 1px, transparent 1px)',
//             backgroundSize: '64px 64px'
//           }}
//         />
//         <div className="animate-ep-drift motion-reduce:animate-none absolute -top-36 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
//         <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-8s] absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" />

//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           {/* Breadcrumb & Back Link */}
//           <div className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center justify-between gap-3 mb-7">
//             <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
//               <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#112250] transition-colors">
//                 <Home size={13} />
//                 <span>Home</span>
//               </Link>
//               <span className="text-[#3C507D]/45">/</span>
//               <Link href="/news" className="hover:text-[#112250] transition-colors">News</Link>
//               <span className="text-[#3C507D]/45">/</span>
//               <span className="text-[#112250] font-semibold line-clamp-1 max-w-[200px] sm:max-w-md">
//                 {news.title}
//               </span>
//             </div>

//             <Link
//               href="/news"
//               className={`${TW_SHINE} group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F0E9]/85 border border-[#D9CBC2] hover:border-[#112250] hover:bg-[#112250] text-xs font-semibold text-[#112250] hover:text-[#E0C58F] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,34,80,0.12)]`}
//             >
//               <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" />
//               <span>All News</span>
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
//             {/* Left Copy */}
//             <div className="lg:col-span-7 space-y-5">
//               <div className="animate-ep-rise motion-reduce:animate-none inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 border border-[#E0C58F] text-[#112250] text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300" style={{ animationDelay: '.08s' }}>
//                 <span className="relative flex w-2 h-2">
//                   <span className="animate-ep-ping motion-reduce:animate-none absolute inset-0 rounded-full bg-[#112250]" />
//                   <span className="relative w-2 h-2 rounded-full bg-[#112250]" />
//                 </span>
//                 <span>{news.tag || news.category || 'LEnSE News & Updates'}</span>
//               </div>

//               <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] leading-[1.04] tracking-tight font-medium text-[#112250]">
//                 <span className="block overflow-hidden pb-[0.06em]">
//                   <span className="animate-ep-line motion-reduce:animate-none block" style={{ animationDelay: '.16s' }}>{mainTitle}</span>
//                 </span>
//                 {highlightTitle && (
//                   <span className="relative inline-block mt-0.5">
//                     <span className="block overflow-hidden pb-[0.14em] pr-2">
//                       <span className="animate-ep-line motion-reduce:animate-none block italic font-normal" style={{ animationDelay: '.32s' }}>
//                         <span className="bg-[linear-gradient(100deg,#112250_0%,#3C507D_45%,#112250_100%)] [background-size:250%_100%] bg-clip-text text-transparent animate-ep-shim motion-reduce:animate-none">
//                           {highlightTitle}
//                         </span>
//                       </span>
//                     </span>
//                     <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-3.5 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
//                       <path className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-ep-draw motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
//                     </svg>
//                   </span>
//                 )}
//               </h1>

//               {news.desc && (
//                 <p className="animate-ep-rise motion-reduce:animate-none text-[#3C507D] text-sm sm:text-base leading-[1.78] max-w-2xl" style={{ animationDelay: '.45s' }}>
//                   {news.desc}
//                 </p>
//               )}

//               {/* Meta Bar */}
//               <div className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-4 border-t border-[#D9CBC2] text-xs text-[#3C507D]" style={{ animationDelay: '.58s' }}>
//                 {news.date && (
//                   <div className="group/meta flex items-center gap-2 px-3 py-1.5 -mx-2 rounded-full hover:bg-[#ECE4D9] transition-all duration-300">
//                     <Calendar size={14} className="text-[#3C507D] group-hover/meta:text-[#112250] transition-all duration-300 group-hover/meta:scale-110 group-hover/meta:-rotate-6" />
//                     <span className="font-semibold text-[#112250]">{news.date}</span>
//                   </div>
//                 )}
//                 {news.author && (
//                   <div className="group/meta flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#ECE4D9] transition-all duration-300">
//                     <User size={14} className="text-[#3C507D] group-hover/meta:text-[#112250] transition-all duration-300 group-hover/meta:scale-110 group-hover/meta:-rotate-6" />
//                     <span className="group-hover/meta:text-[#112250] font-medium transition-colors duration-300">{news.author}</span>
//                   </div>
//                 )}
//                 <div className="group/meta flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#ECE4D9] transition-all duration-300">
//                   <Clock size={14} className="text-[#3C507D] group-hover/meta:text-[#112250] transition-all duration-300 group-hover/meta:scale-110 group-hover/meta:-rotate-6" />
//                   <span className="group-hover/meta:text-[#112250] font-medium transition-colors duration-300">{computedReadTime}</span>
//                 </div>
//                 <button
//                   type="button"
//                   onClick={handleShare}
//                   className={`${TW_SHINE} group/share inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,34,80,0.22)] cursor-pointer`}
//                 >
//                   <Share2 size={13} className="transition-transform duration-300 group-hover/share:-rotate-12 group-hover/share:scale-110" />
//                   <span>Share</span>
//                 </button>
//               </div>
//             </div>

//             {/* Right Framed Cover Photo (Light Editorial Showcase) */}
//             <div className="lg:col-span-5 animate-ep-arch motion-reduce:animate-none relative">
//               <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_center,rgba(224,197,143,0.34),transparent_68%)] pointer-events-none" />
//               <div
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} group relative rounded-[2.25rem] p-2.5 sm:p-3 bg-[#ECE4D9]/85 hover:bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250]/45 shadow-[0_24px_60px_rgba(17,34,80,0.12)] hover:shadow-[0_32px_72px_rgba(17,34,80,0.18)] transition-all duration-500 hover:-translate-y-1.5`}
//               >
//                 <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-[1.6rem] overflow-hidden bg-[#D9CBC2]/40 border border-[#D9CBC2]/70">
//                   <img
//                     src={coverImage}
//                     alt={news.title || 'News Story'}
//                     className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = DEFAULT_IMG;
//                     }}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/40 via-transparent to-transparent pointer-events-none" />
//                   <span className="inline-flex items-center gap-1.5 absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#F5F0E9]/90 backdrop-blur-md border border-[#D9CBC2] text-[11px] font-semibold text-[#112250] shadow-sm">
//                     <Clock size={11} className="text-[#3C507D]" />
//                     <span>{computedReadTime}</span>
//                   </span>
//                 </div>

//                 <div className="px-2 sm:px-3 pt-3 pb-1 flex items-center justify-between gap-3">
//                   <div className="min-w-0">
//                     <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3C507D]">
//                       {news.category || news.tag || 'Editorial Story'}
//                     </p>
//                     <p className="font-serif text-base font-medium text-[#112250] truncate mt-0.5">
//                       {news.author || 'LEnSE Communications'}
//                     </p>
//                   </div>
//                   <button
//                     type="button"
//                     onClick={handleShare}
//                     className={`${TW_SHINE} inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-[11px] font-semibold transition-all duration-300 cursor-pointer shrink-0`}
//                   >
//                     <Share2 size={11} />
//                     <span>Share</span>
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===================== 2. SNAPSHOT STRIP ===================== */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
//         <div className="rounded-2xl sm:rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-2 sm:p-2.5 shadow-[0_14px_38px_rgba(17,34,80,0.08)]">
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/70">
//             {[
//               { label: 'Published Date', val: news.date || 'Recent Update', icon: Calendar },
//               { label: 'Category', val: news.category || news.tag || 'STEM & Research', icon: GraduationCap },
//               { label: 'Editorial Desk', val: news.author || 'LEnSE Communications', icon: Bookmark },
//               { label: 'Reading Time', val: computedReadTime, icon: Clock }
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} group p-3 sm:p-3.5 flex items-center gap-3.5 hover:bg-[#ECE4D9]/75 hover:-translate-y-0.5 rounded-xl sm:rounded-2xl transition-all duration-300`}
//               >
//                 <div className="w-10 h-10 rounded-xl bg-[#ECE4D9] border border-[#D9CBC2] group-hover:bg-[#112250] group-hover:text-[#E0C58F] group-hover:border-[#112250] group-hover:-rotate-6 group-hover:scale-110 flex items-center justify-center text-[#112250] shrink-0 transition-all duration-300">
//                   <item.icon size={17} strokeWidth={1.7} />
//                 </div>
//                 <div className="min-w-0">
//                   <span className="text-[10.5px] uppercase tracking-wider text-[#3C507D] group-hover:text-[#112250] font-semibold block transition-colors duration-300">
//                     {item.label}
//                   </span>
//                   <h4 className="text-[13px] font-bold text-[#112250] leading-tight truncate mt-0.5">
//                     {item.val}
//                   </h4>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* ===================== 3. MAIN CONTENT GRID ===================== */}
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">

//           {/* Left Column (8 cols) */}
//           <div className="lg:col-span-8 space-y-10">

//             {/* Story Overview */}
//             <section
//               onMouseMove={spot}
//               className={`${TW_SPOT} group relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/55 border border-[#D9CBC2] hover:border-[#112250]/40 p-6 sm:p-8 space-y-4 hover:-translate-y-0.5 hover:shadow-[0_22px_48px_rgba(17,34,80,0.10)] transition-all duration-500`}
//             >
//               <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
//               <div className="flex items-center gap-2.5">
//                 <span className="w-6 group-hover:w-10 h-px bg-[#E0C58F] transition-all duration-300" />
//                 <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Article Overview</span>
//               </div>
//               <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
//                 The Full <Em>Story.</Em>
//               </h2>
//               <div className="space-y-4 text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line">
//                 <p>
//                   {details.aboutText || details.content || details.overview || news.desc || 'No detailed story text provided.'}
//                 </p>
//               </div>
//             </section>

//             {/* About the Initiative (if present) */}
//             {details.about && (
//               <section className="space-y-5 group/init">
//                 <div className="flex items-center gap-2.5">
//                   <span className="w-6 group-hover/init:w-10 h-px bg-[#E0C58F] transition-all duration-300" />
//                   <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Background &amp; Vision</span>
//                 </div>
//                 <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
//                   About the <Em>Initiative.</Em>
//                 </h2>
//                 <p className="text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line">
//                   {details.about}
//                 </p>

//                 {stats.length > 0 && (
//                   <div
//                     onMouseMove={spot}
//                     className={`${TW_SPOT} group/stats relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/75 border border-[#D9CBC2] hover:border-[#112250]/40 p-6 sm:p-8 mt-4 hover:shadow-[0_22px_48px_rgba(17,34,80,0.10)] transition-all duration-500`}
//                   >
//                     <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover/stats:scale-x-100 origin-left transition-transform duration-500" />
//                     <div className="flex items-center justify-between mb-6">
//                       <span className="text-xs font-bold text-[#112250] uppercase tracking-widest">
//                         Key Impact Highlights
//                       </span>
//                       <span className="w-8 h-8 rounded-full bg-[#112250] group-hover/stats:bg-[#E0C58F] flex items-center justify-center text-[#E0C58F] group-hover/stats:text-[#112250] group-hover/stats:rotate-12 group-hover/stats:scale-110 transition-all duration-300">
//                         <Sparkles size={14} />
//                       </span>
//                     </div>

//                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:divide-x divide-[#D9CBC2]">
//                       {stats.map((stat, idx) => (
//                         <div key={idx} className="group/stat flex flex-col items-center text-center px-2 py-2.5 rounded-2xl hover:bg-[#F5F0E9]/85 hover:-translate-y-1.5 transition-all duration-300">
//                           <div className="w-11 h-11 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] group-hover/stat:bg-[#112250] group-hover/stat:text-[#E0C58F] group-hover/stat:border-[#112250] group-hover/stat:-rotate-6 group-hover/stat:scale-110 flex items-center justify-center text-[#112250] mb-3 transition-all duration-300">
//                             {renderIcon(stat.icon, 19)}
//                           </div>
//                           <span className="font-serif text-3xl sm:text-4xl font-medium text-[#112250] group-hover/stat:text-[#3C507D] group-hover/stat:scale-105 leading-none transition-all duration-300">
//                             {stat.count}
//                           </span>
//                           <span className="text-xs text-[#3C507D] group-hover/stat:text-[#112250] font-medium leading-tight mt-1.5 transition-colors duration-300">
//                             {stat.label}
//                           </span>
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </section>
//             )}

//             {/* Quote / Perspectives */}
//             {quote && quote.text && (
//               <section className="space-y-4 group/persp">
//                 <div className="flex items-center gap-2.5">
//                   <span className="w-6 group-hover/persp:w-10 h-px bg-[#E0C58F] transition-all duration-300" />
//                   <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Perspectives</span>
//                 </div>
//                 <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
//                   Voices &amp; <Em>Acknowledgements.</Em>
//                 </h2>

//                 <div
//                   onMouseMove={spot}
//                   className={`${TW_SPOT} group relative overflow-hidden rounded-[2rem] bg-[#112250] text-[#F5F0E9] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-[0_20px_48px_rgba(17,34,80,0.16)] hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(17,34,80,0.26)] border border-transparent hover:border-[#E0C58F]/40 transition-all duration-500`}
//                 >
//                   <div className="space-y-4 flex-1 relative z-10">
//                     <Quote size={30} className="text-[#E0C58F] rotate-180 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
//                     <blockquote className="font-serif text-lg sm:text-xl italic text-[#F5F0E9] leading-relaxed font-normal">
//                       &ldquo;{quote.text}&rdquo;
//                     </blockquote>
//                     <div className="pt-1">
//                       {quote.author && <p className="text-xs font-bold text-[#E0C58F]">— {quote.author}</p>}
//                       {quote.role && <p className="text-[11px] text-[#D9CBC2]">{quote.role}</p>}
//                     </div>
//                   </div>

//                   {quote.image && (
//                     <div className="relative w-full md:w-44 h-36 shrink-0">
//                       <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[#E0C58F] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
//                       <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E0C58F]/35">
//                         <img
//                           src={quote.image}
//                           alt={quote.author || 'Quote'}
//                           className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
//                           onError={(e) => {
//                             e.currentTarget.onerror = null;
//                             e.currentTarget.src = DEFAULT_IMG;
//                           }}
//                         />
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </section>
//             )}

//             {/* Gallery */}
//             {gallery.length > 0 && (
//               <section className="space-y-4 group/gal">
//                 <div className="flex items-center gap-2.5">
//                   <span className="w-6 group-hover/gal:w-10 h-px bg-[#E0C58F] transition-all duration-300" />
//                   <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">Visual Highlights</span>
//                 </div>
//                 <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
//                   Event <Em>Gallery.</Em>
//                 </h2>

//                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
//                   {gallery.map((item, idx) => (
//                     <div
//                       key={idx}
//                       onMouseMove={spot}
//                       className={`${TW_SPOT} relative h-28 sm:h-32 rounded-2xl overflow-hidden bg-[#ECE4D9] border border-[#D9CBC2] hover:border-[#112250] group transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(17,34,80,0.16)]`}
//                     >
//                       <img
//                         src={item.img || item}
//                         alt={item.alt || 'Gallery'}
//                         className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
//                         onError={(e) => {
//                           e.currentTarget.onerror = null;
//                           e.currentTarget.src = DEFAULT_IMG;
//                         }}
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//           </div>

//           {/* Right Sidebar (4 cols) */}
//           <div className="lg:col-span-4 space-y-6">

//             {/* Story Details */}
//             <div
//               onMouseMove={spot}
//               className={`${TW_SPOT} group/details relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] hover:border-[#112250] p-6 sm:p-7 space-y-5 shadow-[0_12px_32px_rgba(17,34,80,0.04)] hover:shadow-[0_24px_48px_rgba(17,34,80,0.12)] transition-all duration-500`}
//             >
//               <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover/details:scale-x-100 origin-left transition-transform duration-500" />
//               <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
//                 <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
//                   Story Details
//                 </h3>
//                 <span className="w-2 h-2 rounded-full bg-[#E0C58F] group-hover/details:scale-125 transition-transform duration-300" />
//               </div>

//               <div className="space-y-1.5">
//                 {[
//                   { label: 'Category', value: news.category || news.tag || 'News', icon: GraduationCap },
//                   { label: 'Date', value: news.date || 'Recent', icon: Calendar },
//                   { label: 'Author', value: news.author || 'LEnSE Communications', icon: User },
//                   { label: 'Read Time', value: computedReadTime, icon: Clock }
//                 ].map((item, idx) => (
//                   <div
//                     key={idx}
//                     className="group/row flex items-start gap-3.5 py-2.5 px-2.5 -mx-2.5 rounded-xl border border-transparent hover:border-[#112250]/10 hover:bg-[#112250] hover:translate-x-1 transition-all duration-300"
//                   >
//                     <div className="w-9 h-9 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] group-hover/row:bg-[#E0C58F] group-hover/row:text-[#112250] group-hover/row:border-[#E0C58F] group-hover/row:-rotate-6 group-hover/row:scale-110 flex items-center justify-center text-[#112250] shrink-0 transition-all duration-300">
//                       <item.icon size={16} strokeWidth={1.6} />
//                     </div>
//                     <div>
//                       <span className="block text-[11px] text-[#3C507D] group-hover/row:text-[#E0C58F] font-medium transition-colors duration-300">{item.label}</span>
//                       <span className="block text-[13px] font-bold text-[#112250] group-hover/row:text-[#F5F0E9] leading-snug transition-colors duration-300">{item.value}</span>
//                     </div>
//                   </div>
//                 ))}

//               </div>
//             </div>

//             {/* Key Takeaways */}
//             {keyTakeaways.length > 0 && (
//               <div
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} group/takeaways relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] hover:border-[#112250] p-6 sm:p-7 space-y-4 shadow-[0_12px_32px_rgba(17,34,80,0.04)] hover:shadow-[0_24px_48px_rgba(17,34,80,0.12)] transition-all duration-500`}
//               >
//                 <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover/takeaways:scale-x-100 origin-left transition-transform duration-500" />
//                 <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
//                   <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
//                     Key Takeaways
//                   </h3>
//                   <span className="w-2 h-2 rounded-full bg-[#E0C58F] group-hover/takeaways:scale-125 transition-transform duration-300" />
//                 </div>

//                 <div className="space-y-2">
//                   {keyTakeaways.map((text, idx) => (
//                     <div
//                       key={idx}
//                       className="group/item flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-[#F5F0E9] hover:translate-x-1 transition-all duration-300"
//                     >
//                       <div className="w-7 h-7 rounded-lg bg-[#112250] group-hover/item:bg-[#E0C58F] flex items-center justify-center text-[#E0C58F] group-hover/item:text-[#112250] group-hover/item:-rotate-6 group-hover/item:scale-110 shrink-0 mt-0.5 transition-all duration-300">
//                         <CheckCircle2 size={14} />
//                       </div>
//                       <p className="text-[13px] text-[#3C507D] group-hover/item:text-[#112250] leading-snug font-medium pt-0.5 transition-colors duration-300">
//                         {typeof text === 'string' ? text : text.text}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Related News (falls back to Latest 3 News when no category match exists) */}
//             {relatedState.items.length > 0 && (
//               <div
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} group/related relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] hover:border-[#112250] p-6 sm:p-7 space-y-4 shadow-[0_12px_32px_rgba(17,34,80,0.04)] hover:shadow-[0_24px_48px_rgba(17,34,80,0.12)] transition-all duration-500`}
//               >
//                 <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover/related:scale-x-100 origin-left transition-transform duration-500" />
//                 <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
//                   <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">
//                     {relatedState.isFallbackLatest ? 'Latest News' : 'Related News'}
//                   </h3>
//                   <span className="w-2 h-2 rounded-full bg-[#E0C58F] group-hover/related:scale-125 transition-transform duration-300" />
//                 </div>

//                 <div className="space-y-2">
//                   {relatedState.items.map((article, idx) => {
//                     const relImg = article.imageUrl || article.image_url || article.image || article.img || DEFAULT_IMG;
//                     const relSlug = encodeURIComponent(String(article.slug || article.id));
//                     return (
//                       <Link
//                         key={idx}
//                         href={`/news/${relSlug}`}
//                         onMouseMove={spot}
//                         className={`${TW_SPOT} group/art relative overflow-hidden flex items-center gap-3 p-2.5 -mx-2.5 rounded-2xl border border-transparent hover:border-[#112250] hover:bg-[#112250] hover:translate-x-1 hover:shadow-[0_14px_30px_rgba(17,34,80,0.18)] transition-all duration-300`}
//                       >
//                         <div className="w-14 h-12 rounded-xl overflow-hidden bg-[#D9CBC2]/45 shrink-0 border border-[#D9CBC2] group-hover/art:border-[#E0C58F]/60 transition-colors duration-300">
//                           <img
//                             src={relImg}
//                             alt={article.title}
//                             className="w-full h-full object-cover group-hover/art:scale-110 transition-transform duration-500"
//                             onError={(e) => {
//                               e.currentTarget.onerror = null;
//                               e.currentTarget.src = DEFAULT_IMG;
//                             }}
//                           />
//                         </div>
//                         <div className="space-y-0.5 flex-1 min-w-0">
//                           <h4 className="text-[13px] font-bold text-[#112250] group-hover/art:text-[#E0C58F] leading-tight transition-colors duration-300 line-clamp-2">
//                             {article.title}
//                           </h4>
//                           <span className="text-[11px] text-[#3C507D] group-hover/art:text-[#D9CBC2] font-medium block transition-colors duration-300">
//                             {article.date}
//                           </span>
//                         </div>
//                         <ArrowUpRight size={15} className="shrink-0 text-[#3C507D]/60 group-hover/art:text-[#E0C58F] group-hover/art:translate-x-0.5 group-hover/art:-translate-y-0.5 transition-all duration-300" />
//                       </Link>
//                     );
//                   })}
//                 </div>

//                 <div className="pt-3 border-t border-[#D9CBC2]">
//                   <Link
//                     href="/news"
//                     className={`${TW_SHINE} w-full text-xs font-bold text-[#112250] hover:text-[#E0C58F] hover:bg-[#112250] rounded-full flex items-center justify-center gap-2 transition-all duration-300 py-2.5 group`}
//                   >
//                     <span>View All News &amp; Updates</span>
//                     <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
//                   </Link>
//                 </div>
//               </div>
//             )}

//           </div>

//         </div>
//       </div>

//       {/* ===================== 4. CLOSING CTA ===================== */}
//       <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
//         <Reveal variant="scale">
//           <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 lg:p-14 shadow-[0_24px_60px_rgba(17,34,80,0.18)]">
//             <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
//             <div className="animate-ep-drift motion-reduce:animate-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />
//             <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-7s] absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />

//             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
//               <div className="lg:col-span-7">
//                 <Eyebrow light>Keep exploring</Eyebrow>
//                 <h2 className="font-serif text-3xl sm:text-5xl leading-[1.04] font-medium tracking-tight">
//                   More stories <em className="italic font-normal text-[#E0C58F]">to discover.</em>
//                 </h2>
//               </div>
//               <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
//                 <button
//                   type="button"
//                   onClick={handleShare}
//                   className={`${TW_SHINE} group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 cursor-pointer`}
//                 >
//                   <Share2 size={15} className="transition-transform duration-300 group-hover:-rotate-12" />
//                   <span>Share story</span>
//                 </button>
//                 <Link
//                   href="/news"
//                   className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-sm font-medium transition-all duration-300"
//                 >
//                   <span>All news &amp; updates</span>
//                   <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </Reveal>
//       </section>

//       {/* ===================== 4. SHARE STORY POPUP MODAL ===================== */}
//       {shareModalOpen && (
//         <div
//           className="fixed inset-0 z-50 bg-[#112250]/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
//           onClick={() => setShareModalOpen(false)}
//           role="dialog"
//           aria-modal="true"
//           aria-label="Share this story"
//         >
//           <div
//             className="animate-ep-sheet motion-reduce:animate-none bg-[#F5F0E9] w-full sm:max-w-md rounded-t-[2rem] sm:rounded-[2rem] border border-[#D9CBC2] shadow-2xl p-6 sm:p-7 space-y-5 relative"
//             onClick={(e) => e.stopPropagation()}
//           >
//             <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#D9CBC2]">
//               <div>
//                 <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C507D] block">
//                   Share Story
//                 </span>
//                 <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#112250] leading-tight mt-0.5 line-clamp-1">
//                   {news.title}
//                 </h3>
//               </div>
//               <button
//                 type="button"
//                 onClick={() => setShareModalOpen(false)}
//                 aria-label="Close share modal"
//                 className="w-9 h-9 rounded-full bg-[#ECE4D9] hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] hover:rotate-90 hover:scale-105 flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer"
//               >
//                 <X size={16} />
//               </button>
//             </div>

//             {/* App Grid */}
//             <div className="grid grid-cols-3 gap-3">
//               <a
//                 href={`https://wa.me/?text=${encodeURIComponent(`${news.title || 'LEnSE News'}\n\n${shareUrl}`)}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <MessageCircle size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">WhatsApp</span>
//               </a>

//               <a
//                 href={`mailto:?subject=${encodeURIComponent(news.title || 'LEnSE News')}&body=${encodeURIComponent(`${news.desc || ''}\n\nRead full story:\n${shareUrl}`)}`}
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <Mail size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">Email</span>
//               </a>

//               <button
//                 type="button"
//                 onClick={() => {
//                   copyCurrentUrl();
//                   setIgCopied(true);
//                   setTimeout(() => setIgCopied(false), 3500);
//                   window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
//                 }}
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group cursor-pointer`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <Instagram size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">Instagram</span>
//               </button>

//               <a
//                 href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(news.title || '')}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <Twitter size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">X / Twitter</span>
//               </a>

//               <a
//                 href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <Linkedin size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">LinkedIn</span>
//               </a>

//               <a
//                 href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 onMouseMove={spot}
//                 className={`${TW_SPOT} flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 group`}
//               >
//                 <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
//                   <Facebook size={18} />
//                 </span>
//                 <span className="text-xs font-semibold">Facebook</span>
//               </a>
//             </div>

//             {igCopied && (
//               <p className="text-xs text-[#112250] bg-[#E0C58F]/35 border border-[#E0C58F] rounded-xl px-3.5 py-2 font-medium">
//                 Link copied! Paste it into your Instagram Story link or DM.
//               </p>
//             )}

//             {/* Clickable Link + Copy Bar */}
//             <div className="flex items-center gap-2 p-2 rounded-full bg-[#ECE4D9]/80 border border-[#D9CBC2] hover:border-[#112250]/40 transition-colors duration-300">
//               <a
//                 href={shareUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="flex-1 min-w-0 pl-3 text-xs font-medium text-[#112250] hover:text-[#3C507D] underline underline-offset-2 decoration-[#E0C58F] truncate transition-colors"
//               >
//                 {shareUrl}
//               </a>
//               <button
//                 type="button"
//                 onClick={copyCurrentUrl}
//                 className={`${TW_SHINE} inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shrink-0 cursor-pointer`}
//               >
//                 {copied ? <Check size={13} /> : <Copy size={13} />}
//                 <span>{copied ? 'Copied' : 'Copy Link'}</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


'use client';
import React, { use, useState, useEffect, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import { getFromCache, setInCache, fetchWithCache } from '../../../lib/clientCache';
import { DEFAULT_NEWS } from '../../../lib/defaultData';
import LoadingSpinner from '../../../components/LoadingSpinner';
import {
  Calendar, User, Clock, Share2, ArrowRight, ArrowLeft, ArrowUpRight, Home, MapPin, Users,
  Building2, FlaskConical, Quote, GraduationCap, Sparkles, Lightbulb, HeartHandshake, Layers,
  CheckCircle2, Facebook, Twitter, Linkedin, Mail, FileText, Bookmark, BookOpen, Check, X, Copy,
  MessageCircle, Instagram, ZoomIn, ChevronLeft, ChevronRight, ChevronUp
} from 'lucide-react';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const TW_SHINE =
  "relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:bg-[linear-gradient(110deg,transparent_32%,rgba(255,255,255,.5)_50%,transparent_68%)] after:-translate-x-[130%] hover:after:translate-x-[130%] after:transition-transform after:duration-[900ms] after:ease-linear motion-reduce:after:hidden";
const TW_SPOT =
  "relative after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:rounded-[inherit] after:bg-[radial-gradient(320px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.34),transparent_62%)] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300";
const PANEL = `${TW_SPOT} group/c relative overflow-hidden rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] hover:border-[#112250] shadow-[0_12px_32px_rgba(17,34,80,0.04)] hover:shadow-[0_24px_48px_rgba(17,34,80,0.12)] transition-all duration-500`;
const SHARE_BTN = `${TW_SPOT} group flex flex-col items-center gap-2 p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(17,34,80,0.16)] transition-all duration-300 cursor-pointer`;
const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C58F]';
const DEFAULT_IMG = '/events/workshop.jpg';

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};
const imgFallback = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = DEFAULT_IMG;
};
const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const Em = ({ children }) => <em className="font-serif italic font-normal text-[#3C507D]">{children}</em>;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reducedMotion() || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, shown];
}

function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '' }) {
  const [ref, shown] = useInView(0.12);
  const hidden = {
    up: 'translate3d(0,28px,0)',
    left: 'translate3d(-32px,0,0)',
    right: 'translate3d(32px,0,0)',
    scale: 'scale(.95)',
    fade: 'none'
  }[variant];
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : hidden,
        transition: 'opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </Tag>
  );
}

function Eyebrow({ children, light = false }) {
  const [ref, shown] = useInView(0.4);
  return (
    <div ref={ref} className="flex items-center gap-3 mb-3">
      <span
        className="h-px bg-[#E0C58F] block"
        style={{ width: shown ? 32 : 0, transition: 'width .9s cubic-bezier(.22,1,.36,1)' }}
      />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.18em] ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'none' : 'translateX(-10px)',
          transition: 'opacity .7s ease .2s, transform .7s cubic-bezier(.22,1,.36,1) .2s'
        }}
      >
        {children}
      </span>
    </div>
  );
}

const TopBar = () => (
  <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#112250] via-[#E0C58F] to-[#112250] scale-x-0 group-hover/c:scale-x-100 origin-left transition-transform duration-500" />
);

function SectionHead({ eyebrow, children }) {
  return (
    <>
      <div className="flex items-center gap-2.5">
        <span className="w-6 group-hover/s:w-10 h-px bg-[#E0C58F] transition-all duration-300" />
        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#3C507D]">{eyebrow}</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#112250] leading-tight">
        {children}
      </h2>
    </>
  );
}

function Panel({ title, children }) {
  return (
    <div onMouseMove={spot} className={`${PANEL} p-6 sm:p-7 space-y-4`}>
      <TopBar />
      <div className="flex items-center justify-between pb-3 border-b border-[#D9CBC2]">
        <h3 className="font-serif text-2xl font-medium tracking-tight text-[#112250]">{title}</h3>
        <span className="w-2 h-2 rounded-full bg-[#E0C58F] group-hover/c:scale-125 transition-transform duration-300" />
      </div>
      {children}
    </div>
  );
}

/* Animated number: "500+", "12K", "3.5" count up when scrolled into view */
function CountUp({ value, duration = 1400 }) {
  const [ref, shown] = useInView(0.4);
  const str = String(value ?? '');
  const m = str.match(/^(\D*?)(\d[\d,]*\.?\d*)(.*)$/);
  const [out, setOut] = useState(m ? `${m[1]}0${m[3]}` : str);

  useEffect(() => {
    if (!shown) return;
    if (!m || reducedMotion()) {
      setOut(str);
      return;
    }
    const target = parseFloat(m[2].replace(/,/g, ''));
    const decimals = (m[2].split('.')[1] || '').length;
    const grouping = m[2].includes(',');
    let raf = 0;
    let start = 0;
    const tick = (t) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / duration);
      const v = target * (1 - Math.pow(1 - p, 4));
      const f = v.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: grouping
      });
      setOut(`${m[1]}${f}${m[3]}`);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, str, duration]);

  return <span ref={ref}>{out}</span>;
}

/* Cursor-following 3D tilt (off on touch + reduced motion) */
function Tilt({ children, max = 6 }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(hover: none)').matches || reducedMotion()) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${px * max}deg) rotateX(${-py * max}deg)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
    </div>
  );
}

/* Top progress bar + floating dock (progress ring, back-to-top, share).
   Owns the scroll listener so the page doesn't re-render per frame. */
function ScrollDock({ onShare }) {
  const barRef = useRef(null);
  const ringRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const C = 2 * Math.PI * 20;

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? Math.min(1, h.scrollTop / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      if (ringRef.current) ringRef.current.style.strokeDashoffset = String(C * (1 - p));
      h.style.setProperty('--scroll', p.toFixed(4));
      setVisible(h.scrollTop > 520);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [C]);

  return (
    <>
      <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
        <div
          ref={barRef}
          className="h-full origin-left bg-gradient-to-r from-[#E0C58F] to-[#112250] shadow-[0_0_12px_rgba(224,197,143,.8)]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      <div
        className="fixed bottom-5 right-5 z-[55] flex flex-col items-center gap-3 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'none' : 'translateY(24px) scale(.9)',
          pointerEvents: visible ? 'auto' : 'none'
        }}
      >
        <button
          type="button"
          onClick={onShare}
          aria-label="Share this story"
          className={`w-11 h-11 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_12px_28px_rgba(17,34,80,.25)] flex items-center justify-center transition-transform duration-300 hover:-translate-y-1 hover:-rotate-6 cursor-pointer ${FOCUS}`}
        >
          <Share2 size={17} />
        </button>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' })}
          aria-label="Back to top"
          className={`relative w-12 h-12 rounded-full bg-[#112250] text-[#E0C58F] shadow-[0_14px_30px_rgba(17,34,80,.3)] flex items-center justify-center transition-transform duration-300 hover:-translate-y-1 cursor-pointer ${FOCUS}`}
        >
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(224,197,143,.22)" strokeWidth="2.5" />
            <circle
              ref={ringRef}
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#E0C58F"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={C}
            />
          </svg>
          <ChevronUp size={18} />
        </button>
      </div>
    </>
  );
}

function Lightbox({ items, index, onClose, onChange }) {
  const n = items.length;
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChange((index + 1) % n);
      if (e.key === 'ArrowLeft') onChange((index - 1 + n) % n);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [index, n, onClose, onChange]);

  const item = items[index];
  const nav =
    'absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#F5F0E9]/10 hover:bg-[#E0C58F] text-[#F5F0E9] hover:text-[#112250] border border-[#F5F0E9]/25 flex items-center justify-center transition-colors duration-300 cursor-pointer';

  return (
    <div
      className="animate-ep-pop fixed inset-0 z-[70] bg-[#112250]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F5F0E9]/10 hover:bg-[#E0C58F] text-[#F5F0E9] hover:text-[#112250] hover:rotate-90 flex items-center justify-center transition-all duration-300 cursor-pointer"
      >
        <X size={18} />
      </button>
      {n > 1 && (
        <>
          <button type="button" aria-label="Previous image" className={`${nav} left-3 sm:left-6`} onClick={(e) => { e.stopPropagation(); onChange((index - 1 + n) % n); }}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label="Next image" className={`${nav} right-3 sm:right-6`} onClick={(e) => { e.stopPropagation(); onChange((index + 1) % n); }}>
            <ChevronRight size={20} />
          </button>
        </>
      )}
      <figure className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
        <img
          key={index}
          src={item?.img || item}
          alt={item?.alt || `Gallery image ${index + 1}`}
          className="animate-ep-pop w-full max-h-[78vh] object-contain rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,.45)]"
          onError={imgFallback}
        />
        <figcaption className="mt-3 text-center text-xs font-medium text-[#D9CBC2]">
          {index + 1} / {n}
        </figcaption>
      </figure>
    </div>
  );
}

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
    ...(Array.isArray(d.keyTakeaways) ? d.keyTakeaways.map((t) => (typeof t === 'string' ? t : t?.text)) : [])
  ];
  const words = chunks.filter(Boolean).join(' ').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 200))} min read`;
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

  if (relevant.length >= 3) return { items: relevant.slice(0, 3), isFallbackLatest: false };

  const usedKeys = new Set(relevant.map((i) => i.slug || i.id || i.title));
  const rest = others.filter((i) => !usedKeys.has(i.slug || i.id || i.title));
  return { items: [...relevant, ...rest].slice(0, 3), isFallbackLatest: relevant.length === 0 };
}

const ICONS = { Users, MapPin, Building2, FlaskConical, Lightbulb, Layers, Sparkles, GraduationCap, HeartHandshake, CheckCircle2, BookOpen };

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

  const findInList = (list) =>
    Array.isArray(list) ? list.find((item) => String(item.id) === newsSlug || item.slug === newsSlug) : null;

  const [news, setNews] = useState(() => {
    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    if (specific && (specific.title || specific.id)) return specific;
    return findInList(getFromCache('clese_news_cache')) || null;
  });

  const [loading, setLoading] = useState(() => {
    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    if (specific && (specific.title || specific.id)) return false;
    return !findInList(getFromCache('clese_news_cache'));
  });

  const [error, setError] = useState(null);
  const [relatedState, setRelatedState] = useState(() =>
    pickRelatedOrLatest(getFromCache('clese_news_cache'), getFromCache(`clese_news_${newsSlug}_cache`), newsSlug)
  );
  const [copied, setCopied] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [igCopied, setIgCopied] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;
    let hasCached = Boolean(news && (news.title || news.id));

    const specific = getFromCache(`clese_news_${newsSlug}_cache`);
    const cachedList = getFromCache('clese_news_cache');
    const matched = findInList(cachedList);

    if (specific && (specific.title || specific.id)) {
      hasCached = true;
      setNews(specific);
      setLoading(false);
    } else if (matched) {
      hasCached = true;
      setNews(matched);
      setLoading(false);
    }

    if (Array.isArray(cachedList)) {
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
    return () => {
      isMounted = false;
    };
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
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: news?.title || 'LEnSE News',
          text: news?.desc || news?.title || '',
          url: window.location.href
        });
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }
    setShareModalOpen(true);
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
            className={`${TW_SHINE} group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(17,34,80,0.18)]`}
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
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
  const readTime = calculateReadTime(news, details);
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const category = news.category || news.tag;
  const author = news.author || 'LEnSE Communications';

  let mainTitle = news.title || '';
  let highlightTitle = '';
  const titleWords = mainTitle.trim().split(/\s+/).filter(Boolean);
  if (titleWords.length >= 4) {
    mainTitle = titleWords.slice(0, -2).join(' ');
    highlightTitle = titleWords.slice(-2).join(' ');
  } else if (titleWords.length >= 2) {
    mainTitle = titleWords.slice(0, -1).join(' ');
    highlightTitle = titleWords.slice(-1).join(' ');
  }

  const metaChip = 'group/meta flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-[#ECE4D9] transition-all duration-300';
  const metaIcon = 'text-[#3C507D] group-hover/meta:text-[#112250] transition-all duration-300 group-hover/meta:scale-110 group-hover/meta:-rotate-6';

  const shareItems = [
    { label: 'WhatsApp', Icon: MessageCircle, href: `https://wa.me/?text=${encodeURIComponent(`${news.title || 'LEnSE News'}\n\n${shareUrl}`)}`, external: true },
    { label: 'Email', Icon: Mail, href: `mailto:?subject=${encodeURIComponent(news.title || 'LEnSE News')}&body=${encodeURIComponent(`${news.desc || ''}\n\nRead full story:\n${shareUrl}`)}` },
    {
      label: 'Instagram',
      Icon: Instagram,
      onClick: () => {
        copyCurrentUrl();
        setIgCopied(true);
        setTimeout(() => setIgCopied(false), 3500);
        window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
      }
    },
    { label: 'X / Twitter', Icon: Twitter, href: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(news.title || '')}`, external: true },
    { label: 'LinkedIn', Icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`, external: true },
    { label: 'Facebook', Icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, external: true }
  ];

  return (
    <div className="min-h-screen bg-[#F5F0E9] text-[#112250] font-sans pb-16 selection:bg-[#E0C58F]/60">
      <ScrollDock onShare={handleShare} />

      {/* ===================== 1. HERO ===================== */}
      <section className="relative bg-gradient-to-b from-[#ECE4D9]/90 via-[#F5F0E9] to-[#F5F0E9] overflow-hidden pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-[#D9CBC2]">
        <img
          src={coverImage}
          alt=""
          aria-hidden="true"
          onError={(e) => { e.currentTarget.style.display = 'none'; }}
          className="absolute inset-0 w-full h-full object-cover opacity-[0.07] blur-3xl pointer-events-none select-none will-change-transform"
          style={{ transform: 'translate3d(0, calc(var(--scroll, 0) * 140px), 0) scale(1.1)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#ECE4D9]/70 via-[#F5F0E9]/85 to-[#F5F0E9] pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none opacity-75"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(17,34,80,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,34,80,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px'
          }}
        />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-36 right-[-8%] w-[520px] h-[520px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
        <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-8s] absolute -bottom-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
              <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#112250] transition-colors">
                <Home size={13} />
                <span>Home</span>
              </Link>
              <span className="text-[#3C507D]/45">/</span>
              <Link href="/news" className="hover:text-[#112250] transition-colors">News</Link>
              <span className="text-[#3C507D]/45">/</span>
              <span className="text-[#112250] font-semibold line-clamp-1 max-w-[200px] sm:max-w-md">{news.title}</span>
            </div>
            <Link
              href="/news"
              className={`${TW_SHINE} group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F5F0E9]/85 border border-[#D9CBC2] hover:border-[#112250] hover:bg-[#112250] text-xs font-semibold text-[#112250] hover:text-[#E0C58F] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,34,80,0.12)]`}
            >
              <ArrowLeft size={13} className="transition-transform duration-300 group-hover:-translate-x-1" />
              <span>All News</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div
                className="animate-ep-rise motion-reduce:animate-none inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 border border-[#E0C58F] text-[#112250] text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300"
                style={{ animationDelay: '.08s' }}
              >
                <span className="relative flex w-2 h-2">
                  <span className="animate-ep-ping motion-reduce:animate-none absolute inset-0 rounded-full bg-[#112250]" />
                  <span className="relative w-2 h-2 rounded-full bg-[#112250]" />
                </span>
                <span>{category || 'LEnSE News & Updates'}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.65rem] leading-[1.04] tracking-tight font-medium text-[#112250]">
                <span className="block overflow-hidden pb-[0.06em]">
                  <span className="animate-ep-line motion-reduce:animate-none block" style={{ animationDelay: '.16s' }}>{mainTitle}</span>
                </span>
                {highlightTitle && (
                  <span className="relative inline-block mt-0.5">
                    <span className="block overflow-hidden pb-[0.14em] pr-2">
                      <span className="animate-ep-line motion-reduce:animate-none block italic font-normal" style={{ animationDelay: '.32s' }}>
                        <span className="bg-[linear-gradient(100deg,#112250_0%,#3C507D_45%,#112250_100%)] [background-size:250%_100%] bg-clip-text text-transparent animate-ep-shim motion-reduce:animate-none">
                          {highlightTitle}
                        </span>
                      </span>
                    </span>
                    <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-3.5 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                      <path className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-ep-draw motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </span>
                )}
              </h1>

              {news.desc && (
                <p className="animate-ep-rise motion-reduce:animate-none text-[#3C507D] text-sm sm:text-base leading-[1.78] max-w-2xl" style={{ animationDelay: '.45s' }}>
                  {news.desc}
                </p>
              )}

              <div className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center gap-x-4 gap-y-2.5 pt-4 border-t border-[#D9CBC2] text-xs text-[#3C507D]" style={{ animationDelay: '.58s' }}>
                {news.date && (
                  <div className={`${metaChip} -mx-2`}>
                    <Calendar size={14} className={metaIcon} />
                    <span className="font-semibold text-[#112250]">{news.date}</span>
                  </div>
                )}
                {news.author && (
                  <div className={metaChip}>
                    <User size={14} className={metaIcon} />
                    <span className="group-hover/meta:text-[#112250] font-medium transition-colors duration-300">{news.author}</span>
                  </div>
                )}
                <div className={metaChip}>
                  <Clock size={14} className={metaIcon} />
                  <span className="group-hover/meta:text-[#112250] font-medium transition-colors duration-300">{readTime}</span>
                </div>
                <button
                  type="button"
                  onClick={handleShare}
                  className={`${TW_SHINE} group/share inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,34,80,0.22)] cursor-pointer`}
                >
                  <Share2 size={13} className="transition-transform duration-300 group-hover/share:-rotate-12 group-hover/share:scale-110" />
                  <span>Share</span>
                </button>
              </div>
            </div>

            {/* Cover photo with 3D tilt */}
            <div className="lg:col-span-5 animate-ep-arch motion-reduce:animate-none relative">
              <div className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_center,rgba(224,197,143,0.34),transparent_68%)] pointer-events-none" />
              <Tilt max={6}>
                <div
                  onMouseMove={spot}
                  className={`${TW_SPOT} group relative rounded-[2.25rem] p-2.5 sm:p-3 bg-[#ECE4D9]/85 hover:bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250]/45 shadow-[0_24px_60px_rgba(17,34,80,0.12)] hover:shadow-[0_32px_72px_rgba(17,34,80,0.18)] transition-[box-shadow,border-color,background-color] duration-500`}
                >
                  <div className="relative aspect-[16/11] sm:aspect-[4/3] rounded-[1.6rem] overflow-hidden bg-[#D9CBC2]/40 border border-[#D9CBC2]/70">
                    <img
                      src={coverImage}
                      alt={news.title || 'News Story'}
                      className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
                      onError={imgFallback}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/40 via-transparent to-transparent pointer-events-none" />
                    <span className="inline-flex items-center gap-1.5 absolute top-3.5 right-3.5 px-3 py-1.5 rounded-full bg-[#F5F0E9]/90 group-hover:bg-[#112250] backdrop-blur-md border border-[#D9CBC2] group-hover:border-[#E0C58F]/50 text-[11px] font-semibold text-[#112250] group-hover:text-[#E0C58F] shadow-sm transition-all duration-300 group-hover:-translate-y-0.5">
                      <Clock size={11} className="text-[#3C507D] group-hover:text-[#E0C58F] transition-colors duration-300" />
                      <span>{readTime}</span>
                    </span>
                  </div>
                  <div className="mt-2 rounded-2xl px-2.5 sm:px-3 py-2 flex items-center justify-between gap-3 border border-transparent group-hover:bg-[#112250] group-hover:border-[#E0C58F]/35 group-hover:px-4 transition-all duration-300">
                    <div className="min-w-0 transition-transform duration-300 group-hover:translate-x-0.5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3C507D] group-hover:text-[#E0C58F] transition-colors duration-300">{category || 'Editorial Story'}</p>
                      <p className="font-serif text-base font-medium text-[#112250] group-hover:text-[#F5F0E9] truncate mt-0.5 transition-colors duration-300">{author}</p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Sparkles size={13} />
                    </span>
                  </div>
                </div>
              </Tilt>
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
              { label: 'Category', val: category || 'STEM & Research', icon: GraduationCap },
              { label: 'Editorial Desk', val: author, icon: Bookmark },
              { label: 'Reading Time', val: readTime, icon: Clock }
            ].map((item, i) => (
              <Reveal key={i} delay={i * 80} variant="fade">
                <div
                  onMouseMove={spot}
                  className={`${TW_SPOT} group p-3 sm:p-3.5 flex items-center gap-3.5 hover:bg-[#ECE4D9]/75 hover:-translate-y-0.5 rounded-xl sm:rounded-2xl transition-all duration-300`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#ECE4D9] border border-[#D9CBC2] group-hover:bg-[#112250] group-hover:text-[#E0C58F] group-hover:border-[#112250] group-hover:-rotate-6 group-hover:scale-110 flex items-center justify-center text-[#112250] shrink-0 transition-all duration-300">
                    <item.icon size={17} strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10.5px] uppercase tracking-wider text-[#3C507D] group-hover:text-[#112250] font-semibold block transition-colors duration-300">{item.label}</span>
                    <h4 className="text-[13px] font-bold text-[#112250] leading-tight truncate mt-0.5">{item.val}</h4>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== 3. MAIN CONTENT ===================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-8 space-y-10">

            {/* Story overview with drop cap */}
            <section onMouseMove={spot} className={`${PANEL} bg-[#ECE4D9]/55 p-6 sm:p-8 space-y-4 hover:-translate-y-0.5 group/s`}>
              <TopBar />
              <SectionHead eyebrow="Article Overview">
                The Full <Em>Story.</Em>
              </SectionHead>
              <p className="text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:leading-[0.8] first-letter:font-medium first-letter:text-[#112250]">
                {details.aboutText || details.content || details.overview || news.desc || 'No detailed story text provided.'}
              </p>
            </section>

            {/* About + stats */}
            {details.about && (
              <section className="space-y-5 group/s">
                <SectionHead eyebrow="Background & Vision">
                  About the <Em>Initiative.</Em>
                </SectionHead>
                <p className="text-[#3C507D] text-sm sm:text-base leading-[1.85] whitespace-pre-line">{details.about}</p>

                {stats.length > 0 && (
                  <div onMouseMove={spot} className={`${PANEL} bg-[#ECE4D9]/75 p-6 sm:p-8 mt-4`}>
                    <TopBar />
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-xs font-bold text-[#112250] uppercase tracking-widest">Key Impact Highlights</span>
                      <span className="w-8 h-8 rounded-full bg-[#112250] group-hover/c:bg-[#E0C58F] flex items-center justify-center text-[#E0C58F] group-hover/c:text-[#112250] group-hover/c:rotate-12 group-hover/c:scale-110 transition-all duration-300">
                        <Sparkles size={14} />
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 sm:divide-x divide-[#D9CBC2]">
                      {stats.map((stat, idx) => {
                        const StatIcon = ICONS[stat.icon] || Sparkles;
                        return (
                          <Reveal key={idx} delay={idx * 110} variant="scale">
                            <div className="group/stat flex flex-col items-center text-center px-2 py-2.5 rounded-2xl hover:bg-[#F5F0E9]/85 hover:-translate-y-1.5 transition-all duration-300">
                              <div className="w-11 h-11 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] group-hover/stat:bg-[#112250] group-hover/stat:text-[#E0C58F] group-hover/stat:border-[#112250] group-hover/stat:-rotate-6 group-hover/stat:scale-110 flex items-center justify-center text-[#112250] mb-3 transition-all duration-300">
                                <StatIcon size={19} />
                              </div>
                              <span className="font-serif text-3xl sm:text-4xl font-medium text-[#112250] group-hover/stat:text-[#3C507D] leading-none tabular-nums transition-colors duration-300">
                                <CountUp value={stat.count} />
                              </span>
                              <span className="text-xs text-[#3C507D] group-hover/stat:text-[#112250] font-medium leading-tight mt-1.5 transition-colors duration-300">{stat.label}</span>
                            </div>
                          </Reveal>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Quote */}
            {quote && quote.text && (
              <section className="space-y-4 group/s">
                <SectionHead eyebrow="Perspectives">
                  Voices &amp; <Em>Acknowledgements.</Em>
                </SectionHead>
                <Reveal variant="scale">
                  <div
                    onMouseMove={spot}
                    className={`${TW_SPOT} group relative overflow-hidden rounded-[2rem] bg-[#112250] text-[#F5F0E9] p-6 sm:p-8 flex flex-col md:flex-row items-center gap-6 shadow-[0_20px_48px_rgba(17,34,80,0.16)] hover:-translate-y-1 hover:shadow-[0_28px_60px_rgba(17,34,80,0.26)] border border-transparent hover:border-[#E0C58F]/40 transition-all duration-500`}
                  >
                    <div className="space-y-4 flex-1 relative z-10">
                      <Quote size={30} className="text-[#E0C58F] rotate-180 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                      <blockquote className="font-serif text-lg sm:text-xl italic text-[#F5F0E9] leading-relaxed font-normal">
                        &ldquo;{quote.text}&rdquo;
                      </blockquote>
                      <div className="pt-1">
                        {quote.author && <p className="text-xs font-bold text-[#E0C58F]">— {quote.author}</p>}
                        {quote.role && <p className="text-[11px] text-[#D9CBC2]">{quote.role}</p>}
                      </div>
                    </div>
                    {quote.image && (
                      <div className="relative w-full md:w-44 h-36 shrink-0">
                        <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[#E0C58F] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E0C58F]/35">
                          <img
                            src={quote.image}
                            alt={quote.author || 'Quote'}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                            onError={imgFallback}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Reveal>
              </section>
            )}

            {/* Gallery with lightbox */}
            {gallery.length > 0 && (
              <section className="space-y-4 group/s">
                <SectionHead eyebrow="Visual Highlights">
                  Event <Em>Gallery.</Em>
                </SectionHead>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {gallery.map((item, idx) => (
                    <Reveal key={idx} delay={idx * 90} variant="scale">
                      <button
                        type="button"
                        onClick={() => setLightbox(idx)}
                        aria-label={`Open gallery image ${idx + 1}`}
                        className={`group relative block w-full h-28 sm:h-32 rounded-2xl overflow-hidden bg-[#ECE4D9] border border-[#D9CBC2] hover:border-[#112250] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(17,34,80,0.16)] cursor-zoom-in ${FOCUS}`}
                      >
                        <img
                          src={item.img || item}
                          alt={item.alt || 'Gallery'}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={imgFallback}
                        />
                        <span className="absolute inset-0 bg-[#112250]/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <ZoomIn size={22} className="text-[#E0C58F] scale-75 group-hover:scale-100 transition-transform duration-300" />
                        </span>
                      </button>
                    </Reveal>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <Panel title="Story Details">
              <div className="space-y-1.5">
                {[
                  { label: 'Category', value: category || 'News', icon: GraduationCap },
                  { label: 'Date', value: news.date || 'Recent', icon: Calendar },
                  { label: 'Author', value: author, icon: User },
                  { label: 'Read Time', value: readTime, icon: Clock }
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="group/row flex items-start gap-3.5 py-2.5 px-2.5 -mx-2.5 rounded-xl border border-transparent hover:border-[#112250]/10 hover:bg-[#112250] hover:translate-x-1 transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] group-hover/row:bg-[#E0C58F] group-hover/row:text-[#112250] group-hover/row:border-[#E0C58F] group-hover/row:-rotate-6 group-hover/row:scale-110 flex items-center justify-center text-[#112250] shrink-0 transition-all duration-300">
                      <item.icon size={16} strokeWidth={1.6} />
                    </div>
                    <div>
                      <span className="block text-[11px] text-[#3C507D] group-hover/row:text-[#E0C58F] font-medium transition-colors duration-300">{item.label}</span>
                      <span className="block text-[13px] font-bold text-[#112250] group-hover/row:text-[#F5F0E9] leading-snug transition-colors duration-300">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            {keyTakeaways.length > 0 && (
              <Panel title="Key Takeaways">
                <div className="space-y-2">
                  {keyTakeaways.map((text, idx) => (
                    <Reveal key={idx} variant="right" delay={idx * 90}>
                      <div className="group/item flex items-start gap-3 p-2 -mx-2 rounded-xl hover:bg-[#F5F0E9] hover:translate-x-1 transition-all duration-300">
                        <div className="w-7 h-7 rounded-lg bg-[#112250] group-hover/item:bg-[#E0C58F] flex items-center justify-center text-[#E0C58F] group-hover/item:text-[#112250] group-hover/item:-rotate-6 group-hover/item:scale-110 shrink-0 mt-0.5 transition-all duration-300">
                          <CheckCircle2 size={14} />
                        </div>
                        <p className="text-[13px] text-[#3C507D] group-hover/item:text-[#112250] leading-snug font-medium pt-0.5 transition-colors duration-300">
                          {typeof text === 'string' ? text : text.text}
                        </p>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Panel>
            )}

            {relatedState.items.length > 0 && (
              <Panel title={relatedState.isFallbackLatest ? 'Latest News' : 'Related News'}>
                <div className="space-y-2">
                  {relatedState.items.map((article, idx) => {
                    const relImg = article.imageUrl || article.image_url || article.image || article.img || DEFAULT_IMG;
                    return (
                      <Reveal key={idx} variant="up" delay={idx * 90}>
                        <Link
                          href={`/news/${encodeURIComponent(String(article.slug || article.id))}`}
                          onMouseMove={spot}
                          className={`${TW_SPOT} group/art relative overflow-hidden flex items-center gap-3 p-2.5 -mx-2.5 rounded-2xl border border-transparent hover:border-[#112250] hover:bg-[#112250] hover:translate-x-1 hover:shadow-[0_14px_30px_rgba(17,34,80,0.18)] transition-all duration-300`}
                        >
                          <div className="w-14 h-12 rounded-xl overflow-hidden bg-[#D9CBC2]/45 shrink-0 border border-[#D9CBC2] group-hover/art:border-[#E0C58F]/60 transition-colors duration-300">
                            <img src={relImg} alt={article.title} className="w-full h-full object-cover group-hover/art:scale-110 transition-transform duration-500" onError={imgFallback} />
                          </div>
                          <div className="space-y-0.5 flex-1 min-w-0">
                            <h4 className="text-[13px] font-bold text-[#112250] group-hover/art:text-[#E0C58F] leading-tight transition-colors duration-300 line-clamp-2">{article.title}</h4>
                            <span className="text-[11px] text-[#3C507D] group-hover/art:text-[#D9CBC2] font-medium block transition-colors duration-300">{article.date}</span>
                          </div>
                          <ArrowUpRight size={15} className="shrink-0 text-[#3C507D]/60 group-hover/art:text-[#E0C58F] group-hover/art:translate-x-0.5 group-hover/art:-translate-y-0.5 transition-all duration-300" />
                        </Link>
                      </Reveal>
                    );
                  })}
                </div>
                <div className="pt-3 border-t border-[#D9CBC2]">
                  <Link
                    href="/news"
                    className={`${TW_SHINE} w-full text-xs font-bold text-[#112250] hover:text-[#E0C58F] hover:bg-[#112250] rounded-full flex items-center justify-center gap-2 transition-all duration-300 py-2.5 group`}
                  >
                    <span>View All News &amp; Updates</span>
                    <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </Panel>
            )}
          </div>
        </div>
      </div>

      {/* ===================== 4. EXPLORE LEnSE ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
        <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-7 sm:p-11 lg:p-14 shadow-[0_24px_60px_rgba(17,34,80,0.18)]">
            <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
            <div className="animate-ep-drift motion-reduce:animate-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />
            <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-7s] absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                <div>
                  <Eyebrow light>LEnSE Community</Eyebrow>
                  <h2 className="font-serif text-3xl sm:text-5xl leading-[1.04] font-medium tracking-tight">
                    Research, learning &amp; <em className="italic font-normal text-[#E0C58F]">sustainability.</em>
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-[#D9CBC2] max-w-md leading-relaxed">
                  Discover upcoming workshops, flagship STEM programmes, and ways to collaborate with the LEnSE team.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ===================== 5. LIGHTBOX ===================== */}
      {lightbox !== null && (
        <Lightbox items={gallery} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
      )}

      {/* ===================== 6. SHARE MODAL ===================== */}
      {shareModalOpen && (
        <div
          className="animate-ep-pop fixed inset-0 z-50 bg-[#112250]/75 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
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
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#3C507D] block">Share Story</span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#112250] leading-tight mt-0.5 line-clamp-1">{news.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                aria-label="Close share modal"
                className="w-9 h-9 rounded-full bg-[#ECE4D9] hover:bg-[#112250] text-[#112250] hover:text-[#E0C58F] hover:rotate-90 hover:scale-105 flex items-center justify-center transition-all duration-300 shrink-0 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {shareItems.map(({ label, Icon, href, onClick, external }, i) => {
                const inner = (
                  <>
                    <span className="w-10 h-10 rounded-full bg-[#F5F0E9] group-hover:bg-[#E0C58F] text-[#112250] group-hover:scale-110 group-hover:-rotate-6 flex items-center justify-center transition-all duration-300">
                      <Icon size={18} />
                    </span>
                    <span className="text-xs font-semibold">{label}</span>
                  </>
                );
                const style = { animationDelay: `${i * 50}ms` };
                const cls = `${SHARE_BTN} animate-ep-pop motion-reduce:animate-none`;
                return href ? (
                  <a key={label} href={href} onMouseMove={spot} style={style} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    {inner}
                  </a>
                ) : (
                  <button key={label} type="button" onClick={onClick} onMouseMove={spot} style={style} className={cls}>
                    {inner}
                  </button>
                );
              })}
            </div>

            {igCopied && (
              <p className="animate-ep-pop text-xs text-[#112250] bg-[#E0C58F]/35 border border-[#E0C58F] rounded-xl px-3.5 py-2 font-medium">
                Link copied! Paste it into your Instagram Story link or DM.
              </p>
            )}

            <div className="flex items-center gap-2 p-2 rounded-full bg-[#ECE4D9]/80 border border-[#D9CBC2] hover:border-[#112250]/40 transition-colors duration-300">
              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-0 pl-3 text-xs font-medium text-[#112250] hover:text-[#3C507D] underline underline-offset-2 decoration-[#E0C58F] truncate transition-colors"
              >
                {shareUrl}
              </a>
              <button
                type="button"
                onClick={copyCurrentUrl}
                className={`${TW_SHINE} inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#E0C58F] text-xs font-semibold transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shrink-0 cursor-pointer`}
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