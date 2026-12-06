// 'use client';
// import React, { useState } from 'react';
// import Link from 'next/link';
// import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../lib/clientCache';
// import { DEFAULT_EVENTS } from '../lib/defaultData';
// import { selectUpcomingEvents, isUpcomingEvent } from '../lib/eventUtils';
// import {
//   ArrowRight,
//   ChevronLeft,
//   ChevronRight,
//   Play,
//   Users,
//   GraduationCap,
//   Globe,
//   Sparkles,
//   HeartHandshake,
//   FlaskConical,
//   Award,
//   Calendar,
//   MapPin,
//   Clock,
//   X,
//   CheckCircle2,
//   BookOpen,
//   Newspaper,
//   Image as ImageIcon,
//   Cpu
// } from 'lucide-react';

// /* Shared font styling matching high-editorial mockup */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const HOME_CSS = `
// @keyframes hp-up { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
// @keyframes hp-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
// .hp-enter { animation: hp-up 0.65s cubic-bezier(0.22, 1, 0.36, 1) both; }
// .hp-enter-d1 { animation: hp-up 0.65s 0.08s cubic-bezier(0.22, 1, 0.36, 1) both; }
// .hp-float { animation: hp-float 6s ease-in-out infinite; }
// .hp-float-slow { animation: hp-float 7.5s -3s ease-in-out infinite; }
// .hp-dots { background-image: radial-gradient(rgba(245, 240, 233, 0.12) 1px, transparent 1px); background-size: 22px 22px; }
// @media (prefers-reduced-motion: reduce) {
//   .hp-enter, .hp-enter-d1, .hp-float, .hp-float-slow { animation: none !important; }
// }
// `;

// export default function HomePage() {
//   const [activeOffering, setActiveOffering] = useState(0);
//   const [ecosystemIndex, setEcosystemIndex] = useState(0);
//   const [showVideoModal, setShowVideoModal] = useState(false);
//   const [enrollModalOpen, setEnrollModalOpen] = useState(false);
//   const [enrollForm, setEnrollForm] = useState({ name: '', email: '', program: 'CREATE 2026 / STEM' });
//   const [enrollSuccess, setEnrollSuccess] = useState(false);
//   const [upcomingEvents, setUpcomingEvents] = useState(() => selectUpcomingEvents(DEFAULT_EVENTS, 5));

//   React.useEffect(() => {
//     let alive = true;

//     const cachedEvents = getFromCache('clese_events_cache');
//     if (Array.isArray(cachedEvents) && cachedEvents.length > 0) {
//       setUpcomingEvents(selectUpcomingEvents(cachedEvents, 5));
//     }

//     fetchWithCache('/api/events', 'clese_events_cache')
//       .then((data) => {
//         if (alive && Array.isArray(data) && data.length > 0) {
//           setUpcomingEvents(selectUpcomingEvents(data, 5));
//         }
//       })
//       .catch(() => {});

//     prefetchEndpoint('/api/event-settings', 'clese_event_settings_cache');
//     prefetchEndpoint('/api/news', 'clese_news_cache');
//     prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
//     prefetchEndpoint('/api/resources', 'clese_resources_cache');

//     return () => { alive = false; };
//   }, []);

//   const warmEventCache = (evt) => {
//     if (!evt) return;
//     const slug = evt.slug || evt.id;
//     if (!slug) return;
//     setInCache(`clese_event_${slug}_cache`, evt);
//     prefetchEndpoint(`/api/events/${encodeURIComponent(slug)}`, `clese_event_${slug}_cache`);
//   };

//   // 1. Offerings bar data (Matches "EXPLORE OUR OFFERINGS" in the mockup)
//   const offerings = [
//     {
//       id: 'stem',
//       title: 'STEM Education',
//       desc: 'Hands-on STEM labs, microcontroller toolkits, and experiential learning frameworks.',
//       href: '/academics',
//       cta: 'Explore STEM Academics',
//       icon: GraduationCap,
//       badgeColor: 'bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]/60' // Quicksand
//     },
//     {
//       id: 'research',
//       title: 'Research & Innovation',
//       desc: 'Climate science, learning engineering, and sustainability-focused research projects.',
//       href: '/initiatives',
//       cta: 'View Key Initiatives',
//       icon: FlaskConical,
//       badgeColor: 'bg-[#3C507D]/15 text-[#3C507D] border border-[#3C507D]/30' // Sapphire
//     },
//     {
//       id: 'student-life',
//       title: 'Student Life',
//       desc: 'Bootcamps, residential STEM camps, seminars, and collaborative learning cohorts.',
//       href: '/events',
//       cta: 'Browse Upcoming Events',
//       icon: Users,
//       badgeColor: 'bg-[#D9CBC2]/45 text-[#112250] border border-[#D9CBC2]/70' // Shell Stone
//     },
//     {
//       id: 'admissions',
//       title: 'Admissions',
//       desc: 'Guided pathways into certified courses, fellowships, and academic programmes.',
//       href: '/contact',
//       cta: 'Connect With Us',
//       icon: Award,
//       badgeColor: 'bg-[#112250]/10 text-[#112250] border border-[#112250]/25' // Royal Blue
//     },
//     {
//       id: 'global',
//       title: 'Global Opportunities',
//       desc: 'International academic partnerships and cross-border STEM faculty exchange.',
//       href: '/about',
//       cta: 'Discover Partnerships',
//       icon: Globe,
//       badgeColor: 'bg-[#E0C58F]/25 text-[#112250] border border-[#E0C58F]/50' // Quicksand Accent
//     }
//   ];

//   // 2. Focused learning areas (Matches "OUR PROGRAMS" 4-card grid in mockup — using authentic images from past)
//   const programs = [
//     {
//       id: 1,
//       title: 'STEM Education',
//       subtitle: 'Build, explore and invent',
//       img: '/events/conference.jpg',
//       icon: GraduationCap,
//       link: '/academics'
//     },
//     {
//       id: 2,
//       title: 'Research',
//       subtitle: 'Turn ideas into impact',
//       img: '/events/stem_labs_showcase.jpg',
//       icon: FlaskConical,
//       link: '/initiatives'
//     },
//     {
//       id: 3,
//       title: 'Global Learning',
//       subtitle: 'Learn without borders',
//       img: '/events/training_showcase.jpg',
//       icon: Globe,
//       link: '/about'
//     },
//     {
//       id: 4,
//       title: 'Innovation Lab',
//       subtitle: 'Create for a better tomorrow',
//       img: '/events/workshop.jpg',
//       icon: Cpu,
//       link: '/academics'
//     }
//   ];

//   // 3. Ecosystem items (Matches Section 6 "Key areas of focus" in mockup — using authentic images from past)
//   const ecosystemItems = [
//     {
//       id: 'eco-stem',
//       title: 'STEM Education',
//       img: '/events/stem_labs_showcase.jpg',
//       hasBadge: false,
//       link: '/academics'
//     },
//     {
//       id: 'eco-sustainability',
//       title: 'Sustainability',
//       img: '/events/sustainability.jpg',
//       hasBadge: false,
//       link: '/initiatives'
//     },
//     {
//       id: 'eco-teacher',
//       title: 'Teacher Empowerment',
//       img: '/about/kerala_clocktower.jpg',
//       hasBadge: true,
//       link: '/about'
//     }
//   ];

//   const handlePrevEcosystem = () => {
//     setEcosystemIndex((prev) => (prev === 0 ? ecosystemItems.length - 1 : prev - 1));
//   };

//   const handleNextEcosystem = () => {
//     setEcosystemIndex((prev) => (prev === ecosystemItems.length - 1 ? 0 : prev + 1));
//   };

//   const handleEnrollSubmit = (e) => {
//     e.preventDefault();
//     setEnrollSuccess(true);
//     setTimeout(() => {
//       setEnrollSuccess(false);
//       setEnrollModalOpen(false);
//       setEnrollForm({ name: '', email: '', program: 'CREATE 2026 / STEM' });
//     }, 2500);
//   };

//   const currentOffering = offerings[activeOffering] || offerings[0];

//   return (
//     <div className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] relative" style={SANS}>
//       <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />

//       {/* ========================================================================= */}
//       {/* ORGANIC BACKGROUND CONTOURS & SOFT FLOWING WAVES (BRAND PALETTE)         */}
//       {/* ========================================================================= */}
//       {/* Upper right soft organic wave (Shell Stone #D9CBC2) */}
//       <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
//         <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
//           <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
//         </svg>
//       </div>

//       {/* Golden organic fluid wave ribbon accent (Quicksand #E0C58F) */}
//       <div className="absolute top-[16%] left-0 right-0 w-full h-[520px] pointer-events-none opacity-50 z-0 overflow-hidden">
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

//       {/* Middle right soft organic wave (Shell Stone #D9CBC2) */}
//       <div className="absolute top-[32%] -right-20 w-[45vw] max-w-[620px] h-[650px] pointer-events-none opacity-25 z-0 overflow-hidden">
//         <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
//           <path d="M280,40 C410,60 530,150 550,280 C570,410 470,520 350,550 C230,580 110,510 60,400 C10,290 50,170 140,90 C190,50 230,30 280,40 Z" />
//         </svg>
//       </div>

//       {/* Lower golden wave ribbon accent (Quicksand #E0C58F) */}
//       <div className="absolute top-[68%] left-0 right-0 w-full h-[450px] pointer-events-none opacity-45 z-0 overflow-hidden">
//         <svg viewBox="0 0 1440 350" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
//           <path
//             d="M-50,120 C320,280 620,40 980,180 C1250,280 1380,100 1500,150"
//             stroke="currentColor"
//             strokeWidth="1.8"
//           />
//         </svg>
//       </div>

//       {/* Lower left soft wave (Shell Stone #D9CBC2) */}
//       <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
//         <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
//           <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
//         </svg>
//       </div>

//       {/* ========================================================================= */}
//       {/* 1. HERO SECTION                                                          */}
//       {/* ========================================================================= */}
//       <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-20 overflow-hidden">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

//             {/* Left Narrative Column */}
//             <div className="lg:col-span-6 space-y-4 sm:space-y-6 hp-enter">
//               {/* Eyebrow: LEARNING · INNOVATION · IMPACT (Sapphire #3C507D + Quicksand #E0C58F) */}
//               <div className="flex items-center gap-2">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
//                   LEARNING &middot; INNOVATION &middot; IMPACT
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               </div>

//               {/* Headline with Royal Blue & Italic Sapphire */}
//               <h1
//                 style={SERIF}
//                 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
//               >
//                 Empowering minds,<br />
//                 <span className="italic font-normal text-[#3C507D]">Engineering the future.</span>
//               </h1>

//               {/* Subtitle */}
//               <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
//                 Innovative education for a smarter, more inclusive tomorrow.
//               </p>

//               {/* Action Buttons: Royal Blue Pill + Quicksand Bordered Pill */}
//               <div className="flex flex-wrap items-center gap-3 pt-2">
//                 <Link
//                   href="/academics"
//                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98]"
//                 >
//                   <span>Explore Programs</span>
//                   <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//                 </Link>

//                 <button
//                   onClick={() => setShowVideoModal(true)}
//                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-sm transition-all duration-200 group active:scale-[0.98] cursor-pointer"
//                 >
//                   <span>Learn More</span>
//                   <Play size={9} fill="currentColor" className="ml-0.5 text-[#112250]" />
//                 </button>
//               </div>
//             </div>

//             {/* Right Architectural Campus Image with Sapphire Backdrop & Quicksand Ring */}
//             <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end hp-enter-d1">
//               <div className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11]">
//                 {/* Soft Sapphire fluid backdrop shape extending behind and to the left of the building */}
//                 <div className="absolute -top-7 -left-7 sm:-top-10 sm:-left-10 w-[110%] h-[110%] bg-[#3C507D]/12 rounded-tl-[90px] rounded-br-[90px] rounded-tr-[45px] rounded-bl-[45px] pointer-events-none -rotate-2" />

//                 {/* Golden organic contour ring (Quicksand #E0C58F) */}
//                 <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-tl-[78px] rounded-br-[78px] rounded-tr-[34px] rounded-bl-[34px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

//                 {/* Building card with Shell Stone border (#D9CBC2) */}
//                 <div className="relative w-full h-full rounded-tl-[70px] rounded-br-[70px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
//                   <img
//                     src="/campus_building.jpg"
//                     alt="LENSE Academic Campus Architecture"
//                     className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
//                   />

//                   {/* Subtle gradient vignette */}
//                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/15 via-transparent to-transparent pointer-events-none" />
//                 </div>

//                 {/* Floating Editorial Badges */}
//                 <div className="hp-float hidden sm:flex absolute -top-4 right-4 bg-[#112250] text-[#F5F0E9] rounded-2xl px-4 py-2.5 shadow-[0_12px_30px_rgba(17,34,80,0.22)] border border-[#E0C58F]/35 items-center gap-2.5 z-20">
//                   <span className="w-2 h-2 rounded-full bg-[#E0C58F]" />
//                   <div className="leading-tight">
//                     <p className="text-[11px] font-semibold tracking-wide">University of Kerala</p>
//                     <p className="text-[10px] text-[#D9CBC2]">Established 2024</p>
//                   </div>
//                 </div>

//                 <div className="hp-float-slow hidden sm:flex absolute -bottom-4 left-4 bg-[#F5F0E9]/95 backdrop-blur-md text-[#112250] rounded-2xl px-4 py-2.5 shadow-[0_12px_30px_rgba(17,34,80,0.12)] border border-[#D9CBC2] items-center gap-2.5 z-20">
//                   <span className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 border border-[#E0C58F]/70 flex items-center justify-center text-[#112250]">
//                     <Sparkles size={14} />
//                   </span>
//                   <div className="leading-tight">
//                     <p className="text-[11px] font-semibold">LEnSE Centre</p>
//                     <p className="text-[10px] text-[#3C507D]">STEM &middot; Research &middot; Sustainability</p>
//                   </div>
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 2. EXPLORE OUR OFFERINGS (PILL BAR)                                       */}
//       {/* ========================================================================= */}
//       <section className="relative py-6 sm:py-10 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           {/* Centered label with elegant divider lines */}
//           <div className="flex items-center justify-center gap-3 mb-5 sm:mb-7">
//             <span className="w-12 sm:w-20 h-[1.5px] bg-[#E0C58F]"></span>
//             <span className="text-[10px] xs:text-[11px] font-semibold tracking-[0.25em] text-[#3C507D] uppercase">
//               EXPLORE OUR OFFERINGS
//             </span>
//             <span className="w-12 sm:w-20 h-[1.5px] bg-[#E0C58F]"></span>
//           </div>

//           {/* White Capsule Bar + Active Detail Strip */}
//           <div className="max-w-5xl mx-auto space-y-3">
//             <div className="bg-[#F5F0E9]/95 backdrop-blur-md rounded-full border border-[#D9CBC2] shadow-[0_6px_30px_rgba(17,34,80,0.06)] py-2 sm:py-2.5 px-4 sm:px-6">
//               <div className="flex items-center justify-between gap-2 sm:gap-3 overflow-x-auto no-scrollbar scroll-smooth">
//                 {offerings.map((item, idx) => {
//                   const isSelected = activeOffering === idx;
//                   const Icon = item.icon;

//                   return (
//                     <button
//                       key={item.id}
//                       onClick={(e) => {
//                         setActiveOffering(idx);
//                         e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
//                       }}
//                       className={`flex items-center gap-2 sm:gap-2.5 px-4 py-2 rounded-full whitespace-nowrap text-xs sm:text-[13px] font-medium transition-all duration-200 shrink-0 cursor-pointer ${
//                         isSelected
//                           ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
//                           : 'text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35'
//                       }`}
//                     >
//                       <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#F5F0E9]/20 text-[#F5F0E9]' : item.badgeColor}`}>
//                         <Icon size={12} />
//                       </div>
//                       <span>{item.title}</span>
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="max-w-3xl mx-auto bg-[#F5F0E9]/85 backdrop-blur-sm rounded-2xl border border-[#D9CBC2]/80 px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-[0_4px_18px_rgba(17,34,80,0.04)]">
//               <p className="text-xs sm:text-[13px] text-[#3C507D] leading-relaxed">
//                 {currentOffering.desc}
//               </p>
//               <Link
//                 href={currentOffering.href}
//                 className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-[#112250] hover:text-[#3C507D] transition-colors group"
//               >
//                 <span>{currentOffering.cta}</span>
//                 <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
//               </Link>
//             </div>
//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 3. ABOUT LENSE SECTION                                                    */}
//       {/* ========================================================================= */}
//       <section className="relative py-12 sm:py-16 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">

//             {/* Left: Academic Photo with Play Button */}
//             <div className="md:col-span-5 lg:col-span-5">
//               <div className="relative group aspect-[4/3] w-full">
//                 {/* Golden contour frame accent (#E0C58F) */}
//                 <div className="absolute -inset-2.5 rounded-[2.3rem] sm:rounded-[2.7rem] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

//                 <div className="relative rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_14px_35px_rgba(17,34,80,0.07)] w-full h-full">
//                   <img
//                     src="/about/about3.png"
//                     alt="Students collaborating and learning"
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                   />

//                   {/* Centered Frosted Play button */}
//                   <button
//                     onClick={() => setShowVideoModal(true)}
//                     aria-label="Play introductory video"
//                     className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F5F0E9]/95 hover:bg-[#E0C58F] text-[#112250] backdrop-blur-md shadow-lg ring-2 ring-[#E0C58F] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
//                   >
//                     <Play size={16} fill="currentColor" className="ml-0.5 text-[#112250]" />
//                   </button>
//                 </div>
//               </div>
//             </div>

//             {/* Middle: Narrative and Discover CTA */}
//             <div className="md:col-span-4 lg:col-span-4 space-y-3 sm:space-y-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#3C507D] uppercase">
//                   ABOUT LENSE
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               </div>

//               <h2
//                 style={SERIF}
//                 className="text-2xl sm:text-3xl lg:text-[40px] leading-[1.15] font-normal text-[#112250] tracking-tight"
//               >
//                 Learning beyond<br /><span className="italic font-normal text-[#3C507D]">boundaries.</span>
//               </h2>

//               <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed font-normal">
//                 A dynamic platform for curious minds to learn, innovate and grow together.
//               </p>

//               <div className="pt-2">
//                 <Link
//                   href="/about"
//                   className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
//                 >
//                   <span>Discover</span>
//                   <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </div>

//             {/* Right: Vertical White Pill Card (Learn, Innovate, Make an impact) */}
//             <div className="md:col-span-3 lg:col-span-3 flex justify-center lg:justify-end">
//               <div className="w-full max-w-[210px] bg-[#F5F0E9] rounded-3xl p-6 sm:p-7 border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.06)] flex flex-col items-center justify-between text-center space-y-4 min-h-[280px]">

//                 {/* 1. Learn */}
//                 <div className="flex flex-col items-center space-y-1.5">
//                   <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
//                     <GraduationCap size={18} />
//                   </div>
//                   <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
//                     Learn
//                   </span>
//                 </div>

//                 {/* Dotted Divider with #E0C58F */}
//                 <div className="flex items-center gap-1 text-[#E0C58F]">
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                 </div>

//                 {/* 2. Innovate */}
//                 <div className="flex flex-col items-center space-y-1.5">
//                   <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
//                     <Sparkles size={18} />
//                   </div>
//                   <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
//                     Innovate
//                   </span>
//                 </div>

//                 {/* Dotted Divider with #E0C58F */}
//                 <div className="flex items-center gap-1 text-[#E0C58F]">
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                 </div>

//                 {/* 3. Make an impact */}
//                 <div className="flex flex-col items-center space-y-1.5">
//                   <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
//                     <HeartHandshake size={18} />
//                   </div>
//                   <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
//                     Make an impact
//                   </span>
//                 </div>

//               </div>
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 4. OUR PROGRAMS (4 CARDS IN A ROW)                                        */}
//       {/* ========================================================================= */}
//       <section className="relative py-12 sm:py-16 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           {/* Centered Heading */}
//           <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 space-y-2">
//             <div className="flex items-center justify-center gap-2 mb-2">
//               <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                 OUR PROGRAMS
//               </span>
//               <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//             </div>
//             <h2
//               style={SERIF}
//               className="text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-normal text-[#112250] tracking-tight leading-snug"
//             >
//               Explore our focused<br /><span className="italic font-normal text-[#3C507D]">learning areas</span>
//             </h2>
//           </div>

//           {/* 4 Cards in responsive grid */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
//             {programs.map((card) => {
//               const Icon = card.icon;

//               return (
//                 <Link
//                   key={card.id}
//                   href={card.link}
//                   aria-label={`Learn more about ${card.title}`}
//                   className="bg-[#F5F0E9] rounded-3xl overflow-hidden border border-[#D9CBC2] hover:border-[#E0C58F] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.1)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
//                 >
//                   <div>
//                     {/* Image with top-left floating icon badge */}
//                     <div className="relative aspect-[16/11] overflow-hidden bg-[#F5F0E9] p-2 sm:p-2.5 pb-0">
//                       <div className="w-full h-full rounded-2xl overflow-hidden relative">
//                         <img
//                           src={card.img}
//                           alt={card.title}
//                           className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
//                         />
//                       </div>

//                       {/* Floating circular icon badge top-left */}
//                       <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md shadow-sm border border-[#D9CBC2] flex items-center justify-center text-[#112250] group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] transition-colors">
//                         <Icon size={14} />
//                       </div>
//                     </div>

//                     {/* Card Content */}
//                     <div className="p-4 sm:p-5 pt-3 sm:pt-4">
//                       <h3
//                         style={SERIF}
//                         className="text-lg sm:text-xl font-normal text-[#112250] tracking-tight group-hover:text-[#3C507D] transition-colors"
//                       >
//                         {card.title}
//                       </h3>
//                       <p className="text-[#3C507D] text-xs sm:text-[13px] mt-1 line-clamp-2">
//                         {card.subtitle}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Bottom Right Arrow Button */}
//                   <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 flex justify-end">
//                     <span className="w-8 h-8 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
//                       <ArrowRight size={13} />
//                     </span>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 5. IN FOCUS — CREATE 2026 (WITH PROMINENT CREATE LOGO & CAMPUS IMAGE)      */}
//       {/* ========================================================================= */}
//       <section className="relative py-8 sm:py-12 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           <div className="bg-[#F5F0E9] rounded-[2rem] sm:rounded-[2.4rem] border border-[#D9CBC2] shadow-[0_12px_35px_rgba(17,34,80,0.06)] p-6 sm:p-10 lg:p-12 overflow-hidden relative">
//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">

//               {/* Left Column */}
//               <div className="lg:col-span-7 space-y-3 sm:space-y-4">

//                 {/* Eyebrow */}
//                 <div className="flex items-center gap-2 pb-2 border-b border-[#D9CBC2]/40">
//                   <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                     IN FOCUS
//                   </span>
//                   <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//                 </div>

//                 {/* Headline: CREATE & Full Program Title */}
//                 <div>
//                   <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#E0C58F]/30 text-[#112250] border border-[#E0C58F] mb-2">
//                     FEATURED INITIATIVE
//                   </span>
//                   <h3
//                     style={SERIF}
//                     className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight leading-none"
//                   >
//                     CREATE
//                   </h3>
//                   <p className="text-xs sm:text-sm lg:text-[14.5px] font-medium text-[#3C507D] mt-2 leading-snug">
//                     Climate Science Research, Energy Education and Training for Ecological Sustainability
//                   </p>
//                 </div>

//                 <p className="text-[#3C507D] text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl font-normal">
//                   CREATE empowers learners through energy education and climate science, building knowledge, responsibility, and action for a resilient, sustainable planet.
//                 </p>

//                 <div className="pt-2 flex flex-wrap items-center gap-3">
//                   <a
//                     href="https://www.createsparc.com/"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
//                   >
//                     <span>Know More</span>
//                     <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//                   </a>
//                 </div>
//               </div>

//               {/* Right Column: CREATE Official Logo Display with #E0C58F border */}
//               <div className="lg:col-span-5 flex items-center justify-center">
//                 <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-2xl sm:rounded-3xl bg-[#F5F0E9] border-2 border-[#E0C58F] p-6 sm:p-8 lg:p-10 flex items-center justify-center shadow-[0_8px_30px_rgba(224,197,143,0.18)] group">
//                   <img
//                     src="/create.png"
//                     alt="CREATE — Educate. Empower. Sustain."
//                     className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out drop-shadow-xs"
//                   />
//                 </div>
//               </div>

//             </div>
//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 6. OUR ECOSYSTEM — KEY AREAS OF FOCUS (AUTHENTIC IMAGES FROM PAST)        */}
//       {/* ========================================================================= */}
//       <section className="relative py-12 sm:py-16 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           {/* Header Row: Title on Left, Prev/Next Arrows on Right */}
//           <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
//             <div>
//               <div className="flex items-center gap-2 mb-1">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                   OUR ECOSYSTEM
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               </div>
//               <h2
//                 style={SERIF}
//                 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#112250] tracking-tight"
//               >
//                 Key areas of <span className="italic font-normal text-[#3C507D]">focus</span>
//               </h2>
//             </div>

//             {/* Slider Controls */}
//             <div className="flex items-center gap-2 shrink-0">
//               <button
//                 onClick={handlePrevEcosystem}
//                 aria-label="Previous focus area"
//                 className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-[#112250] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
//               >
//                 <ChevronLeft size={16} />
//               </button>
//               <button
//                 onClick={handleNextEcosystem}
//                 aria-label="Next focus area"
//                 className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-[#112250] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
//               >
//                 <ChevronRight size={16} />
//               </button>
//             </div>
//           </div>

//           {/* 3 Focus Area Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
//             {ecosystemItems.map((item, idx) => (
//               <Link
//                 key={item.id}
//                 href={item.link}
//                 aria-label={`Explore ${item.title}`}
//                 className={`bg-[#F5F0E9] rounded-3xl overflow-hidden border border-[#D9CBC2] hover:border-[#E0C58F] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.1)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between ${
//                   ecosystemIndex === idx ? 'ring-2 ring-[#E0C58F] border-[#E0C58F] shadow-[0_14px_35px_rgba(224,197,143,0.25)]' : ''
//                 }`}
//               >
//                 <div>
//                   {/* Top Image Banner */}
//                   <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F0E9]">
//                     <img
//                       src={item.img}
//                       alt={item.title}
//                       className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
//                     />

//                     {/* Badge top-left for Teacher Empowerment */}
//                     {item.hasBadge && (
//                       <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md flex items-center justify-center text-[#112250] shadow-sm border border-[#D9CBC2]">
//                         <GraduationCap size={13} />
//                       </div>
//                     )}
//                   </div>

//                   {/* Card Title */}
//                   <div className="p-5 pb-2">
//                     <h3
//                       style={SERIF}
//                       className="text-xl sm:text-2xl font-normal text-[#112250] tracking-tight group-hover:text-[#3C507D] transition-colors leading-snug"
//                     >
//                       {item.title}
//                     </h3>
//                   </div>
//                 </div>

//                 {/* Bottom Right Arrow Button */}
//                 <div className="px-5 pb-5 pt-0 flex justify-end">
//                   <span className="w-8 h-8 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center shadow-sm group-hover:scale-105 transition-all">
//                     <ArrowRight size={13} />
//                   </span>
//                 </div>
//               </Link>
//             ))}
//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 7. UPCOMING EVENTS (LATEST 5 UPCOMING EVENTS)                             */}
//       {/* ========================================================================= */}
//       <section className="relative py-12 sm:py-16 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           {/* Header Row */}
//           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-10">
//             <div>
//               <div className="flex items-center gap-2 mb-1.5">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                   UPCOMING EVENTS
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               </div>
//               <h2
//                 style={SERIF}
//                 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#112250] tracking-tight"
//               >
//                 What&apos;s happening <span className="italic font-normal text-[#3C507D]">next</span>
//               </h2>
//             </div>

//             <Link
//               href="/events"
//               onMouseEnter={() => prefetchEndpoint('/api/events', 'clese_events_cache')}
//               className="self-start sm:self-auto inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
//             >
//               <span>View All Events</span>
//               <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//             </Link>
//           </div>

//           {upcomingEvents.length === 0 ? (
//             <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] p-10 text-center shadow-[0_6px_25px_rgba(17,34,80,0.04)]">
//               <Calendar size={26} className="mx-auto text-[#3C507D] mb-3" />
//               <h3 style={SERIF} className="text-2xl font-normal text-[#112250]">New events coming soon</h3>
//               <p className="text-xs sm:text-sm text-[#3C507D] mt-1 mb-5">
//                 Explore our events calendar for upcoming conferences, workshops, and STEM programmes.
//               </p>
//               <Link
//                 href="/events"
//                 className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-medium"
//               >
//                 <span>Browse Events</span>
//                 <ArrowRight size={13} />
//               </Link>
//             </div>
//           ) : (() => {
//             const [featuredEvent, ...restEvents] = upcomingEvents;
//             const featuredSlug = featuredEvent.slug || featuredEvent.id;
//             const featuredVenue = featuredEvent.location || featuredEvent.details?.venue || 'University of Kerala';
//             const featuredTime = featuredEvent.duration || featuredEvent.details?.time || 'Schedule TBA';
//             const featuredUpcoming = isUpcomingEvent(featuredEvent);

//             return (
//               <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">

//                 {/* Left: Royal Blue Editorial Spotlight Card with Gold Contour */}
//                 <div className={`${restEvents.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'} relative flex`}>
//                   <div className="hidden sm:block absolute -inset-2 rounded-[2rem] border-2 border-[#E0C58F]/75 pointer-events-none -rotate-1" />

//                   <Link
//                     href={`/events/${featuredSlug}`}
//                     prefetch={true}
//                     onMouseEnter={() => warmEventCache(featuredEvent)}
//                     onTouchStart={() => warmEventCache(featuredEvent)}
//                     onFocus={() => warmEventCache(featuredEvent)}
//                     className="relative w-full bg-[#112250] text-[#F5F0E9] rounded-3xl overflow-hidden border border-[#E0C58F]/35 shadow-[0_22px_50px_rgba(17,34,80,0.22)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
//                   >
//                     <div className="absolute inset-0 hp-dots opacity-50 pointer-events-none" />
//                     <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

//                     <div className="relative z-10">
//                       <div className="relative aspect-[16/10] overflow-hidden m-2.5 mb-0 rounded-2xl border border-[#F5F0E9]/15 bg-[#3C507D]/30">
//                         <img
//                           src={featuredEvent.imageUrl || '/events/conference.jpg'}
//                           alt={featuredEvent.title}
//                           loading="lazy"
//                           onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
//                           className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-[#112250]/15 to-transparent pointer-events-none" />

//                         {/* Category Pill */}
//                         <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md border border-[#D9CBC2] text-[10px] font-bold tracking-wider uppercase text-[#112250] shadow-sm">
//                           {featuredEvent.category || featuredEvent.filterType || 'EVENT'}
//                         </span>

//                         {/* Date Badge */}
//                         <div className="absolute top-3 right-3 px-3 py-1.5 rounded-2xl bg-[#F5F0E9]/95 backdrop-blur-md text-[#112250] text-center border border-[#E0C58F] shadow-sm">
//                           <span style={SERIF} className="block text-xl leading-none font-normal">
//                             {featuredEvent.dateDay || '01'}
//                           </span>
//                           <span className="block text-[9px] font-bold tracking-wider uppercase text-[#3C507D] mt-0.5">
//                             {featuredEvent.dateMonth || 'MAR'} {featuredEvent.dateYear || ''}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="p-5 sm:p-6 space-y-3">
//                         <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
//                           featuredUpcoming
//                             ? 'bg-[#E0C58F]/20 text-[#E0C58F] border-[#E0C58F]/60'
//                             : 'bg-[#F5F0E9]/10 text-[#D9CBC2] border-[#F5F0E9]/20'
//                         }`}>
//                           <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                           {featuredUpcoming ? 'Next Upcoming Event' : 'Featured Event'}
//                         </span>

//                         <h3
//                           style={SERIF}
//                           className="text-2xl sm:text-[26px] lg:text-[28px] font-normal text-[#F5F0E9] group-hover:text-[#E0C58F] transition-colors leading-[1.2] line-clamp-2"
//                         >
//                           {featuredEvent.title}
//                         </h3>

//                         <p className="text-xs sm:text-[13.5px] text-[#D9CBC2] leading-relaxed line-clamp-2 font-normal">
//                           {featuredEvent.subtitle || 'Join researchers, educators, and learners for collaborative workshops and knowledge exchange.'}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="relative z-10 pb-5 sm:pb-6 pt-3.5 flex items-center justify-between gap-3 border-t border-[#F5F0E9]/15 mx-5 sm:mx-6">
//                       <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#D9CBC2] min-w-0">
//                         <span className="flex items-center gap-1.5 truncate max-w-[175px]">
//                           <MapPin size={12} className="text-[#E0C58F] shrink-0" />
//                           <span className="truncate">{featuredVenue}</span>
//                         </span>
//                         <span className="flex items-center gap-1.5 shrink-0">
//                           <Clock size={12} className="text-[#E0C58F] shrink-0" />
//                           <span>{featuredTime}</span>
//                         </span>
//                       </div>

//                       <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E0C58F] text-[#112250] text-[11px] font-semibold shrink-0 shadow-sm group-hover:bg-[#F5F0E9] transition-colors">
//                         <span>Details</span>
//                         <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
//                       </span>
//                     </div>
//                   </Link>
//                 </div>

//                 {/* Right: Next 4 Upcoming Events List */}
//                 {restEvents.length > 0 && (
//                   <div className="lg:col-span-7 flex flex-col justify-between gap-3.5 sm:gap-4">
//                     {restEvents.map((evt) => {
//                       const targetSlug = evt.slug || evt.id;
//                       const venue = evt.location || evt.details?.venue || 'University of Kerala';
//                       const time = evt.duration || evt.details?.time || 'Schedule TBA';
//                       const upcoming = isUpcomingEvent(evt);

//                       return (
//                         <Link
//                           key={evt.id || targetSlug}
//                           href={`/events/${targetSlug}`}
//                           prefetch={true}
//                           onMouseEnter={() => warmEventCache(evt)}
//                           onTouchStart={() => warmEventCache(evt)}
//                           onFocus={() => warmEventCache(evt)}
//                           className="flex-1 bg-[#F5F0E9] rounded-2xl sm:rounded-3xl border border-[#D9CBC2] hover:border-[#E0C58F] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_14px_34px_rgba(17,34,80,0.09)] hover:-translate-y-0.5 transition-all duration-300 p-3.5 sm:p-4 flex items-center gap-3.5 sm:gap-4 group min-w-0"
//                         >
//                           {/* Framed Calendar Date Tile */}
//                           <div className="w-14 sm:w-16 py-2 px-1.5 rounded-2xl bg-[#112250]/[0.04] group-hover:bg-[#112250] border border-[#D9CBC2]/80 group-hover:border-[#112250] text-center shrink-0 transition-colors duration-300">
//                             <span style={SERIF} className="block text-2xl sm:text-[26px] font-normal text-[#112250] group-hover:text-[#F5F0E9] leading-none transition-colors">
//                               {evt.dateDay || '01'}
//                             </span>
//                             <span className="block text-[9.5px] sm:text-[10px] font-semibold text-[#3C507D] group-hover:text-[#E0C58F] mt-1 uppercase tracking-wider transition-colors">
//                               {evt.dateMonth || 'MAR'}
//                             </span>
//                             <span className="block text-[9px] text-[#3C507D]/80 group-hover:text-[#D9CBC2] font-normal transition-colors">
//                               {evt.dateYear || ''}
//                             </span>
//                           </div>

//                           {/* Thumbnail */}
//                           <div className="hidden xs:block w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden shrink-0 border border-[#D9CBC2]/70 bg-[#F5F0E9]">
//                             <img
//                               src={evt.imageUrl || '/events/conference.jpg'}
//                               alt={evt.title}
//                               loading="lazy"
//                               onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
//                               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                             />
//                           </div>

//                           {/* Content */}
//                           <div className="flex-1 min-w-0">
//                             <div className="flex items-center gap-2 mb-1">
//                               <span className="inline-block px-2.5 py-0.5 rounded-full text-[9.5px] font-bold tracking-wider uppercase bg-[#E0C58F]/30 text-[#112250] border border-[#E0C58F]/80">
//                                 {evt.category || evt.filterType || 'EVENT'}
//                               </span>
//                               {upcoming && (
//                                 <span className="text-[10px] font-semibold text-[#3C507D] inline-flex items-center gap-1">
//                                   <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                                   Upcoming
//                                 </span>
//                               )}
//                             </div>

//                             <h3
//                               style={SERIF}
//                               className="text-base sm:text-[19px] font-normal text-[#112250] group-hover:text-[#3C507D] transition-colors leading-snug line-clamp-1"
//                             >
//                               {evt.title}
//                             </h3>

//                             <div className="flex flex-wrap items-center gap-x-3.5 gap-y-0.5 text-[11px] sm:text-xs text-[#3C507D] mt-1 font-normal">
//                               <span className="flex items-center gap-1 truncate max-w-[190px]">
//                                 <MapPin size={11} className="text-[#3C507D] shrink-0" />
//                                 <span className="truncate">{venue}</span>
//                               </span>
//                               <span className="flex items-center gap-1 shrink-0">
//                                 <Clock size={11} className="text-[#3C507D] shrink-0" />
//                                 <span>{time}</span>
//                               </span>
//                             </div>
//                           </div>

//                           {/* Circular Arrow */}
//                           <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] text-[#F5F0E9] group-hover:text-[#112250] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-all">
//                             <ArrowRight size={13} />
//                           </div>
//                         </Link>
//                       );
//                     })}
//                   </div>
//                 )}

//               </div>
//             );
//           })()}

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 8. JOIN OUR LEARNING COMMUNITY (COMMUNITY BANNER)                         */}
//       {/* ========================================================================= */}
//       <section className="relative py-8 sm:py-12 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           <div className="bg-[#112250] rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 lg:p-14 text-[#F5F0E9] text-center shadow-[0_20px_50px_rgba(17,34,80,0.25)] relative overflow-hidden">

//             {/* Ambient background glows & subtle dot texture */}
//             <div className="absolute inset-0 hp-dots opacity-55 pointer-events-none" />
//             <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
//             <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" />

//             <div className="relative z-10 max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-8 sm:mb-12">
//               <h2
//                 style={SERIF}
//                 className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] tracking-tight"
//               >
//                 Join our learning <span className="italic font-normal text-[#E0C58F]">community</span>
//               </h2>
//               <p className="text-[#D9CBC2] text-xs sm:text-sm font-normal max-w-xl mx-auto">
//                 Be a part of a growing ecosystem of learners, educators and innovators.
//               </p>
//             </div>

//             {/* 4 Frosted Action Cards */}
//             <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
//               {[
//                 {
//                   label: 'Apply Now',
//                   icon: GraduationCap,
//                   onClick: () => setEnrollModalOpen(true)
//                 },
//                 {
//                   label: 'Explore Programs',
//                   icon: BookOpen,
//                   href: '/academics'
//                 },
//                 {
//                   label: 'Attend Events',
//                   icon: Calendar,
//                   href: '/events'
//                 },
//                 {
//                   label: 'Get Involved',
//                   icon: HeartHandshake,
//                   href: '/contact'
//                 }
//               ].map((card, idx) => {
//                 const Icon = card.icon;

//                 if (card.href) {
//                   return (
//                     <Link
//                       key={idx}
//                       href={card.href}
//                       className="bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#F5F0E9]/15 hover:border-[#E0C58F] flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98"
//                     >
//                       <div className="w-10 h-10 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250] flex items-center justify-center text-[#F5F0E9] mb-2.5 group-hover:scale-108 transition-all">
//                         <Icon size={18} />
//                       </div>
//                       <span className="text-xs sm:text-[13px] font-medium text-[#F5F0E9] flex items-center gap-1">
//                         <span>{card.label}</span>
//                         <ArrowRight size={12} className="text-[#E0C58F] group-hover:translate-x-0.5 transition-transform" />
//                       </span>
//                     </Link>
//                   );
//                 }

//                 return (
//                   <button
//                     key={idx}
//                     onClick={card.onClick}
//                     className="bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#F5F0E9]/15 hover:border-[#E0C58F] flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98 cursor-pointer"
//                   >
//                     <div className="w-10 h-10 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250] flex items-center justify-center text-[#F5F0E9] mb-2.5 group-hover:scale-108 transition-all">
//                       <Icon size={18} />
//                     </div>
//                     <span className="text-xs sm:text-[13px] font-medium text-[#F5F0E9] flex items-center gap-1">
//                       <span>{card.label}</span>
//                       <ArrowRight size={12} className="text-[#E0C58F] group-hover:translate-x-0.5 transition-transform" />
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* 8. LATEST NEWS SECTION (3-COLUMN ASYMMETRICAL LAYOUT)                     */}
//       {/* ========================================================================= */}
//       <section className="relative py-12 sm:py-16 z-10">
//         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

//             {/* Column 1 (Left): Narrative */}
//             <div className="lg:col-span-4 space-y-3 sm:space-y-4">
//               <div className="flex items-center gap-2">
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                   LATEST NEWS
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
//               </div>

//               <h2
//                 style={SERIF}
//                 className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight"
//               >
//                 Building a Smarter,<br /><span className="italic font-normal text-[#3C507D]">Kinder Tomorrow</span>
//               </h2>

//               <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed font-normal">
//                 From classrooms to communities &mdash; see how we&apos;re making a difference.
//               </p>

//               <div className="pt-1">
//                 <Link
//                   href="/news"
//                   onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')}
//                   className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
//                 >
//                   <span>Read More</span>
//                   <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
//                 </Link>
//               </div>
//             </div>

//             {/* Column 2 (Center): Photo Card with #E0C58F offset contour */}
//             <div className="lg:col-span-4">
//               <div className="relative group aspect-[4/3] sm:aspect-[16/11]">
//                 {/* Golden contour frame accent (#E0C58F) */}
//                 <div className="absolute -inset-2.5 rounded-2xl sm:rounded-3xl border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

//                 <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)]">
//                   <img
//                     src="/about/about3.png"
//                     alt="Students collaborating at academic workshop"
//                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Column 3 (Right): 2x2 Grid of 4 White Cards */}
//             <div className="lg:col-span-4">
//               <div className="grid grid-cols-2 gap-3 sm:gap-4">
//                 {[
//                   {
//                     title: 'Events',
//                     icon: Calendar,
//                     href: '/events'
//                   },
//                   {
//                     title: 'News & Updates',
//                     icon: Newspaper,
//                     href: '/news'
//                   },
//                   {
//                     title: 'Research +',
//                     icon: FlaskConical,
//                     href: '/initiatives'
//                   },
//                   {
//                     title: 'Media Gallery',
//                     icon: ImageIcon,
//                     href: '/about'
//                   }
//                 ].map((tile, idx) => {
//                   const Icon = tile.icon;

//                   return (
//                     <Link
//                       key={idx}
//                       href={tile.href}
//                       className="bg-[#F5F0E9] rounded-2xl border border-[#D9CBC2] hover:border-[#E0C58F] p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-[0_4px_18px_rgba(17,34,80,0.04)] hover:shadow-md transition-all duration-200 group active:scale-98"
//                     >
//                       <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] group-hover:bg-[#E0C58F]/25 border border-transparent group-hover:border-[#E0C58F]/40 flex items-center justify-center text-[#112250] mb-2 group-hover:scale-108 transition-all">
//                         <Icon size={18} />
//                       </div>
//                       <span className="text-xs sm:text-[13px] font-medium text-[#112250] group-hover:text-[#3C507D] tracking-wide">
//                         {tile.title}
//                       </span>
//                     </Link>
//                   );
//                 })}
//               </div>
//             </div>

//           </div>

//         </div>
//       </section>

//       {/* ========================================================================= */}
//       {/* INTERACTIVE VIDEO MODAL                                                   */}
//       {/* ========================================================================= */}
//       {showVideoModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
//           <div className="relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 shadow-2xl space-y-4 border border-[#D9CBC2] animate-in zoom-in-95 duration-200">
//             <button
//               onClick={() => setShowVideoModal(false)}
//               aria-label="Close modal"
//               className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 flex items-center justify-center text-[#112250] transition-colors"
//             >
//               <X size={18} />
//             </button>
//             <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#112250] pr-8">
//               Centre for Learning Engineering & Sustainability Education
//             </h3>
//             <p className="text-xs sm:text-sm text-[#3C507D]">
//               Discover how LEnSE fosters educational excellence, collaborative learning models, and sustainable STEM growth.
//             </p>
//             <div className="aspect-video bg-[#112250] rounded-2xl overflow-hidden flex items-center justify-center text-[#F5F0E9] relative">
//               <img
//                 src="/campus_building.jpg"
//                 alt="LEnSE Campus"
//                 className="w-full h-full object-cover opacity-80"
//               />
//               <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#112250]/50">
//                 <Play size={40} className="text-[#E0C58F] mb-2" fill="#E0C58F" />
//                 <p className="text-[11px] uppercase tracking-widest text-[#F5F0E9]/90">University of Kerala &bull; Estd. 2024</p>
//               </div>
//             </div>
//             <div className="flex justify-end pt-2">
//               <Link
//                 href="/about"
//                 onClick={() => setShowVideoModal(false)}
//                 className="px-6 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold shadow-sm transition"
//               >
//                 Explore Full About Page &rarr;
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ========================================================================= */}
//       {/* QUICK ENROLLMENT MODAL                                                    */}
//       {/* ========================================================================= */}
//       {enrollModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
//           <div className="relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 border border-[#D9CBC2] animate-in zoom-in-95 duration-200">
//             <button
//               onClick={() => setEnrollModalOpen(false)}
//               aria-label="Close modal"
//               className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 flex items-center justify-center text-[#112250] transition-colors"
//             >
//               <X size={18} />
//             </button>
//             <h3 style={SERIF} className="text-2xl font-normal text-[#112250]">
//               Enroll with LEnSE
//             </h3>
//             <p className="text-xs text-[#3C507D]">
//               Join upcoming cohorts, research fellowships, and certified STEM pedagogy courses.
//             </p>

//             {enrollSuccess ? (
//               <div className="p-6 text-center space-y-2 bg-[#E0C58F]/25 rounded-2xl border border-[#E0C58F]">
//                 <CheckCircle2 size={36} className="text-[#112250] mx-auto" />
//                 <h4 className="text-sm font-semibold text-[#112250]">Application Received!</h4>
//                 <p className="text-xs text-[#3C507D]">
//                   Our admissions coordinator will contact you with course schedules shortly.
//                 </p>
//               </div>
//             ) : (
//               <form onSubmit={handleEnrollSubmit} className="space-y-3">
//                 <div>
//                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Full Name</label>
//                   <input
//                     type="text"
//                     required
//                     value={enrollForm.name}
//                     onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
//                     placeholder="Jane Doe"
//                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250]"
//                   />
//                 </div>
//                 <div>
//                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Email Address</label>
//                   <input
//                     type="email"
//                     required
//                     value={enrollForm.email}
//                     onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
//                     placeholder="jane@example.com"
//                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250]"
//                   />
//                 </div>
//                 <div>
//                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Program of Interest</label>
//                   <select
//                     value={enrollForm.program}
//                     onChange={(e) => setEnrollForm({ ...enrollForm, program: e.target.value })}
//                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250] bg-[#F5F0E9]"
//                   >
//                     <option value="CREATE / Climate Science">CREATE / Climate Science & Ecological Sustainability</option>
//                     <option value="STEM Education">STEM Education</option>
//                     <option value="Research & Innovation">Research & Innovation</option>
//                     <option value="Innovation Lab Fellowship">Innovation Lab Fellowship</option>
//                     <option value="Teacher Empowerment Workshop">Teacher Empowerment Workshop</option>
//                   </select>
//                 </div>
//                 <button
//                   type="submit"
//                   className="w-full py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide shadow-sm transition-all"
//                 >
//                   Submit Application &rarr;
//                 </button>
//               </form>
//             )}
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }

'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../lib/clientCache';
import { DEFAULT_EVENTS } from '../lib/defaultData';
import { selectUpcomingEvents, isUpcomingEvent } from '../lib/eventUtils';
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Play, Users, GraduationCap, Globe,
  Sparkles, HeartHandshake, FlaskConical, Award, Calendar, MapPin, Clock, X, CheckCircle2,
  BookOpen, Newspaper, Image as ImageIcon, Cpu
} from 'lucide-react';

/*
  Brand tokens
  ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9
*/
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const HOME_CSS = `
@keyframes hp-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes hp-arch { from { clip-path: inset(100% 0 0 0 round 999px 999px 24px 24px); } to { clip-path: inset(0 0 0 0 round 999px 999px 24px 24px); } }
.hp-rise   { animation: hp-rise .8s cubic-bezier(.22,1,.36,1) both; }
.hp-rise-2 { animation: hp-rise .8s .12s cubic-bezier(.22,1,.36,1) both; }
.hp-rise-3 { animation: hp-rise .8s .24s cubic-bezier(.22,1,.36,1) both; }
.hp-arch   { animation: hp-arch 1.1s .1s cubic-bezier(.22,1,.36,1) both; }
.hp-dots { background-image: radial-gradient(rgba(245,240,233,.10) 1px, transparent 1px); background-size: 22px 22px; }
.hp-scroll { scrollbar-width: none; }
.hp-scroll::-webkit-scrollbar { display: none; }
.hp-page a:focus-visible, .hp-page button:focus-visible, .hp-page input:focus-visible, .hp-page select:focus-visible {
  outline: 2px solid #E0C58F; outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .hp-rise, .hp-rise-2, .hp-rise-3, .hp-arch { animation: none !important; }
}
`;

/* Small section label: sentence case, one gold rule, no shouting */
function Label({ children, light = false }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="w-6 h-px bg-[#E0C58F]" />
      <span className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>{children}</span>
    </div>
  );
}

function PrimaryLink({ href, children, onMouseEnter, light = false }) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors ${light ? 'bg-[#E0C58F] text-[#112250] hover:bg-[#F5F0E9]' : 'bg-[#112250] text-[#F5F0E9] hover:bg-[#3C507D]'
        }`}
    >
      <span>{children}</span>
      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export default function HomePage() {
  const [activeOffering, setActiveOffering] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', program: 'CREATE / Climate Science' });
  const [enrollSuccess, setEnrollSuccess] = useState(false);
  const [upcomingEvents, setUpcomingEvents] = useState(() => selectUpcomingEvents(DEFAULT_EVENTS, 6));
  const ecoRef = useRef(null);

  useEffect(() => {
    let alive = true;

    const cachedEvents = getFromCache('clese_events_cache');
    if (Array.isArray(cachedEvents)) {
      setUpcomingEvents(selectUpcomingEvents(cachedEvents, 6));
    }

    fetchWithCache('/api/events', 'clese_events_cache')
      .then((data) => {
        if (alive && Array.isArray(data)) {
          setUpcomingEvents(selectUpcomingEvents(data, 6));
        }
      })
      .catch(() => { });

    prefetchEndpoint('/api/event-settings', 'clese_event_settings_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');

    return () => { alive = false; };
  }, []);

  /* Close modals with Escape */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setShowVideoModal(false); setEnrollModalOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const warmEventCache = (evt) => {
    if (!evt) return;
    const slug = evt.slug || evt.id;
    if (!slug) return;
    setInCache(`clese_event_${slug}_cache`, evt);
    prefetchEndpoint(`/api/events/${encodeURIComponent(slug)}`, `clese_event_${slug}_cache`);
  };

  const offerings = [
    { id: 'stem', title: 'STEM education', desc: 'Hands-on STEM labs, microcontroller toolkits and experiential learning frameworks.', href: '/academics', cta: 'Explore STEM academics', icon: GraduationCap },
    { id: 'research', title: 'Research and innovation', desc: 'Climate science, learning engineering and sustainability-focused research projects.', href: '/initiatives', cta: 'View key initiatives', icon: FlaskConical },
    { id: 'student-life', title: 'Student life', desc: 'Bootcamps, residential STEM camps, seminars and collaborative learning cohorts.', href: '/events', cta: 'Browse upcoming events', icon: Users },
    { id: 'admissions', title: 'Admissions', desc: 'Guided pathways into certified courses, fellowships and academic programmes.', href: '/contact', cta: 'Talk to us', icon: Award },
    { id: 'global', title: 'Global opportunities', desc: 'International academic partnerships and cross-border STEM faculty exchange.', href: '/about', cta: 'See our partnerships', icon: Globe }
  ];
  const currentOffering = offerings[activeOffering] || offerings[0];
  const CurrentIcon = currentOffering.icon;

  const programs = [
    { id: 1, title: 'STEM education', subtitle: 'Build, explore and invent', img: '/events/conference.jpg', icon: GraduationCap, link: '/academics', cls: 'lg:col-span-2 lg:row-span-2' },
    { id: 2, title: 'Research', subtitle: 'Turn ideas into impact', img: '/events/stem_labs_showcase.jpg', icon: FlaskConical, link: '/initiatives', cls: '' },
    { id: 3, title: 'Global learning', subtitle: 'Learn without borders', img: '/events/training_showcase.jpg', icon: Globe, link: '/about', cls: '' },
    { id: 4, title: 'Innovation lab', subtitle: 'Create for a better tomorrow', img: '/events/workshop.jpg', icon: Cpu, link: '/academics', cls: 'lg:col-span-2' }
  ];

  const ecosystemItems = [
    { id: 'eco-stem', title: 'STEM education', img: 'https://images.unsplash.com/flagged/photo-1574097656146-0b43b7660cb6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/academics' },
    { id: 'eco-sustainability', title: 'Sustainability', img: 'https://plus.unsplash.com/premium_photo-1726837345485-7a0a7d543290?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/initiatives' },
    { id: 'eco-teacher', title: 'Teacher empowerment', img: 'https://plus.unsplash.com/premium_photo-1733353256078-54e117018245?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/about' }
  ];

  const scrollEcosystem = (dir) => {
    const el = ecoRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    setEnrollSuccess(true);
    setTimeout(() => {
      setEnrollSuccess(false);
      setEnrollModalOpen(false);
      setEnrollForm({ name: '', email: '', program: 'CREATE / Climate Science' });
    }, 2500);
  };

  const inputCls = 'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/60 text-[#112250] placeholder:text-[#3C507D]/50 focus:outline-none focus:border-[#112250]';

  return (
    <div className="hp-page min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15" style={SANS}>
      <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />

      {/* ===================== HERO ===================== */}

      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            <div className="lg:col-span-7 lg:pr-8">
              <p className="hp-rise text-sm font-medium text-[#3C507D] mb-6 flex items-center gap-3">
                <span className="flex items-center"><span className="w-3 h-[3px] bg-[#112250]" /><span className="w-6 h-[3px] bg-[#E0C58F]" /></span>
                Centre for Learning Engineering and Sustainability Education
              </p>

              <h1 style={SERIF} className="hp-rise-2 text-[clamp(2.8rem,7.2vw,5.9rem)] leading-[0.98] tracking-[-0.02em] font-normal">
                Empowering minds,
                <span className="block italic text-[#112250]"><span className="bg-gradient-to-t from-[#E0C58F] from-[36%] to-transparent to-[36%] px-1 -mx-1 [box-decoration-break:clone]">engineering the future.</span></span>
              </h1>

              <p className="hp-rise-3 mt-7 max-w-md text-lg leading-relaxed text-[#3C507D]/90">
                Innovative education for a smarter, more inclusive tomorrow, from the University of Kerala.
              </p>

              <div className="hp-rise-3 mt-9 flex flex-wrap items-center gap-3">
                <PrimaryLink href="/academics">Explore programs</PrimaryLink>

              </div>
            </div>

            {/* Arch-framed campus image: an architectural cue for an academic centre */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[460px]">
                <div className="absolute inset-0 rounded-t-[999px] rounded-b-3xl bg-[#E0C58F] translate-x-4 translate-y-4 pointer-events-none" />
                <div className="hp-arch relative aspect-[4/5] rounded-t-[999px] rounded-b-3xl overflow-hidden bg-[#D9CBC2]">
                  <img src="/campus_building.jpg" alt="The LEnSE campus building" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/35 via-transparent to-transparent" />
                </div>
                <div className="absolute -left-2 sm:-left-8 bottom-10 bg-[#112250] text-[#F5F0E9] border-l-4 border-[#E0C58F] rounded-2xl px-5 py-4 shadow-[0_18px_40px_rgba(17,34,80,0.3)]">
                  <p style={SERIF} className="text-2xl leading-none">LEnSE</p>
                  <p className="text-xs text-[#D9CBC2] mt-1.5">University of Kerala, est. 2024</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* ===================== OFFERINGS ===================== */}

      <section className="relative py-16 sm:py-24 bg-[#ECE4D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl mb-10 sm:mb-14">
            <Label>What we offer</Label>
            <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
              Find the path that fits how you learn.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
            <div className="lg:col-span-5 flex lg:flex-col gap-2 overflow-x-auto hp-scroll -mx-5 px-5 lg:mx-0 lg:px-0" role="tablist" aria-label="Offerings">
              {offerings.map((item, idx) => {
                const Icon = item.icon;
                const selected = activeOffering === idx;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveOffering(idx)}
                    className={`shrink-0 flex items-center gap-3.5 text-left px-4 py-3.5 rounded-2xl text-[15px] font-medium transition-colors cursor-pointer ${selected ? 'bg-[#112250] text-[#F5F0E9]' : 'text-[#112250] hover:bg-[#F5F0E9]'
                      }`}
                  >
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${selected ? 'bg-[#E0C58F] text-[#112250]' : 'bg-[#F5F0E9] text-[#3C507D]'}`}>
                      <Icon size={17} />
                    </span>
                    <span className="whitespace-nowrap lg:whitespace-normal">{item.title}</span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div key={currentOffering.id} className="hp-rise relative h-full min-h-[280px] rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-8 sm:p-12 flex flex-col justify-between overflow-hidden">
                <CurrentIcon size={180} strokeWidth={0.6} className="absolute -right-8 -bottom-8 text-[#E0C58F]/40 pointer-events-none" />
                <div className="relative">
                  <h3 style={SERIF} className="text-3xl sm:text-4xl tracking-tight">{currentOffering.title}</h3>
                  <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3C507D] max-w-md">{currentOffering.desc}</p>
                </div>
                <div className="relative mt-10">
                  <PrimaryLink href={currentOffering.href}>{currentOffering.cta}</PrimaryLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== ABOUT ===================== */}
      <section className="relative py-16 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[5/4] rounded-[2rem] overflow-hidden bg-[#D9CBC2] group">
                <img src="https://cdn.pixabay.com/photo/2015/08/05/13/55/children-876543_1280.jpg" alt="Students collaborating and learning" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-[#112250]/10" />
              
              </div>
            </div>

            <div className="lg:col-span-6">
              <Label>About LEnSE</Label>
              <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight">
                Learning beyond <span className="italic text-[#3C507D]">boundaries.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-[#3C507D] max-w-md">
                A dynamic platform for curious minds to learn, innovate and grow together.
              </p>

              <ul className="mt-9 grid grid-cols-3 gap-4 max-w-md list-none p-0 m-0">
                {[
                  { label: 'Learn', icon: GraduationCap },
                  { label: 'Innovate', icon: Sparkles },
                  { label: 'Make an impact', icon: HeartHandshake }
                ].map(({ label, icon: Icon }) => (
                  <li key={label} className="border-t-2 border-[#E0C58F] pt-4">
                    <Icon size={20} className="text-[#112250] mb-2.5" />
                    <span className="text-sm font-semibold leading-tight block">{label}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <PrimaryLink href="/about">Discover LEnSE</PrimaryLink>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== PROGRAMS (bento) ===================== */}
      <section className="relative pb-16 sm:pb-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
            <div>
              <Label>Our programs</Label>
              <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                Explore our focused <span className="italic text-[#3C507D]">learning areas</span>
              </h2>
            </div>
            <Link href="/academics" className="text-sm font-semibold inline-flex items-center gap-1.5 hover:text-[#3C507D] transition-colors">
              All academics <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px] gap-4 sm:gap-5">
            {programs.map((card) => {
              const Icon = card.icon;
              const big = card.id === 1;
              return (
                <Link
                  key={card.id}
                  href={card.link}
                  aria-label={`Learn more about ${card.title}`}
                  className={`group relative overflow-hidden rounded-3xl bg-[#112250] min-h-[240px] ${card.cls}`}
                >
                  <img src={card.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250] via-[#112250]/40 to-transparent" />
                  <span className="absolute top-5 left-5 w-10 h-10 rounded-full bg-[#F5F0E9] text-[#112250] flex items-center justify-center group-hover:bg-[#E0C58F] transition-colors">
                    <Icon size={17} />
                  </span>
                  <span className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#F5F0E9]/50 text-[#F5F0E9] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight size={17} />
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#F5F0E9]">
                    <h3 style={SERIF} className={`${big ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'} leading-tight`}>{card.title}</h3>
                    <p className="text-sm text-[#D9CBC2] mt-1.5">{card.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== CREATE ===================== */}
      <section className="relative pb-16 sm:pb-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] overflow-hidden">
            <div className="absolute inset-0 hp-dots pointer-events-none" />
            <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" />
            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-7 sm:p-12 lg:p-16">

              <div className="lg:col-span-7">
                <Label light>In focus: featured initiative</Label>
                <h3 style={SERIF} className="text-6xl sm:text-7xl lg:text-8xl leading-none tracking-tight">CREATE</h3>
                <p className="mt-5 text-base sm:text-lg font-medium text-[#E0C58F] max-w-xl leading-snug">
                  Climate science research, energy education and training for ecological sustainability
                </p>
                <p className="mt-4 text-[#D9CBC2] text-base leading-relaxed max-w-xl">
                  CREATE empowers learners through energy education and climate science, building knowledge, responsibility and action for a resilient, sustainable planet.
                </p>
                <a
                  href="https://www.createsparc.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-9 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors"
                >
                  <span>Visit CREATE</span>
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-full max-w-[380px] aspect-square rounded-[2rem]">
                  <img src="/create.png" alt="CREATE: Educate. Empower. Sustain." className="w-full h-full object-contain" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ===================== ECOSYSTEM ===================== */}
      <section className="relative py-16 sm:py-24 bg-[#ECE4D9]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10">
            <div>
              <Label>Our ecosystem</Label>
              <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                Key areas of <span className="italic text-[#3C507D]">focus</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => scrollEcosystem(-1)} aria-label="Previous focus area" className="w-11 h-11 rounded-full border border-[#112250]/25 text-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => scrollEcosystem(1)} aria-label="Next focus area" className="w-11 h-11 rounded-full border border-[#112250]/25 text-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={ecoRef} className="hp-scroll flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth">
            {ecosystemItems.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                aria-label={`Explore ${item.title}`}
                className="group snap-start shrink-0 w-[82%] sm:w-[48%] lg:w-[calc(33.333%-0.85rem)]"
              >
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#D9CBC2]">
                  <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/70 via-transparent to-transparent" />
                  <h3 style={SERIF} className="absolute bottom-6 left-6 right-16 text-3xl text-[#F5F0E9] leading-tight">{item.title}</h3>
                  <span className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-[#F5F0E9] text-[#112250] flex items-center justify-center group-hover:bg-[#E0C58F] transition-colors">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== UPCOMING EVENTS ===================== */}
      <section className="relative py-16 sm:py-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
            <div>
              <Label>Upcoming events</Label>
              <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                What&apos;s happening <span className="italic text-[#3C507D]">next</span>
              </h2>
            </div>
            <PrimaryLink href="/events" onMouseEnter={() => prefetchEndpoint('/api/events', 'clese_events_cache')}>
              View all events
            </PrimaryLink>
          </div>

          {upcomingEvents.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#3C507D]/40 p-12 text-center">
              <Calendar size={28} className="mx-auto text-[#3C507D] mb-4" />
              <h3 style={SERIF} className="text-3xl">No events scheduled yet</h3>
              <p className="text-[#3C507D] mt-2 mb-6">Check the events calendar for conferences, workshops and STEM programmes.</p>
              <PrimaryLink href="/events">Browse events</PrimaryLink>
            </div>
          ) : (() => {
            const visibleEvents = upcomingEvents.slice(0, 6);
            const count = visibleEvents.length;

            const getMeta = (evt) => ({
              targetSlug: evt.slug || evt.id,
              venue: evt.location || evt.details?.venue || 'University of Kerala',
              time: evt.duration || evt.details?.time || 'Schedule TBA',
              upcoming: isUpcomingEvent(evt)
            });

            const renderSpotlightCard = (evt, { dark = true, horizontal = false, className = '' } = {}) => {
              const { targetSlug, venue, time, upcoming } = getMeta(evt);
              return (
                <Link
                  key={evt.id || targetSlug}
                  href={`/events/${targetSlug}`}
                  prefetch={true}
                  onMouseEnter={() => warmEventCache(evt)}
                  onTouchStart={() => warmEventCache(evt)}
                  onFocus={() => warmEventCache(evt)}
                  className={`group relative ${
                    horizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                  } ${
                    dark
                      ? 'bg-[#112250] text-[#F5F0E9]'
                      : 'bg-[#ECE4D9]/75 hover:bg-[#ECE4D9] text-[#112250] border border-[#D9CBC2]/60'
                  } rounded-3xl overflow-hidden transition-colors ${className}`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      horizontal
                        ? 'lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]'
                        : 'aspect-[16/10]'
                    }`}
                  >
                    <img
                      src={evt.imageUrl || '/events/conference.jpg'}
                      alt={evt.title}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      className={`absolute inset-0 ${
                        dark
                          ? 'bg-gradient-to-t from-[#112250] via-transparent to-transparent'
                          : 'bg-gradient-to-t from-[#112250]/45 via-transparent to-transparent'
                      }`}
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F5F0E9] text-xs font-semibold text-[#112250]">
                      {evt.category || evt.filterType || 'Event'}
                    </span>
                    <div className="absolute top-4 right-4 px-3.5 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none">
                      <span style={SERIF} className="block text-2xl">{evt.dateDay || '01'}</span>
                      <span className="block text-[11px] font-semibold mt-1">{evt.dateMonth || 'Mar'} {evt.dateYear || ''}</span>
                    </div>
                  </div>

                  <div className={`flex-1 flex flex-col p-6 ${horizontal ? 'lg:col-span-6 sm:p-8 lg:p-10 justify-center' : 'sm:p-7'}`}>
                    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-[#E0C58F]' : 'bg-[#3C507D]'}`} />
                      {upcoming ? 'Next up' : 'Featured'}
                    </span>
                    <h3
                      style={SERIF}
                      className={`mt-3 leading-tight line-clamp-2 transition-colors ${
                        horizontal ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
                      } ${dark ? 'group-hover:text-[#E0C58F]' : 'group-hover:text-[#3C507D]'}`}
                    >
                      {evt.title}
                    </h3>
                    <p className={`mt-3 text-sm leading-relaxed line-clamp-2 ${dark ? 'text-[#D9CBC2]' : 'text-[#3C507D]'}`}>
                      {evt.subtitle || 'Join researchers, educators and learners for collaborative workshops and knowledge exchange.'}
                    </p>
                    <div className={`mt-auto pt-6 flex items-center justify-between gap-3 text-xs ${dark ? 'text-[#D9CBC2]' : 'text-[#3C507D]'}`}>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 min-w-0">
                        <span className="flex items-center gap-1.5 min-w-0">
                          <MapPin size={13} className={`${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'} shrink-0`} />
                          <span className="truncate max-w-[160px]">{venue}</span>
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock size={13} className={`${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'} shrink-0`} />
                          {time}
                        </span>
                      </div>
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          dark
                            ? 'bg-[#E0C58F] text-[#112250] group-hover:bg-[#F5F0E9]'
                            : 'bg-[#112250] text-[#F5F0E9] group-hover:bg-[#3C507D]'
                        }`}
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            };

            const renderCompactRow = (evt, dense = false) => {
              const { targetSlug, venue, time, upcoming } = getMeta(evt);
              return (
                <Link
                  key={evt.id || targetSlug}
                  href={`/events/${targetSlug}`}
                  prefetch={true}
                  onMouseEnter={() => warmEventCache(evt)}
                  onTouchStart={() => warmEventCache(evt)}
                  onFocus={() => warmEventCache(evt)}
                  className={`group flex-1 flex items-center gap-3.5 sm:gap-4 rounded-3xl bg-[#ECE4D9]/60 hover:bg-[#ECE4D9] transition-colors min-w-0 ${
                    dense ? 'p-3 sm:p-3.5' : 'p-4 sm:p-5'
                  }`}
                >
                  <div
                    className={`shrink-0 text-center rounded-2xl bg-[#F5F0E9] group-hover:bg-[#112250] transition-colors ${
                      dense ? 'w-14 py-2' : 'w-16 py-2.5'
                    }`}
                  >
                    <span
                      style={SERIF}
                      className={`block leading-none text-[#112250] group-hover:text-[#F5F0E9] transition-colors ${
                        dense ? 'text-2xl' : 'text-3xl'
                      }`}
                    >
                      {evt.dateDay || '01'}
                    </span>
                    <span className="block text-[11px] font-semibold text-[#3C507D] group-hover:text-[#E0C58F] mt-1 transition-colors">
                      {evt.dateMonth || 'Mar'}
                    </span>
                    <span className="block text-[10px] text-[#3C507D]/70 group-hover:text-[#D9CBC2] transition-colors">
                      {evt.dateYear || ''}
                    </span>
                  </div>

                  <div
                    className={`hidden xs:block rounded-2xl overflow-hidden shrink-0 bg-[#D9CBC2] ${
                      dense ? 'w-16 h-16' : 'w-20 h-20'
                    }`}
                  >
                    <img
                      src={evt.imageUrl || '/events/conference.jpg'}
                      alt=""
                      loading="lazy"
                      onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E0C58F]/40 text-[#112250]">
                        {evt.category || evt.filterType || 'Event'}
                      </span>
                      {upcoming && <span className="text-[11px] font-medium text-[#3C507D]">Upcoming</span>}
                    </div>
                    <h3
                      style={SERIF}
                      className={`leading-snug line-clamp-1 ${dense ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}
                    >
                      {evt.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-[#3C507D] mt-1">
                      <span className="flex items-center gap-1.5 min-w-0">
                        <MapPin size={12} className="shrink-0" />
                        <span className="truncate max-w-[180px]">{venue}</span>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={12} className="shrink-0" />
                        {time}
                      </span>
                    </div>
                  </div>

                  <span className="w-10 h-10 rounded-full border border-[#112250]/25 text-[#112250] group-hover:bg-[#112250] group-hover:text-[#F5F0E9] group-hover:border-[#112250] flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              );
            };

            // 1 box: full-width 2-column horizontal spotlight banner
            if (count === 1) {
              return renderSpotlightCard(visibleEvents[0], { dark: true, horizontal: true });
            }

            // 2 boxes: symmetrical 2-column grid
            if (count === 2) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
                  {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
                </div>
              );
            }

            // 3 boxes: balanced 3-column grid
            if (count === 3) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
                  {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
                </div>
              );
            }

            // 4, 5, or 6 boxes (all filled -> latest 6): featured card on left + 3/4/5 stacked rows on right
            const [featuredEvent, ...restEvents] = visibleEvents;
            const isSixMode = count >= 6;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
                {renderSpotlightCard(featuredEvent, { dark: true, className: 'lg:col-span-5' })}
                <div className={`lg:col-span-7 flex flex-col ${isSixMode ? 'gap-2.5' : count === 4 ? 'gap-3.5' : 'gap-3'}`}>
                  {restEvents.map((evt) => renderCompactRow(evt, isSixMode))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>

      {/* ===================== COMMUNITY ===================== */}
      <section className="relative pb-16 sm:pb-28">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#E0C58F] text-[#112250] overflow-hidden p-7 sm:p-12 lg:p-16">
            <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#112250]/15 pointer-events-none" />
            <div className="absolute -right-4 -top-4 w-56 h-56 rounded-full border border-[#112250]/15 pointer-events-none" />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5">
                <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                  Join our learning <span className="italic">community</span>
                </h2>
                <p className="mt-4 text-base sm:text-lg max-w-sm text-[#112250]/80">
                  Be part of a growing ecosystem of learners, educators and innovators.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  { label: 'Apply now', icon: GraduationCap, onClick: () => setEnrollModalOpen(true) },
                  { label: 'Explore programs', icon: BookOpen, href: '/academics' },
                  { label: 'Attend events', icon: Calendar, href: '/events' },
                  { label: 'Get involved', icon: HeartHandshake, href: '/contact' }
                ].map((card) => {
                  const Icon = card.icon;
                  const inner = (
                    <>
                      <Icon size={22} />
                      <span className="mt-6 flex items-center justify-between w-full text-sm sm:text-base font-semibold">
                        {card.label}
                        <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </>
                  );
                  const cls = 'group flex flex-col items-start text-left p-5 sm:p-6 rounded-2xl bg-[#F5F0E9]/70 hover:bg-[#112250] hover:text-[#F5F0E9] transition-colors';
                  return card.href ? (
                    <Link key={card.label} href={card.href} className={cls}>{inner}</Link>
                  ) : (
                    <button key={card.label} onClick={card.onClick} className={`${cls} cursor-pointer`}>{inner}</button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== NEWS ===================== */}
      <section className="relative pb-20 sm:pb-32">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            <div className="lg:col-span-5">
              <Label>Latest news</Label>
              <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
                Building a smarter, <span className="italic text-[#3C507D]">kinder tomorrow</span>
              </h2>
              <p className="mt-5 text-lg text-[#3C507D] max-w-sm leading-relaxed">
                From classrooms to communities, see how we&apos;re making a difference.
              </p>
              <div className="mt-8">
                <PrimaryLink href="/news" onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')}>
                  Read the news
                </PrimaryLink>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#D9CBC2] group">
                <img src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Students collaborating at an academic workshop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { title: 'Events', icon: Calendar, href: '/events' },
                  { title: 'News and updates', icon: Newspaper, href: '/news' },
                  { title: 'Research', icon: FlaskConical, href: '/initiatives' },
                  { title: 'Media gallery', icon: ImageIcon, href: '/about' }
                ].map(({ title, icon: Icon, href }) => (
                  <Link
                    key={title}
                    href={href}
                    className="group flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] hover:text-[#F5F0E9] text-sm font-medium transition-colors"
                  >
                    <Icon size={17} className="text-[#3C507D] group-hover:text-[#E0C58F] shrink-0 transition-colors" />
                    <span className="leading-tight">{title}</span>
                  </Link>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== VIDEO MODAL ===================== */}
      {showVideoModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/80 backdrop-blur-sm p-4"
          onClick={() => setShowVideoModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Introductory video"
        >
          <div className="relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowVideoModal(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} />
            </button>
            <h3 style={SERIF} className="text-2xl sm:text-3xl pr-10 leading-tight">
              Centre for Learning Engineering and Sustainability Education
            </h3>
            <p className="text-sm text-[#3C507D]">
              See how LEnSE supports educational excellence, collaborative learning and sustainable STEM growth.
            </p>
            <div className="aspect-video bg-[#112250] rounded-2xl overflow-hidden relative">
              <img src="/campus_building.jpg" alt="LEnSE campus" className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#112250]/50 text-center p-6">
                <Play size={40} className="text-[#E0C58F] mb-2" fill="#E0C58F" />
                <p className="text-xs text-[#F5F0E9]/90">University of Kerala, est. 2024</p>
              </div>
            </div>
            <div className="flex justify-end">
              <PrimaryLink href="/about">Read the full story</PrimaryLink>
            </div>
          </div>
        </div>
      )}

      {/* ===================== ENROLL MODAL ===================== */}
      {enrollModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/80 backdrop-blur-sm p-4"
          onClick={() => setEnrollModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enroll with LEnSE"
        >
          <div className="relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setEnrollModalOpen(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} />
            </button>
            <div>
              <h3 style={SERIF} className="text-3xl">Enroll with LEnSE</h3>
              <p className="text-sm text-[#3C507D] mt-1.5">Join upcoming cohorts, research fellowships and certified STEM pedagogy courses.</p>
            </div>

            {enrollSuccess ? (
              <div className="p-6 text-center space-y-2 bg-[#E0C58F]/30 rounded-2xl">
                <CheckCircle2 size={36} className="mx-auto" />
                <h4 className="text-base font-semibold">Application received</h4>
                <p className="text-sm text-[#3C507D]">Our admissions coordinator will send you course schedules shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-4">
                <div>
                  <label htmlFor="enroll-name" className="text-sm font-medium block mb-1.5">Full name</label>
                  <input id="enroll-name" type="text" required value={enrollForm.name} onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })} placeholder="Jane Doe" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="enroll-email" className="text-sm font-medium block mb-1.5">Email address</label>
                  <input id="enroll-email" type="email" required value={enrollForm.email} onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })} placeholder="jane@example.com" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="enroll-program" className="text-sm font-medium block mb-1.5">Program of interest</label>
                  <select id="enroll-program" value={enrollForm.program} onChange={(e) => setEnrollForm({ ...enrollForm, program: e.target.value })} className={inputCls}>
                    <option value="CREATE / Climate Science">CREATE: Climate Science and Ecological Sustainability</option>
                    <option value="STEM Education">STEM Education</option>
                    <option value="Research & Innovation">Research and Innovation</option>
                    <option value="Innovation Lab Fellowship">Innovation Lab Fellowship</option>
                    <option value="Teacher Empowerment Workshop">Teacher Empowerment Workshop</option>
                  </select>
                </div>
                <button type="submit" className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer">
                  Submit application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}