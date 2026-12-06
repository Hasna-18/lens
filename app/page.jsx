// 'use client';
// import React, { useState, useRef, useEffect } from 'react';
// import Link from 'next/link';
// import { getFromCache, setInCache, fetchWithCache, prefetchEndpoint } from '../lib/clientCache';
// import { DEFAULT_EVENTS } from '../lib/defaultData';
// import { selectUpcomingEvents, isUpcomingEvent } from '../lib/eventUtils';
// import {
//   ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Play, Users, GraduationCap, Globe,
//   Sparkles, HeartHandshake, FlaskConical, Award, Calendar, MapPin, Clock, X, CheckCircle2,
//   BookOpen, Newspaper, Image as ImageIcon, Cpu
// } from 'lucide-react';

// /*
//   Brand tokens
//   ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9
// */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const HOME_CSS = `
// @keyframes hp-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
// @keyframes hp-arch { from { clip-path: inset(100% 0 0 0 round 999px 999px 24px 24px); } to { clip-path: inset(0 0 0 0 round 999px 999px 24px 24px); } }
// @keyframes hp-draw { from { stroke-dashoffset: 360; } to { stroke-dashoffset: 0; } }
// @keyframes hp-shim { 0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
// @keyframes hp-drift { 0%, 100% { transform: translate3d(0,0,0) scale(1); } 50% { transform: translate3d(16px,-12px,0) scale(1.04); } }
// .hp-rise   { animation: hp-rise .8s cubic-bezier(.22,1,.36,1) both; }
// .hp-rise-2 { animation: hp-rise .8s .12s cubic-bezier(.22,1,.36,1) both; }
// .hp-rise-3 { animation: hp-rise .8s .24s cubic-bezier(.22,1,.36,1) both; }
// .hp-arch   { animation: hp-arch 1.1s .1s cubic-bezier(.22,1,.36,1) both; }
// .hp-draw   { stroke-dasharray: 360; stroke-dashoffset: 360; animation: hp-draw 1.4s .35s cubic-bezier(.22,1,.36,1) forwards; }
// .hp-shim   { background: linear-gradient(90deg, #112250 0%, #3C507D 50%, #112250 100%); background-size: 200% auto; -webkit-background-clip: text; background-clip: text; color: transparent; animation: hp-shim 6s ease-in-out infinite; }
// .hp-drift  { animation: hp-drift 12s ease-in-out infinite; }
// .hp-dots { background-image: radial-gradient(rgba(17,34,80,.08) 1px, transparent 1px); background-size: 22px 22px; }
// .hp-scroll { scrollbar-width: none; }
// .hp-scroll::-webkit-scrollbar { display: none; }
// .hp-page a:focus-visible, .hp-page button:focus-visible, .hp-page input:focus-visible, .hp-page select:focus-visible {
//   outline: 2px solid #E0C58F; outline-offset: 3px;
// }
// @media (prefers-reduced-motion: reduce) {
//   .hp-rise, .hp-rise-2, .hp-rise-3, .hp-arch, .hp-draw, .hp-shim, .hp-drift { animation: none !important; }
// }
// `;

// /* Small section label: sentence case, one gold rule, no shouting */
// function Label({ children, light = false }) {
//   return (
//     <div className="flex items-center gap-3 mb-3">
//       <span className="w-6 h-px bg-[#E0C58F]" />
//       <span className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>{children}</span>
//     </div>
//   );
// }

// function PrimaryLink({ href, children, onMouseEnter, light = false }) {
//   return (
//     <Link
//       href={href}
//       onMouseEnter={onMouseEnter}
//       className={`group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors ${light ? 'bg-[#E0C58F] text-[#112250] hover:bg-[#F5F0E9]' : 'bg-[#112250] text-[#F5F0E9] hover:bg-[#3C507D]'
//         }`}
//     >
//       <span>{children}</span>
//       <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
//     </Link>
//   );
// }

// export default function HomePage() {
//   const [activeOffering, setActiveOffering] = useState(0);
//   const [showVideoModal, setShowVideoModal] = useState(false);
//   const [enrollModalOpen, setEnrollModalOpen] = useState(false);
//   const [enrollForm, setEnrollForm] = useState({ name: '', email: '', program: 'CREATE / Climate Science' });
//   const [enrollSuccess, setEnrollSuccess] = useState(false);
//   const [upcomingEvents, setUpcomingEvents] = useState(() => selectUpcomingEvents(DEFAULT_EVENTS, 6));
//   const ecoRef = useRef(null);

//   useEffect(() => {
//     let alive = true;

//     const cachedEvents = getFromCache('clese_events_cache');
//     if (Array.isArray(cachedEvents)) {
//       setUpcomingEvents(selectUpcomingEvents(cachedEvents, 6));
//     }

//     fetchWithCache('/api/events', 'clese_events_cache')
//       .then((data) => {
//         if (alive && Array.isArray(data)) {
//           setUpcomingEvents(selectUpcomingEvents(data, 6));
//         }
//       })
//       .catch(() => { });

//     prefetchEndpoint('/api/event-settings', 'clese_event_settings_cache');
//     prefetchEndpoint('/api/news', 'clese_news_cache');
//     prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
//     prefetchEndpoint('/api/resources', 'clese_resources_cache');

//     return () => { alive = false; };
//   }, []);

//   /* Close modals with Escape */
//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape') { setShowVideoModal(false); setEnrollModalOpen(false); }
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, []);

//   const warmEventCache = (evt) => {
//     if (!evt) return;
//     const slug = evt.slug || evt.id;
//     if (!slug) return;
//     setInCache(`clese_event_${slug}_cache`, evt);
//     prefetchEndpoint(`/api/events/${encodeURIComponent(slug)}`, `clese_event_${slug}_cache`);
//   };

//   const offerings = [
//     {
//       id: 'stem',
//       title: 'STEM education',
//       tagline: 'Experiential labs & K-12 toolkits',
//       desc: 'Hands-on STEM labs, microcontroller toolkits and experiential learning frameworks designed for schools and prospective teachers.',
//       tags: ['STEM Learning Lab', 'Microcontroller Kits', 'Activity Pedagogy'],
//       href: '/academics',
//       cta: 'Explore STEM academics',
//       icon: GraduationCap
//     },
//     {
//       id: 'research',
//       title: 'Research and innovation',
//       tagline: 'Climate, AI & educational sciences',
//       desc: 'Climate science, learning engineering, prompt design and sustainability-focused research projects driving measurable classroom impact.',
//       tags: ['Learning Engineering', 'CREATE Climate Research', 'AI Instruction'],
//       href: '/initiatives',
//       cta: 'View key initiatives',
//       icon: FlaskConical
//     },
//     {
//       id: 'student-life',
//       title: 'Student life',
//       tagline: 'Bootcamps, camps & Scholar Connect',
//       desc: 'Residential STEM camps, STEM 4 Girls workshops, seminars and collaborative cohorts reaching learners across all districts of Kerala.',
//       tags: ['STEM 4 Girls', 'Gifted Talent Camps', 'Scholar Connect'],
//       href: '/events',
//       cta: 'Browse upcoming events',
//       icon: Users
//     },
//     {
//       id: 'admissions',
//       title: 'Admissions & courses',
//       tagline: 'FYUGP modules & fellowships',
//       desc: 'Guided pathways into extended learning courses, teacher capacity-building workshops, research fellowships and certified STEM programmes.',
//       tags: ['FYUGP Courses', 'Teacher Workshops', 'Research Fellowships'],
//       href: '/contact',
//       cta: 'Talk to us',
//       icon: Award
//     },
//     {
//       id: 'global',
//       title: 'Global opportunities',
//       tagline: 'International academic exchange',
//       desc: 'International academic collaborations with centres like Clarkson University (USA), ELTAI, Hornby Trust (UK) and SIET Kerala.',
//       tags: ['Clarkson University', 'Hornby Trust (UK)', 'SIET Kerala'],
//       href: '/about',
//       cta: 'See our partnerships',
//       icon: Globe
//     }
//   ];
//   const currentOffering = offerings[activeOffering] || offerings[0];
//   const CurrentIcon = currentOffering.icon;

//   const programs = [
//     { id: 1, title: 'STEM education', subtitle: 'Build, explore and invent', img: '/events/conference.jpg', icon: GraduationCap, link: '/academics', cls: 'lg:col-span-2 lg:row-span-2' },
//     { id: 2, title: 'Research', subtitle: 'Turn ideas into impact', img: '/events/stem_labs_showcase.jpg', icon: FlaskConical, link: '/initiatives', cls: '' },
//     { id: 3, title: 'Global learning', subtitle: 'Learn without borders', img: '/events/training_showcase.jpg', icon: Globe, link: '/about', cls: '' },
//     { id: 4, title: 'Innovation lab', subtitle: 'Create for a better tomorrow', img: '/events/workshop.jpg', icon: Cpu, link: '/academics', cls: 'lg:col-span-2' }
//   ];

//   const ecosystemItems = [
//     { id: 'eco-stem', title: 'STEM education', img: 'https://images.unsplash.com/flagged/photo-1574097656146-0b43b7660cb6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/academics' },
//     { id: 'eco-sustainability', title: 'Sustainability', img: 'https://plus.unsplash.com/premium_photo-1726837345485-7a0a7d543290?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/initiatives' },
//     { id: 'eco-teacher', title: 'Teacher empowerment', img: 'https://plus.unsplash.com/premium_photo-1733353256078-54e117018245?q=80&w=2069&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D', link: '/about' }
//   ];

//   const scrollEcosystem = (dir) => {
//     const el = ecoRef.current;
//     if (!el) return;
//     el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
//   };

//   const handleEnrollSubmit = (e) => {
//     e.preventDefault();
//     setEnrollSuccess(true);
//     setTimeout(() => {
//       setEnrollSuccess(false);
//       setEnrollModalOpen(false);
//       setEnrollForm({ name: '', email: '', program: 'CREATE / Climate Science' });
//     }, 2500);
//   };

//   const inputCls = 'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/60 text-[#112250] placeholder:text-[#3C507D]/50 focus:outline-none focus:border-[#112250]';

//   return (
//     <div className="hp-page min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15" style={SANS}>
//       <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />

//       {/* ===================== HERO ===================== */}

//       <section className="relative bg-[#F5F0E9] text-[#112250] pt-24 sm:pt-28 pb-12 sm:pb-16 lg:min-h-[100svh] lg:flex lg:items-center overflow-hidden border-b-2 border-[#D9CBC2]">
//         {/* Atmospheric palette glows: Quicksand, Shell Stone & Sapphire dot matrix */}
//         <div className="absolute inset-0 hp-dots opacity-80 pointer-events-none" />
//         <div className="hp-drift absolute -top-28 right-[-6%] w-[540px] h-[540px] rounded-full bg-[#E0C58F]/30 blur-3xl pointer-events-none" />
//         <div className="absolute -bottom-32 -left-24 w-[460px] h-[460px] rounded-full bg-[#D9CBC2]/45 blur-3xl pointer-events-none" />

//         <div className="max-w-[1280px] w-full mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

//             {/* Left Editorial Narrative */}
//             <div className="lg:col-span-7 lg:pr-4">
//               <div className="hp-rise inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[11px] sm:text-xs font-medium text-[#3C507D] mb-6">
//                 <span className="w-2 h-2 rounded-full bg-[#E0C58F] ring-2 ring-[#112250]/15" />
//                 <span>Centre for Learning Engineering and Sustainability Education</span>
//               </div>

//               <h1 style={SERIF} className="hp-rise-2 text-[clamp(2.85rem,6.3vw,5.35rem)] leading-[0.96] tracking-[-0.02em] font-normal text-[#112250]">
//                 Empowering minds,
//                 <span className="relative inline-block mt-1 italic">
//                   <span className="hp-shim">engineering the future.</span>
//                   <svg viewBox="0 0 340 16" fill="none" className="w-full max-w-[360px] h-3.5 mt-1 overflow-visible" aria-hidden="true">
//                     <path d="M2 11 C 95 3, 235 3, 338 10" stroke="#E0C58F" strokeWidth="3" strokeLinecap="round" className="hp-draw" />
//                   </svg>
//                 </span>
//               </h1>

//               <p className="hp-rise-3 mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#3C507D]">
//                 Innovative education uniting learning sciences, experiential STEM labs, and sustainability for a smarter, more inclusive tomorrow at the University of Kerala.
//               </p>

//               <div className="hp-rise-3 mt-8 flex flex-wrap items-center gap-3.5">
//                 <PrimaryLink href="/academics">Explore programs</PrimaryLink>
//                 <button
//                   type="button"
//                   onClick={() => setShowVideoModal(true)}
//                   className="group inline-flex items-center gap-2.5 pl-2 pr-5 py-2 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:border-[#3C507D] hover:bg-[#D9CBC2]/30 text-[#112250] text-sm font-medium transition-colors cursor-pointer shadow-[0_8px_24px_rgba(17,34,80,0.06)]"
//                 >
//                   <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:scale-105">
//                     <Play size={13} fill="#112250" className="ml-0.5" />
//                   </span>
//                   <span>Watch overview</span>
//                 </button>
//               </div>

//               {/* Impact metrics strip */}
//               <div className="hp-rise-3 mt-10 pt-6 border-t border-[#D9CBC2] grid grid-cols-3 gap-4 sm:gap-8 max-w-lg">
//                 <div>
//                   <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#112250]">56+</p>
//                   <p className="text-[11px] sm:text-xs text-[#3C507D] mt-1.5 leading-snug">Gifted students mentored</p>
//                 </div>
//                 <div className="border-l border-[#D9CBC2] pl-4 sm:pl-6">
//                   <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#112250]">41</p>
//                   <p className="text-[11px] sm:text-xs text-[#3C507D] mt-1.5 leading-snug">Districts across Kerala</p>
//                 </div>
//                 <div className="border-l border-[#D9CBC2] pl-4 sm:pl-6">
//                   <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#112250]">44+</p>
//                   <p className="text-[11px] sm:text-xs text-[#3C507D] mt-1.5 leading-snug">Partner schools &amp; labs</p>
//                 </div>
//               </div>
//             </div>

//             {/* Right Architectural Visual Frame */}
//             <div className="lg:col-span-5 relative flex justify-center lg:justify-end">
//               <div className="relative w-full max-w-[440px]">
//                 {/* Quicksand solid offset + Shell Stone outer wireframe */}
//                 <div className="absolute inset-0 rounded-t-[999px] rounded-b-[2rem] bg-[#E0C58F] translate-x-3.5 translate-y-3.5 pointer-events-none" />
//                 <div className="absolute -inset-2.5 -translate-x-1 -translate-y-1 rounded-t-[999px] rounded-b-[2.25rem] border border-[#D9CBC2] pointer-events-none" />

//                 {/* Main arched campus image */}
//                 <div className="hp-arch relative aspect-[4/5] rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-[#D9CBC2] border-2 border-[#F5F0E9] shadow-[0_28px_60px_rgba(17,34,80,0.18)] group">
//                   <img
//                     src="/home/campus_building.jpg"
//                     alt="The LEnSE campus building at University of Kerala"
//                     onError={(e) => { e.currentTarget.src = '/campus_building.jpg'; }}
//                     className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-[#112250]/15 to-transparent pointer-events-none" />
//                   <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#E0C58F] pointer-events-none">
//                     <span>Kariavattom Campus</span>
//                     <span>Kerala · India</span>
//                   </div>
//                 </div>

//                 {/* Floating Royal Blue credential badge */}
//                 <div className="absolute -left-2 sm:-left-10 bottom-12 bg-[#112250] text-[#F5F0E9] border-l-4 border-[#E0C58F] rounded-2xl px-5 py-3.5 shadow-[0_20px_45px_rgba(17,34,80,0.3)] flex items-center gap-3.5">
//                   <span className="w-9 h-9 rounded-full bg-[#3C507D] border border-[#E0C58F]/40 text-[#E0C58F] flex items-center justify-center shrink-0">
//                     <Sparkles size={16} />
//                   </span>
//                   <div>
//                     <p style={SERIF} className="text-2xl leading-none font-medium text-[#F5F0E9]">LEnSE</p>
//                     <p className="text-xs text-[#D9CBC2] mt-1">University of Kerala · Est. 2024</p>
//                   </div>
//                 </div>

//                 {/* Top-right floating Sapphire research pill */}
//                 <Link
//                   href="/initiatives"
//                   className="group hidden sm:inline-flex items-center gap-2 absolute -right-3 top-10 px-4 py-2 rounded-full bg-[#3C507D] border border-[#F5F0E9] text-xs font-medium text-[#F5F0E9] hover:bg-[#112250] transition-colors shadow-[0_12px_28px_rgba(17,34,80,0.22)]"
//                 >
//                   <GraduationCap size={14} className="text-[#E0C58F]" />
//                   <span>Gifted &amp; STEAM Hub</span>
//                   <ArrowUpRight size={13} className="text-[#E0C58F]" />
//                 </Link>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>
//       {/* ===================== OFFERINGS ===================== */}

//       <section className="relative py-16 sm:py-24 bg-[#ECE4D9]">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
//             <div className="max-w-xl">
//               <Label>What we offer</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                 Find the path that fits <span className="italic text-[#3C507D]">how you learn.</span>
//               </h2>
//             </div>
//             <p className="text-sm sm:text-base text-[#3C507D] max-w-sm leading-relaxed">
//               Five multidisciplinary pathways connecting school learners, educators, and global research partners.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
//             <div className="lg:col-span-5 flex lg:flex-col gap-2.5 overflow-x-auto hp-scroll -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:pb-0" role="tablist" aria-label="Offerings">
//               {offerings.map((item, idx) => {
//                 const Icon = item.icon;
//                 const selected = activeOffering === idx;
//                 return (
//                   <button
//                     key={item.id}
//                     role="tab"
//                     aria-selected={selected}
//                     onClick={() => setActiveOffering(idx)}
//                     className={`group shrink-0 flex items-center justify-between gap-3 text-left px-4 py-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${selected
//                       ? 'bg-[#112250] border-[#112250] text-[#F5F0E9] shadow-[0_14px_30px_rgba(17,34,80,0.18)]'
//                       : 'bg-[#F5F0E9]/70 border-[#D9CBC2]/80 text-[#112250] hover:bg-[#F5F0E9] hover:border-[#112250]/40'
//                       }`}
//                   >
//                     <span className="flex items-center gap-3.5 min-w-0">
//                       <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${selected ? 'bg-[#E0C58F] text-[#112250]' : 'bg-[#ECE4D9] text-[#3C507D] group-hover:bg-[#E0C58F]/60 group-hover:text-[#112250]'}`}>
//                         <Icon size={18} />
//                       </span>
//                       <span className="min-w-0">
//                         <span className="block text-[15px] font-semibold whitespace-nowrap lg:whitespace-normal leading-tight">{item.title}</span>
//                         <span className={`hidden lg:block text-xs mt-0.5 truncate ${selected ? 'text-[#D9CBC2]' : 'text-[#3C507D]/85'}`}>{item.tagline}</span>
//                       </span>
//                     </span>
//                     <ArrowRight size={15} className={`hidden lg:block shrink-0 transition-transform ${selected ? 'text-[#E0C58F] translate-x-0.5' : 'text-[#3C507D]/50 group-hover:translate-x-0.5 group-hover:text-[#112250]'}`} />
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="lg:col-span-7">
//               <div key={currentOffering.id} className="hp-rise h-full rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_24px_60px_rgba(17,34,80,0.08)] overflow-hidden flex flex-col justify-between">
//                 {/* Top Royal Blue Accent Header */}
//                 <div className="bg-[#112250] text-[#F5F0E9] px-7 sm:px-10 py-5 flex items-center justify-between gap-4 border-b-2 border-[#E0C58F]">
//                   <div className="flex items-center gap-3">
//                     <span style={SERIF} className="text-2xl italic text-[#E0C58F]">0{activeOffering + 1}</span>
//                     <span className="w-5 h-px bg-[#E0C58F]/50" />
//                     <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9CBC2]">
//                       {currentOffering.tagline}
//                     </span>
//                   </div>
//                   <span className="w-10 h-10 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0">
//                     <CurrentIcon size={18} strokeWidth={1.8} />
//                   </span>
//                 </div>

//                 {/* Body Content */}
//                 <div className="relative flex-1 p-7 sm:p-10 flex flex-col justify-between overflow-hidden">
//                   <CurrentIcon size={190} strokeWidth={0.55} className="absolute -right-8 -bottom-8 text-[#E0C58F]/35 pointer-events-none" />
//                   <div className="relative">
//                     <h3 style={SERIF} className="text-3xl sm:text-5xl tracking-tight text-[#112250] leading-[1.06]">
//                       {currentOffering.title}
//                     </h3>
//                     <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#3C507D] max-w-xl">
//                       {currentOffering.desc}
//                     </p>

//                     {Array.isArray(currentOffering.tags) && (
//                       <div className="mt-6 flex flex-wrap gap-2">
//                         {currentOffering.tags.map((tag) => (
//                           <span
//                             key={tag}
//                             className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#ECE4D9] border border-[#D9CBC2]/80 text-xs font-medium text-[#112250]"
//                           >
//                             <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
//                             {tag}
//                           </span>
//                         ))}
//                       </div>
//                     )}
//                   </div>

//                   <div className="relative mt-8 pt-6 border-t border-[#D9CBC2]/70 flex flex-wrap items-center justify-between gap-4">
//                     <PrimaryLink href={currentOffering.href}>{currentOffering.cta}</PrimaryLink>
//                     <button
//                       type="button"
//                       onClick={() => setEnrollModalOpen(true)}
//                       className="text-sm font-medium text-[#3C507D] hover:text-[#112250] underline underline-offset-4 decoration-[#E0C58F] cursor-pointer transition-colors"
//                     >
//                       Quick enquiry / enroll
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===================== ABOUT ===================== */}
//       <section className="relative py-16 sm:py-28">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

//             <div className="lg:col-span-6 relative">
//               <div className="relative aspect-[5/4] rounded-[2rem] overflow-hidden bg-[#D9CBC2] group">
//                 <img src="https://cdn.pixabay.com/photo/2015/08/05/13/55/children-876543_1280.jpg" alt="Students collaborating and learning" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//                 <div className="absolute inset-0 bg-[#112250]/10" />

//               </div>
//             </div>

//             <div className="lg:col-span-6">
//               <Label>About LEnSE</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.04] tracking-tight">
//                 Learning beyond <span className="italic text-[#3C507D]">boundaries.</span>
//               </h2>
//               <p className="mt-6 text-lg leading-relaxed text-[#3C507D] max-w-md">
//                 A dynamic platform for curious minds to learn, innovate and grow together.
//               </p>

//               <ul className="mt-9 grid grid-cols-3 gap-4 max-w-md list-none p-0 m-0">
//                 {[
//                   { label: 'Learn', icon: GraduationCap },
//                   { label: 'Innovate', icon: Sparkles },
//                   { label: 'Make an impact', icon: HeartHandshake }
//                 ].map(({ label, icon: Icon }) => (
//                   <li key={label} className="border-t-2 border-[#E0C58F] pt-4">
//                     <Icon size={20} className="text-[#112250] mb-2.5" />
//                     <span className="text-sm font-semibold leading-tight block">{label}</span>
//                   </li>
//                 ))}
//               </ul>

//               <div className="mt-10">
//                 <PrimaryLink href="/about">Discover LEnSE</PrimaryLink>
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ===================== PROGRAMS (bento) ===================== */}
//       <section className="relative pb-16 sm:pb-28">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
//             <div>
//               <Label>Our programs</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                 Explore our focused <span className="italic text-[#3C507D]">learning areas</span>
//               </h2>
//             </div>
//             <Link href="/academics" className="text-sm font-semibold inline-flex items-center gap-1.5 hover:text-[#3C507D] transition-colors">
//               All academics <ArrowUpRight size={16} />
//             </Link>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[250px] gap-4 sm:gap-5">
//             {programs.map((card) => {
//               const Icon = card.icon;
//               const big = card.id === 1;
//               return (
//                 <Link
//                   key={card.id}
//                   href={card.link}
//                   aria-label={`Learn more about ${card.title}`}
//                   className={`group relative overflow-hidden rounded-3xl bg-[#112250] min-h-[240px] ${card.cls}`}
//                 >
//                   <img src={card.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250] via-[#112250]/40 to-transparent" />
//                   <span className="absolute top-5 left-5 w-10 h-10 rounded-full bg-[#F5F0E9] text-[#112250] flex items-center justify-center group-hover:bg-[#E0C58F] transition-colors">
//                     <Icon size={17} />
//                   </span>
//                   <span className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#F5F0E9]/50 text-[#F5F0E9] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
//                     <ArrowUpRight size={17} />
//                   </span>
//                   <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#F5F0E9]">
//                     <h3 style={SERIF} className={`${big ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'} leading-tight`}>{card.title}</h3>
//                     <p className="text-sm text-[#D9CBC2] mt-1.5">{card.subtitle}</p>
//                   </div>
//                 </Link>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ===================== CREATE ===================== */}
//       <section className="relative pb-16 sm:pb-28">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] overflow-hidden">
//             <div className="absolute inset-0 hp-dots pointer-events-none" />
//             <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" />
//             <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-7 sm:p-12 lg:p-16">

//               <div className="lg:col-span-7">
//                 <Label light>In focus: featured initiative</Label>
//                 <h3 style={SERIF} className="text-6xl sm:text-7xl lg:text-8xl leading-none tracking-tight">CREATE</h3>
//                 <p className="mt-5 text-base sm:text-lg font-medium text-[#E0C58F] max-w-xl leading-snug">
//                   Climate science research, energy education and training for ecological sustainability
//                 </p>
//                 <p className="mt-4 text-[#D9CBC2] text-base leading-relaxed max-w-xl">
//                   CREATE empowers learners through energy education and climate science, building knowledge, responsibility and action for a resilient, sustainable planet.
//                 </p>
//                 <a
//                   href="https://www.createsparc.com/"
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="group mt-9 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors"
//                 >
//                   <span>Visit CREATE</span>
//                   <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                 </a>
//               </div>

//               <div className="lg:col-span-5 flex justify-center lg:justify-end">
//                 <div className="w-full max-w-[380px] aspect-square rounded-[2rem]">
//                   <img src="/create.png" alt="CREATE: Educate. Empower. Sustain." className="w-full h-full object-contain" />
//                 </div>
//               </div>

//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===================== ECOSYSTEM ===================== */}
//       <section className="relative py-16 sm:py-24 bg-[#ECE4D9]">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="flex items-end justify-between gap-4 mb-10">
//             <div>
//               <Label>Our ecosystem</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                 Key areas of <span className="italic text-[#3C507D]">focus</span>
//               </h2>
//             </div>
//             <div className="flex items-center gap-2 shrink-0">
//               <button onClick={() => scrollEcosystem(-1)} aria-label="Previous focus area" className="w-11 h-11 rounded-full border border-[#112250]/25 text-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
//                 <ChevronLeft size={18} />
//               </button>
//               <button onClick={() => scrollEcosystem(1)} aria-label="Next focus area" className="w-11 h-11 rounded-full border border-[#112250]/25 text-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
//                 <ChevronRight size={18} />
//               </button>
//             </div>
//           </div>

//           <div ref={ecoRef} className="hp-scroll flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth">
//             {ecosystemItems.map((item) => (
//               <Link
//                 key={item.id}
//                 href={item.link}
//                 aria-label={`Explore ${item.title}`}
//                 className="group snap-start shrink-0 w-[82%] sm:w-[48%] lg:w-[calc(33.333%-0.85rem)]"
//               >
//                 <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-[#D9CBC2]">
//                   <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/70 via-transparent to-transparent" />
//                   <h3 style={SERIF} className="absolute bottom-6 left-6 right-16 text-3xl text-[#F5F0E9] leading-tight">{item.title}</h3>
//                   <span className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-[#F5F0E9] text-[#112250] flex items-center justify-center group-hover:bg-[#E0C58F] transition-colors">
//                     <ArrowUpRight size={18} />
//                   </span>
//                 </div>
//               </Link>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ===================== UPCOMING EVENTS ===================== */}
//       <section className="relative py-16 sm:py-28">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

//           <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-14">
//             <div>
//               <Label>Upcoming events</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                 What&apos;s happening <span className="italic text-[#3C507D]">next</span>
//               </h2>
//             </div>
//             <PrimaryLink href="/events" onMouseEnter={() => prefetchEndpoint('/api/events', 'clese_events_cache')}>
//               View all events
//             </PrimaryLink>
//           </div>

//           {upcomingEvents.length === 0 ? (
//             <div className="rounded-3xl border border-dashed border-[#3C507D]/40 p-12 text-center">
//               <Calendar size={28} className="mx-auto text-[#3C507D] mb-4" />
//               <h3 style={SERIF} className="text-3xl">No events scheduled yet</h3>
//               <p className="text-[#3C507D] mt-2 mb-6">Check the events calendar for conferences, workshops and STEM programmes.</p>
//               <PrimaryLink href="/events">Browse events</PrimaryLink>
//             </div>
//           ) : (() => {
//             const visibleEvents = upcomingEvents.slice(0, 6);
//             const count = visibleEvents.length;

//             const getMeta = (evt) => ({
//               targetSlug: evt.slug || evt.id,
//               venue: evt.location || evt.details?.venue || 'University of Kerala',
//               time: evt.duration || evt.details?.time || 'Schedule TBA',
//               upcoming: isUpcomingEvent(evt)
//             });

//             const renderSpotlightCard = (evt, { dark = true, horizontal = false, className = '' } = {}) => {
//               const { targetSlug, venue, time, upcoming } = getMeta(evt);
//               return (
//                 <Link
//                   key={evt.id || targetSlug}
//                   href={`/events/${targetSlug}`}
//                   prefetch={true}
//                   onMouseEnter={() => warmEventCache(evt)}
//                   onTouchStart={() => warmEventCache(evt)}
//                   onFocus={() => warmEventCache(evt)}
//                   className={`group relative ${horizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
//                     } ${dark
//                       ? 'bg-[#112250] text-[#F5F0E9]'
//                       : 'bg-[#ECE4D9]/75 hover:bg-[#ECE4D9] text-[#112250] border border-[#D9CBC2]/60'
//                     } rounded-3xl overflow-hidden transition-colors ${className}`}
//                 >
//                   <div
//                     className={`relative overflow-hidden ${horizontal
//                         ? 'lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[340px]'
//                         : 'aspect-[16/10]'
//                       }`}
//                   >
//                     <img
//                       src={evt.imageUrl || '/events/conference.jpg'}
//                       alt={evt.title}
//                       loading="lazy"
//                       onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
//                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     />
//                     <div
//                       className={`absolute inset-0 ${dark
//                           ? 'bg-gradient-to-t from-[#112250] via-transparent to-transparent'
//                           : 'bg-gradient-to-t from-[#112250]/45 via-transparent to-transparent'
//                         }`}
//                     />
//                     <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F5F0E9] text-xs font-semibold text-[#112250]">
//                       {evt.category || evt.filterType || 'Event'}
//                     </span>
//                     <div className="absolute top-4 right-4 px-3.5 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none">
//                       <span style={SERIF} className="block text-2xl">{evt.dateDay || '01'}</span>
//                       <span className="block text-[11px] font-semibold mt-1">{evt.dateMonth || 'Mar'} {evt.dateYear || ''}</span>
//                     </div>
//                   </div>

//                   <div className={`flex-1 flex flex-col p-6 ${horizontal ? 'lg:col-span-6 sm:p-8 lg:p-10 justify-center' : 'sm:p-7'}`}>
//                     <span className={`inline-flex items-center gap-2 text-xs font-semibold ${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
//                       <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-[#E0C58F]' : 'bg-[#3C507D]'}`} />
//                       {upcoming ? 'Next up' : 'Featured'}
//                     </span>
//                     <h3
//                       style={SERIF}
//                       className={`mt-3 leading-tight line-clamp-2 transition-colors ${horizontal ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
//                         } ${dark ? 'group-hover:text-[#E0C58F]' : 'group-hover:text-[#3C507D]'}`}
//                     >
//                       {evt.title}
//                     </h3>
//                     <p className={`mt-3 text-sm leading-relaxed line-clamp-2 ${dark ? 'text-[#D9CBC2]' : 'text-[#3C507D]'}`}>
//                       {evt.subtitle || 'Join researchers, educators and learners for collaborative workshops and knowledge exchange.'}
//                     </p>
//                     <div className={`mt-auto pt-6 flex items-center justify-between gap-3 text-xs ${dark ? 'text-[#D9CBC2]' : 'text-[#3C507D]'}`}>
//                       <div className="flex flex-wrap gap-x-4 gap-y-1 min-w-0">
//                         <span className="flex items-center gap-1.5 min-w-0">
//                           <MapPin size={13} className={`${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'} shrink-0`} />
//                           <span className="truncate max-w-[160px]">{venue}</span>
//                         </span>
//                         <span className="flex items-center gap-1.5">
//                           <Clock size={13} className={`${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'} shrink-0`} />
//                           {time}
//                         </span>
//                       </div>
//                       <span
//                         className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${dark
//                             ? 'bg-[#E0C58F] text-[#112250] group-hover:bg-[#F5F0E9]'
//                             : 'bg-[#112250] text-[#F5F0E9] group-hover:bg-[#3C507D]'
//                           }`}
//                       >
//                         <ArrowUpRight size={18} />
//                       </span>
//                     </div>
//                   </div>
//                 </Link>
//               );
//             };

//             const renderCompactRow = (evt, dense = false) => {
//               const { targetSlug, venue, time, upcoming } = getMeta(evt);
//               return (
//                 <Link
//                   key={evt.id || targetSlug}
//                   href={`/events/${targetSlug}`}
//                   prefetch={true}
//                   onMouseEnter={() => warmEventCache(evt)}
//                   onTouchStart={() => warmEventCache(evt)}
//                   onFocus={() => warmEventCache(evt)}
//                   className={`group flex-1 flex items-center gap-3.5 sm:gap-4 rounded-3xl bg-[#ECE4D9]/60 hover:bg-[#ECE4D9] transition-colors min-w-0 ${dense ? 'p-3 sm:p-3.5' : 'p-4 sm:p-5'
//                     }`}
//                 >
//                   <div
//                     className={`shrink-0 text-center rounded-2xl bg-[#F5F0E9] group-hover:bg-[#112250] transition-colors ${dense ? 'w-14 py-2' : 'w-16 py-2.5'
//                       }`}
//                   >
//                     <span
//                       style={SERIF}
//                       className={`block leading-none text-[#112250] group-hover:text-[#F5F0E9] transition-colors ${dense ? 'text-2xl' : 'text-3xl'
//                         }`}
//                     >
//                       {evt.dateDay || '01'}
//                     </span>
//                     <span className="block text-[11px] font-semibold text-[#3C507D] group-hover:text-[#E0C58F] mt-1 transition-colors">
//                       {evt.dateMonth || 'Mar'}
//                     </span>
//                     <span className="block text-[10px] text-[#3C507D]/70 group-hover:text-[#D9CBC2] transition-colors">
//                       {evt.dateYear || ''}
//                     </span>
//                   </div>

//                   <div
//                     className={`hidden xs:block rounded-2xl overflow-hidden shrink-0 bg-[#D9CBC2] ${dense ? 'w-16 h-16' : 'w-20 h-20'
//                       }`}
//                   >
//                     <img
//                       src={evt.imageUrl || '/events/conference.jpg'}
//                       alt=""
//                       loading="lazy"
//                       onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
//                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
//                     />
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <div className="flex items-center gap-2 mb-1">
//                       <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#E0C58F]/40 text-[#112250]">
//                         {evt.category || evt.filterType || 'Event'}
//                       </span>
//                       {upcoming && <span className="text-[11px] font-medium text-[#3C507D]">Upcoming</span>}
//                     </div>
//                     <h3
//                       style={SERIF}
//                       className={`leading-snug line-clamp-1 ${dense ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}
//                     >
//                       {evt.title}
//                     </h3>
//                     <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-[#3C507D] mt-1">
//                       <span className="flex items-center gap-1.5 min-w-0">
//                         <MapPin size={12} className="shrink-0" />
//                         <span className="truncate max-w-[180px]">{venue}</span>
//                       </span>
//                       <span className="flex items-center gap-1.5">
//                         <Clock size={12} className="shrink-0" />
//                         {time}
//                       </span>
//                     </div>
//                   </div>

//                   <span className="w-10 h-10 rounded-full border border-[#112250]/25 text-[#112250] group-hover:bg-[#112250] group-hover:text-[#F5F0E9] group-hover:border-[#112250] flex items-center justify-center shrink-0 transition-colors">
//                     <ArrowUpRight size={17} />
//                   </span>
//                 </Link>
//               );
//             };

//             // 1 box: full-width 2-column horizontal spotlight banner
//             if (count === 1) {
//               return renderSpotlightCard(visibleEvents[0], { dark: true, horizontal: true });
//             }

//             // 2 boxes: symmetrical 2-column grid
//             if (count === 2) {
//               return (
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
//                   {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
//                 </div>
//               );
//             }

//             // 3 boxes: balanced 3-column grid
//             if (count === 3) {
//               return (
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
//                   {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
//                 </div>
//               );
//             }

//             // 4, 5, or 6 boxes (all filled -> latest 6): featured card on left + 3/4/5 stacked rows on right
//             const [featuredEvent, ...restEvents] = visibleEvents;
//             const isSixMode = count >= 6;
//             return (
//               <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
//                 {renderSpotlightCard(featuredEvent, { dark: true, className: 'lg:col-span-5' })}
//                 <div className={`lg:col-span-7 flex flex-col ${isSixMode ? 'gap-2.5' : count === 4 ? 'gap-3.5' : 'gap-3'}`}>
//                   {restEvents.map((evt) => renderCompactRow(evt, isSixMode))}
//                 </div>
//               </div>
//             );
//           })()}
//         </div>
//       </section>

//       {/* ===================== COMMUNITY ===================== */}
//       <section className="relative pb-16 sm:pb-28">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-[#E0C58F] text-[#112250] overflow-hidden p-7 sm:p-12 lg:p-16">
//             <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#112250]/15 pointer-events-none" />
//             <div className="absolute -right-4 -top-4 w-56 h-56 rounded-full border border-[#112250]/15 pointer-events-none" />

//             <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
//               <div className="lg:col-span-5">
//                 <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                   Join our learning <span className="italic">community</span>
//                 </h2>
//                 <p className="mt-4 text-base sm:text-lg max-w-sm text-[#112250]/80">
//                   Be part of a growing ecosystem of learners, educators and innovators.
//                 </p>
//               </div>

//               <div className="lg:col-span-7 grid grid-cols-2 gap-3 sm:gap-4">
//                 {[
//                   { label: 'Apply now', icon: GraduationCap, onClick: () => setEnrollModalOpen(true) },
//                   { label: 'Explore programs', icon: BookOpen, href: '/academics' },
//                   { label: 'Attend events', icon: Calendar, href: '/events' },
//                   { label: 'Get involved', icon: HeartHandshake, href: '/contact' }
//                 ].map((card) => {
//                   const Icon = card.icon;
//                   const inner = (
//                     <>
//                       <Icon size={22} />
//                       <span className="mt-6 flex items-center justify-between w-full text-sm sm:text-base font-semibold">
//                         {card.label}
//                         <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                       </span>
//                     </>
//                   );
//                   const cls = 'group flex flex-col items-start text-left p-5 sm:p-6 rounded-2xl bg-[#F5F0E9]/70 hover:bg-[#112250] hover:text-[#F5F0E9] transition-colors';
//                   return card.href ? (
//                     <Link key={card.label} href={card.href} className={cls}>{inner}</Link>
//                   ) : (
//                     <button key={card.label} onClick={card.onClick} className={`${cls} cursor-pointer`}>{inner}</button>
//                   );
//                 })}
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ===================== NEWS ===================== */}
//       <section className="relative pb-20 sm:pb-32">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

//             <div className="lg:col-span-5">
//               <Label>Latest news</Label>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl leading-[1.05] tracking-tight">
//                 Building a smarter, <span className="italic text-[#3C507D]">kinder tomorrow</span>
//               </h2>
//               <p className="mt-5 text-lg text-[#3C507D] max-w-sm leading-relaxed">
//                 From classrooms to communities, see how we&apos;re making a difference.
//               </p>
//               <div className="mt-8">
//                 <PrimaryLink href="/news" onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')}>
//                   Read the news
//                 </PrimaryLink>
//               </div>
//             </div>

//             <div className="lg:col-span-7">
//               <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#D9CBC2] group">
//                 <img src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Students collaborating at an academic workshop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
//               </div>
//               <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
//                 {[
//                   { title: 'Events', icon: Calendar, href: '/events' },
//                   { title: 'News and updates', icon: Newspaper, href: '/news' },
//                   { title: 'Research', icon: FlaskConical, href: '/initiatives' },
//                   { title: 'Media gallery', icon: ImageIcon, href: '/about' }
//                 ].map(({ title, icon: Icon, href }) => (
//                   <Link
//                     key={title}
//                     href={href}
//                     className="group flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] hover:text-[#F5F0E9] text-sm font-medium transition-colors"
//                   >
//                     <Icon size={17} className="text-[#3C507D] group-hover:text-[#E0C58F] shrink-0 transition-colors" />
//                     <span className="leading-tight">{title}</span>
//                   </Link>
//                 ))}
//               </div>
//             </div>

//           </div>
//         </div>
//       </section>

//       {/* ===================== VIDEO MODAL ===================== */}
//       {showVideoModal && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/80 backdrop-blur-sm p-4"
//           onClick={() => setShowVideoModal(false)}
//           role="dialog"
//           aria-modal="true"
//           aria-label="Introductory video"
//         >
//           <div className="relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
//             <button onClick={() => setShowVideoModal(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
//               <X size={18} />
//             </button>
//             <h3 style={SERIF} className="text-2xl sm:text-3xl pr-10 leading-tight">
//               Centre for Learning Engineering and Sustainability Education
//             </h3>
//             <p className="text-sm text-[#3C507D]">
//               See how LEnSE supports educational excellence, collaborative learning and sustainable STEM growth.
//             </p>
//             <div className="aspect-video bg-[#112250] rounded-2xl overflow-hidden relative">
//               <img src="/campus_building.jpg" alt="LEnSE campus" className="w-full h-full object-cover opacity-80" />
//               <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#112250]/50 text-center p-6">
//                 <Play size={40} className="text-[#E0C58F] mb-2" fill="#E0C58F" />
//                 <p className="text-xs text-[#F5F0E9]/90">University of Kerala, est. 2024</p>
//               </div>
//             </div>
//             <div className="flex justify-end">
//               <PrimaryLink href="/about">Read the full story</PrimaryLink>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* ===================== ENROLL MODAL ===================== */}
//       {enrollModalOpen && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/80 backdrop-blur-sm p-4"
//           onClick={() => setEnrollModalOpen(false)}
//           role="dialog"
//           aria-modal="true"
//           aria-label="Enroll with LEnSE"
//         >
//           <div className="relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
//             <button onClick={() => setEnrollModalOpen(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
//               <X size={18} />
//             </button>
//             <div>
//               <h3 style={SERIF} className="text-3xl">Enroll with LEnSE</h3>
//               <p className="text-sm text-[#3C507D] mt-1.5">Join upcoming cohorts, research fellowships and certified STEM pedagogy courses.</p>
//             </div>

//             {enrollSuccess ? (
//               <div className="p-6 text-center space-y-2 bg-[#E0C58F]/30 rounded-2xl">
//                 <CheckCircle2 size={36} className="mx-auto" />
//                 <h4 className="text-base font-semibold">Application received</h4>
//                 <p className="text-sm text-[#3C507D]">Our admissions coordinator will send you course schedules shortly.</p>
//               </div>
//             ) : (
//               <form onSubmit={handleEnrollSubmit} className="space-y-4">
//                 <div>
//                   <label htmlFor="enroll-name" className="text-sm font-medium block mb-1.5">Full name</label>
//                   <input id="enroll-name" type="text" required value={enrollForm.name} onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })} placeholder="Jane Doe" className={inputCls} />
//                 </div>
//                 <div>
//                   <label htmlFor="enroll-email" className="text-sm font-medium block mb-1.5">Email address</label>
//                   <input id="enroll-email" type="email" required value={enrollForm.email} onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })} placeholder="jane@example.com" className={inputCls} />
//                 </div>
//                 <div>
//                   <label htmlFor="enroll-program" className="text-sm font-medium block mb-1.5">Program of interest</label>
//                   <select id="enroll-program" value={enrollForm.program} onChange={(e) => setEnrollForm({ ...enrollForm, program: e.target.value })} className={inputCls}>
//                     <option value="CREATE / Climate Science">CREATE: Climate Science and Ecological Sustainability</option>
//                     <option value="STEM Education">STEM Education</option>
//                     <option value="Research & Innovation">Research and Innovation</option>
//                     <option value="Innovation Lab Fellowship">Innovation Lab Fellowship</option>
//                     <option value="Teacher Empowerment Workshop">Teacher Empowerment Workshop</option>
//                   </select>
//                 </div>
//                 <button type="submit" className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer">
//                   Submit application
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
  BookOpen, Newspaper, Image as ImageIcon, Cpu, Leaf
} from 'lucide-react';

/*
  Brand tokens
  ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9
*/
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const HOME_CSS = `
@keyframes hp-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes hp-line  { from { transform: translateY(108%); } to { transform: none; } }
@keyframes hp-pop   { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes hp-sheet { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes hp-arch  { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
@keyframes hp-draw  { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes hp-marq  { to { transform: translateX(-50%); } }
@keyframes hp-spin  { to { transform: rotate(360deg); } }
@keyframes hp-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-40px,30px); } }
@keyframes hp-shim  { from { background-position: 100% 0; } to { background-position: -100% 0; } }

.hp-rise  { animation: hp-rise .8s cubic-bezier(.22,1,.36,1) both; }
.hp-line  { animation: hp-line 1s cubic-bezier(.22,1,.36,1) both; }
.hp-pop   { animation: hp-pop .55s cubic-bezier(.22,1,.36,1) both; }
.hp-sheet { animation: hp-sheet .35s cubic-bezier(.22,1,.36,1) both; }
.hp-arch  { animation: hp-arch .9s cubic-bezier(.22,1,.36,1) both; }
.hp-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: hp-draw 1.2s cubic-bezier(.65,0,.35,1) 1.05s forwards; }
.hp-marq  { animation: hp-marq 40s linear infinite; }
.hp-marq:hover { animation-play-state: paused; }
.hp-spin  { animation: hp-spin 50s linear infinite; }
.hp-drift { animation: hp-drift 16s ease-in-out infinite; }

.hp-shimmer {
  background: linear-gradient(100deg, #E0C58F 0%, #E0C58F 38%, #F5F0E9 50%, #E0C58F 62%, #E0C58F 100%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: hp-shim 5s ease-in-out 1.8s infinite;
}

.hp-shine { position: relative; overflow: hidden; }
.hp-shine::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 32%, rgba(245,240,233,.45) 50%, transparent 68%);
  transform: translateX(-130%); transition: transform .9s ease;
}
.hp-shine:hover::after { transform: translateX(130%); }

.hp-spot { position: relative; }
.hp-spot::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: radial-gradient(320px circle at var(--sx, 50%) var(--sy, 50%), rgba(224,197,143,.32), transparent 62%);
  opacity: 0; transition: opacity .35s ease;
}
.hp-spot:hover::after { opacity: 1; }

.hp-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }
.hp-scroll { scrollbar-width: none; }
.hp-scroll::-webkit-scrollbar { display: none; }
.hp-page a:focus-visible, .hp-page button:focus-visible, .hp-page input:focus-visible, .hp-page select:focus-visible {
  outline: 2px solid #E0C58F; outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .hp-rise,.hp-line,.hp-pop,.hp-sheet,.hp-arch,.hp-marq,.hp-spin,.hp-drift,.hp-shimmer { animation: none !important; }
  .hp-draw { stroke-dashoffset: 0; animation: none !important; }
  .hp-shine::after { display: none; }
}
`;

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

function DrawLine({ delay = 0, className = '' }) {
  const [ref, shown] = useInView(0.5);
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`absolute left-0 right-0 bottom-0 h-px origin-left ${className}`}
      style={{
        transform: shown ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform 1.3s cubic-bezier(.65,0,.35,1)',
        transitionDelay: `${delay}ms`
      }}
    />
  );
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

function PrimaryLink({ href, children, onMouseEnter, light = false }) {
  return (
    <Link
      href={href}
      onMouseEnter={onMouseEnter}
      className={`hp-shine group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full text-sm font-semibold transition-colors ${light ? 'bg-[#E0C58F] text-[#112250] hover:bg-[#F5F0E9]' : 'bg-[#112250] text-[#F5F0E9] hover:bg-[#3C507D]'
        }`}
    >
      <span>{children}</span>
      <span className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform group-hover:translate-x-0.5 ${light ? 'bg-[#112250] text-[#E0C58F]' : 'bg-[#E0C58F] text-[#112250]'}`}>
        <ArrowRight size={15} />
      </span>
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
    {
      id: 'stem',
      title: 'STEM education',
      tagline: 'Experiential labs & K-12 toolkits',
      desc: 'Hands-on STEM labs, microcontroller toolkits and experiential learning frameworks designed for schools and prospective teachers.',
      tags: ['STEM Learning Lab', 'Microcontroller Kits', 'Activity Pedagogy'],
      href: '/academics',
      cta: 'Explore STEM academics',
      icon: GraduationCap
    },
    {
      id: 'research',
      title: 'Research and innovation',
      tagline: 'Climate, AI & educational sciences',
      desc: 'Climate science, learning engineering, prompt design and sustainability-focused research projects driving measurable classroom impact.',
      tags: ['Learning Engineering', 'CREATE Climate Research', 'AI Instruction'],
      href: '/initiatives',
      cta: 'View key initiatives',
      icon: FlaskConical
    },
    {
      id: 'student-life',
      title: 'Student life',
      tagline: 'Bootcamps, camps & Scholar Connect',
      desc: 'Residential STEM camps, STEM 4 Girls workshops, seminars and collaborative cohorts reaching learners across all districts of Kerala.',
      tags: ['STEM 4 Girls', 'Gifted Talent Camps', 'Scholar Connect'],
      href: '/events',
      cta: 'Browse upcoming events',
      icon: Users
    },
    {
      id: 'admissions',
      title: 'Admissions & courses',
      tagline: 'FYUGP modules & fellowships',
      desc: 'Guided pathways into extended learning courses, teacher capacity-building workshops, research fellowships and certified STEM programmes.',
      tags: ['FYUGP Courses', 'Teacher Workshops', 'Research Fellowships'],
      href: '/contact',
      cta: 'Talk to us',
      icon: Award
    },
    {
      id: 'global',
      title: 'Global opportunities',
      tagline: 'International academic exchange',
      desc: 'International academic collaborations with centres like Clarkson University (USA), ELTAI, Hornby Trust (UK) and SIET Kerala.',
      tags: ['Clarkson University', 'Hornby Trust (UK)', 'SIET Kerala'],
      href: '/about',
      cta: 'See our partnerships',
      icon: Globe
    }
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

  const marqueePillars = [
    'STEM Education',
    'Learning Engineering',
    'Sustainability Education',
    'Gifted Talent Camps',
    'Teacher Fellowships',
    'Global Partnerships'
  ];

  return (
    <div className="hp-page min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60" style={SANS}>
      <style dangerouslySetInnerHTML={{ __html: HOME_CSS }} />

      {/* ===================== 1. HERO (About-inspired Royal Blue + 3-arch + Gold Marquee) ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] overflow-hidden">
        <div className="hp-grain absolute inset-0 pointer-events-none" />
        <div className="hp-drift absolute -top-48 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
        <div className="hp-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-end">

            {/* Left: editorial copy */}
            <div className="lg:col-span-7 lg:pb-4">
              <div className="hp-rise" style={{ animationDelay: '.1s' }}>
                <Eyebrow light>Centre for Learning Engineering &amp; Sustainability</Eyebrow>
              </div>

              <h1
                style={SERIF}
                className="text-[clamp(2.85rem,5.7vw,5.4rem)] leading-[0.98] tracking-[-0.025em] font-medium"
              >
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="hp-line block lg:whitespace-nowrap" style={{ animationDelay: '.2s' }}>
                    Empowering minds,
                  </span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.16em] pr-3">
                    <span className="hp-line block italic font-normal lg:whitespace-nowrap" style={{ animationDelay: '.38s' }}>
                      <span className="hp-shimmer">engineering the future.</span>
                    </span>
                  </span>
                  <svg
                    className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none"
                    viewBox="0 0 400 14"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="hp-draw"
                      pathLength="1"
                      d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8"
                      stroke="#E0C58F"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </span>
              </h1>

              <p className="hp-rise mt-8 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl" style={{ animationDelay: '.55s' }}>
                Innovative education uniting learning sciences, experiential STEM labs, and sustainability for a smarter, more inclusive tomorrow at the University of Kerala.
              </p>

              <div className="hp-rise mt-9 flex flex-wrap items-center gap-3.5" style={{ animationDelay: '.7s' }}>
                <PrimaryLink href="/academics" light>Explore Programs</PrimaryLink>
                <button
                  type="button"
                  onClick={() => setShowVideoModal(true)}
                  className="group inline-flex items-center gap-2.5 pl-2.5 pr-6 py-2 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:scale-105">
                    <Play size={13} fill="#112250" className="ml-0.5" />
                  </span>
                  <span>Watch Overview</span>
                </button>
              </div>

              <div className="hp-rise mt-10 pt-6 border-t border-[#F5F0E9]/15 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg" style={{ animationDelay: '.85s' }}>
                <div>
                  <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#E0C58F]">56+</p>
                  <p className="text-[11px] sm:text-xs text-[#D9CBC2] mt-1.5 leading-snug">Gifted students mentored</p>
                </div>
                <div className="border-l border-[#F5F0E9]/15 pl-4 sm:pl-6">
                  <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#E0C58F]">41</p>
                  <p className="text-[11px] sm:text-xs text-[#D9CBC2] mt-1.5 leading-snug">Districts across Kerala</p>
                </div>
                <div className="border-l border-[#F5F0E9]/15 pl-4 sm:pl-6">
                  <p style={SERIF} className="text-3xl sm:text-4xl font-medium leading-none text-[#E0C58F]">44+</p>
                  <p className="text-[11px] sm:text-xs text-[#D9CBC2] mt-1.5 leading-snug">Partner schools &amp; labs</p>
                </div>
              </div>
            </div>

            {/* Right: three staggered arches cutting into one continuous campus image */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto lg:ml-auto w-full max-w-[560px] h-[400px] sm:h-[500px] lg:h-[580px] flex items-end gap-3 sm:gap-4">
                {[
                  { h: '66%', delay: '.35s', leftClass: 'left-0', alt: 'LEnSE Campus at University of Kerala — left arch' },
                  { h: '100%', delay: '.2s', leftClass: 'left-[calc(-100%-0.75rem)] sm:left-[calc(-100%-1rem)]', alt: 'LEnSE Campus at University of Kerala — center arch', outline: true },
                  { h: '80%', delay: '.5s', leftClass: 'left-[calc(-200%-1.5rem)] sm:left-[calc(-200%-2rem)]', alt: 'LEnSE Campus at University of Kerala — right arch' }
                ].map((a, i) => (
                  <div key={i} className="hp-arch relative flex-1" style={{ height: a.h, animationDelay: a.delay }}>
                    {a.outline && (
                      <div className="absolute inset-0 -translate-y-3 translate-x-2.5 rounded-t-[999px] rounded-b-[1.25rem] border border-[#E0C58F]/70 pointer-events-none" />
                    )}
                    <div className="relative w-full h-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] bg-[#3C507D]/40 shadow-[0_26px_60px_rgba(0,0,0,0.35)]">
                      <img
                        src="/home/campus_building.jpg"
                        alt={a.alt}
                        onError={(e) => { e.currentTarget.src = '/campus_building.jpg'; }}
                        className={`absolute bottom-0 ${a.leftClass} max-w-none w-[calc(300%+1.5rem)] sm:w-[calc(300%+2rem)] h-[400px] sm:h-[500px] lg:h-[580px] object-cover`}
                        style={{ objectPosition: '50% 42%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/60 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                ))}

                {/* Rotating circular stamp badge */}
                <a
                  href="#offerings"
                  aria-label="Explore what we offer"
                  className="absolute -left-2 sm:-left-8 bottom-4 sm:bottom-8 z-20 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_18px_40px_rgba(0,0,0,0.35)] flex items-center justify-center hover:bg-[#F5F0E9] transition-colors"
                >
                  <svg viewBox="0 0 120 120" className="hp-spin absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs>
                      <path id="hp-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                    </defs>
                    <text fontSize="9.4" fontWeight="600" fill="#112250" textLength="280" lengthAdjust="spacing">
                      <textPath href="#hp-circ">Learning Engineering • Sustainability Education •</textPath>
                    </text>
                  </svg>
                  <ArrowRight size={22} className="rotate-90" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Full-width Gold Sand marquee */}
        <div className="relative bg-[#E0C58F] text-[#112250] overflow-hidden" aria-hidden="true">
          <div className="hp-marq flex w-max items-center py-4 sm:py-5">
            {[0, 1].map((k) => (
              <div key={k} className="flex items-center shrink-0">
                {marqueePillars.map((label, i) => (
                  <React.Fragment key={i}>
                    <span style={SERIF} className="text-2xl sm:text-4xl italic whitespace-nowrap px-6 sm:px-10">
                      {label}
                    </span>
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#112250]" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 2. OFFERINGS ===================== */}
      <section id="offerings" className="relative py-20 sm:py-28 bg-[#F5F0E9] scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <Eyebrow>What we offer</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Find the path that fits ' },
                  { t: 'how you learn.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
            </div>
            <Reveal delay={200}>
              <p className="text-sm sm:text-base text-[#3C507D] max-w-sm leading-relaxed">
                Five multidisciplinary pathways connecting school learners, educators, and global research partners.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex lg:flex-col gap-3 overflow-x-auto hp-scroll -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:pb-0" role="tablist" aria-label="Offerings">
              {offerings.map((item, idx) => {
                const Icon = item.icon;
                const selected = activeOffering === idx;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveOffering(idx)}
                    onMouseMove={spot}
                    className={`hp-spot group relative overflow-hidden shrink-0 flex items-center justify-between gap-3 text-left px-5 py-4 rounded-[1.35rem] border transition-all duration-300 cursor-pointer ${selected
                      ? 'border-[#112250] text-[#F5F0E9] shadow-[0_20px_40px_rgba(17,34,80,0.16)] -translate-y-0.5'
                      : 'bg-[#ECE4D9]/75 border-[#D9CBC2] text-[#112250] hover:border-[#112250] hover:-translate-y-0.5'
                      }`}
                  >
                    <span
                      className={`absolute inset-x-0 bottom-0 bg-[#112250] transition-[height] duration-500 ease-out motion-reduce:transition-none ${selected ? 'h-full' : 'h-0 group-hover:h-full'}`}
                    />
                    <span className="relative flex items-center gap-3.5 min-w-0">
                      <span className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${selected
                        ? 'bg-[#E0C58F] text-[#112250] rotate-[-8deg] scale-105'
                        : 'bg-[#E0C58F]/60 text-[#112250] group-hover:bg-[#E0C58F] group-hover:rotate-[-8deg] group-hover:scale-105'
                        }`}>
                        <Icon size={18} strokeWidth={1.7} />
                      </span>
                      <span className="min-w-0">
                        <span style={SERIF} className={`block text-xl sm:text-2xl font-medium whitespace-nowrap lg:whitespace-normal leading-tight transition-colors duration-300 ${selected ? 'text-[#F5F0E9]' : 'text-[#112250] group-hover:text-[#F5F0E9]'}`}>
                          {item.title}
                        </span>
                        <span className={`hidden lg:block text-xs mt-0.5 truncate transition-colors duration-300 ${selected ? 'text-[#D9CBC2]' : 'text-[#3C507D] group-hover:text-[#D9CBC2]'}`}>
                          {item.tagline}
                        </span>
                      </span>
                    </span>
                    <ArrowRight size={15} className={`relative hidden lg:block shrink-0 transition-all duration-300 ${selected ? 'text-[#E0C58F] translate-x-1' : 'text-[#3C507D]/60 group-hover:text-[#E0C58F] group-hover:translate-x-1'}`} />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div
                key={currentOffering.id}
                onMouseMove={spot}
                className="hp-spot hp-pop h-full rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] shadow-[0_24px_60px_rgba(17,34,80,0.08)] overflow-hidden flex flex-col justify-between"
              >
                <div className="bg-[#112250] text-[#F5F0E9] px-7 sm:px-10 py-5 flex items-center justify-between gap-4 border-b-2 border-[#E0C58F]">
                  <div className="flex items-center gap-3">
                    <span style={SERIF} className="text-2xl italic text-[#E0C58F]">0{activeOffering + 1}</span>
                    <span className="w-6 h-px bg-[#E0C58F]/50" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D9CBC2]">
                      {currentOffering.tagline}
                    </span>
                  </div>
                  <span className="w-10 h-10 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0">
                    <CurrentIcon size={18} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="relative flex-1 p-7 sm:p-10 flex flex-col justify-between overflow-hidden bg-[#F5F0E9]">
                  <CurrentIcon size={190} strokeWidth={0.55} className="absolute -right-8 -bottom-8 text-[#E0C58F]/35 pointer-events-none" />
                  <div className="relative">
                    <h3 style={SERIF} className="text-3xl sm:text-5xl font-medium tracking-tight text-[#112250] leading-[1.06]">
                      {currentOffering.title}
                    </h3>
                    <p className="mt-4 text-base sm:text-lg leading-[1.75] text-[#3C507D] max-w-xl">
                      {currentOffering.desc}
                    </p>

                    {Array.isArray(currentOffering.tags) && (
                      <div className="mt-6 flex flex-wrap gap-2">
                        {currentOffering.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-xs font-medium text-[#112250]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative mt-8 pt-6 border-t border-[#D9CBC2] flex flex-wrap items-center justify-between gap-4">
                    <PrimaryLink href={currentOffering.href}>{currentOffering.cta}</PrimaryLink>
                    <button
                      type="button"
                      onClick={() => setEnrollModalOpen(true)}
                      className="text-sm font-medium text-[#112250] hover:text-[#3C507D] underline underline-offset-4 decoration-[#E0C58F] cursor-pointer transition-colors"
                    >
                      Quick enquiry / enroll
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 3. ABOUT (Warm band matching About #centre-intro organic frame) ===================== */}
      <section className="relative py-20 sm:py-28 bg-[#ECE4D9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

            <Reveal variant="fade" className="lg:col-span-6 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[480px] sm:max-w-[520px]">
                <div className="absolute -inset-3 -rotate-2 rounded-[6.5rem_2rem_6.5rem_2rem] border border-[#E0C58F] pointer-events-none" />
                <div className="relative aspect-[4/5] sm:aspect-[10/11] rounded-[6rem_2rem_6rem_2rem] overflow-hidden bg-[#D9CBC2]/60 shadow-[0_24px_50px_rgba(17,34,80,0.16)] group">
                  <img
                    src="https://cdn.pixabay.com/photo/2015/08/05/13/55/children-876543_1280.jpg"
                    alt="Students collaborating and learning at LEnSE"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#112250]/10 pointer-events-none" />
                </div>
                <div className="absolute -bottom-6 -right-2 sm:-right-6">
                  <span className="w-20 h-20 rounded-full bg-[#112250] text-[#E0C58F] border-4 border-[#ECE4D9] flex items-center justify-center shadow-xl">
                    <Leaf size={28} strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Eyebrow>About LEnSE</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Learning beyond ' },
                  { t: 'boundaries.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
              <Reveal delay={220}>
                <p className="mt-6 text-[#3C507D] text-base sm:text-lg leading-[1.8] max-w-lg">
                  A dynamic multidisciplinary hub at the University of Kerala where curious minds learn, innovate, and grow together across science, engineering, and sustainability.
                </p>
              </Reveal>

              <ul className="mt-9 grid grid-cols-3 gap-4 max-w-md list-none p-0 m-0">
                {[
                  { label: 'Learn', icon: GraduationCap },
                  { label: 'Innovate', icon: Sparkles },
                  { label: 'Make an impact', icon: HeartHandshake }
                ].map(({ label, icon: Icon }, i) => (
                  <Reveal as="li" key={label} delay={250 + i * 90} className="border-t-2 border-[#E0C58F] pt-4">
                    <Icon size={20} className="text-[#112250] mb-2.5" strokeWidth={1.7} />
                    <span className="text-sm font-semibold leading-tight block text-[#112250]">{label}</span>
                  </Reveal>
                ))}
              </ul>

              <Reveal delay={420}>
                <div className="mt-10">
                  <PrimaryLink href="/about">Discover LEnSE</PrimaryLink>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== 4. PROGRAMS (Dark Royal Blue Bento matching About dark band) ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] py-20 sm:py-28 overflow-hidden">
        <div className="hp-grain absolute inset-0 pointer-events-none" />
        <div className="hp-drift absolute top-1/3 -left-40 w-[440px] h-[440px] rounded-full bg-[#3C507D]/40 blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12 sm:mb-14">
            <div>
              <Eyebrow light>Our programs</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Explore our focused ' },
                  { t: 'learning areas.', c: 'italic font-normal text-[#E0C58F]' }
                ]}
              />
            </div>
            <Link href="/academics" className="text-sm font-semibold text-[#E0C58F] inline-flex items-center gap-1.5 hover:text-[#F5F0E9] transition-colors shrink-0">
              All academics <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[255px] gap-4 sm:gap-5">
            {programs.map((card, i) => {
              const Icon = card.icon;
              const big = card.id === 1;
              return (
                <Reveal key={card.id} delay={i * 100} variant="up" className={card.cls}>
                  <Link
                    href={card.link}
                    onMouseMove={spot}
                    aria-label={`Learn more about ${card.title}`}
                    className="hp-spot group relative block h-full min-h-[240px] overflow-hidden rounded-[2rem] bg-[#3C507D]/30 border border-[#F5F0E9]/15 hover:border-[#E0C58F] transition-colors shadow-[0_24px_50px_rgba(0,0,0,0.28)]"
                  >
                    <img src={card.img} alt="" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#112250] via-[#112250]/45 to-transparent" />
                    <span className="absolute top-5 left-5 w-11 h-11 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-10deg] group-hover:scale-110">
                      <Icon size={18} strokeWidth={1.7} />
                    </span>
                    <span className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#F5F0E9]/50 text-[#F5F0E9] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-[#E0C58F] group-hover:text-[#E0C58F] transition-all">
                      <ArrowUpRight size={17} />
                    </span>
                    <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-[#F5F0E9]">
                      <h3 style={SERIF} className={`${big ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'} font-medium leading-tight transition-transform duration-300 group-hover:translate-x-1`}>
                        {card.title}
                      </h3>
                      <p className="text-sm text-[#D9CBC2] mt-1.5">{card.subtitle}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== 5. ECOSYSTEM ===================== */}
      <section className="relative py-20 sm:py-28 bg-[#F5F0E9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <Eyebrow>Our ecosystem</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Key areas of ' },
                  { t: 'focus.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => scrollEcosystem(-1)} aria-label="Previous focus area" className="w-11 h-11 rounded-full border border-[#D9CBC2] text-[#112250] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronLeft size={18} />
              </button>
              <button onClick={() => scrollEcosystem(1)} aria-label="Next focus area" className="w-11 h-11 rounded-full border border-[#D9CBC2] text-[#112250] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div ref={ecoRef} className="hp-scroll flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth">
            {ecosystemItems.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                onMouseMove={spot}
                aria-label={`Explore ${item.title}`}
                className="hp-spot group snap-start shrink-0 w-[82%] sm:w-[48%] lg:w-[calc(33.333%-0.85rem)] rounded-[2rem]"
              >
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#D9CBC2] border border-[#D9CBC2] group-hover:border-[#112250] transition-colors shadow-[0_18px_40px_rgba(17,34,80,0.08)]">
                  <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/85 via-[#112250]/15 to-transparent" />
                  <h3 style={SERIF} className="absolute bottom-6 left-6 right-16 text-3xl font-medium text-[#F5F0E9] leading-tight transition-transform duration-300 group-hover:translate-x-1">
                    {item.title}
                  </h3>
                  <span className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-[#F5F0E9] text-[#112250] flex items-center justify-center group-hover:bg-[#E0C58F] group-hover:rotate-[-8deg] transition-all duration-300">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 6. CREATE (Featured Initiative on Shell Stone Band) ===================== */}
      <section className="relative py-20 sm:py-24 bg-[#ECE4D9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div className="relative rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] overflow-hidden shadow-[0_28px_60px_rgba(17,34,80,0.2)]">
              <div className="hp-grain absolute inset-0 pointer-events-none" />
              <div className="hp-drift absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" />
              <div className="hp-drift absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-7 sm:p-12 lg:p-16">
                <div className="lg:col-span-7">
                  <Eyebrow light>In focus: featured initiative</Eyebrow>
                  <RevealText
                    as="h3"
                    style={SERIF}
                    className="text-6xl sm:text-7xl lg:text-8xl leading-none font-medium tracking-tight"
                    parts={[{ t: 'CREATE' }]}
                  />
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
                    className="hp-shine group mt-9 inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
                  >
                    <span>Visit CREATE</span>
                    <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={16} />
                    </span>
                  </a>
                </div>

                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[380px] aspect-square rounded-[2rem] flex items-center justify-center">
                    <div className="absolute inset-3 rounded-full border border-dashed border-[#E0C58F]/35 pointer-events-none" />
                    <img src="/create.png" alt="CREATE: Educate. Empower. Sustain." className="relative w-full h-full object-contain" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== 7. UPCOMING EVENTS ===================== */}
      <section className="relative py-20 sm:py-28 bg-[#F5F0E9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-12 sm:mb-14">
            <div>
              <Eyebrow>Upcoming events</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: "What's happening " },
                  { t: 'next.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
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
                  onMouseMove={spot}
                  className={`hp-spot group relative ${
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
                  onMouseMove={spot}
                  className={`hp-spot group flex-1 flex items-center gap-3.5 sm:gap-4 rounded-3xl bg-[#ECE4D9]/60 hover:bg-[#ECE4D9] border border-transparent hover:border-[#D9CBC2] transition-colors min-w-0 ${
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

            if (count === 1) {
              return renderSpotlightCard(visibleEvents[0], { dark: true, horizontal: true });
            }
            if (count === 2) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 items-stretch">
                  {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
                </div>
              );
            }
            if (count === 3) {
              return (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
                  {visibleEvents.map((evt, idx) => renderSpotlightCard(evt, { dark: idx === 0 }))}
                </div>
              );
            }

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

      {/* ===================== 8. COMMUNITY CTA (About Footer-CTA echo) ===================== */}
      <section className="py-16 sm:py-24 bg-[#ECE4D9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div className="relative rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] overflow-hidden p-8 sm:p-14 lg:p-16 shadow-[0_28px_60px_rgba(17,34,80,0.2)]">
              <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 pointer-events-none overflow-hidden">
                <img src="/home/campus_building.jpg" alt="" className="w-full h-full object-cover object-left" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#112250] via-[#112250]/65 to-transparent" />
              </div>
              <div className="hp-grain absolute inset-0 pointer-events-none" />
              <div className="hp-drift absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5">
                  <Eyebrow light>Get connected</Eyebrow>
                  <RevealText
                    as="h2"
                    style={SERIF}
                    className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                    parts={[
                      { t: 'Join our learning ' },
                      { t: 'community.', c: 'italic font-normal text-[#E0C58F]' }
                    ]}
                  />
                  <p className="mt-4 text-base sm:text-lg max-w-sm text-[#D9CBC2] leading-relaxed">
                    Be part of a growing ecosystem of learners, educators and innovators shaping tomorrow.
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
                        <span className="w-11 h-11 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
                          <Icon size={20} strokeWidth={1.7} />
                        </span>
                        <span className="mt-6 flex items-center justify-between w-full text-sm sm:text-base font-semibold">
                          {card.label}
                          <ArrowUpRight size={17} className="text-[#E0C58F] group-hover:text-[#112250] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </>
                    );
                    const cls = 'hp-spot group flex flex-col items-start text-left p-5 sm:p-6 rounded-2xl bg-[#F5F0E9]/[0.08] border border-[#F5F0E9]/15 text-[#F5F0E9] hover:bg-[#E0C58F] hover:text-[#112250] hover:border-[#E0C58F] backdrop-blur-sm transition-colors';
                    return card.href ? (
                      <Link key={card.label} href={card.href} onMouseMove={spot} className={cls}>{inner}</Link>
                    ) : (
                      <button key={card.label} onClick={card.onClick} onMouseMove={spot} className={`${cls} cursor-pointer`}>{inner}</button>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== 9. LATEST NEWS ===================== */}
      <section className="relative py-20 sm:py-28 bg-[#F5F0E9]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

            <div className="lg:col-span-5">
              <Eyebrow>Latest news</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Building a smarter, ' },
                  { t: 'kinder tomorrow.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
              <Reveal delay={200}>
                <p className="mt-5 text-lg text-[#3C507D] max-w-sm leading-[1.75]">
                  From classrooms to communities, see how we&apos;re making a difference.
                </p>
              </Reveal>
              <Reveal delay={320}>
                <div className="mt-8">
                  <PrimaryLink href="/news" onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')}>
                    Read the news
                  </PrimaryLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal variant="fade">
                <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-[#D9CBC2] border border-[#D9CBC2] shadow-[0_24px_50px_rgba(17,34,80,0.12)] group">
                  <img src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="Students collaborating at an academic workshop" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/35 via-transparent to-transparent pointer-events-none" />
                </div>
              </Reveal>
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
                    onMouseMove={spot}
                    className="hp-spot group flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#ECE4D9]/80 border border-[#D9CBC2] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-sm font-medium transition-colors"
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
          <div className="hp-sheet relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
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
          <div className="hp-sheet relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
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