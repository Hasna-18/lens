// 'use client';
// import React, { useState, useEffect, useLayoutEffect } from 'react';
// import Link from 'next/link';
// import {
//   ArrowRight,
//   Users,
//   GraduationCap,
//   BookOpen,
//   FlaskConical,
//   Mail,
//   MapPin,
//   Calendar,
//   CheckCircle2,
//   ChevronLeft,
//   ChevronRight,
//   Shield,
//   Clock
// } from 'lucide-react';
// import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
// import { sortEventsLatestFirst } from '../../lib/eventUtils';
// import LoadingSpinner from '../../components/LoadingSpinner';

// const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// /* Shared typography matching Home page */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const Wrap = ({ children, className = '' }) => (
//   <div className={`relative max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 ${className}`}>{children}</div>
// );

// function SectionTag({ text, light = false, className = '' }) {
//   return (
//     <div className={`flex items-center gap-2 select-none ${className}`}>
//       <span className={`text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] uppercase ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
//         {text}
//       </span>
//       <span className={`w-8 sm:w-12 h-[1.5px] ${light ? 'bg-[#E0C58F]/70' : 'bg-[#E0C58F]'}`} />
//     </div>
//   );
// }

// function getCategoryIcon(catName) {
//   const c = (catName || '').toLowerCase();
//   if (c.includes('conf')) return Users;
//   if (c.includes('work')) return BookOpen;
//   if (c.includes('train') || c.includes('course') || c.includes('lect')) return GraduationCap;
//   if (c.includes('stem') || c.includes('lab')) return FlaskConical;
//   if (c.includes('outreach') || c.includes('comm')) return Shield;
//   return Calendar;
// }

// function formatEventsList(data) {
//   if (!Array.isArray(data)) return [];
//   const sorted = sortEventsLatestFirst(data);
//   return sorted.map(item => ({
//     ...item,
//     id: item.id,
//     slug: item.slug || String(item.id),
//     categoryTag: item.categoryTag || (item.category ? item.category.toUpperCase() : 'EVENT'),
//     category: item.category || item.filterType || 'Events',
//     filterType: item.filterType || item.category || 'Events',
//     title: item.title,
//     subtitle: item.subtitle || '',
//     location: item.location || (item.details && item.details.venue) || 'Thiruvananthapuram, Kerala',
//     duration: item.duration || (item.details && item.details.time) || '2 Days Event',
//     dateDay: item.dateDay || item.date_day || '14',
//     dateMonth: item.dateMonth || item.date_month || 'MAR',
//     dateYear: item.dateYear || item.date_year || '2025'
//   }));
// }

// export default function EventsPage() {
//   const [events, setEvents] = useState(() => {
//     const cached = getFromCache('clese_events_cache');
//     return cached && cached.length > 0 ? formatEventsList(cached) : [];
//   });
//   const [loading, setLoading] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState('All');
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 5;
//   const [email, setEmail] = useState('');
//   const [subscribed, setSubscribed] = useState(false);

//   const [settings, setSettings] = useState(() => {
//     const cached = getFromCache('clese_event_settings_cache');
//     return cached && cached.stat1Number ? cached : {
//       stat1Number: '56+', stat1Text: 'Gifted Students<br/>Supported',
//       stat2Number: '44', stat2Text: 'Schools in<br/>Kerala',
//       stat3Number: '41', stat3Text: 'Educational<br/>Districts',
//       stat4Number: '6+', stat4Text: 'Programmes<br/>Organized',
//       featuredInitiatives: [],
//       newsletterTitle: 'Stay updated',
//       newsletterText: 'Subscribe to our newsletter for upcoming events, insights and more.'
//     };
//   });

//   useIsomorphicLayoutEffect(() => {
//     let isMounted = true;

//     const cached = getFromCache('clese_events_cache');
//     if (cached && Array.isArray(cached) && cached.length > 0) {
//       const list = formatEventsList(cached);
//       setEvents(list);
//       setLoading(false);
//       list.forEach(e => {
//         const s = e.slug || e.id;
//         if (s) setInCache(`clese_event_${s}_cache`, e);
//       });
//     }

//     fetchWithCache('/api/events', 'clese_events_cache', formatEventsList)
//       .then((formatted) => {
//         if (isMounted && Array.isArray(formatted) && formatted.length > 0) {
//           setEvents(formatted);
//           setLoading(false);
//           formatted.forEach(e => {
//             const s = e.slug || e.id;
//             if (s) setInCache(`clese_event_${s}_cache`, e);
//           });
//         }
//       })
//       .catch((err) => {
//         console.warn('Events fetch notice:', err.message);
//       })
//       .finally(() => {
//         if (isMounted) setLoading(false);
//       });

//     const cachedSettings = getFromCache('clese_event_settings_cache');
//     if (cachedSettings && cachedSettings.stat1Number) {
//       setSettings(prev => ({ ...prev, ...cachedSettings }));
//     }
//     fetchWithCache('/api/event-settings', 'clese_event_settings_cache', (d) => d)
//       .then((data) => {
//         if (isMounted && data && data.stat1Number) {
//           setSettings(prev => ({ ...prev, ...data }));
//         }
//       })
//       .catch((err) => console.warn('Event settings fetch notice:', err.message));

//     prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
//     prefetchEndpoint('/api/news', 'clese_news_cache');
//     prefetchEndpoint('/api/resources', 'clese_resources_cache');

//     return () => {
//       isMounted = false;
//     };
//   }, []);

//   const categories = [
//     {
//       name: 'Conferences',
//       icon: Users,
//       desc: 'Global perspectives\non education.'
//     },
//     {
//       name: 'Workshops',
//       icon: BookOpen,
//       desc: 'Hands-on learning\nand skill building.'
//     },
//     {
//       name: 'Training Programmes',
//       icon: GraduationCap,
//       desc: 'Capacity building\nfor educators.'
//     },
//     {
//       name: 'STEM Labs',
//       icon: FlaskConical,
//       desc: 'Experiential learning\nand innovation.'
//     },
//     {
//       name: 'Outreach & Community',
//       icon: Shield,
//       desc: 'Engaging communities\nfor change.'
//     },
//   ];

//   const filteredEvents = selectedCategory === 'All'
//     ? events
//     : events.filter(e => {
//       const cat = (e.category || '').toLowerCase();
//       const filt = (e.filterType || '').toLowerCase();
//       const tag = (e.categoryTag || '').toLowerCase();
//       const target = selectedCategory.toLowerCase();

//       if (filt === target || cat === target || tag === target) return true;
//       if (target === 'conferences' && (cat.includes('conf') || filt.includes('conf'))) return true;
//       if (target === 'workshops' && (cat.includes('work') || filt.includes('work'))) return true;
//       if (target === 'training programmes' && (cat.includes('train') || cat.includes('course') || cat.includes('lect') || filt.includes('train') || filt.includes('course') || filt.includes('lect'))) return true;
//       if (target === 'stem labs' && (cat.includes('stem') || filt.includes('stem') || tag.includes('stem'))) return true;
//       if (target === 'outreach & community' && (cat.includes('outreach') || cat.includes('comm') || filt.includes('outreach') || filt.includes('comm'))) return true;
//       return false;
//     });

//   const totalEvents = filteredEvents.length;
//   const totalPages = Math.ceil(totalEvents / itemsPerPage);
//   const paginatedEvents = filteredEvents.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handleCategorySelect = (catName) => {
//     setSelectedCategory(catName === selectedCategory ? 'All' : catName);
//     setCurrentPage(1);
//   };

//   const handlePageChange = (page) => {
//     if (typeof page === 'number' && page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//       if (typeof window !== 'undefined') {
//         const el = document.getElementById('events-section');
//         if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       }
//     }
//   };

//   const getPageNumbers = () => {
//     if (totalPages <= 7) {
//       return Array.from({ length: totalPages }, (_, i) => i + 1);
//     }
//     const pages = [];
//     if (currentPage <= 4) {
//       pages.push(1, 2, 3, 4, 5, '...', totalPages);
//     } else if (currentPage >= totalPages - 3) {
//       pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
//     } else {
//       pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
//     }
//     return pages;
//   };

//   const handleSubscribe = (e) => {
//     e.preventDefault();
//     if (!email) return;
//     setSubscribed(true);
//     setTimeout(() => {
//       setEmail('');
//       setSubscribed(false);
//     }, 4000);
//   };

//   return (
//     <div
//       className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] pb-20 sm:pb-24 relative"
//       style={SANS}
//     >
//       {/* Organic Background Contours & Golden Flowing Waves (Home Theme) */}
//       <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
//         <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
//           <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
//         </svg>
//       </div>

//       <div className="absolute top-[18%] left-0 right-0 w-full h-[520px] pointer-events-none opacity-50 z-0 overflow-hidden">
//         <svg viewBox="0 0 1440 400" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
//           <path
//             d="M-50,220 C280,380 480,100 850,250 C1200,380 1350,140 1500,200"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeDasharray="6 8"
//           />
//           <path
//             d="M-50,240 C300,390 500,120 860,260 C1220,390 1360,160 1500,220"
//             stroke="currentColor"
//             strokeWidth="1.2"
//             opacity="0.6"
//           />
//         </svg>
//       </div>

//       <div className="absolute top-[62%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
//         <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
//           <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
//         </svg>
//       </div>

//       {/* ============================================================ */}
//       {/* 1. HERO SECTION (HOME EDITORIAL THEME)                       */}
//       {/* ============================================================ */}
//       <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-10 sm:pb-16 z-10">
//         <Wrap>
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

//             {/* Left Narrative */}
//             <div className="lg:col-span-6 space-y-4 sm:space-y-6">
//               <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
//                 <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
//                 <span className="text-[#D9CBC2]">&gt;</span>
//                 <span className="text-[#112250] font-semibold">Events</span>
//               </div>

//               <div className="flex items-center gap-2">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
//                   LENSE EVENTS
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
//               </div>

//               <h1
//                 style={SERIF}
//                 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
//               >
//                 Events that<br />
//                 <span className="italic font-normal text-[#3C507D]">inspire change.</span>
//               </h1>

//               <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
//                 Discover seminars, workshops, conferences and training programmes that bring people together to share knowledge, spark ideas and create a more sustainable future.
//               </p>

//               <div className="flex flex-wrap items-center gap-3 pt-2">
//                 <a
//                   href="#events-section"
//                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98]"
//                 >
//                   <span>Explore All Events</span>
//                   <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//                 </a>

//                 <Link
//                   href="/about"
//                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98]"
//                 >
//                   <span>About LEnSE</span>
//                   <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </div>

//             {/* Right Column: Framed Hero Image + Floating Events Stat Card */}
//             <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
//               <div className="relative w-full max-w-[600px] aspect-[4/3] sm:aspect-[16/11]">
//                 <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[106%] h-[106%] bg-[#3C507D]/10 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[40px] rounded-bl-[40px] pointer-events-none -rotate-2" />
//                 <div className="absolute -inset-2.5 sm:-inset-3 rounded-tl-[74px] rounded-br-[74px] rounded-tr-[32px] rounded-bl-[32px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

//                 <div className="relative w-full h-full rounded-tl-[66px] rounded-br-[66px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
//                   <img
//                     src="/events/conference.jpg"
//                     alt="LEnSE Conferences & Workshops"
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                     onError={(e) => { e.currentTarget.src = '/campus_building.jpg'; }}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/20 via-transparent to-transparent pointer-events-none" />
//                 </div>

//                 {/* Floating Upcoming Events Summary Pill Card */}
//                 <div className="absolute -bottom-5 left-4 sm:-bottom-6 sm:-left-6 bg-[#F5F0E9]/95 backdrop-blur-md p-4 sm:p-5 rounded-3xl border border-[#D9CBC2] shadow-[0_14px_35px_rgba(17,34,80,0.12)] w-48 sm:w-56 z-20">
//                   <div className="w-9 h-9 rounded-full bg-[#F5F0E9] border border-[#E0C58F] flex items-center justify-center absolute -top-4 -right-3 text-[#112250] shadow-xs">
//                     <Calendar size={16} strokeWidth={1.8} />
//                   </div>
//                   <p className="text-[10px] font-semibold text-[#3C507D] uppercase tracking-[0.2em] mb-1">
//                     Upcoming Events
//                   </p>
//                   <h3 style={SERIF} className="text-3xl sm:text-4xl text-[#112250] leading-none font-normal mb-1.5">
//                     {events.length > 0 ? `${events.length}+` : '18+'}
//                   </h3>
//                   <div className="w-8 h-[2px] bg-[#E0C58F] rounded-full mb-1.5" />
//                   <p className="text-[11px] text-[#3C507D] leading-snug font-normal">
//                     Innovative, inclusive and sustainable learning programmes.
//                   </p>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </Wrap>
//       </section>

//       <Wrap className="space-y-10 sm:space-y-14 relative z-10 mt-6 sm:mt-4">

//         {/* ============================================================ */}
//         {/* 2. FIVE CATEGORY FILTER DOCK (HOME CAPSULE STYLE)            */}
//         {/* ============================================================ */}
//         <div className="bg-[#F5F0E9]/95 backdrop-blur-md rounded-[2rem] border border-[#D9CBC2] shadow-[0_6px_30px_rgba(17,34,80,0.06)] p-2.5 sm:p-4">
//           <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/50 gap-2 sm:gap-0">
//             {categories.map((cat, i) => {
//               const isSelected = selectedCategory === cat.name;
//               const Icon = cat.icon;
//               return (
//                 <button
//                   type="button"
//                   key={i}
//                   onClick={() => handleCategorySelect(cat.name)}
//                   className={`flex flex-col items-center text-center px-2 sm:px-4 py-3 sm:py-4 group transition-all duration-200 rounded-2xl cursor-pointer ${isSelected
//                       ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
//                       : 'hover:bg-[#D9CBC2]/30 text-[#112250]'
//                     }`}
//                 >
//                   <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-2.5 transition-all duration-200 border ${isSelected
//                       ? 'bg-[#E0C58F] border-[#E0C58F] text-[#112250]'
//                       : 'bg-[#F5F0E9] border-[#D9CBC2] text-[#112250] group-hover:border-[#E0C58F] group-hover:scale-105'
//                     }`}>
//                     <Icon size={19} strokeWidth={1.7} />
//                   </div>

//                   <h4 style={SERIF} className={`text-lg sm:text-xl font-normal tracking-tight mb-1 leading-tight transition-colors ${isSelected ? 'text-[#F5F0E9]' : 'text-[#112250] group-hover:text-[#3C507D]'}`}>
//                     {cat.name}
//                   </h4>

//                   <p className={`text-xs leading-snug whitespace-pre-line font-normal ${isSelected ? 'text-[#D9CBC2]' : 'text-[#3C507D]'}`}>
//                     {cat.desc}
//                   </p>
//                 </button>
//               );
//             })}
//           </div>
//         </div>

//         {/* ============================================================ */}
//         {/* 3. MAIN SECTION: UPCOMING EVENTS TIMELINE + SIDEBAR          */}
//         {/* ============================================================ */}
//         <div id="events-section" className="scroll-mt-24 sm:scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-2 items-start">

//           {/* Left Column: Events Timeline */}
//           <div className="lg:col-span-8 space-y-5 sm:space-y-6">

//             <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#D9CBC2]/70">
//               <div className="space-y-1">
//                 <SectionTag text="UPCOMING EVENTS" />
//                 <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
//                   Explore what&apos;s <span className="italic font-normal text-[#3C507D]">next.</span>
//                 </h2>
//               </div>

//               <button
//                 onClick={() => { setSelectedCategory('All'); setCurrentPage(1); }}
//                 className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] text-xs sm:text-[13px] font-medium tracking-wide text-[#112250] hover:bg-[#D9CBC2]/35 flex items-center gap-2 transition shadow-xs cursor-pointer"
//               >
//                 <span>View All Events</span>
//                 <ArrowRight size={13} />
//               </button>
//             </div>

//             <div className="space-y-4">
//               {loading ? (
//                 <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-12 text-center shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
//                   <LoadingSpinner message="Fetching upcoming events..." />
//                 </div>
//               ) : paginatedEvents.length === 0 ? (
//                 <div className="bg-[#F5F0E9] border border-[#D9CBC2] text-center py-12 rounded-3xl p-8 shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
//                   <div className="w-12 h-12 bg-[#F5F0E9] border border-[#D9CBC2] rounded-full flex items-center justify-center text-[#112250] mx-auto mb-3">
//                     <Calendar size={22} />
//                   </div>
//                   <h3 style={SERIF} className="text-2xl font-normal text-[#112250] mb-1">No events found in this category</h3>
//                   <p className="text-xs text-[#3C507D] max-w-sm mx-auto mb-4">
//                     Check back soon for upcoming announcements in this category.
//                   </p>
//                   <button
//                     onClick={() => { setSelectedCategory('All'); setCurrentPage(1); }}
//                     className="px-5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-medium tracking-wide transition shadow-sm cursor-pointer"
//                   >
//                     Show All Events
//                   </button>
//                 </div>
//               ) : (
//                 paginatedEvents.map((evt) => {
//                   const targetSlug = evt.slug || evt.id;
//                   const eventUrl = `/events/${targetSlug}`;

//                   const handleWarmSlug = () => {
//                     setInCache(`clese_event_${targetSlug}_cache`, evt);
//                     prefetchEndpoint(`/api/events/${encodeURIComponent(targetSlug)}`, `clese_event_${targetSlug}_cache`);
//                   };

//                   return (
//                     <Link
//                       key={evt.id}
//                       href={eventUrl}
//                       prefetch={true}
//                       onMouseEnter={handleWarmSlug}
//                       onTouchStart={handleWarmSlug}
//                       onFocus={handleWarmSlug}
//                       className="block group"
//                     >
//                       <div className="flex items-center gap-3 sm:gap-5">

//                         {/* Left Date Column */}
//                         <div className="w-12 sm:w-16 text-center shrink-0">
//                           <span style={SERIF} className="block text-2xl sm:text-3xl font-normal text-[#112250] leading-none">
//                             {evt.dateDay}
//                           </span>
//                           <span className="block text-[10px] sm:text-[11px] font-semibold text-[#3C507D] mt-1 uppercase tracking-wider">
//                             {evt.dateMonth}
//                           </span>
//                           <span className="block text-[9px] sm:text-[10px] text-[#3C507D]/80 font-normal">
//                             {evt.dateYear}
//                           </span>
//                         </div>

//                         {/* Event Card */}
//                         <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] hover:border-[#E0C58F] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.09)] flex-1 p-3.5 sm:p-5 flex items-center gap-3.5 sm:gap-5 hover:-translate-y-1 transition-all duration-300 w-full relative min-w-0 overflow-hidden">

//                           {/* Image Thumbnail */}
//                           <div className="w-[84px] min-w-[84px] sm:w-[155px] sm:min-w-[155px] h-[72px] sm:h-[105px] rounded-2xl overflow-hidden shrink-0 bg-[#F5F0E9] relative border border-[#D9CBC2]/70">
//                             <img
//                               src={evt.imageUrl}
//                               alt={evt.title}
//                               loading="lazy"
//                               decoding="async"
//                               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out absolute inset-0 block"
//                               onError={(e) => {
//                                 e.currentTarget.src = '/events/conference.jpg';
//                               }}
//                             />
//                           </div>

//                           {/* Content Area */}
//                           <div className="flex-1 py-0.5 sm:py-1 w-full flex flex-col justify-center min-w-0">
//                             <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#E0C58F]/30 text-[#112250] border border-[#E0C58F] mb-1.5 w-max">
//                               {evt.categoryTag || evt.category}
//                             </span>

//                             <h3 style={SERIF} className="text-lg sm:text-xl font-normal text-[#112250] tracking-tight leading-snug mb-1 group-hover:text-[#3C507D] transition-colors line-clamp-1 sm:line-clamp-2">
//                               {evt.title}
//                             </h3>

//                             <p className="text-xs sm:text-[13px] text-[#3C507D] leading-relaxed line-clamp-1 sm:line-clamp-2 mb-2 font-normal">
//                               {evt.subtitle || evt.desc || 'Explore collaborative learning and sustainability education initiatives.'}
//                             </p>

//                             <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-[#3C507D] font-normal">
//                               <span className="flex items-center gap-1.5 truncate">
//                                 <MapPin size={12} className="text-[#3C507D] shrink-0" />
//                                 {evt.location || 'Kazhakkoottam, Kerala'}
//                               </span>
//                               <span className="flex items-center gap-1.5">
//                                 <Clock size={12} className="text-[#3C507D] shrink-0" />
//                                 {evt.duration || 'Session'}
//                               </span>
//                             </div>
//                           </div>

//                           {/* Right Circular Arrow Button (Matching Home Program Cards) */}
//                           <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] text-[#F5F0E9] group-hover:text-[#112250] flex items-center justify-center shadow-xs group-hover:scale-105 transition-all duration-300 shrink-0">
//                             <ArrowRight size={13} strokeWidth={2} />
//                           </div>

//                         </div>
//                       </div>
//                     </Link>
//                   );
//                 })
//               )}
//             </div>

//             {/* Pagination Controls */}
//             {totalPages > 1 && (
//               <div className="flex items-center justify-center gap-2 pt-4 sm:pt-6">
//                 <button
//                   onClick={() => handlePageChange(currentPage - 1)}
//                   disabled={currentPage === 1}
//                   className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:border-[#E0C58F] hover:bg-[#D9CBC2]/35 transition disabled:opacity-35 disabled:cursor-not-allowed shadow-xs cursor-pointer"
//                   title="Previous Page"
//                   aria-label="Previous Page"
//                 >
//                   <ChevronLeft size={14} />
//                 </button>

//                 {getPageNumbers().map((page, idx) => {
//                   if (page === '...') {
//                     return (
//                       <span key={`ellipsis-${idx}`} className="w-5 text-center text-xs text-[#3C507D]/80 select-none">
//                         ...
//                       </span>
//                     );
//                   }
//                   const isCurrent = currentPage === page;
//                   return (
//                     <button
//                       key={page}
//                       onClick={() => handlePageChange(page)}
//                       className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${isCurrent
//                           ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
//                           : 'bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D] hover:text-[#112250] hover:border-[#E0C58F]'
//                         }`}
//                       aria-label={`Page ${page}`}
//                       aria-current={isCurrent ? 'page' : undefined}
//                     >
//                       {page}
//                     </button>
//                   );
//                 })}

//                 <button
//                   onClick={() => handlePageChange(currentPage + 1)}
//                   disabled={currentPage === totalPages}
//                   className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:border-[#E0C58F] hover:bg-[#D9CBC2]/35 transition disabled:opacity-35 disabled:cursor-not-allowed shadow-xs cursor-pointer"
//                   title="Next Page"
//                   aria-label="Next Page"
//                 >
//                   <ChevronRight size={14} />
//                 </button>
//               </div>
//             )}
//           </div>

//           {/* Right Column: Sidebar Stats */}
//           <div className="lg:col-span-4 space-y-6">
//             <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-6 shadow-[0_10px_35px_rgba(17,34,80,0.06)]">
//               <div className="pb-3.5 mb-4 border-b border-[#D9CBC2]/60">
//                 <SectionTag text="LIVE IMPACT STATISTICS" />
//               </div>
//               <div className="grid grid-cols-2 gap-3.5">
//                 {[
//                   { num: settings.stat1Number, text: settings.stat1Text },
//                   { num: settings.stat2Number, text: settings.stat2Text },
//                   { num: settings.stat3Number, text: settings.stat3Text },
//                   { num: settings.stat4Number, text: settings.stat4Text }
//                 ].map((stat, i) => (
//                   <div key={i} className="p-4 rounded-2xl bg-[#F5F0E9]/85 border border-[#D9CBC2]/70 hover:border-[#E0C58F] hover:-translate-y-0.5 transition duration-300">
//                     <span style={SERIF} className="text-2xl sm:text-3xl font-normal leading-none block mb-1 text-[#112250]">
//                       {stat.num}
//                     </span>
//                     <span
//                       className="text-[11px] text-[#3C507D] block font-medium leading-snug"
//                       dangerouslySetInnerHTML={{ __html: stat.text }}
//                     />
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* ============================================================ */}
//         {/* 4. FEATURED MOVEMENT BANNER (HOME NAVY BANNER THEME)         */}
//         {/* ============================================================ */}
//         <div className="pt-2">
//           <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(17,34,80,0.25)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative overflow-hidden">
//             <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
//             <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" />

//             {/* Left Copy */}
//             <div className="md:col-span-7 space-y-3 sm:space-y-4 relative z-10">
//               <SectionTag text="LENSE MOVEMENT" light />
//               <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] tracking-tight leading-[1.15]">
//                 Be a part of<br />
//                 <span className="italic font-normal text-[#E0C58F]">the movement.</span>
//               </h2>

//               <p className="text-[#D9CBC2] text-xs sm:text-sm leading-relaxed max-w-md font-normal">
//                 Join inspiring events, academic programs and research workshops that create real-world educational impact.
//               </p>

//               <div className="pt-2">
//                 <Link
//                   href="/about"
//                   className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] text-xs sm:text-[13px] font-medium tracking-wide transition-all duration-200 shadow-sm hover:scale-[1.02] active:scale-[0.98]"
//                 >
//                   <span>Explore About LEnSE</span>
//                   <ArrowRight size={13} />
//                 </Link>
//               </div>
//             </div>

//             {/* Right Visual Image */}
//             <div className="md:col-span-5 relative z-10 flex justify-center md:justify-end">
//               <div className="w-full max-w-[340px] h-[190px] sm:h-[220px] rounded-3xl overflow-hidden shadow-2xl relative border-2 border-[#E0C58F]/60 bg-[#112250] group">
//                 <img
//                   src="/about/about4.png"
//                   alt="Be a part of the movement"
//                   className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
//                   onError={(e) => {
//                     e.currentTarget.src = '/events/sustainability.jpg';
//                   }}
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/90 via-[#112250]/25 to-transparent flex items-end justify-end p-5">
//                   <div style={SERIF} className="text-right text-[#F5F0E9] italic text-sm sm:text-base leading-tight">
//                     Learning today,<br /><span className="text-[#E0C58F]">leading tomorrow.</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* ============================================================ */}
//         {/* 5. STAY UPDATED NEWSLETTER                                   */}
//         {/* ============================================================ */}
//         <div className="pt-2">
//           <div className="bg-[#F5F0E9] rounded-[2rem] border border-[#D9CBC2] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_35px_rgba(17,34,80,0.06)]">

//             <div className="flex items-center gap-4 w-full md:w-auto">
//               <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
//                 <Mail size={22} strokeWidth={1.75} />
//               </div>
//               <div>
//                 <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight">
//                   {settings.newsletterTitle || 'Stay updated'}
//                 </h3>
//                 <p className="text-xs sm:text-sm text-[#3C507D] mt-1 max-w-md font-normal">
//                   {settings.newsletterText || 'Subscribe to our newsletter for upcoming events, insights and more.'}
//                 </p>
//               </div>
//             </div>

//             <div className="w-full md:w-auto shrink-0">
//               {subscribed ? (
//                 <div className="flex items-center gap-2 text-xs font-semibold text-[#112250] bg-[#F5F0E9] border border-[#E0C58F] px-6 py-3 rounded-full shadow-xs">
//                   <CheckCircle2 size={16} className="text-[#112250]" />
//                   <span>Thank you for subscribing!</span>
//                 </div>
//               ) : (
//                 <form
//                   onSubmit={handleSubscribe}
//                   className="bg-[#F5F0E9] rounded-full p-1.5 pl-5 pr-1.5 flex items-center border border-[#D9CBC2] focus-within:border-[#112250] w-full sm:w-[340px] md:w-[360px] transition-colors"
//                 >
//                   <input
//                     type="email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                     placeholder="Enter your email"
//                     className="text-xs text-[#112250] placeholder:text-[#3C507D]/65 bg-transparent border-0 outline-none ring-0 flex-1 font-medium min-w-0 pr-2"
//                   />
//                   <button
//                     type="submit"
//                     className="w-9 h-9 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] flex items-center justify-center transition shadow-sm hover:scale-105 active:scale-95 shrink-0 cursor-pointer"
//                     title="Subscribe"
//                     aria-label="Subscribe"
//                   >
//                     <ArrowRight size={14} />
//                   </button>
//                 </form>
//               )}
//             </div>

//           </div>
//         </div>

//       </Wrap>
//     </div>
//   );
// }

'use client';
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Users,
  GraduationCap,
  BookOpen,
  FlaskConical,
  Mail,
  MapPin,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Shield,
  Clock,
  LayoutGrid,
  Search,
  X
} from 'lucide-react';
import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
import { sortEventsLatestFirst } from '../../lib/eventUtils';
import LoadingSpinner from '../../components/LoadingSpinner';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Brand tokens
   ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const EVENTS_CSS = `
@keyframes ev-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ev-line  { from { transform: translateY(108%); } to { transform: none; } }
@keyframes ev-pop   { from { opacity: 0; transform: translateY(16px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes ev-arch  { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
@keyframes ev-draw  { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ev-marq  { to { transform: translateX(-50%); } }
@keyframes ev-spin  { to { transform: rotate(360deg); } }
@keyframes ev-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-40px,30px); } }
@keyframes ev-shim  { from { background-position: 100% 0; } to { background-position: -100% 0; } }
@keyframes ev-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes ev-ping  { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }

.ev-rise  { animation: ev-rise .8s cubic-bezier(.22,1,.36,1) both; }
.ev-line  { animation: ev-line 1s cubic-bezier(.22,1,.36,1) both; }
.ev-pop   { animation: ev-pop .6s cubic-bezier(.22,1,.36,1) both; }
.ev-arch  { animation: ev-arch .9s cubic-bezier(.22,1,.36,1) both; }
.ev-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ev-draw 1.2s cubic-bezier(.65,0,.35,1) 1.1s forwards; }
.ev-marq  { animation: ev-marq 40s linear infinite; }
.ev-marq:hover { animation-play-state: paused; }
.ev-spin  { animation: ev-spin 50s linear infinite; }
.ev-drift { animation: ev-drift 16s ease-in-out infinite; }
.ev-float { animation: ev-float 6s ease-in-out infinite; }
.ev-ping  { animation: ev-ping 2s ease-out infinite; }

.ev-shimmer {
  background: linear-gradient(100deg, #E0C58F 0%, #E0C58F 38%, #FFF4D6 50%, #E0C58F 62%, #E0C58F 100%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: ev-shim 5s ease-in-out 1.8s infinite;
}

.ev-shine { position: relative; overflow: hidden; }
.ev-shine::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 32%, rgba(255,255,255,.5) 50%, transparent 68%);
  transform: translateX(-130%); transition: transform .9s ease;
}
.ev-shine:hover::after { transform: translateX(130%); }

.ev-spot { position: relative; }
.ev-spot::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: radial-gradient(360px circle at var(--sx, 50%) var(--sy, 50%), rgba(224,197,143,.28), transparent 62%);
  opacity: 0; transition: opacity .35s ease;
}
.ev-spot:hover::after { opacity: 1; }

.ev-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }
.ev-root a:focus-visible, .ev-root button:focus-visible, .ev-root input:focus-visible { outline: 2px solid #E0C58F; outline-offset: 3px; }
.ev-scroll::-webkit-scrollbar { display: none; }
.ev-scroll { scrollbar-width: none; }

@media (prefers-reduced-motion: reduce) {
  .ev-rise,.ev-line,.ev-pop,.ev-arch,.ev-marq,.ev-spin,.ev-drift,.ev-shimmer,.ev-float,.ev-ping,.ev-wm { animation: none !important; }
  .ev-draw { stroke-dashoffset: 0; animation: none !important; }
  .ev-shine::after { display: none; }
}

@keyframes ev-sweep { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes ev-wm    { 0%,100% { transform: translateX(0); } 50% { transform: translateX(-3%); } }

.ev-wm { animation: ev-wm 22s ease-in-out infinite; -webkit-text-stroke: 1.5px rgba(60,80,125,.14); color: transparent; }
.ev-card { transform-style: preserve-3d; }
.ev-card .ev-badge { opacity: 0; transform: translate(-8px, 8px) scale(.8); transition: all .5s cubic-bezier(.22,1,.36,1); }
.ev-card:hover .ev-badge { opacity: 1; transform: none; }
.ev-card .ev-pill { transition: transform .5s cubic-bezier(.22,1,.36,1); }
.ev-card:hover .ev-pill { transform: translateY(-4px); }
.ev-card .ev-meta > span { transition: transform .45s cubic-bezier(.22,1,.36,1); }
.ev-card:hover .ev-meta > span:nth-child(2) { transform: translateX(5px); }
.ev-card:hover .ev-meta > span:nth-child(1) { transform: translateX(3px); }
.ev-feat-title { background-image: linear-gradient(#E0C58F,#E0C58F); background-repeat: no-repeat; background-size: 0 2px; background-position: 0 100%; transition: background-size .7s cubic-bezier(.22,1,.36,1); }
.group:hover .ev-feat-title { background-size: 100% 2px; }
`;

/* ---------- helpers ---------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') {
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
    up: 'translate3d(0,34px,0)',
    left: 'translate3d(-40px,0,0)',
    right: 'translate3d(40px,0,0)',
    scale: 'scale(.94)',
    fade: 'none'
  }[variant];
  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : hidden,
        transition: 'opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </Tag>
  );
}

function RevealText({ as: Tag = 'h2', parts, className = '', style, delay = 0 }) {
  const [ref, shown] = useInView(0.2);
  let w = 0;
  return (
    <Tag ref={ref} className={className} style={style}>
      {parts.map((p, pi) =>
        p.t
          .split(' ')
          .filter(Boolean)
          .map((word) => {
            const i = w++;
            return (
              <React.Fragment key={`${pi}-${i}`}>
                <span className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em] pr-[0.06em]">
                  <span
                    className={`inline-block ${p.c || ''}`}
                    style={{
                      transform: shown ? 'translateY(0)' : 'translateY(112%)',
                      transition: 'transform 1s cubic-bezier(.22,1,.36,1)',
                      transitionDelay: `${delay + i * 60}ms`
                    }}
                  >
                    {word}
                  </span>
                </span>{' '}
              </React.Fragment>
            );
          })
      )}
    </Tag>
  );
}

function Eyebrow({ children, light = false }) {
  const [ref, shown] = useInView(0.5);
  return (
    <div ref={ref} className="flex items-center gap-3 mb-4">
      <span
        className="h-px bg-[#E0C58F] block"
        style={{ width: shown ? 32 : 0, transition: 'width .9s cubic-bezier(.22,1,.36,1)' }}
      />
      <span
        className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'none' : 'translateX(-10px)',
          transition: 'opacity .7s ease .25s, transform .7s cubic-bezier(.22,1,.36,1) .25s'
        }}
      >
        {children}
      </span>
    </div>
  );
}

/* Numbers count up once when scrolled into view. "56+" -> counts 0..56 then keeps "+" */
function CountUp({ value, className = '', style }) {
  const [ref, shown] = useInView(0.4);
  const str = String(value ?? '');
  const match = str.match(/^(\D*)(\d+)(.*)$/);
  const target = match ? parseInt(match[2], 10) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!shown || !match) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(target); return; }
    let raf;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown, target]);
  if (!match) return <span ref={ref} className={className} style={style}>{str}</span>;
  return (
    <span ref={ref} className={className} style={style}>
      {match[1]}{n}{match[3]}
    </span>
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

function formatEventsList(data) {
  if (!Array.isArray(data)) return [];
  const sorted = sortEventsLatestFirst(data);
  return sorted.map(item => ({
    ...item,
    id: item.id,
    slug: item.slug || String(item.id),
    categoryTag: item.categoryTag || (item.category ? item.category.toUpperCase() : 'EVENT'),
    category: item.category || item.filterType || 'Events',
    filterType: item.filterType || item.category || 'Events',
    title: item.title,
    subtitle: item.subtitle || '',
    location: item.location || (item.details && item.details.venue) || 'Thiruvananthapuram, Kerala',
    duration: item.duration || (item.details && item.details.time) || '2 Days Event',
    dateDay: item.dateDay || item.date_day || '14',
    dateMonth: item.dateMonth || item.date_month || 'MAR',
    dateYear: item.dateYear || item.date_year || '2025'
  }));
}

const CATEGORIES = [
  { name: 'Conferences', icon: Users },
  { name: 'Workshops', icon: BookOpen },
  { name: 'Training Programmes', icon: GraduationCap },
  { name: 'STEM Labs', icon: FlaskConical },
  { name: 'Outreach & Community', icon: Shield }
];

function formatDateDayLines(raw) {
  const str = String(raw || '').trim();
  if (!str) return [''];
  const rangeParts = str
    .split(/\s*(?:[-–—]|\bto\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (rangeParts.length > 1) {
    return rangeParts.map((part, idx) => (idx < rangeParts.length - 1 ? `${part}-` : part));
  }
  const multiParts = str
    .split(/\s*(?:[,/&]|\band\b)\s*/i)
    .map((s) => s.trim())
    .filter(Boolean);
  if (multiParts.length > 1) return multiParts;
  return [str];
}

function FeaturedEvent({ evt, warm }) {
  const [ref, shown] = useInView(0.2);
  const slug = evt.slug || evt.id;
  return (
    <div ref={ref} className="mb-12">
      <Link
        href={`/events/${slug}`}
        prefetch={true}
        onMouseEnter={() => warm(evt)}
        onMouseMove={spot}
        className="ev-spot group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[2rem] bg-[#112250] text-[#F5F0E9] shadow-[0_30px_70px_rgba(17,34,80,0.28)]"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'none' : 'translateY(40px) scale(.97)',
          transition: 'opacity 1s cubic-bezier(.22,1,.36,1), transform 1s cubic-bezier(.22,1,.36,1)'
        }}
      >
        <div className="ev-grain absolute inset-0 pointer-events-none" />
        <div className="ev-drift absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

        <div className="relative lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between gap-10 order-2 lg:order-1">
          <div>
            <span className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F5F0E9]/10 border border-[#F5F0E9]/15 text-xs font-medium text-[#E0C58F]">
              <span className="relative flex w-2 h-2">
                <span className="ev-ping absolute inset-0 rounded-full bg-[#E0C58F]" />
                <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
              </span>
              Featured · {evt.categoryTag || evt.category}
            </span>

            <h3 style={SERIF} className="mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.04] font-medium tracking-tight">
              <span className="ev-feat-title">{evt.title}</span>
            </h3>
            <p className="mt-5 text-[#D9CBC2] leading-relaxed max-w-xl line-clamp-3">
              {evt.subtitle || evt.desc || 'Explore collaborative learning and sustainability education initiatives.'}
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="text-center">
                <CountUp value={String(evt.dateDay).match(/\d+/)?.[0] || '14'} style={SERIF} className="block text-6xl font-medium leading-none text-[#E0C58F]" />
                <span className="block mt-2 text-xs font-semibold tracking-widest uppercase text-[#D9CBC2]">{evt.dateMonth} {evt.dateYear}</span>
              </div>
              <span className="w-px h-14 bg-[#F5F0E9]/20" />
              <div className="space-y-1.5 text-sm text-[#D9CBC2]">
                <span className="flex items-center gap-2"><MapPin size={14} className="text-[#E0C58F]" />{evt.location}</span>
                <span className="flex items-center gap-2"><Clock size={14} className="text-[#E0C58F]" />{evt.duration}</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-semibold group-hover:bg-[#F5F0E9] transition-colors">
              View details
              <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform duration-500 group-hover:rotate-[-45deg]">
                <ArrowRight size={15} />
              </span>
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-5 min-h-[240px] sm:min-h-[320px] lg:min-h-full overflow-hidden order-1 lg:order-2">
          <img
            src={evt.imageUrl}
            alt={evt.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
            style={{
              clipPath: shown ? 'inset(0 0 0 0)' : 'inset(0 0 0 100%)',
              transition: 'clip-path 1.2s cubic-bezier(.65,0,.35,1) .25s, transform 1.4s ease-out'
            }}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/events/conference.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#112250] via-[#112250]/10 to-transparent pointer-events-none hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/60 via-transparent to-transparent pointer-events-none lg:hidden" />
        </div>
      </Link>
    </div>
  );
}

function getEventWatermark(cat = '', idx = 0) {
  const c = String(cat).toLowerCase();
  if (c.includes('conf')) return Users;
  if (c.includes('work')) return BookOpen;
  if (c.includes('train') || c.includes('course')) return GraduationCap;
  if (c.includes('stem') || c.includes('lab')) return FlaskConical;
  if (c.includes('outreach') || c.includes('comm')) return Shield;
  const fallbacks = [Calendar, Users, BookOpen, FlaskConical, GraduationCap, Shield];
  return fallbacks[idx % fallbacks.length];
}

function EventCard({ evt, idx, warm, single }) {
  const slug = evt.slug || evt.id;
  const dayLines = formatDateDayLines(evt.dateDay);
  const isMulti = dayLines.length > 1;
  const WatermarkIcon = getEventWatermark(evt.category || evt.filterType, idx);
  return (
    <Reveal delay={(idx % 3) * 110} variant="up" className="h-full">
      <Link
        href={`/events/${slug}`}
        prefetch={true}
        onMouseEnter={() => warm(evt)}
        onTouchStart={() => warm(evt)}
        onFocus={() => warm(evt)}
        onMouseMove={spot}
        className={`ev-card ev-spot group relative h-full overflow-hidden rounded-[1.75rem] bg-[#FDFBF7] hover:bg-[#112250] border border-[#D9CBC2] hover:border-[#E0C58F]/80 shadow-[0_12px_30px_rgba(17,34,80,0.06)] hover:shadow-[0_28px_60px_rgba(17,34,80,0.22)] hover:-translate-y-2 transition-all duration-500 flex ${single ? 'flex-col md:flex-row' : 'flex-col'}`}
      >
        <span className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#E0C58F] via-[#F2D9A6] to-[#E0C58F] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-700 z-20" />

        <div className={`ev-shine relative overflow-hidden bg-[#D9CBC2]/50 shrink-0 ${single ? 'md:w-[46%] aspect-[16/10] md:aspect-auto md:min-h-[300px]' : 'aspect-[16/10]'}`}>
          <img
            src={evt.imageUrl}
            alt={evt.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-[0.6deg] transition-transform duration-[900ms] ease-out"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = '/events/conference.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/55 via-transparent to-transparent pointer-events-none" />
          <span className="ev-pill absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-semibold bg-[#F5F0E9]/95 group-hover:bg-[#E0C58F] text-[#112250] shadow-sm transition-colors duration-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D] group-hover:bg-[#112250]" />
            {evt.categoryTag || evt.category}
          </span>
          <span className="ev-badge absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center shadow-lg">
            <ArrowRight size={16} className="-rotate-45" />
          </span>
        </div>

        <div className="relative flex-1 p-6 sm:p-7 flex flex-col justify-between overflow-hidden">
          {/* Subtle architectural dot matrix & corner motif on card body */}
          <div
            className="absolute inset-0 pointer-events-none opacity-65 group-hover:opacity-20 transition-opacity duration-500"
            style={{ backgroundImage: 'radial-gradient(rgba(60,80,125,.08) 1px, transparent 1px)', backgroundSize: '16px 16px' }}
            aria-hidden="true"
          />
          <svg
            className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 text-[#E0C58F]/35 group-hover:text-[#E0C58F]/20 group-hover:rotate-12 transition-all duration-700"
            viewBox="0 0 120 120"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 6" />
          </svg>
          <WatermarkIcon
            size={112}
            strokeWidth={0.8}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-5 -right-4 text-[#3C507D]/[0.07] group-hover:text-[#E0C58F]/[0.14] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-700"
          />

          <div className="relative z-10 flex items-start gap-4">
            <div className="w-14 shrink-0 rounded-2xl bg-[#ECE4D9]/90 group-hover:bg-[#E0C58F] group-hover:-rotate-3 text-center py-2.5 px-1 border-t-2 border-[#E0C58F] group-hover:border-[#F5F0E9] transition-all duration-500">
              <span style={SERIF} className={`block font-semibold text-[#112250] transition-colors duration-300 ${isMulti ? 'text-[1.35rem] leading-[0.95]' : 'text-2xl sm:text-[1.7rem] leading-none'}`}>
                {dayLines.map((line, i) => <span key={i} className="block">{line}</span>)}
              </span>
              <span className="block text-[10px] font-bold tracking-wider uppercase text-[#3C507D] group-hover:text-[#112250] mt-1.5 transition-colors duration-300">{evt.dateMonth}</span>
              <span className="block text-[9px] font-medium text-[#3C507D]/75 group-hover:text-[#112250]/80 transition-colors duration-300">{evt.dateYear}</span>
            </div>
            <div className="min-w-0 flex-1">
              <h3 style={SERIF} className="text-2xl sm:text-[1.65rem] leading-[1.12] font-medium text-[#112250] group-hover:text-[#F5F0E9] transition-colors duration-300 line-clamp-2">
                {evt.title}
              </h3>
              <p className="mt-2 text-sm text-[#3C507D] group-hover:text-[#F5F0E9]/80 leading-relaxed line-clamp-2 transition-colors duration-300">
                {evt.subtitle || evt.desc || 'Explore collaborative learning and sustainability education initiatives.'}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 pt-4 border-t border-[#D9CBC2]/70 group-hover:border-[#F5F0E9]/15 flex items-center justify-between gap-3 transition-colors duration-300">
            <div className="ev-meta min-w-0 space-y-1 text-xs text-[#3C507D] group-hover:text-[#F5F0E9]/75 transition-colors duration-300">
              <span className="flex items-center gap-1.5 min-w-0">
                <MapPin size={13} className="shrink-0 text-[#112250] group-hover:text-[#E0C58F] transition-colors duration-300" />
                <span className="truncate">{evt.location}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={13} className="shrink-0 text-[#112250] group-hover:text-[#E0C58F] transition-colors duration-300" />
                <span>{evt.duration}</span>
              </span>
            </div>
            <span className="inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#ECE4D9] group-hover:bg-[#E0C58F] text-[#112250] text-xs font-semibold shrink-0 transition-colors duration-300">
              Details
              <span className="w-7 h-7 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-all duration-500 group-hover:rotate-[-45deg]">
                <ArrowRight size={13} />
              </span>
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [settings, setSettings] = useState({
    stat1Number: '56+', stat1Text: 'Gifted Students<br/>Supported',
    stat2Number: '44', stat2Text: 'Schools in<br/>Kerala',
    stat3Number: '41', stat3Text: 'Educational<br/>Districts',
    stat4Number: '6+', stat4Text: 'Programmes<br/>Organized',
    featuredInitiatives: [],
    newsletterTitle: 'Stay updated',
    newsletterText: 'Subscribe to our newsletter for upcoming events, insights and more.'
  });

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;

    const cached = getFromCache('clese_events_cache');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      const list = formatEventsList(cached);
      setEvents(list);
      setLoading(false);
      list.forEach(e => {
        const s = e.slug || e.id;
        if (s) setInCache(`clese_event_${s}_cache`, e);
      });
    }

    fetchWithCache('/api/events', 'clese_events_cache', formatEventsList)
      .then((formatted) => {
        if (isMounted && Array.isArray(formatted) && formatted.length > 0) {
          setEvents(formatted);
          setLoading(false);
          formatted.forEach(e => {
            const s = e.slug || e.id;
            if (s) setInCache(`clese_event_${s}_cache`, e);
          });
        }
      })
      .catch((err) => console.warn('Events fetch notice:', err.message))
      .finally(() => { if (isMounted) setLoading(false); });

    const cachedSettings = getFromCache('clese_event_settings_cache');
    if (cachedSettings && cachedSettings.stat1Number) {
      setSettings(prev => ({ ...prev, ...cachedSettings }));
    }
    fetchWithCache('/api/event-settings', 'clese_event_settings_cache', (d) => d)
      .then((data) => {
        if (isMounted && data && data.stat1Number) {
          setSettings(prev => ({ ...prev, ...data }));
        }
      })
      .catch((err) => console.warn('Event settings fetch notice:', err.message));

    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');

    return () => { isMounted = false; };
  }, []);

  const matchesCategory = (e, selected) => {
    if (selected === 'All') return true;
    const cat = (e.category || '').toLowerCase();
    const filt = (e.filterType || '').toLowerCase();
    const tag = (e.categoryTag || '').toLowerCase();
    const target = selected.toLowerCase();
    if (filt === target || cat === target || tag === target) return true;
    if (target === 'conferences' && (cat.includes('conf') || filt.includes('conf'))) return true;
    if (target === 'workshops' && (cat.includes('work') || filt.includes('work'))) return true;
    if (target === 'training programmes' && (cat.includes('train') || cat.includes('course') || cat.includes('lect') || filt.includes('train') || filt.includes('course') || filt.includes('lect'))) return true;
    if (target === 'stem labs' && (cat.includes('stem') || filt.includes('stem') || tag.includes('stem'))) return true;
    if (target === 'outreach & community' && (cat.includes('outreach') || cat.includes('comm') || filt.includes('outreach') || filt.includes('comm'))) return true;
    return false;
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredEvents = events.filter((e) => {
    if (!matchesCategory(e, selectedCategory)) return false;
    if (!normalizedQuery) return true;
    const haystack = [e.title, e.subtitle, e.desc, e.location, e.category, e.categoryTag]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const spotlightMode = selectedCategory === 'All' && !normalizedQuery;
  const listEvents = spotlightMode ? filteredEvents.slice(1) : filteredEvents;
  const totalPages = Math.ceil(listEvents.length / itemsPerPage);
  const paginatedEvents = listEvents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const featured = spotlightMode && currentPage === 1 ? filteredEvents[0] : null;

  const handleCategorySelect = (catName) => {
    setSelectedCategory(catName === selectedCategory ? 'All' : catName);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    if (typeof page === 'number' && page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      const el = typeof document !== 'undefined' && document.getElementById('events-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (currentPage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (currentPage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  const warm = (evt) => {
    const slug = evt.slug || evt.id;
    setInCache(`clese_event_${slug}_cache`, evt);
    prefetchEndpoint(`/api/events/${encodeURIComponent(slug)}`, `clese_event_${slug}_cache`);
  };

  const stats = [
    { num: settings.stat1Number, text: settings.stat1Text },
    { num: settings.stat2Number, text: settings.stat2Text },
    { num: settings.stat3Number, text: settings.stat3Text },
    { num: settings.stat4Number, text: settings.stat4Text }
  ];

  const HERO_IMG = 'https://images.pexels.com/photos/25724098/pexels-photo-25724098.jpeg';

  const cardGridClass =
    paginatedEvents.length === 1
      ? 'grid grid-cols-1 gap-7'
      : paginatedEvents.length === 2 || paginatedEvents.length === 4
        ? 'grid grid-cols-1 md:grid-cols-2 gap-7'
        : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7';

  return (
    <div className="ev-root min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60" style={SANS}>
      <style dangerouslySetInnerHTML={{ __html: EVENTS_CSS }} />

      {/* ===================== 1. HERO (LIGHT EDITORIAL THEME + STATIC IMAGE) ===================== */}
      <section className="relative bg-[#F5F0E9] text-[#112250] overflow-hidden border-b border-[#D9CBC2]">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(60,80,125,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,80,125,0.05) 1px, transparent 1px)',
            backgroundSize: '56px 56px'
          }}
        />
        <div className="ev-drift absolute -top-44 right-[-8%] w-[640px] h-[640px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
        <div className="ev-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

            {/* Left Column: Editorial Headline + CTAs + Integrated Stats */}
            <div className="lg:col-span-6">
              <div className="ev-rise flex flex-wrap items-center gap-3 text-xs font-medium text-[#3C507D] mb-6" style={{ animationDelay: '.05s' }}>
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">/</span>
                <span className="text-[#112250] font-semibold">Events</span>
                <span className="inline-flex items-center gap-2 ml-1 px-3 py-1 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[11px] text-[#112250]">
                  <span className="relative flex w-2 h-2">
                    <span className="ev-ping absolute inset-0 rounded-full bg-[#E0C58F]" />
                    <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
                  </span>
                  Programmes &amp; Calendar
                </span>
              </div>

              <h1 style={SERIF} className="text-[clamp(2.8rem,5.2vw,5rem)] leading-[0.98] tracking-[-0.025em] font-medium text-[#112250]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="ev-line block" style={{ animationDelay: '.18s' }}>
                    Where Ideas
                  </span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.16em] pr-3">
                    <span className="ev-line block italic font-normal text-[#3C507D]" style={{ animationDelay: '.35s' }}>
                      Meet Action.
                    </span>
                  </span>
                  <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path className="ev-draw" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>

              <p className="ev-rise mt-7 text-base sm:text-lg leading-relaxed text-[#3C507D] max-w-xl" style={{ animationDelay: '.55s' }}>
                Conferences, hands-on STEM labs, educator workshops, and community dialogues shaping the future of learning engineering and sustainability education.
              </p>

              <div className="ev-rise mt-8 flex flex-wrap items-center gap-3" style={{ animationDelay: '.7s' }}>
                <a
                  href="#events-section"
                  className="ev-shine group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold transition-all duration-300 shadow-[0_14px_30px_rgba(17,34,80,0.16)] hover:-translate-y-0.5"
                >
                  <span>Explore programmes</span>
                  <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-y-0.5">
                    <ArrowRight size={16} className="rotate-90" />
                  </span>
                </a>
              </div>

              {/* Integrated Architectural Impact Metrics */}
              <div className="ev-rise mt-12 pt-7 border-t border-[#D9CBC2] grid grid-cols-2 sm:grid-cols-4 gap-5" style={{ animationDelay: '.85s' }}>
                {stats.map((s, i) => (
                  <div key={i} className="group">
                    <CountUp value={s.num} style={SERIF} className="block text-3xl sm:text-4xl font-medium leading-none text-[#112250] group-hover:translate-x-0.5 transition-transform" />
                    <span
                      className="block mt-1.5 text-[11px] sm:text-xs text-[#3C507D] leading-snug"
                      dangerouslySetInnerHTML={{ __html: s.text }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Rectangular Hero Image Parallel to Text */}
            <div className="lg:col-span-6">
              <div className="ev-arch group/hero relative w-full" style={{ animationDelay: '.28s' }}>
                {/* Offset gold wireframe rectangle */}
                <div className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-[2rem] border-2 border-[#E0C58F]/85 pointer-events-none transition-transform duration-500 group-hover/hero:translate-x-3 group-hover/hero:translate-y-3" />

                {/* Main Rectangular Image */}
                <div className="ev-shine relative w-full h-[280px] sm:h-[380px] lg:h-[480px] overflow-hidden rounded-[1.75rem] bg-[#ECE4D9] border-4 border-[#FDFBF7] ring-1 ring-[#D9CBC2] shadow-[0_24px_56px_rgba(17,34,80,0.16)]">
                  <img
                    src={HERO_IMG}
                    alt="LEnSE conferences and workshops"
                    className="w-full h-full object-cover object-center brightness-[1.03] saturate-[1.05] transition-transform duration-700 group-hover/hero:scale-105 motion-reduce:transition-none"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/campus_building.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Rotating circular brand stamp */}
                <a
                  href="#events-section"
                  aria-label="Jump to upcoming events"
                  className="ev-pop absolute -left-3 sm:-left-5 -bottom-4 sm:-bottom-5 z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_18px_38px_rgba(17,34,80,0.22)] ring-4 ring-[#F5F0E9] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:scale-110 transition-all duration-300"
                  style={{ animationDelay: '.65s' }}
                >
                  <svg viewBox="0 0 120 120" className="ev-spin absolute inset-0 w-full h-full fill-current" aria-hidden="true">
                    <defs>
                      <path id="ev-hero-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                    </defs>
                    <text fontSize="9.4" fontWeight="600" textLength="280" lengthAdjust="spacing">
                      <textPath href="#ev-hero-circ">Conferences • Workshops • STEM Labs •</textPath>
                    </text>
                  </svg>
                  <ArrowRight size={18} className="rotate-90" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Gold Sand Architectural Marquee Ribbon */}
        <div className="relative overflow-hidden bg-[#E0C58F] text-[#112250] border-t border-[#112250]/10 py-3">
          <div className="ev-marq flex w-max items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0">
                <span>Conferences &amp; Symposia</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
                <span>Hands-on STEM Labs</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
                <span>Educator Workshops</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
                <span>Training Programmes</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
                <span>Outreach &amp; Community</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 2. EVENTS + FILTERS ===================== */}
      <section id="events-section" className="relative py-16 sm:py-24 scroll-mt-16 bg-gradient-to-b from-[#F5F0E9] via-[#ECE4D9]/45 to-[#ECE4D9]/80 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-55" style={{ backgroundImage: 'radial-gradient(rgba(60,80,125,.09) 1px, transparent 1px)', backgroundSize: '26px 26px' }} />
        {/* Home/About organic stone contour blobs & golden flowing waves */}
        <div className="absolute -top-10 right-0 w-[48vw] max-w-[680px] h-[640px] pointer-events-none opacity-35 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
            <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
          </svg>
        </div>
        <div className="absolute top-[28%] left-0 right-0 w-full h-[460px] pointer-events-none opacity-45 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 1440 400" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
            <path d="M-50,220 C280,380 480,100 850,250 C1200,380 1350,140 1500,200" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
            <path d="M-50,240 C300,390 500,120 860,260 C1220,390 1360,160 1500,220" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
          </svg>
        </div>
        <div className="absolute bottom-0 -left-28 w-[42vw] max-w-[540px] h-[540px] pointer-events-none opacity-25 overflow-hidden" aria-hidden="true">
          <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
            <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
          </svg>
        </div>
        <div className="ev-drift absolute top-40 -right-40 w-[520px] h-[520px] rounded-full bg-[#E0C58F]/20 blur-3xl pointer-events-none" />
        <div className="ev-drift absolute bottom-20 -left-32 w-[400px] h-[400px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />
        <div aria-hidden="true" style={SERIF} className="ev-wm absolute top-6 -left-4 text-[clamp(6rem,17vw,15rem)] leading-none font-semibold select-none pointer-events-none whitespace-nowrap">
          Programmes
        </div>

        <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 pt-6">
            <div className="lg:col-span-7">
              <Eyebrow>Upcoming events</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight"
                parts={[{ t: 'Find the event that is ' }, { t: 'right for you.', c: 'italic font-normal text-[#3C507D]' }]}
              />
            </div>
            <Reveal delay={180} className="lg:col-span-5">
              <div className="flex items-center gap-2.5 rounded-full bg-white/90 border border-[#D9CBC2] focus-within:border-[#112250] focus-within:shadow-[0_14px_36px_rgba(17,34,80,0.12)] focus-within:-translate-y-0.5 px-4 py-3 shadow-[0_10px_28px_rgba(17,34,80,0.05)] transition-all duration-300">
                <Search size={17} className="text-[#3C507D] shrink-0" />
                <label htmlFor="events-search" className="sr-only">Search events</label>
                <input
                  id="events-search" type="text" value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  placeholder="Search events by title, topic or venue..."
                  className="flex-1 min-w-0 bg-transparent border-0 outline-none text-sm text-[#112250] placeholder:text-[#3C507D]/55"
                />
                {searchQuery && (
                  <button type="button" onClick={() => { setSearchQuery(''); setCurrentPage(1); }} aria-label="Clear search"
                    className="w-7 h-7 rounded-full bg-[#ECE4D9] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
                    <X size={13} />
                  </button>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
              <div role="tablist" aria-label="Event categories" className="ev-scroll flex gap-2.5 overflow-x-auto pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
                {[{ name: 'All', icon: LayoutGrid }, ...CATEGORIES].map((cat) => {
                  const active = selectedCategory === cat.name;
                  const Icon = cat.icon;
                  const count = cat.name === 'All' ? events.length : events.filter((e) => matchesCategory(e, cat.name)).length;
                  return (
                    <button key={cat.name} type="button" role="tab" aria-selected={active}
                      onClick={() => (cat.name === 'All' ? (setSelectedCategory('All'), setCurrentPage(1)) : handleCategorySelect(cat.name))}
                      className={`group shrink-0 inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full border text-sm font-medium cursor-pointer transition-all duration-300 active:scale-95 ${active
                        ? 'bg-[#112250] border-[#112250] text-[#F5F0E9] shadow-[0_10px_24px_rgba(17,34,80,0.22)] -translate-y-0.5'
                        : 'bg-[#FDFBF7] border-[#D9CBC2] text-[#112250] hover:border-[#112250] hover:-translate-y-0.5'}`}>
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500 ${active ? 'bg-[#E0C58F] text-[#112250] rotate-[360deg]' : 'bg-[#ECE4D9] text-[#112250] group-hover:bg-[#E0C58F]'}`}>
                        <Icon size={15} strokeWidth={1.8} />
                      </span>
                      <span>{cat.name}</span>
                      {events.length > 0 && (
                        <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full transition-colors ${active ? 'bg-[#F5F0E9]/15 text-[#E0C58F]' : 'bg-[#ECE4D9] text-[#3C507D]'}`}>{count}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-medium text-[#3C507D] shrink-0">
                Showing {filteredEvents.length} {filteredEvents.length === 1 ? 'programme' : 'programmes'}
              </span>
            </div>
          </Reveal>

          <div className="mt-8">
            {loading ? (
              <div className="rounded-[2rem] bg-[#ECE4D9] p-14 text-center"><LoadingSpinner message="Fetching upcoming events..." /></div>
            ) : filteredEvents.length === 0 ? (
              <div className="ev-pop rounded-[2rem] bg-[#ECE4D9] border border-[#D9CBC2] text-center py-16 px-8">
                <span className="ev-float w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] mx-auto flex items-center justify-center mb-4"><Calendar size={24} strokeWidth={1.7} /></span>
                <h3 style={SERIF} className="text-3xl font-medium">No matching events found</h3>
                <p className="text-sm text-[#3C507D] max-w-md mx-auto mt-2 mb-6">
                  {searchQuery ? `No programmes matched "${searchQuery}". Try clearing your search or switching categories.` : 'New announcements are added regularly. Try another category or view every event.'}
                </p>
                <button onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setCurrentPage(1); }}
                  className="ev-shine inline-flex items-center gap-3 pl-6 pr-2 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer">
                  <span>Show all events</span>
                  <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center"><ArrowRight size={14} /></span>
                </button>
              </div>
            ) : (
              <>
                {featured && <FeaturedEvent evt={featured} warm={warm} />}
                <div key={`${selectedCategory}-${currentPage}-${normalizedQuery}`} className={cardGridClass}>
                  {paginatedEvents.map((evt, idx) => (
                    <EventCard key={evt.id} evt={evt} idx={idx} warm={warm} single={paginatedEvents.length === 1 && !featured} />
                  ))}
                </div>
              </>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav className="flex items-center justify-center gap-2 pt-12" aria-label="Pagination">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:border-[#112250] transition-colors disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeft size={16} />
                </button>

                {getPageNumbers().map((page, idx) => {
                  if (page === '...') {
                    return <span key={`e-${idx}`} className="w-6 text-center text-sm text-[#3C507D]/70 select-none">…</span>;
                  }
                  const isCurrent = currentPage === page;
                  return (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${isCurrent
                        ? 'bg-[#112250] text-[#E0C58F] scale-110 shadow-[0_8px_20px_rgba(17,34,80,0.25)]'
                        : 'border border-[#D9CBC2] text-[#3C507D] hover:text-[#112250] hover:border-[#112250]'
                        }`}
                      aria-label={`Page ${page}`}
                      aria-current={isCurrent ? 'page' : undefined}
                    >
                      {page}
                    </button>
                  );
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:border-[#112250] transition-colors disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}