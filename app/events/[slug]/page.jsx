// 'use client';
// import React, { useState, useEffect, useLayoutEffect } from 'react';
// import Link from 'next/link';

// const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
// import {
//   ArrowRight,
//   ArrowDown,
//   Calendar,
//   Clock,
//   MapPin,
//   Users,
//   User,
//   Building,
//   Sparkles,
//   Download,
//   CheckCircle2,
//   ChevronRight,
//   Loader2,
//   Star,
//   X,
//   AlertCircle,
//   Home,
//   BookOpen,
//   Lightbulb,
//   GraduationCap,
//   FlaskConical,
//   Network,
//   Briefcase,
//   Monitor,
//   Microscope,
//   Mic,
//   Projector
// } from 'lucide-react';
// import { getFromCache, setInCache } from '../../../lib/clientCache';
// import LoadingSpinner from '../../../components/LoadingSpinner';

// /* ---------- shared design tokens matching Home Page & About Page ---------- */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const BLUE = 'text-[#3C507D] ';

// const Em = ({ children, light = false }) => (
//   <em style={SERIF} className={`italic font-normal ${light ? 'text-[#3C507D] ' : BLUE}`}>{children}</em>
// );

// function Dots({ rows = 5, cols = 8, className = '' }) {
//   return (
//     <div className={`grid gap-2 pointer-events-none select-none ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 3px)` }}>
//       {Array.from({ length: rows * cols }).map((_, i) => (
//         <span key={i} className="w-[3px] h-[3px] rounded-full bg-[#3C507D]/45" />
//       ))}
//     </div>
//   );
// }

// const Swirl = ({ className = '' }) => (
//   <div className={`absolute pointer-events-none rounded-full bg-gradient-to-br from-[#E0C58F]/25 via-[#D9CBC2]/20 to-transparent blur-3xl ${className}`} />
// );

// /* Silky Ocean Streaks Background matching Home Hero & About */
// function OceanWaves() {
//   const colors = ['#F5F0E9', '#D9CBC2', '#E0C58F', '#3C507D', '#D9CBC2', '#112250'];
//   const streaks = Array.from({ length: 40 }, (_, i) => ({
//     d: `M -150 ${20 + i * 14} C 250 ${-80 + i * 12}, 650 ${240 - i * 3}, 1350 ${60 + i * 16}`,
//     c: colors[(i * 5) % colors.length],
//     w: 5 + ((i * 7) % 26),
//     o: 0.22 + ((i * 13) % 45) / 100,
//   }));
//   return (
//     <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full pointer-events-none select-none opacity-80" fill="none">
//       <defs>
//         <linearGradient id="ocean-event-base" x1="0" y1="0" x2="1" y2="1">
//           <stop offset="0%" stopColor="#F5F0E9" />
//           <stop offset="0.45" stopColor="#E0C58F" stopOpacity="0.35" />
//           <stop offset="1" stopColor="#3C507D" stopOpacity="0.55" />
//         </linearGradient>
//         <filter id="ocean-blur-event"><feGaussianBlur stdDeviation="8" /></filter>
//       </defs>
//       <rect width="1200" height="600" fill="url(#ocean-event-base)" />
//       <g filter="url(#ocean-blur-event)">
//         {streaks.map((s, i) => (
//           <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} opacity={s.o} strokeLinecap="round" />
//         ))}
//       </g>
//     </svg>
//   );
// }

// function SectionTag({ text, light = false, className = '' }) {
//   return (
//     <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase ${
//  light
//  ? 'bg-[#F5F0E9]/10 text-[#F5F0E9]/90 border border-[#F5F0E9]/15'
//  : 'bg-[#3C507D]/10 text-[#3C507D] border border-[#3C507D]/25 '
//  } ${className}`}>
//       <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D] animate-pulse" />
//       {text}
//     </div>
//   );
// }

// const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// const formatDateDDMMYYYY = (day, monthStr, year) => {
//   if (!day && !monthStr && !year) return '';
//   let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
//   let mm = '';
//   if (mIdx !== -1) {
//     mm = String(mIdx + 1).padStart(2, '0');
//   } else {
//     const numM = parseInt(monthStr, 10);
//     if (!isNaN(numM) && numM >= 1 && numM <= 12) {
//       mm = String(numM).padStart(2, '0');
//     } else {
//       mm = '01';
//     }
//   }
//   const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
//   const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
//   const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
//   const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
//   return `${dd}/${mm}/${yyyy}`;
// };

// export default function EventDetailPage({ params }) {
//   const eventSlug = String(params?.slug || params?.id || '1');

//   const [event, setEvent] = useState(() => {
//     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
//     if (specific && (specific.title || specific.id)) return specific;
//     const all = getFromCache('clese_events_cache');
//     if (Array.isArray(all)) {
//       const match = all.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
//       if (match) return match;
//     }
//     return null;
//   });
//   const [loading, setLoading] = useState(() => {
//     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
//     if (specific && (specific.title || specific.id)) return false;
//     const all = getFromCache('clese_events_cache');
//     if (Array.isArray(all) && all.some(e => String(e.slug) === eventSlug || String(e.id) === eventSlug)) return false;
//     return true;
//   });
//   const [error, setError] = useState(null);
//   const [readMore, setReadMore] = useState(false);

//   // Registration Modal State
//   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
//   const [registrationForm, setRegistrationForm] = useState({ name: '', phone: '', dob: '', institution: '' });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [regError, setRegError] = useState('');

//   const handleRegisterSubmit = async (e) => {
//     e.preventDefault();
//     setIsSubmitting(true);
//     setRegError('');
//     try {
//       const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}/register`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(registrationForm)
//       });
//       if (res.ok) {
//         setIsSuccess(true);
//         setTimeout(() => {
//           setIsRegisterModalOpen(false);
//           setIsSuccess(false);
//           setRegistrationForm({ name: '', phone: '', dob: '', institution: '' });
//         }, 3000);
//       } else {
//         const errData = await res.json().catch(() => ({}));
//         setRegError(errData.error || "Registration failed. Please try again.");
//       }
//     } catch (err) {
//       console.error("Error registering:", err);
//       setRegError("Network error. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleAddToCalendar = () => {
//     try {
//       const mIdx = MONTHS.indexOf(String(event?.dateMonth).toUpperCase().trim());
//       let mm = '01';
//       if (mIdx !== -1) mm = String(mIdx + 1).padStart(2, '0');

//       const dNum = parseInt(String(event?.dateDay).replace(/[^\d]/g, ''), 10);
//       const dd = isNaN(dNum) ? '01' : String(dNum).padStart(2, '0');

//       const yNum = parseInt(String(event?.dateYear).replace(/[^\d]/g, ''), 10);
//       const yyyy = isNaN(yNum) ? '2025' : String(yNum);

//       const dateStr = `${yyyy}${mm}${dd}`;

//       const url = new URL('https://calendar.google.com/calendar/render');
//       url.searchParams.append('action', 'TEMPLATE');
//       url.searchParams.append('text', event?.title || 'Event');
//       url.searchParams.append('details', event?.subtitle || '');
//       url.searchParams.append('location', event?.details?.venue !== 'TBA' ? (event?.details?.venue || '') : '');
//       url.searchParams.append('dates', `${dateStr}/${dateStr}`);

//       window.open(url.toString(), '_blank');
//     } catch (err) {
//       console.error('Error generating calendar link:', err);
//     }
//   };

//   useIsomorphicLayoutEffect(() => {
//     let isMounted = true;
//     let hasCached = Boolean(event && (event.title || event.id));

//     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
//     if (specific && (specific.title || specific.id)) {
//       hasCached = true;
//       setEvent(specific);
//       setLoading(false);
//     } else {
//       const allEvents = getFromCache('clese_events_cache');
//       if (Array.isArray(allEvents)) {
//         const match = allEvents.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
//         if (match) {
//           hasCached = true;
//           setEvent(match);
//           setLoading(false);
//         }
//       }
//     }

//     async function fetchEventData() {
//       try {
//         if (!hasCached) {
//           setLoading(true);
//         }
//         const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}`);
//         if (res.ok) {
//           const data = await res.json();
//           if (data && isMounted) {
//             setEvent(data);
//             setInCache(`clese_event_${eventSlug}_cache`, data);
//             setError(null);
//           }
//         } else {
//           if (isMounted && !hasCached) {
//             setError('Event not found');
//           }
//         }
//       } catch (err) {
//         console.warn('Event detail background fetch notice:', err?.message || err);
//         if (isMounted && !hasCached) {
//           setError('Error connecting to database');
//         }
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }
//     fetchEventData();
//     return () => { isMounted = false; };
//   }, [eventSlug]);

//   const renderIcon = (iconName, size = 20, className = '') => {
//     const IconComponent = {
//       'Star': Star, 'User': User, 'Users': Users, 'MapPin': MapPin, 'Clock': Clock,
//       'Calendar': Calendar, 'Building': Building, 'Mic': Mic, 'Projector': Projector,
//       'FlaskConical': FlaskConical, 'Network': Network, 'GraduationCap': GraduationCap,
//       'Briefcase': Briefcase, 'Monitor': Monitor, 'Microscope': Microscope, 'Sparkles': Sparkles,
//       'BookOpen': BookOpen, 'Lightbulb': Lightbulb
//     }[iconName] || Star;
//     return <IconComponent size={size} strokeWidth={1.8} className={className} />;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center font-sans px-6">
//         <LoadingSpinner message="Loading Event Details..." />
//       </div>
//     );
//   }

//   if (error || !event) {
//     return (
//       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center p-4 font-sans">
//         <div className="text-center space-y-5 max-w-md bg-[#F5F0E9]/95 backdrop-blur-xl p-8 rounded-3xl border border-[#D9CBC2] shadow-[0_20px_50px_rgba(17,34,80,0.10)]">
//           <div className="w-14 h-14 rounded-2xl bg-[#3C507D]/10 flex items-center justify-center mx-auto text-[#3C507D]">
//             <AlertCircle size={28} />
//           </div>
//           <h2 style={SERIF} className="text-2xl font-normal text-[#112250]">Event Not Found</h2>
//           <p className="text-xs text-[#3C507D]">The event you are looking for does not exist or has been relocated.</p>
//           <Link href="/events" className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#3C507D] hover:bg-[#112250] text-[#F5F0E9] text-xs font-bold shadow-[0_8px_20px_rgba(17,34,80,0.35)] transition-all">
//             <ArrowRight size={14} className="rotate-180" />
//             <span>Return to Events</span>
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const details = event.details || {};
//   const time = details.time || '';
//   const venue = details.venue || '';
//   const mode = details.mode || '';
//   const closingDate = details.closingDate || '';
//   const organizedBy = details.organizedBy || '';
//   const chiefGuest = details.chiefGuest || '';
//   const inauguration = details.inauguration || '';
//   const aboutText = (details.aboutText || '').trim();
//   const hasAbout = Boolean(aboutText);
//   const resources = Array.isArray(details.resources) && details.resources.length > 0 ? details.resources : [];

//   // Title Splitting for exact styling match
//   let mainTitle = event.title;
//   let highlightTitle = "";
//   if (event.title?.includes("Across Kerala")) {
//     mainTitle = event.title.replace("Across Kerala", "").trim();
//     highlightTitle = "Across Kerala";
//   } else if (event.title?.includes(" - ")) {
//     const parts = event.title.split(" - ");
//     mainTitle = parts[0];
//     highlightTitle = parts[1];
//   }

//   // Highlights Data (ONLY show real highlights entered in admin, never show demo trail)
//   const highlightsData = Array.isArray(details.highlights)
//     ? details.highlights.filter(h => h && h.title && h.title.trim())
//     : [];
//   const hasHighlights = highlightsData.length > 0;

//   // Key Speakers (ONLY show real speakers entered in admin, never show demo trail)
//   const speakersData = Array.isArray(details.speakers)
//     ? details.speakers.filter(s => s && (
//         (s.name && s.name.trim()) ||
//         (s.role && s.role.trim()) ||
//         (s.organization && s.organization.trim()) ||
//         (s.bio && s.bio.trim())
//       ))
//     : [];
//   const hasSpeakers = speakersData.length > 0;

//   return (
//     <div className="min-h-screen bg-[#F5F0E9] text-[#112250] font-sans pb-28 pt-24 sm:pt-32 relative overflow-hidden selection:bg-[#3C507D]/25 transition-colors duration-300">

//       {/* ============================================================ */}
//       {/* 0. AMBIENT HOME THEME GLOWS & PATTERNS                      */}
//       {/* ============================================================ */}
//       <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
//         <div className="absolute top-[0%] left-[-10%] w-[55%] h-[60%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#E0C58F]/20 via-[#D9CBC2]/15 to-transparent blur-[120px] rounded-full" />
//         <div className="absolute bottom-[-10%] right-[-10%] w-[65%] h-[70%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#3C507D]/10 via-[#D9CBC2]/10 to-transparent blur-[140px] rounded-full" />
//         <div className="absolute bottom-10 left-10 w-[40%] h-[40%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#D9CBC2]/20 to-transparent blur-3xl rounded-full" />
//       </div>

//       {/* ============================================================ */}
//       {/* 1. HERO SECTION (Matching About page hero & Home patterns)  */}
//       {/* ============================================================ */}
//       <div className="relative w-full overflow-hidden">

//         {/* Silky Ocean Streaks Backdrop behind hero (matching About page) */}
//         <div 
//           className="absolute inset-y-0 right-0 w-full lg:w-[68%] pointer-events-none z-0 opacity-40"
//           style={{
//             maskImage: 'linear-gradient(to right, #112250 0%, #112250 20%, transparent 60%)',
//             WebkitMaskImage: 'linear-gradient(to right, #112250 0%, #112250 20%, transparent 60%)'
//           }}
//         >
//           <OceanWaves />
//           <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] via-[#F5F0E9]/60 to-transparent" />
//         </div>

//         {/* Natural Environment Blend Container (Full Bleed Right with Ultra-Smooth Feathered Blend) */}
//         {event.imageUrl && (
//           <div 
//             className="absolute top-0 right-0 h-full min-h-[520px] lg:h-[620px] xl:h-[670px] w-full lg:w-[68%] xl:w-[64%] pointer-events-none z-0 overflow-hidden select-none hidden lg:block transition-all duration-500"
//             style={{
//               maskImage: 'linear-gradient(to right, transparent 0%, transparent 14%, rgba(17,34,80,0.03) 24%, rgba(17,34,80,0.14) 36%, rgba(17,34,80,0.4) 50%, rgba(17,34,80,0.76) 66%, rgba(17,34,80,0.95) 82%, #112250 100%)',
//               WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 14%, rgba(17,34,80,0.03) 24%, rgba(17,34,80,0.14) 36%, rgba(17,34,80,0.4) 50%, rgba(17,34,80,0.76) 66%, rgba(17,34,80,0.95) 82%, #112250 100%)'
//             }}
//           >
//             <img
//               src={event.imageUrl}
//               alt={event.title || "Event Poster"}
//               className="w-full h-full object-cover object-left-center transition-all duration-300"
//               onError={(e) => { e.currentTarget.src = "/events/e1.png"; }}
//             />
//             {/* Edge Fading layers to blend smoothly with canvas */}
//             <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] via-[#F5F0E9]/70 via-[20%] to-transparent to-[70%] w-full h-full pointer-events-none" />
//             <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#F5F0E9] via-[#F5F0E9]/85 via-[35%] to-transparent pointer-events-none" />
//             <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#F5F0E9] to-transparent pointer-events-none" />
//           </div>
//         )}

//         {/* Decorative ring + dots on the left edge (matching About page hero) */}
//         <div className="hidden lg:block absolute -left-[270px] top-[22%] w-[320px] h-[320px] rounded-full border border-[#E0C58F]/60 pointer-events-none" />
//         <div className="hidden lg:block absolute left-[80px] top-[60%] w-2.5 h-2.5 rounded-full bg-[#3C507D] pointer-events-none" />
//         <Dots rows={8} cols={5} className="hidden lg:grid absolute left-3 bottom-16 pointer-events-none" />

//         <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 pt-2 pb-10 sm:pb-16">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center min-h-[500px] sm:min-h-[560px]">

//             {/* Left: Headline, Info & CTA */}
//             <div className="lg:col-span-7 xl:col-span-7 space-y-6 lg:pr-6 z-10">

//               {/* Breadcrumb Navigation & Category */}
//               <div className="flex flex-wrap items-center gap-3">
//                 <div className="flex items-center gap-1.5 text-xs text-[#3C507D] font-medium">
//                   <Link href="/" className="flex items-center gap-1 hover:text-[#3C507D] transition-colors">
//                     <Home size={13} className="text-[#3C507D]" />
//                     <span>Home</span>
//                   </Link>
//                   <span className="text-[#D9CBC2]">&gt;</span>
//                   <Link href="/events" className="hover:text-[#3C507D] transition-colors">
//                     Events
//                   </Link>
//                   <span className="text-[#D9CBC2]">&gt;</span>
//                   <span className="text-[#3C507D] font-bold line-clamp-1 max-w-[200px] sm:max-w-xs">
//                     {event.title}
//                   </span>
//                 </div>

//                 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md border border-[#3C507D]/25 shadow-xs">
//                   <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D] animate-pulse" />
//                   <span className="text-[10.5px] font-bold tracking-[0.22em] text-[#3C507D] uppercase">
//                     {event.category || 'STEM CAMPS'}
//                   </span>
//                 </div>
//               </div>

//               {/* Headline with Serif and Electric Cyan Accent */}
//               <h1 style={SERIF} className="text-4xl sm:text-5xl lg:text-[3.8rem] xl:text-[4.2rem] font-normal text-[#112250] leading-[1.08] tracking-tight">
//                 <span>{mainTitle}</span>
//                 {highlightTitle && (
//                   <em className="block text-[#3C507D] font-normal italic mt-1.5 sm:mt-2">
//                     {highlightTitle}
//                   </em>
//                 )}
//               </h1>

//               {event.subtitle && (
//                 <p style={SERIF} className="italic text-base sm:text-lg text-[#3C507D]">
//                   {event.subtitle}
//                 </p>
//               )}

//               {/* Event Quick Details Pill Row */}
//               <div className="flex flex-wrap items-center gap-4 sm:gap-5 pt-1 text-xs text-[#3C507D] font-medium">
//                 {(event.dateDay || event.dateMonth) && (
//                   <div className="flex items-center gap-2">
//                     <Calendar size={15} className="text-[#3C507D] shrink-0" strokeWidth={2} />
//                     <span className="font-semibold text-[#112250]">
//                       {`${event.dateDay || ''} ${event.dateMonth || ''} ${event.dateYear || ''}`.trim()}
//                     </span>
//                   </div>
//                 )}
//                 {venue && (
//                   <div className="flex items-center gap-2">
//                     <MapPin size={15} className="text-[#3C507D] shrink-0" strokeWidth={2} />
//                     <span className="truncate max-w-[200px] sm:max-w-xs">{venue}</span>
//                   </div>
//                 )}
//                 {mode && (
//                   <div className="flex items-center gap-2">
//                     <Users size={15} className="text-[#3C507D] shrink-0" strokeWidth={2} />
//                     <span className="truncate max-w-[170px]">{mode}</span>
//                   </div>
//                 )}
//               </div>

//               {/* Action Buttons (About Page CTA Style) */}
//               <div className="pt-2 flex flex-wrap items-center gap-4">
//                 <button
//                   onClick={() => setIsRegisterModalOpen(true)}
//                   className="px-8 py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-3 transition-all duration-300 shadow-[0_12px_26px_rgba(17,34,80,0.32)] hover:scale-[1.03] active:scale-95 cursor-pointer"
//                 >
//                   <span>Register Now</span>
//                   <ArrowRight size={13} />
//                 </button>

//                 <button
//                   onClick={handleAddToCalendar}
//                   className="px-7 py-3.5 rounded-full bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_8px_20px_rgba(17,34,80,0.06)] text-[#112250] hover:text-[#3C507D] text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all duration-300 hover:scale-[1.03] active:scale-95 cursor-pointer"
//                 >
//                   <Calendar size={14} className="text-[#3C507D]" />
//                   <span>Add to Calendar</span>
//                 </button>
//               </div>

//             </div>

//             {/* Right: Signature 3D Crystal Glass Card from About Page */}
//             <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
//               <div className="relative w-full max-w-[320px] sm:max-w-[340px] rounded-[1.8rem] p-7 sm:p-8 bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/45 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_25px_60px_rgba(17,34,80,0.18),inset_0_1px_0_rgba(245,240,233,0.95)] hover:-translate-y-1 transition duration-300 group">
//                 <span className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-[#F5F0E9]/95 border border-[#D9CBC2] text-[#3C507D] flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-12 transition-all">
//                   <Sparkles size={18} />
//                 </span>
//                 <p className="text-[10px] font-bold tracking-[0.22em] text-[#3C507D] uppercase mb-1">
//                   {event.dateMonth ? `${event.dateMonth} SESSION` : 'EVENT OVERVIEW'}
//                 </p>
//                 <p style={SERIF} className="text-6xl sm:text-[68px] text-[#112250] leading-none my-2 font-normal">
//                   {event.dateYear || '2025'}
//                 </p>
//                 <div className="space-y-1.5 mt-3">
//                   <p className="text-[13px] font-semibold text-[#112250] line-clamp-2">
//                     {event.title}
//                   </p>
//                   {venue && (
//                     <p className="text-[12px] text-[#3C507D] leading-relaxed truncate">
//                       {venue}
//                     </p>
//                   )}
//                 </div>
//                 <div className="w-8 h-[2px] bg-[#3C507D] rounded-full mt-3 group-hover:w-14 transition-all duration-300" />
//               </div>
//             </div>

//           </div>
//         </div>

//       </div>

//       {/* ============================================================ */}
//       {/* 2. MAIN CONTENT AREA (Left Column Cards + Right Glance)      */}
//       {/* ============================================================ */}
//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 sm:mt-16">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-16">

//           {/* Left Column: About, Highlights & Speakers */}
//           <div className="lg:col-span-7 xl:col-span-7 space-y-8">

//             {/* Card 1: About the Event */}
//             {hasAbout && (
//               <div className="bg-[#F5F0E9]/95 backdrop-blur-xl rounded-[2.2rem] border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] p-6 sm:p-8 relative overflow-hidden">
//                 <Dots className="absolute -top-8 -right-8 opacity-10" />
//                 <div className="flex items-center justify-between mb-2">
//                   <SectionTag text="ABOUT THE EVENT" />
//                   <div className="flex items-center gap-1 opacity-50">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D] block" />
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D]/40 block" />
//                   </div>
//                 </div>

//                 <h2 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] mt-3 mb-4">
//                   About the Event
//                 </h2>

//                 <div className="text-[#3C507D] text-xs sm:text-[14px] leading-[1.8] space-y-3 whitespace-pre-line font-normal">
//                   <p>
//                     {aboutText}
//                   </p>
//                   {readMore && (
//                     <p className="animate-in fade-in duration-300 text-[#3C507D] pt-2 border-t border-[#D9CBC2]/60">
//                       The Centre for Learning Engineering and Sustainability Education (CLESE / LEnSE) at the University of Kerala fosters educational computing, scientific literacy, and human-centred sustainable innovation through experiential learning frameworks.
//                     </p>
//                   )}
//                 </div>
//               </div>
//             )}

//             {/* Card 2: Highlights Grid (Only displayed when real highlights have been entered) */}
//             {hasHighlights && (
//               <div className="bg-[#F5F0E9]/95 backdrop-blur-xl rounded-[2.2rem] border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] p-6 sm:p-8 relative overflow-hidden">
//                 <Dots className="absolute -bottom-8 -left-8 opacity-10" />
//                 <div className="flex items-center justify-between mb-2">
//                   <SectionTag text="KEY HIGHLIGHTS" />
//                   <div className="flex items-center gap-1 opacity-50">
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D] block" />
//                     <span className="w-1.5 h-1.5 rounded-full bg-[#3C507D]/40 block" />
//                   </div>
//                 </div>

//                 <h2 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] mt-2 mb-6">
//                   Highlights
//                 </h2>

//                 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
//                   {highlightsData.map((item, idx) => (
//                     <div
//                       key={idx}
//                       className="bg-[#F5F0E9] rounded-2xl p-4 sm:p-5 border border-[#D9CBC2] hover:border-[#3C507D]/50 hover:shadow-[0_12px_30px_rgba(17,34,80,0.1)] flex flex-col items-center text-center hover:-translate-y-1 transition-all duration-300 group"
//                     >
//                       <div className="w-11 h-11 rounded-xl bg-[#3C507D]/10 border border-[#3C507D]/20 text-[#3C507D] shadow-xs flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-[#3C507D] group-hover:text-[#F5F0E9] transition-all">
//                         {renderIcon(item.icon, 20)}
//                       </div>
//                       <h4 className="text-xs sm:text-[13px] font-bold text-[#112250] leading-tight mb-1">
//                         {item.title}
//                       </h4>
//                       {item.desc && (
//                         <p className="text-[10.5px] sm:text-[11px] text-[#3C507D] leading-snug">
//                           {item.desc}
//                         </p>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Card 3: Key Speakers (Only displayed when real speakers have been entered) */}
//             {hasSpeakers && (
//               <div className="relative">
//                 <div className="mb-4">
//                   <SectionTag text="DISTINGUISHED SPEAKERS" />
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                   {speakersData.map((spk, idx) => (
//                     <div
//                       key={idx}
//                       className="p-5 rounded-[2rem] bg-[#F5F0E9]/95 backdrop-blur-xl border border-[#D9CBC2] shadow-xs hover:border-[#3C507D]/40 hover:shadow-[0_12px_30px_rgba(17,34,80,0.1)] flex items-center justify-between gap-3.5 transition-all group"
//                     >
//                       <div className="flex items-center gap-3.5 min-w-0 flex-1">
//                         <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-[#D9CBC2] shadow-sm shrink-0 bg-[#D9CBC2]/45">
//                           <img
//                             src={spk.imageUrl || '/events/e1.png'}
//                             referrerPolicy="no-referrer"
//                             alt={spk.name || 'Keynote Speaker'}
//                             className="w-full h-full object-cover group-hover:scale-105 transition-transform"
//                             onError={(e) => {
//                               e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80";
//                             }}
//                           />
//                         </div>
//                         <div className="min-w-0 text-left flex-1">
//                           <h4 className="text-xs sm:text-[14px] font-bold text-[#112250] leading-tight truncate">
//                             {spk.name || 'Keynote Speaker'}
//                           </h4>
//                           {spk.role && (
//                             <p className="text-[10.5px] sm:text-[11px] text-[#3C507D] font-semibold mt-0.5 uppercase tracking-wide">
//                               {spk.role.split('\n')[0]}
//                             </p>
//                           )}
//                           {spk.role?.includes('\n') && (
//                             <p className="text-[10px] text-[#3C507D] leading-snug truncate mt-0.5">
//                               {spk.role.split('\n')[1]}
//                             </p>
//                           )}
//                           {spk.organization && (
//                             <p className="text-[10.5px] text-[#3C507D] leading-snug truncate mt-0.5">
//                               {spk.organization}
//                             </p>
//                           )}
//                           {spk.bio && (
//                             <p className="text-[11px] text-[#3C507D] leading-snug line-clamp-2 mt-1 font-normal">
//                               {spk.bio}
//                             </p>
//                           )}
//                         </div>
//                       </div>

//                       <div className="w-8 h-8 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D] flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#3C507D] group-hover:text-[#F5F0E9] transition-all ml-1">
//                         <ArrowRight size={13} strokeWidth={2.2} />
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//           </div>

//           {/* Right Column: Event at a Glance Sidebar */}
//           <div className="lg:col-span-5 xl:col-span-5 relative">
//             <div className="bg-[#F5F0E9]/95 backdrop-blur-xl rounded-[2.2rem] border border-[#D9CBC2] shadow-[0_15px_45px_rgba(17,34,80,0.08)] p-6 sm:p-8 space-y-5 sticky top-28 overflow-hidden">
//               <div className="h-1.5 w-full bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F] -mx-8 -mt-8 mb-5" />

//               {/* Glance Header */}
//               <div className="flex items-center justify-between">
//                 <div>
//                   <SectionTag text="QUICK FACTS" />
//                   <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#112250] mt-1">
//                     Event at a Glance
//                   </h3>
//                 </div>
//                 <div className="w-9 h-9 rounded-xl bg-[#3C507D]/10 text-[#3C507D] flex items-center justify-center shrink-0">
//                   <Calendar size={18} strokeWidth={2} />
//                 </div>
//               </div>

//               {/* Items Stack */}
//               <div className="space-y-4 pt-2">
//                 {[
//                   {
//                     icon: Calendar,
//                     label: 'Dates',
//                     value: event.dateDay && event.dateMonth ? formatDateDDMMYYYY(event.dateDay, event.dateMonth, event.dateYear) : '18/07/2025 - 20/07/2025'
//                   },
//                   {
//                     icon: Clock,
//                     label: 'Time',
//                     value: time
//                   },
//                   {
//                     icon: MapPin,
//                     label: 'Venue',
//                     value: venue
//                   },
//                   {
//                     icon: Users,
//                     label: 'Mode',
//                     value: mode
//                   },
//                   {
//                     icon: Building,
//                     label: 'Organized by',
//                     value: organizedBy
//                   },
//                   {
//                     icon: User,
//                     label: 'Chief Guest',
//                     value: chiefGuest
//                   },
//                   {
//                     icon: Sparkles,
//                     label: 'Inauguration',
//                     value: inauguration
//                   }
//                 ].filter(item => Boolean(item.value && String(item.value).trim())).map((item, idx) => (
//                   <div key={idx} className="flex gap-3.5 items-start">
//                     <div className="w-8 h-8 rounded-xl bg-[#3C507D]/10 text-[#3C507D] flex items-center justify-center shrink-0 mt-0.5">
//                       <item.icon size={16} strokeWidth={1.8} />
//                     </div>
//                     <div className="text-left min-w-0 flex-1">
//                       <h4 className="text-[11px] font-bold text-[#112250] uppercase tracking-wider mb-0.5">
//                         {item.label}
//                       </h4>
//                       <p className="text-[12px] text-[#3C507D] font-medium leading-snug">
//                         {item.value}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* Bottom Glance CTA */}
//               <div className="pt-4 border-t border-[#D9CBC2]/60 space-y-2">
//                 <button
//                   onClick={() => setIsRegisterModalOpen(true)}
//                   className="w-full py-4 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_12px_28px_rgba(17,34,80,0.32)] hover:scale-[1.02] active:scale-98 transition-all cursor-pointer"
//                 >
//                   <span>Register Now</span>
//                   <ArrowRight size={14} strokeWidth={2.4} />
//                 </button>
//                 {closingDate ? (
//                   <p className="text-[10.5px] text-[#3C507D] text-center block font-medium pt-1">
//                     Registration closes on: <span className="text-[#3C507D] font-bold">{closingDate}</span>
//                   </p>
//                 ) : null}
//               </div>

//             </div>

//             {/* Event Resources if present */}
//             {resources.length > 0 && (
//               <div className="bg-[#F5F0E9]/95 backdrop-blur-xl rounded-[2rem] border border-[#D9CBC2] p-6 sm:p-7 mt-6 space-y-4 shadow-[0_10px_35px_rgba(17,34,80,0.06)]">
//                 <div className="flex items-center justify-between">
//                   <SectionTag text="DOWNLOADS" />
//                   <h3 style={SERIF} className="text-lg font-normal text-[#112250]">
//                     Event Resources
//                   </h3>
//                 </div>
//                 <div className="space-y-2.5">
//                   {resources.map((doc, idx) => (
//                     <a
//                       key={idx}
//                       href={doc.link && doc.link !== '#' ? doc.link : undefined}
//                       target={doc.link && doc.link !== '#' ? '_blank' : undefined}
//                       rel="noopener noreferrer"
//                       className="flex items-center justify-between p-3.5 rounded-2xl bg-[#3C507D]/5 border border-[#D9CBC2] hover:border-[#3C507D]/50 transition-all group cursor-pointer"
//                     >
//                       <div className="flex items-center gap-3 min-w-0">
//                         <div className="w-9 h-9 rounded-xl bg-[#F5F0E9] flex items-center justify-center text-[#3C507D] shadow-xs shrink-0">
//                           <Download size={16} />
//                         </div>
//                         <div className="min-w-0">
//                           <h4 className="text-[12.5px] font-bold text-[#112250] truncate">{doc.title}</h4>
//                           <p className="text-[10.5px] text-[#3C507D]">{doc.type}</p>
//                         </div>
//                       </div>
//                       <ChevronRight size={15} className="text-[#3C507D]/80 group-hover:translate-x-0.5 group-hover:text-[#3C507D] transition-all shrink-0" />
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             )}

//           </div>

//         </div>
//       </div>

//       {/* ============================================================ */}
//       {/* 3. REGISTRATION MODAL                                       */}
//       {/* ============================================================ */}
//       {isRegisterModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in duration-200">
//           <div
//             className="absolute inset-0 bg-[#112250]/75 backdrop-blur-sm"
//             onClick={() => !isSubmitting && !isSuccess && setIsRegisterModalOpen(false)}
//           />
//           <div className="relative bg-[#F5F0E9] w-full max-w-md rounded-[2.2rem] shadow-2xl overflow-hidden border border-[#D9CBC2] animate-in zoom-in-95 duration-200 select-none">
//             {/* Header */}
//             <div className="flex items-center justify-between p-6 pb-4 border-b border-[#D9CBC2]/60">
//               <div>
//                 <h3 style={SERIF} className="text-xl font-normal text-[#112250]">Register for Event</h3>
//                 <p className="text-[11px] text-[#3C507D] mt-0.5 line-clamp-1">{event.title}</p>
//               </div>
//               {!isSubmitting && !isSuccess && (
//                 <button
//                   onClick={() => setIsRegisterModalOpen(false)}
//                   className="w-9 h-9 rounded-full bg-[#D9CBC2]/45 text-[#3C507D] hover:text-[#112250] flex items-center justify-center transition-colors cursor-pointer"
//                 >
//                   <X size={18} />
//                 </button>
//               )}
//             </div>

//             {/* Body */}
//             <div className="p-6">
//               {isSuccess ? (
//                 <div className="text-center py-8 space-y-4">
//                   <div className="w-16 h-16 bg-[#3C507D]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-[#3C507D]">
//                     <CheckCircle2 size={36} />
//                   </div>
//                   <h4 style={SERIF} className="text-2xl font-normal text-[#112250]">Registered Successfully!</h4>
//                   <p className="text-xs text-[#3C507D] leading-relaxed max-w-xs mx-auto">
//                     Thank you for registering. You will receive cohort updates and camp details via phone/email.
//                   </p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleRegisterSubmit} className="space-y-4">
//                   {regError && (
//                     <div className="p-3 bg-[#D9CBC2]/45 border border-[#3C507D] rounded-xl text-[#112250] text-xs font-semibold flex items-center gap-2">
//                       <AlertCircle size={15} className="shrink-0" />
//                       <span>{regError}</span>
//                     </div>
//                   )}

//                   <div>
//                     <label className="block text-xs font-bold text-[#112250] mb-1.5 uppercase tracking-wide">
//                       Full Name
//                     </label>
//                     <input
//                       required
//                       type="text"
//                       placeholder="e.g. Rahul Sharma"
//                       value={registrationForm.name}
//                       onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
//                       className="w-full px-4 py-3 rounded-xl bg-[#D9CBC2]/25 border border-[#D9CBC2] text-sm text-[#112250] outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all"
//                     />
//                   </div>

//                   <div className="grid grid-cols-2 gap-4">
//                     <div>
//                       <label className="block text-xs font-bold text-[#112250] mb-1.5 uppercase tracking-wide">
//                         Phone Number
//                       </label>
//                       <input
//                         required
//                         type="tel"
//                         placeholder="+91 9876543210"
//                         value={registrationForm.phone}
//                         onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
//                         className="w-full px-4 py-3 rounded-xl bg-[#D9CBC2]/25 border border-[#D9CBC2] text-sm text-[#112250] outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all"
//                       />
//                     </div>
//                     <div>
//                       <label className="block text-xs font-bold text-[#112250] mb-1.5 uppercase tracking-wide">
//                         Date of Birth
//                       </label>
//                       <input
//                         required
//                         type="date"
//                         value={registrationForm.dob}
//                         onChange={(e) => setRegistrationForm({ ...registrationForm, dob: e.target.value })}
//                         className="w-full px-4 py-3 rounded-xl bg-[#D9CBC2]/25 border border-[#D9CBC2] text-sm text-[#112250] outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all"
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="block text-xs font-bold text-[#112250] mb-1.5 uppercase tracking-wide">
//                       School / College Name
//                     </label>
//                     <input
//                       required
//                       type="text"
//                       placeholder="e.g. Govt Model Higher Secondary School"
//                       value={registrationForm.institution}
//                       onChange={(e) => setRegistrationForm({ ...registrationForm, institution: e.target.value })}
//                       className="w-full px-4 py-3 rounded-xl bg-[#D9CBC2]/25 border border-[#D9CBC2] text-sm text-[#112250] outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all"
//                     />
//                   </div>

//                   <div className="pt-2">
//                     <button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="w-full py-3.5 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-[0_12px_28px_rgba(17,34,80,0.32)] hover:scale-[1.02] active:scale-98 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
//                     >
//                       {isSubmitting ? (
//                         <><Loader2 size={16} className="animate-spin" /> Processing...</>
//                       ) : (
//                         <><CheckCircle2 size={16} /> Complete Registration</>
//                       )}
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//     </div>
//   );
// }


'use client';
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Users,
  User,
  Building,
  Sparkles,
  Download,
  CheckCircle2,
  Loader2,
  Star,
  X,
  AlertCircle,
  Home,
  BookOpen,
  Lightbulb,
  GraduationCap,
  FlaskConical,
  Network,
  Briefcase,
  Monitor,
  Microscope,
  Mic,
  Projector,
  Lock
} from 'lucide-react';
import { getFromCache, setInCache } from '../../../lib/clientCache';
import { getEventRegistrationStatus, parseEventEndDate } from '../../../lib/eventUtils';
import LoadingSpinner from '../../../components/LoadingSpinner';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Brand tokens (ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9) */
const TW_BEVEL =
  '[clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,28px_100%,0_calc(100%-28px))] sm:[clip-path:polygon(0_0,calc(100%-44px)_0,100%_44px,100%_100%,44px_100%,0_calc(100%-44px))]';
const TW_GRAIN =
  'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const TW_SHINE =
  "relative overflow-hidden after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:bg-[linear-gradient(110deg,transparent_32%,rgba(255,255,255,.5)_50%,transparent_68%)] after:-translate-x-[130%] hover:after:translate-x-[130%] after:transition-transform after:duration-[900ms] after:ease-linear motion-reduce:after:hidden";
const TW_SPOT =
  "relative after:content-[''] after:absolute after:inset-0 after:pointer-events-none after:rounded-[inherit] after:bg-[radial-gradient(320px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.34),transparent_62%)] after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-300";
const TW_TICKET_NOTCH =
  "relative before:content-[''] before:absolute before:-top-3 before:-left-3 before:w-6 before:h-6 before:rounded-full before:bg-[#ECE4D9] after:content-[''] after:absolute after:-top-3 after:-right-3 after:w-6 after:h-6 after:rounded-full after:bg-[#ECE4D9]";
const TW_FOCUS_ROOT =
  '[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#E0C58F] [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-[#E0C58F] [&_button:focus-visible]:outline-offset-[3px] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-[#E0C58F] [&_input:focus-visible]:outline-offset-[3px]';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const monthIndex = (monthStr) => {
  const idx = MONTHS.indexOf(String(monthStr).toUpperCase().trim().slice(0, 3));
  if (idx !== -1) return idx;
  const n = parseInt(monthStr, 10);
  if (!isNaN(n) && n >= 1 && n <= 12) return n - 1;
  return -1;
};

const formatDateDDMMYYYY = (day, monthStr, year) => {
  if (!day && !monthStr && !year) return '';
  const mIdx = monthIndex(monthStr);
  const mm = String((mIdx === -1 ? 0 : mIdx) + 1).padStart(2, '0');
  const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
  const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
  return `${dd}/${mm}/${yyyy}`;
};

const parseEventDate = (day, monthStr, year) => {
  const mIdx = monthIndex(monthStr);
  const rawDay = String(day || '').trim();
  const dayMatches = rawDay.match(/\b(0?[1-9]|[12]\d|3[01])\b/g);
  const d = dayMatches && dayMatches.length > 0 ? parseInt(dayMatches[0], 10) : NaN;
  const yMatch = String(year || '').match(/\b(20\d\d)\b/);
  const y = yMatch ? parseInt(yMatch[1], 10) : parseInt(String(year).replace(/[^\d]/g, ''), 10);
  if (mIdx === -1 || isNaN(d) || isNaN(y) || y < 1900) return null;
  return new Date(y, mIdx, d);
};

/* ---------- animation helpers (same family as the About page) ---------- */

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

/* Counts up once when scrolled into view */
function CountUp({ value, className = '', style }) {
  const [ref, shown] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!shown) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setN(value); return; }
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / 1300);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown, value]);
  return <span ref={ref} className={className} style={style}>{n}</span>;
}

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

/* Section heading: serif title with a rule that draws itself */
function SectionTitle({ eyebrow, parts, sub }) {
  const [ref, shown] = useInView(0.5);
  return (
    <div className="mb-9 sm:mb-12">
      <Eyebrow>{eyebrow}</Eyebrow>
      <RevealText
        as="h2"
        className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#112250] leading-[1.02] tracking-tight"
        parts={parts}
      />
      <span
        ref={ref}
        aria-hidden="true"
        className="mt-6 block h-px bg-[#112250]/20 origin-left"
        style={{ transform: shown ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 1.3s cubic-bezier(.65,0,.35,1)' }}
      />
      {sub && <p className="mt-4 text-sm text-[#3C507D]">{sub}</p>}
    </div>
  );
}

export default function EventDetailPage({ params }) {
  const eventSlug = String(params?.slug || params?.id || '1');

  const [event, setEvent] = useState(() => {
    const specific = getFromCache(`clese_event_${eventSlug}_cache`);
    if (specific && (specific.title || specific.id)) return specific;
    const all = getFromCache('clese_events_cache');
    if (Array.isArray(all)) {
      const match = all.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
      if (match) return match;
    }
    return null;
  });

  const [loading, setLoading] = useState(() => {
    const specific = getFromCache(`clese_event_${eventSlug}_cache`);
    if (specific && (specific.title || specific.id)) return false;
    const all = getFromCache('clese_events_cache');
    if (Array.isArray(all) && all.some(e => String(e.slug) === eventSlug || String(e.id) === eventSlug)) return false;
    return true;
  });

  const [error, setError] = useState(null);

  // Registration modal state
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [registrationForm, setRegistrationForm] = useState({ name: '', phone: '', dob: '', institution: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [regError, setRegError] = useState('');

  // Countdown (client-only to avoid hydration mismatch)
  const [countdown, setCountdown] = useState('');
  const [daysLeft, setDaysLeft] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const regLockRef = useRef(false);

  useEffect(() => { setMounted(true); }, []);

  // Reading progress bar
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = document.documentElement;
        const max = h.scrollHeight - h.clientHeight;
        setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) setIsRegisterModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSubmitting]);

  // Lock page scroll while the modal is open
  useEffect(() => {
    if (!isRegisterModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [isRegisterModalOpen]);

  useEffect(() => {
    if (!event) return;
    const startD = parseEventDate(event.dateDay, event.dateMonth, event.dateYear);
    const endD = parseEventEndDate(event) || startD;
    if (!startD || !endD) { setCountdown(''); setDaysLeft(null); return; }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diffStart = Math.round((startD.getTime() - today.getTime()) / 86400000);
    const diffEnd = Math.round((endD.getTime() - today.getTime()) / 86400000);
    setDaysLeft(diffStart);
    if (diffStart > 1) setCountdown(`${diffStart} days to go`);
    else if (diffStart === 1) setCountdown('Tomorrow');
    else if (diffEnd >= 0) setCountdown(diffStart === diffEnd ? 'Happening today' : 'Happening now');
    else setCountdown('Event has ended');
  }, [event]);

  const registrationStatus = mounted && event
    ? getEventRegistrationStatus(event)
    : { closed: false, reason: null, label: '' };
  const isRegistrationClosed = Boolean(registrationStatus.closed);
  const isEventEnded = registrationStatus.reason === 'ended';

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (regLockRef.current || isSubmitting) return;
    if (isRegistrationClosed) {
      setRegError(
        isEventEnded
          ? 'Registration is closed because this event has ended.'
          : 'Registration closing date has passed.'
      );
      return;
    }

    const cleanName = registrationForm.name.trim();
    const cleanPhone = registrationForm.phone.trim();
    const cleanDob = registrationForm.dob.trim();
    const cleanInst = registrationForm.institution.trim();

    if (!cleanName || !cleanPhone || !cleanDob || !cleanInst) {
      setRegError('Please fill in all required fields.');
      return;
    }

    regLockRef.current = true;
    setIsSubmitting(true);
    setRegError('');
    try {
      const targetSlug = event?.slug || eventSlug;
      const res = await fetch(`/api/events/${encodeURIComponent(targetSlug)}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: cleanName, phone: cleanPhone, dob: cleanDob, institution: cleanInst })
      });
      if (res.ok) {
        setIsSuccess(true);
        try { localStorage.removeItem('clese_events_cache'); } catch { }
        try { sessionStorage.removeItem('clese_events_cache'); } catch { }
        setTimeout(() => {
          setIsRegisterModalOpen(false);
          setIsSuccess(false);
          setRegistrationForm({ name: '', phone: '', dob: '', institution: '' });
          regLockRef.current = false;
        }, 2500);
      } else {
        const errData = await res.json().catch(() => ({}));
        setRegError(errData.error || 'Registration failed. Please try again.');
        regLockRef.current = false;
      }
    } catch (err) {
      console.error('Error registering:', err);
      setRegError('Network error. Please try again.');
      regLockRef.current = false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddToCalendar = () => {
    try {
      const mIdx = monthIndex(event?.dateMonth);
      const mm = mIdx !== -1 ? String(mIdx + 1).padStart(2, '0') : '01';
      const dNum = parseInt(String(event?.dateDay).replace(/[^\d]/g, ''), 10);
      const dd = isNaN(dNum) ? '01' : String(dNum).padStart(2, '0');
      const yNum = parseInt(String(event?.dateYear).replace(/[^\d]/g, ''), 10);
      const yyyy = isNaN(yNum) ? '2025' : String(yNum);
      const dateStr = `${yyyy}${mm}${dd}`;

      const url = new URL('https://calendar.google.com/calendar/render');
      url.searchParams.append('action', 'TEMPLATE');
      url.searchParams.append('text', event?.title || 'Event');
      url.searchParams.append('details', event?.subtitle || '');
      url.searchParams.append('location', event?.details?.venue !== 'TBA' ? (event?.details?.venue || '') : '');
      url.searchParams.append('dates', `${dateStr}/${dateStr}`);

      window.open(url.toString(), '_blank');
    } catch (err) {
      console.error('Error generating calendar link:', err);
    }
  };

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;
    let hasCached = Boolean(event && (event.title || event.id));

    const specific = getFromCache(`clese_event_${eventSlug}_cache`);
    if (specific && (specific.title || specific.id)) {
      hasCached = true;
      setEvent(specific);
      setLoading(false);
    } else {
      const allEvents = getFromCache('clese_events_cache');
      if (Array.isArray(allEvents)) {
        const match = allEvents.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
        if (match) {
          hasCached = true;
          setEvent(match);
          setLoading(false);
        }
      }
    }

    async function fetchEventData() {
      try {
        if (!hasCached) setLoading(true);
        const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}`);
        if (res.ok) {
          const data = await res.json();
          if (data && isMounted) {
            setEvent(data);
            setInCache(`clese_event_${eventSlug}_cache`, data);
            setError(null);
          }
        } else if (isMounted && !hasCached) {
          setError('Event not found');
        }
      } catch (err) {
        console.warn('Event detail background fetch notice:', err?.message || err);
        if (isMounted && !hasCached) setError('Error connecting to database');
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    fetchEventData();
    return () => { isMounted = false; };
  }, [eventSlug]);

  const renderIcon = (iconName, size = 20, className = '') => {
    const IconComponent = {
      Star, User, Users, MapPin, Clock, Calendar, Building, Mic, Projector,
      FlaskConical, Network, GraduationCap, Briefcase, Monitor, Microscope, Sparkles, BookOpen, Lightbulb
    }[iconName] || Star;
    return <IconComponent size={size} strokeWidth={1.6} className={className} />;
  };

  if (loading) {
    return (
      <div className="font-sans min-h-screen bg-[#F5F0E9] flex items-center justify-center px-6">
        <LoadingSpinner message="Loading Event Details..." />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="font-sans min-h-screen bg-[#112250] text-[#F5F0E9] flex items-center justify-center p-6 relative overflow-hidden">
        <div className={`${TW_GRAIN} absolute inset-0 pointer-events-none`} />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
        <div className="relative text-center space-y-5 max-w-md animate-ep-pop motion-reduce:animate-none">
          <div className="w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center mx-auto">
            <AlertCircle size={26} />
          </div>
          <h2 className="font-serif text-5xl font-medium">Event not found</h2>
          <p className="text-sm text-[#D9CBC2]">The event you are looking for does not exist or has been relocated.</p>
          <Link
            href="/events"
            className={`${TW_SHINE} inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors`}
          >
            <ArrowRight size={15} className="rotate-180" />
            <span>Return to events</span>
          </Link>
        </div>
      </div>
    );
  }

  const details = event.details || {};
  const time = details.time || '';
  const venue = details.venue || '';
  const mode = details.mode || '';
  const closingDate = details.closingDate || '';
  const organizedBy = details.organizedBy || '';
  const chiefGuest = details.chiefGuest || '';
  const inauguration = details.inauguration || '';
  const aboutText = (details.aboutText || '').trim();
  const hasAbout = Boolean(aboutText);
  const resources = Array.isArray(details.resources) && details.resources.length > 0 ? details.resources : [];

  const aboutParas = aboutText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const aboutLead = aboutParas[0] || '';
  const aboutRest = aboutParas.slice(1);

  let mainTitle = event.title || '';
  let highlightTitle = '';
  if (event.title?.includes('Across Kerala')) {
    mainTitle = event.title.replace('Across Kerala', '').trim();
    highlightTitle = 'Across Kerala';
  } else if (event.title?.includes(' - ')) {
    const parts = event.title.split(' - ');
    mainTitle = parts[0];
    highlightTitle = parts.slice(1).join(' - ');
  }

  const highlightsData = Array.isArray(details.highlights)
    ? details.highlights.filter(h => h && h.title && h.title.trim())
    : [];
  const hasHighlights = highlightsData.length > 0;

  const speakersData = Array.isArray(details.speakers)
    ? details.speakers.filter(s => s && (
      (s.name && s.name.trim()) ||
      (s.role && s.role.trim()) ||
      (s.organization && s.organization.trim()) ||
      (s.bio && s.bio.trim())
    ))
    : [];
  const hasSpeakers = speakersData.length > 0;

  const fullDate = event.dateDay && event.dateMonth
    ? formatDateDDMMYYYY(event.dateDay, event.dateMonth, event.dateYear)
    : '';

  const locationText = venue || event.location || '';
  const durationText = event.duration && event.duration !== time ? event.duration : '';

  const factItems = [
    { icon: Sparkles, label: 'Category', value: event.category || event.filterType },
    { icon: Calendar, label: 'Dates', value: fullDate },
    { icon: Clock, label: 'Time', value: time },
    { icon: Clock, label: 'Duration', value: durationText },
    { icon: MapPin, label: 'Venue', value: locationText },
    { icon: Users, label: 'Mode', value: mode },
    { icon: Building, label: 'Organized by', value: organizedBy },
    { icon: User, label: 'Chief guest', value: chiefGuest },
    { icon: Sparkles, label: 'Inauguration', value: inauguration },
    { icon: Calendar, label: 'Registration closes', value: closingDate }
  ].filter(item => Boolean(item.value && String(item.value).trim()));

  const inputCls =
    'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/80 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

  const openRegister = () => {
    if (isRegistrationClosed) return;
    setRegError('');
    setIsSuccess(false);
    regLockRef.current = false;
    setIsRegisterModalOpen(true);
  };

  const showDaysCount = daysLeft !== null && daysLeft > 1;

  return (
    <div className={`${TW_FOCUS_ROOT} font-sans min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 pb-24 lg:pb-0`}>

      {/* Reading progress */}
      <div className="fixed top-0 inset-x-0 h-[3px] z-[60] pointer-events-none" aria-hidden="true">
        <div className="h-full bg-[#E0C58F] origin-left" style={{ transform: `scaleX(${progress})` }} />
      </div>

      {/* ===================== HERO (VIEWPORT-FIT) ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] pt-24 sm:pt-28 pb-10 sm:pb-12 lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-center border-b-4 border-[#E0C58F] overflow-hidden">
        <div className={`${TW_GRAIN} absolute inset-0 pointer-events-none`} />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-48 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
        <div className="animate-ep-drift motion-reduce:animate-none absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

          <nav aria-label="Breadcrumb" className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center gap-2 text-xs text-[#D9CBC2] mb-5 sm:mb-7">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#E0C58F] transition-colors">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <span className="opacity-40">/</span>
            <Link href="/events" className="hover:text-[#E0C58F] transition-colors">Events</Link>
            <span className="opacity-40">/</span>
            <span className="text-[#F5F0E9] line-clamp-1 max-w-[220px] sm:max-w-md">{event.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* Left */}
            <div className="lg:col-span-6">
              <div className="animate-ep-rise motion-reduce:animate-none flex flex-wrap items-center gap-2.5 mb-4 sm:mb-5" style={{ animationDelay: '.1s' }}>
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F] text-[#112250] text-xs sm:text-sm font-semibold">
                  {event.category || event.filterType || 'Event'}
                </span>
                {countdown && (
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E0C58F]/45 bg-[#F5F0E9]/[0.04] text-[#E0C58F] text-xs sm:text-sm">
                    <span className="relative flex w-2 h-2">
                      <span className="animate-ep-ping motion-reduce:animate-none absolute inset-0 rounded-full bg-[#E0C58F]" />
                      <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
                    </span>
                    {countdown}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-[clamp(2.3rem,4.6vw,4.35rem)] leading-[1.01] tracking-[-0.025em] font-medium">
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="animate-ep-line motion-reduce:animate-none block" style={{ animationDelay: '.2s' }}>{mainTitle}</span>
                </span>
                {highlightTitle && (
                  <span className="relative inline-block mt-1">
                    <span className="block overflow-hidden pb-[0.16em] pr-3">
                      <span className="animate-ep-line motion-reduce:animate-none block italic font-normal" style={{ animationDelay: '.38s' }}>
                        <span className="bg-[linear-gradient(100deg,#E0C58F_0%,#E0C58F_38%,#FFF4D6_50%,#E0C58F_62%,#E0C58F_100%)] [background-size:250%_100%] bg-clip-text text-transparent animate-ep-shim motion-reduce:animate-none">{highlightTitle}</span>
                      </span>
                    </span>
                    <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                      <path className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-ep-draw motion-reduce:[stroke-dashoffset:0] motion-reduce:animate-none" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </span>
                )}
              </h1>

              {event.subtitle && (
                <p className="animate-ep-rise motion-reduce:animate-none mt-4 sm:mt-5 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl line-clamp-3" style={{ animationDelay: '.6s' }}>
                  {event.subtitle}
                </p>
              )}

              {(fullDate || locationText) && (
                <div className="animate-ep-rise motion-reduce:animate-none mt-4 sm:mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#D9CBC2]/90" style={{ animationDelay: '.68s' }}>
                  {fullDate && (
                    <span className="inline-flex items-center gap-2">
                      <Calendar size={14} className="text-[#E0C58F] shrink-0" />
                      <span>{fullDate}</span>
                    </span>
                  )}
                  {locationText && (
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <MapPin size={14} className="text-[#E0C58F] shrink-0" />
                      <span className="truncate max-w-[280px] sm:max-w-xs">{locationText}</span>
                    </span>
                  )}
                </div>
              )}

              <div className="animate-ep-rise motion-reduce:animate-none mt-6 sm:mt-7 flex flex-wrap items-center gap-3" style={{ animationDelay: '.75s' }}>
                {isRegistrationClosed ? (
                  <button
                    type="button"
                    disabled
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F5F0E9]/15 border border-[#F5F0E9]/25 text-[#D9CBC2] text-sm font-semibold cursor-not-allowed"
                  >
                    <Lock size={15} className="text-[#E0C58F]" />
                    <span>{isEventEnded ? 'Event ended · Registration closed' : 'Registration closed'}</span>
                  </button>
                ) : (
                  <button
                    onClick={openRegister}
                    className={`${TW_SHINE} group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors cursor-pointer`}
                  >
                    <span>Register now</span>
                    <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                )}
                {!isEventEnded && (
                  <button
                    onClick={handleAddToCalendar}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Calendar size={15} />
                    <span>Add to calendar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right: Beveled Architectural Poster Frame + Docked Date Plaque */}
            <div className="lg:col-span-6 animate-ep-arch motion-reduce:animate-none relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[490px]">
                <div className={`${TW_BEVEL} absolute inset-0 translate-x-3 translate-y-3 bg-[#E0C58F]/30 pointer-events-none`} />
                <div className={`${TW_BEVEL} absolute -inset-[1px] translate-x-1.5 translate-y-1.5 bg-[#E0C58F]/60 pointer-events-none`} />

                <div className={`${TW_BEVEL} relative aspect-[16/11] overflow-hidden bg-[#1A2D63] shadow-[0_28px_70px_rgba(0,0,0,0.45)] group`}>
                  <img
                    src={event.imageUrl || '/events/conference.jpg'}
                    alt={event.title || 'Event poster'}
                    onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-[#112250]/15 to-transparent pointer-events-none" />
                  {hasHighlights && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-5 px-3.5 py-1.5 rounded-full bg-[#112250]/85 backdrop-blur-md border border-[#E0C58F]/40 text-[11px] font-medium text-[#E0C58F]">
                      <Sparkles size={11} />
                      <span>{highlightsData.length} highlights{hasSpeakers ? ` · ${speakersData.length} speakers` : ''}</span>
                    </span>
                  )}
                </div>

                {/* Quick Register Trigger */}
                {isRegistrationClosed ? (
                  <div
                    aria-label="Registration closed"
                    className="absolute -top-4 -left-3 sm:-left-5 z-20 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#ECE4D9] text-[#112250] border-4 border-[#112250] shadow-[0_14px_34px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center"
                  >
                    <Lock size={16} />
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">Closed</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={openRegister}
                    aria-label="Register now"
                    className="group/btn absolute -top-4 -left-3 sm:-left-5 z-20 w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#E0C58F] text-[#112250] border-4 border-[#112250] shadow-[0_14px_34px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center hover:bg-[#F5F0E9] transition-all cursor-pointer"
                  >
                    <ArrowUpRight size={20} className="transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    <span className="text-[9px] font-bold uppercase tracking-wider mt-0.5">Join</span>
                  </button>
                )}

                {/* Docked Date Plaque */}
                <div className="relative z-20 -mt-9 sm:-mt-11 ml-4 sm:ml-6 inline-flex items-center gap-4 bg-[#F5F0E9] text-[#112250] rounded-2xl px-5 py-3.5 shadow-[0_20px_44px_rgba(0,0,0,0.35)] border-l-4 border-[#E0C58F]">
                  <div>
                    <span className="font-serif block text-4xl sm:text-5xl font-semibold leading-none text-[#112250]">
                      {event.dateDay || '01'}
                    </span>
                  </div>
                  <div className="border-l border-[#D9CBC2] pl-4">
                    <span className="block text-xs font-bold tracking-[0.18em] uppercase text-[#3C507D]">
                      {event.dateMonth || 'MAR'} {event.dateYear || ''}
                    </span>
                    <span className="block text-xs text-[#112250]/80 font-medium mt-0.5">
                      {mode || event.category || 'Programme'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BODY ===================== */}
      <section className="relative bg-[#ECE4D9] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

          {/* Event Details Box Strip */}
          {factItems.length > 0 && (
            <div className="mb-16 sm:mb-20 pb-12 sm:pb-14 border-b border-[#112250]/15">
              <Reveal>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
                  <div>
                    <Eyebrow>All event details</Eyebrow>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#112250]">Event at a glance</h2>
                  </div>
                </div>
              </Reveal>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {factItems.map((item, idx) => (
                  <Reveal key={idx} delay={idx * 60}>
                    <div
                      onMouseMove={spot}
                      className={`${TW_SPOT} group h-full flex gap-3.5 items-start min-w-0 rounded-2xl border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-1 bg-[#F5F0E9] p-4 shadow-[0_8px_24px_rgba(17,34,80,0.04)] transition-all duration-300`}
                    >
                      <span className="w-10 h-10 rounded-full bg-[#ECE4D9] text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F] group-hover:-rotate-6 flex items-center justify-center shrink-0 transition-all duration-300">
                        <item.icon size={17} strokeWidth={1.7} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#3C507D]">{item.label}</p>
                        <p className="text-sm font-medium text-[#112250] leading-snug mt-1 break-words">{item.value}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">

            {/* Main column */}
            <div className="lg:col-span-8 space-y-20 sm:space-y-28 min-w-0">

              {hasAbout && (
                <div>
                  <SectionTitle
                    eyebrow="Overview"
                    parts={[{ t: 'About the ' }, { t: 'event.', c: 'italic font-normal text-[#3C507D]' }]}
                  />
                  <Reveal>
                    <p className="font-serif text-2xl sm:text-[2rem] leading-[1.35] text-[#112250] whitespace-pre-line">
                      {aboutLead}
                    </p>
                  </Reveal>
                  {aboutRest.length > 0 && (
                    <div className="mt-8 space-y-5 max-w-[68ch] text-[#3C507D] text-base leading-[1.85]">
                      {aboutRest.map((p, i) => (
                        <Reveal key={i} delay={i * 90}>
                          <p className="whitespace-pre-line">{p}</p>
                        </Reveal>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {hasHighlights && (
                <div>
                  <SectionTitle
                    eyebrow="What to expect"
                    parts={[{ t: 'Event ' }, { t: 'highlights.', c: 'italic font-normal text-[#3C507D]' }]}
                    sub={`${highlightsData.length} things you can look forward to`}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
                    {highlightsData.map((item, idx) => (
                      <Reveal key={idx} delay={(idx % 2) * 120} className="h-full">
                        <div
                          onMouseMove={spot}
                          className={`${TW_SPOT} group relative h-full overflow-hidden rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250] p-6 sm:p-7 min-h-[200px] flex flex-col justify-between gap-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(17,34,80,0.18)]`}
                        >
                          <span className="absolute inset-x-0 bottom-0 h-0 group-hover:h-full bg-[#112250] transition-[height] duration-500 ease-out motion-reduce:transition-none" />
                          <span className="relative w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-500 group-hover:-rotate-[10deg] group-hover:scale-110">
                            {renderIcon(item.icon, 24)}
                          </span>
                          <div className="relative">
                            <h3 className="font-serif text-2xl sm:text-[1.8rem] font-medium leading-[1.08] text-[#112250] group-hover:text-[#F5F0E9] transition-colors duration-500">
                              {item.title}
                            </h3>
                            {item.desc && (
                              <p className="text-sm text-[#3C507D] group-hover:text-[#D9CBC2] mt-2 leading-relaxed transition-colors duration-500">
                                {item.desc}
                              </p>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              {hasSpeakers && (
                <div>
                  <SectionTitle
                    eyebrow="Distinguished voices"
                    parts={[{ t: 'Key ' }, { t: 'speakers.', c: 'italic font-normal text-[#3C507D]' }]}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                    {speakersData.map((spk, idx) => (
                      <Reveal as="article" key={idx} delay={(idx % 3) * 120} className="group h-full">
                        <div className="h-full rounded-[1.75rem] bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250] p-4 sm:p-5 flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_42px_rgba(17,34,80,0.12)]">
                          <div className="relative">
                            <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[#E0C58F] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            <div className="relative aspect-[4/4] sm:aspect-[4/5] overflow-hidden rounded-2xl bg-[#D9CBC2]">
                              <img
                                src={spk.imageUrl || '/events/e1.png'}
                                referrerPolicy="no-referrer"
                                alt={spk.name || 'Speaker'}
                                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                                onError={(e) => {
                                  e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80';
                                }}
                              />
                            </div>
                          </div>

                          <div className="mt-4 flex-1 flex flex-col">
                            <h3 className="font-serif text-2xl font-medium text-[#112250] leading-tight">
                              {spk.name || 'Speaker'}
                            </h3>
                            {spk.role && (
                              <span className="mt-2 inline-block self-start px-3 py-1 rounded-full bg-[#ECE4D9] text-[#112250] text-[11px] font-semibold tracking-wide whitespace-pre-line">
                                {spk.role}
                              </span>
                            )}
                            {spk.organization && (
                              <p className="text-xs font-medium text-[#3C507D] mt-2 leading-snug">
                                {spk.organization}
                              </p>
                            )}
                            {spk.bio && (
                              <p className="text-xs text-[#3C507D]/90 leading-relaxed mt-2.5 pt-2.5 border-t border-[#D9CBC2]/70 whitespace-pre-line">
                                {spk.bio}
                              </p>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              )}

              {!hasAbout && !hasHighlights && !hasSpeakers && (
                <div>
                  <SectionTitle
                    eyebrow="Details"
                    parts={[{ t: 'Programme ' }, { t: 'overview.', c: 'italic font-normal text-[#3C507D]' }]}
                  />
                  <Reveal>
                    <p className="font-serif text-2xl leading-snug text-[#112250] max-w-xl">
                      {event.subtitle || 'Full session schedule and programme details will be shared with registered participants.'}
                    </p>
                  </Reveal>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              <Reveal variant="right">
                <div className="rounded-[2rem] bg-[#E0C58F] text-[#112250] overflow-hidden shadow-[0_24px_50px_rgba(17,34,80,0.18)]">
                  <div className="p-7 sm:p-8">
                    <h3 className="font-serif text-4xl font-medium leading-none">
                      {isRegistrationClosed ? 'Registration closed' : 'Register for event'}
                    </h3>

                    {fullDate && (
                      <div className="mt-6 flex items-end gap-3">
                        <span className="font-serif text-6xl font-medium leading-[0.8]">{event.dateDay}</span>
                        <span className="text-sm font-semibold pb-0.5">
                          {event.dateMonth} {event.dateYear}
                          {time && <span className="block font-normal text-[#112250]/75 mt-0.5">{time}</span>}
                        </span>
                      </div>
                    )}

                    {(countdown || isRegistrationClosed) && (
                      <div className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#112250] text-[#F5F0E9] pl-2 pr-4 py-1.5">
                        {isRegistrationClosed ? (
                          <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                            <Lock size={15} />
                          </span>
                        ) : showDaysCount ? (
                          <span className="min-w-9 h-9 px-2 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                            <CountUp value={daysLeft} className="font-serif text-xl font-semibold leading-none" />
                          </span>
                        ) : (
                          <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                            <Clock size={16} />
                          </span>
                        )}
                        <span className="text-sm font-medium">
                          {isRegistrationClosed
                            ? (isEventEnded ? 'Event has ended' : 'Registration closed')
                            : (showDaysCount ? 'days to go' : countdown)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className={`${TW_TICKET_NOTCH} border-t-2 border-dashed border-[#112250]/30`} />

                  <div className="p-7 sm:p-8 pt-6 space-y-3">
                    {isRegistrationClosed ? (
                      <>
                        <button
                          type="button"
                          disabled
                          className="w-full py-3.5 px-6 rounded-full bg-[#112250]/75 text-[#F5F0E9]/90 text-sm font-medium flex items-center justify-center gap-2 cursor-not-allowed"
                        >
                          <Lock size={15} />
                          <span>Registration closed</span>
                        </button>
                        <p className="text-xs text-center text-[#112250]/85 pt-1 leading-relaxed">
                          {isEventEnded
                            ? 'This event has ended and registrations are closed.'
                            : `Registration closed on ${closingDate || 'schedule'}.`}
                        </p>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={openRegister}
                          className={`${TW_SHINE} group w-full py-3.5 px-6 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer`}
                        >
                          <span>Register now</span>
                          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                        </button>
                        <button
                          onClick={handleAddToCalendar}
                          className="w-full py-3 px-6 rounded-full border border-[#112250]/35 hover:bg-[#112250] hover:text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                          <Calendar size={15} />
                          <span>Add to calendar</span>
                        </button>
                        {closingDate && (
                          <p className="text-xs text-center text-[#112250]/80 pt-1">
                            Registration closes on <span className="font-semibold">{closingDate}</span>
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </Reveal>

              {factItems.length > 0 && (
                <Reveal variant="right" delay={100}>
                  <div className="rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-7">
                    <h3 className="font-serif text-3xl font-medium text-[#112250]">Event details</h3>
                    <dl className="mt-4 divide-y divide-[#D9CBC2]/80">
                      {factItems.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-3 py-3 first:pt-1 last:pb-1">
                          <span className="w-8 h-8 rounded-full bg-[#ECE4D9] text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                            <item.icon size={15} strokeWidth={1.8} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#3C507D]">{item.label}</dt>
                            <dd className="text-sm font-medium text-[#112250] leading-snug mt-0.5 break-words">{item.value}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Reveal>
              )}

              {resources.length > 0 && (
                <Reveal variant="right" delay={150}>
                  <div className="rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-7">
                    <h3 className="font-serif text-3xl font-medium">Event resources</h3>
                    <ul className="mt-4 divide-y divide-[#D9CBC2]">
                      {resources.map((doc, idx) => (
                        <li key={idx}>
                          <a
                            href={doc.link && doc.link !== '#' ? doc.link : undefined}
                            target={doc.link && doc.link !== '#' ? '_blank' : undefined}
                            rel="noopener noreferrer"
                            className="group flex items-center justify-between gap-3 py-3.5"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250] group-hover:-rotate-6 flex items-center justify-center shrink-0 transition-all duration-300">
                                <Download size={15} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold truncate group-hover:underline underline-offset-4">{doc.title}</span>
                                <span className="block text-xs text-[#3C507D]">{doc.type}</span>
                              </span>
                            </span>
                            <ArrowUpRight size={16} className="shrink-0 text-[#3C507D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* ===================== CLOSING CTA ===================== */}
      <section className="py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-14 lg:p-16">
              <div className={`${TW_GRAIN} absolute inset-0 pointer-events-none`} />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7">
                  <Eyebrow light>Keep exploring</Eyebrow>
                  <RevealText
                    as="h2"
                    className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight"
                    parts={[{ t: 'There is more ' }, { t: 'to discover.', c: 'italic font-normal text-[#E0C58F]' }]}
                  />
                </div>
                <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                  {isRegistrationClosed ? (
                    <button
                      type="button"
                      disabled
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F5F0E9]/15 border border-[#F5F0E9]/25 text-[#D9CBC2] text-sm font-semibold cursor-not-allowed"
                    >
                      <Lock size={15} className="text-[#E0C58F]" />
                      <span>Registration closed</span>
                    </button>
                  ) : (
                    <button
                      onClick={openRegister}
                      className={`${TW_SHINE} group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors cursor-pointer`}
                    >
                      <span>Register now</span>
                      <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  )}
                  <Link
                    href="/events"
                    className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-sm font-medium transition-colors"
                  >
                    <span>All upcoming events</span>
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== MOBILE STICKY REGISTER BAR ===================== */}
      {mounted && !isRegisterModalOpen && createPortal(
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-[9990] bg-[#112250]/95 backdrop-blur border-t border-[#E0C58F]/30 px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F5F0E9] truncate">{event.title}</p>
            <p className="text-xs text-[#E0C58F]">
              {isRegistrationClosed ? (isEventEnded ? 'Event has ended' : 'Registration closed') : (countdown || fullDate)}
            </p>
          </div>
          {isRegistrationClosed ? (
            <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F5F0E9]/15 border border-[#F5F0E9]/25 text-[#D9CBC2] text-xs font-semibold">
              <Lock size={13} className="text-[#E0C58F]" />
              <span>Closed</span>
            </span>
          ) : (
            <button
              onClick={openRegister}
              className="shrink-0 px-5 py-2.5 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-semibold cursor-pointer"
            >
              Register
            </button>
          )}
        </div>,
        document.body
      )}

      {/* ===================== REGISTRATION MODAL ===================== */}
      {mounted && isRegisterModalOpen && createPortal(
        <div className={`${TW_FOCUS_ROOT} font-sans fixed inset-0 z-[9999] flex items-center justify-center p-4`} role="dialog" aria-modal="true" aria-label="Register for event">
          <div
            className="fixed inset-0 bg-[#112250]/70 backdrop-blur-sm"
            onClick={() => !isSubmitting && !isSuccess && setIsRegisterModalOpen(false)}
          />
          <div className="animate-ep-sheet motion-reduce:animate-none relative z-10 bg-[#F5F0E9] text-[#112250] w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-[#D9CBC2]">
            <div className="relative bg-[#112250] text-[#F5F0E9] px-7 pt-7 pb-6">
              <div className={`${TW_GRAIN} absolute inset-0 pointer-events-none`} />
              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="font-serif text-4xl font-medium leading-none">Register for event</h3>
                  <p className="text-sm text-[#E0C58F] mt-2 line-clamp-1">{event.title}</p>
                </div>
                {!isSubmitting && !isSuccess && (
                  <button
                    onClick={() => setIsRegisterModalOpen(false)}
                    aria-label="Close registration"
                    className="w-9 h-9 rounded-full border border-[#F5F0E9]/30 hover:bg-[#F5F0E9]/10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>

            <div className="p-7">
              {isSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="animate-ep-pop motion-reduce:animate-none w-16 h-16 bg-[#E0C58F] rounded-full flex items-center justify-center mx-auto text-[#112250]">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 className="font-serif text-4xl font-medium">You&apos;re registered</h4>
                  <p className="text-sm text-[#3C507D] leading-relaxed max-w-xs mx-auto">
                    Thank you for registering. Cohort updates and event details will be shared with you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {regError && (
                    <div className="p-3 bg-[#ECE4D9] border border-[#112250]/30 rounded-xl text-xs font-semibold flex items-center gap-2" role="alert">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="reg-name" className="block text-sm font-medium mb-1.5">Full name</label>
                    <input
                      id="reg-name"
                      required
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={registrationForm.name}
                      onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
                      className={inputCls}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="reg-phone" className="block text-sm font-medium mb-1.5">Phone number</label>
                      <input
                        id="reg-phone"
                        required
                        type="tel"
                        placeholder="+91 9876543210"
                        value={registrationForm.phone}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label htmlFor="reg-dob" className="block text-sm font-medium mb-1.5">Date of birth</label>
                      <input
                        id="reg-dob"
                        required
                        type="date"
                        value={registrationForm.dob}
                        onChange={(e) => setRegistrationForm({ ...registrationForm, dob: e.target.value })}
                        className={inputCls}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-inst" className="block text-sm font-medium mb-1.5">School / College name</label>
                    <input
                      id="reg-inst"
                      required
                      type="text"
                      placeholder="e.g. Govt Model Higher Secondary School"
                      value={registrationForm.institution}
                      onChange={(e) => setRegistrationForm({ ...registrationForm, institution: e.target.value })}
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`${TW_SHINE} w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer`}
                  >
                    {isSubmitting ? (
                      <><Loader2 size={16} className="animate-spin" /> Processing...</>
                    ) : (
                      <><span>Complete registration</span><ArrowRight size={15} /></>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}