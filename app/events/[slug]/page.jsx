// // 'use client';
// // import React, { useState, useEffect, useLayoutEffect } from 'react';
// // import Link from 'next/link';
// // import {
// //   ArrowRight,
// //   ArrowUpRight,
// //   Calendar,
// //   Clock,
// //   MapPin,
// //   Users,
// //   User,
// //   Building,
// //   Sparkles,
// //   Download,
// //   CheckCircle2,
// //   ChevronRight,
// //   Loader2,
// //   Star,
// //   X,
// //   AlertCircle,
// //   Home,
// //   BookOpen,
// //   Lightbulb,
// //   GraduationCap,
// //   FlaskConical,
// //   Network,
// //   Briefcase,
// //   Monitor,
// //   Microscope,
// //   Mic,
// //   Projector
// // } from 'lucide-react';
// // import { getFromCache, setInCache } from '../../../lib/clientCache';
// // import LoadingSpinner from '../../../components/LoadingSpinner';

// // const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// // /* Home Page Brand Tokens:
// //    ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
// // const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// // const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// // const EVENT_PAGE_CSS = `
// // @keyframes ep-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
// // .ep-rise { animation: ep-rise .65s cubic-bezier(.22,1,.36,1) both; }
// // .ep-dots { background-image: radial-gradient(rgba(245,240,233,.12) 1px, transparent 1px); background-size: 20px 20px; }
// // @media (prefers-reduced-motion: reduce) {
// //   .ep-rise { animation: none !important; }
// // }
// // `;

// // function Label({ children, light = false }) {
// //   return (
// //     <div className="flex items-center gap-3 mb-3">
// //       <span className="w-6 h-px bg-[#E0C58F]" />
// //       <span className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
// //         {children}
// //       </span>
// //     </div>
// //   );
// // }

// // const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// // const formatDateDDMMYYYY = (day, monthStr, year) => {
// //   if (!day && !monthStr && !year) return '';
// //   const mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
// //   let mm = '01';
// //   if (mIdx !== -1) {
// //     mm = String(mIdx + 1).padStart(2, '0');
// //   } else {
// //     const numM = parseInt(monthStr, 10);
// //     if (!isNaN(numM) && numM >= 1 && numM <= 12) {
// //       mm = String(numM).padStart(2, '0');
// //     }
// //   }
// //   const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
// //   const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
// //   const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
// //   const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
// //   return `${dd}/${mm}/${yyyy}`;
// // };

// // export default function EventDetailPage({ params }) {
// //   const eventSlug = String(params?.slug || params?.id || '1');

// //   const [event, setEvent] = useState(() => {
// //     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
// //     if (specific && (specific.title || specific.id)) return specific;
// //     const all = getFromCache('clese_events_cache');
// //     if (Array.isArray(all)) {
// //       const match = all.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
// //       if (match) return match;
// //     }
// //     return null;
// //   });

// //   const [loading, setLoading] = useState(() => {
// //     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
// //     if (specific && (specific.title || specific.id)) return false;
// //     const all = getFromCache('clese_events_cache');
// //     if (Array.isArray(all) && all.some(e => String(e.slug) === eventSlug || String(e.id) === eventSlug)) return false;
// //     return true;
// //   });

// //   const [error, setError] = useState(null);

// //   // Registration Modal State
// //   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
// //   const [registrationForm, setRegistrationForm] = useState({ name: '', phone: '', dob: '', institution: '' });
// //   const [isSubmitting, setIsSubmitting] = useState(false);
// //   const [isSuccess, setIsSuccess] = useState(false);
// //   const [regError, setRegError] = useState('');

// //   useEffect(() => {
// //     const onKey = (e) => {
// //       if (e.key === 'Escape' && !isSubmitting) {
// //         setIsRegisterModalOpen(false);
// //       }
// //     };
// //     window.addEventListener('keydown', onKey);
// //     return () => window.removeEventListener('keydown', onKey);
// //   }, [isSubmitting]);

// //   const handleRegisterSubmit = async (e) => {
// //     e.preventDefault();
// //     setIsSubmitting(true);
// //     setRegError('');
// //     try {
// //       const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}/register`, {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(registrationForm)
// //       });
// //       if (res.ok) {
// //         setIsSuccess(true);
// //         setTimeout(() => {
// //           setIsRegisterModalOpen(false);
// //           setIsSuccess(false);
// //           setRegistrationForm({ name: '', phone: '', dob: '', institution: '' });
// //         }, 3000);
// //       } else {
// //         const errData = await res.json().catch(() => ({}));
// //         setRegError(errData.error || 'Registration failed. Please try again.');
// //       }
// //     } catch (err) {
// //       console.error('Error registering:', err);
// //       setRegError('Network error. Please try again.');
// //     } finally {
// //       setIsSubmitting(false);
// //     }
// //   };

// //   const handleAddToCalendar = () => {
// //     try {
// //       const mIdx = MONTHS.indexOf(String(event?.dateMonth).toUpperCase().trim());
// //       const mm = mIdx !== -1 ? String(mIdx + 1).padStart(2, '0') : '01';
// //       const dNum = parseInt(String(event?.dateDay).replace(/[^\d]/g, ''), 10);
// //       const dd = isNaN(dNum) ? '01' : String(dNum).padStart(2, '0');
// //       const yNum = parseInt(String(event?.dateYear).replace(/[^\d]/g, ''), 10);
// //       const yyyy = isNaN(yNum) ? '2025' : String(yNum);
// //       const dateStr = `${yyyy}${mm}${dd}`;

// //       const url = new URL('https://calendar.google.com/calendar/render');
// //       url.searchParams.append('action', 'TEMPLATE');
// //       url.searchParams.append('text', event?.title || 'Event');
// //       url.searchParams.append('details', event?.subtitle || '');
// //       url.searchParams.append('location', event?.details?.venue !== 'TBA' ? (event?.details?.venue || '') : '');
// //       url.searchParams.append('dates', `${dateStr}/${dateStr}`);

// //       window.open(url.toString(), '_blank');
// //     } catch (err) {
// //       console.error('Error generating calendar link:', err);
// //     }
// //   };

// //   useIsomorphicLayoutEffect(() => {
// //     let isMounted = true;
// //     let hasCached = Boolean(event && (event.title || event.id));

// //     const specific = getFromCache(`clese_event_${eventSlug}_cache`);
// //     if (specific && (specific.title || specific.id)) {
// //       hasCached = true;
// //       setEvent(specific);
// //       setLoading(false);
// //     } else {
// //       const allEvents = getFromCache('clese_events_cache');
// //       if (Array.isArray(allEvents)) {
// //         const match = allEvents.find(e => String(e.slug) === eventSlug || String(e.id) === eventSlug);
// //         if (match) {
// //           hasCached = true;
// //           setEvent(match);
// //           setLoading(false);
// //         }
// //       }
// //     }

// //     async function fetchEventData() {
// //       try {
// //         if (!hasCached) setLoading(true);
// //         const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}`);
// //         if (res.ok) {
// //           const data = await res.json();
// //           if (data && isMounted) {
// //             setEvent(data);
// //             setInCache(`clese_event_${eventSlug}_cache`, data);
// //             setError(null);
// //           }
// //         } else if (isMounted && !hasCached) {
// //           setError('Event not found');
// //         }
// //       } catch (err) {
// //         console.warn('Event detail background fetch notice:', err?.message || err);
// //         if (isMounted && !hasCached) {
// //           setError('Error connecting to database');
// //         }
// //       } finally {
// //         if (isMounted) setLoading(false);
// //       }
// //     }
// //     fetchEventData();
// //     return () => { isMounted = false; };
// //   }, [eventSlug]);

// //   const renderIcon = (iconName, size = 20, className = '') => {
// //     const IconComponent = {
// //       Star, User, Users, MapPin, Clock, Calendar, Building, Mic, Projector,
// //       FlaskConical, Network, GraduationCap, Briefcase, Monitor, Microscope, Sparkles, BookOpen, Lightbulb
// //     }[iconName] || Star;
// //     return <IconComponent size={size} strokeWidth={1.7} className={className} />;
// //   };

// //   if (loading) {
// //     return (
// //       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center px-6" style={SANS}>
// //         <LoadingSpinner message="Loading Event Details..." />
// //       </div>
// //     );
// //   }

// //   if (error || !event) {
// //     return (
// //       <div className="min-h-screen bg-[#F5F0E9] text-[#112250] flex items-center justify-center p-4" style={SANS}>
// //         <div className="text-center space-y-5 max-w-md bg-[#ECE4D9] p-9 rounded-3xl border border-[#D9CBC2]">
// //           <div className="w-14 h-14 rounded-2xl bg-[#112250] text-[#E0C58F] flex items-center justify-center mx-auto">
// //             <AlertCircle size={26} />
// //           </div>
// //           <h2 style={SERIF} className="text-3xl font-normal text-[#112250]">Event not found</h2>
// //           <p className="text-sm text-[#3C507D]">The event you are looking for does not exist or has been relocated.</p>
// //           <Link
// //             href="/events"
// //             className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors"
// //           >
// //             <ArrowRight size={15} className="rotate-180" />
// //             <span>Return to events</span>
// //           </Link>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const details = event.details || {};
// //   const time = details.time || '';
// //   const venue = details.venue || '';
// //   const mode = details.mode || '';
// //   const closingDate = details.closingDate || '';
// //   const organizedBy = details.organizedBy || '';
// //   const chiefGuest = details.chiefGuest || '';
// //   const inauguration = details.inauguration || '';
// //   const aboutText = (details.aboutText || '').trim();
// //   const hasAbout = Boolean(aboutText);
// //   const resources = Array.isArray(details.resources) && details.resources.length > 0 ? details.resources : [];

// //   let mainTitle = event.title;
// //   let highlightTitle = '';
// //   if (event.title?.includes('Across Kerala')) {
// //     mainTitle = event.title.replace('Across Kerala', '').trim();
// //     highlightTitle = 'Across Kerala';
// //   } else if (event.title?.includes(' - ')) {
// //     const parts = event.title.split(' - ');
// //     mainTitle = parts[0];
// //     highlightTitle = parts.slice(1).join(' - ');
// //   }

// //   const highlightsData = Array.isArray(details.highlights)
// //     ? details.highlights.filter(h => h && h.title && h.title.trim())
// //     : [];
// //   const hasHighlights = highlightsData.length > 0;

// //   const speakersData = Array.isArray(details.speakers)
// //     ? details.speakers.filter(s => s && (
// //         (s.name && s.name.trim()) ||
// //         (s.role && s.role.trim()) ||
// //         (s.organization && s.organization.trim()) ||
// //         (s.bio && s.bio.trim())
// //       ))
// //     : [];
// //   const hasSpeakers = speakersData.length > 0;

// //   const glanceItems = [
// //     {
// //       icon: Calendar,
// //       label: 'Dates',
// //       value: event.dateDay && event.dateMonth ? formatDateDDMMYYYY(event.dateDay, event.dateMonth, event.dateYear) : ''
// //     },
// //     { icon: Clock, label: 'Time', value: time },
// //     { icon: MapPin, label: 'Venue', value: venue },
// //     { icon: Users, label: 'Mode', value: mode },
// //     { icon: Building, label: 'Organized by', value: organizedBy },
// //     { icon: User, label: 'Chief Guest', value: chiefGuest },
// //     { icon: Sparkles, label: 'Inauguration', value: inauguration }
// //   ].filter(item => Boolean(item.value && String(item.value).trim()));

// //   const inputCls =
// //     'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/70 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

// //   return (
// //     <div className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15" style={SANS}>
// //       <style dangerouslySetInnerHTML={{ __html: EVENT_PAGE_CSS }} />

// //       {/* ===================== HERO (Light Cream Stage + Royal Blue & Gold Sand Event Showcase) ===================== */}
// //       <section className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 overflow-hidden bg-[#F5F0E9]">
// //         {/* Subtle architectural grid & soft radial gold/blue aura on light bg */}
// //         <div
// //           className="absolute inset-0 pointer-events-none opacity-[0.32]"
// //           style={{
// //             backgroundImage: 'radial-gradient(#3C507D 0.8px, transparent 0.8px)',
// //             backgroundSize: '28px 28px',
// //             maskImage: 'radial-gradient(ellipse at 70% 35%, black 15%, transparent 72%)',
// //             WebkitMaskImage: 'radial-gradient(ellipse at 70% 35%, black 15%, transparent 72%)'
// //           }}
// //         />
// //         <div className="absolute -top-24 right-[-6%] w-[460px] h-[460px] rounded-full bg-[#E0C58F]/20 blur-3xl pointer-events-none" />
// //         <div className="absolute bottom-0 left-[-8%] w-[380px] h-[380px] rounded-full bg-[#3C507D]/8 blur-3xl pointer-events-none" />

// //         <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

// //           {/* Compact Breadcrumb */}
// //           <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#3C507D] font-medium mb-7 sm:mb-9">
// //             <Link href="/" className="inline-flex items-center gap-1 hover:text-[#112250] transition-colors">
// //               <Home size={13} />
// //               <span>Home</span>
// //             </Link>
// //             <span className="text-[#D9CBC2]">/</span>
// //             <Link href="/events" className="hover:text-[#112250] transition-colors">
// //               Events
// //             </Link>
// //             <span className="text-[#D9CBC2]">/</span>
// //             <span className="text-[#112250] font-semibold line-clamp-1 max-w-[240px] sm:max-w-md">
// //               {event.title}
// //             </span>
// //           </nav>

// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

// //             {/* Left Column: Gold Sand Eyebrow, Editorial Title, Event Pass Facts & Actions */}
// //             <div className="lg:col-span-6 ep-rise space-y-5">
// //               <div className="flex flex-wrap items-center gap-2.5">
// //                 <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F] text-[#112250] text-[11px] font-bold uppercase tracking-[0.18em]">
// //                   <span className="w-1.5 h-1.5 rounded-full bg-[#112250]" />
// //                   {event.category || event.filterType || 'Event'}
// //                 </span>
// //                 {mode && (
// //                   <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[11px] font-semibold text-[#112250]">
// //                     <Users size={12} className="text-[#3C507D]" />
// //                     <span>{mode}</span>
// //                   </span>
// //                 )}
// //               </div>

// //               <h1
// //                 style={SERIF}
// //                 className="text-[clamp(2.25rem,4.4vw,3.9rem)] leading-[1.06] tracking-[-0.02em] font-normal text-[#112250]"
// //               >
// //                 <span>{mainTitle}</span>
// //                 {highlightTitle && (
// //                   <span className="block italic text-[#3C507D] mt-1">
// //                     <span className="bg-gradient-to-t from-[#E0C58F]/75 from-[32%] to-transparent to-[32%] px-1 -mx-1 [box-decoration-break:clone]">
// //                       {highlightTitle}
// //                     </span>
// //                   </span>
// //                 )}
// //               </h1>

// //               {event.subtitle && (
// //                 <p className="text-base sm:text-lg leading-relaxed text-[#3C507D] max-w-xl font-normal">
// //                   {event.subtitle}
// //                 </p>
// //               )}

// //               {/* Compact Highlight Pills: Venue & Time */}
// //               {(venue || time || chiefGuest) && (
// //                 <div className="pt-1 flex flex-wrap gap-2.5 text-xs sm:text-sm">
// //                   {venue && (
// //                     <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#ECE4D9]/85 border border-[#D9CBC2] text-[#112250] font-medium max-w-full">
// //                       <MapPin size={15} className="text-[#3C507D] shrink-0" />
// //                       <span className="truncate max-w-[260px] sm:max-w-xs" title={venue}>{venue}</span>
// //                     </div>
// //                   )}
// //                   {time && (
// //                     <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#ECE4D9]/85 border border-[#D9CBC2] text-[#112250] font-medium">
// //                       <Clock size={15} className="text-[#3C507D] shrink-0" />
// //                       <span>{time}</span>
// //                     </div>
// //                   )}
// //                 </div>
// //               )}

// //               {/* Primary & Secondary CTAs */}
// //               <div className="pt-2 flex flex-wrap items-center gap-3.5">
// //                 <button
// //                   onClick={() => setIsRegisterModalOpen(true)}
// //                   className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-all shadow-[0_14px_30px_rgba(17,34,80,0.22)] cursor-pointer"
// //                 >
// //                   <span>Register now</span>
// //                   <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
// //                     <ArrowRight size={15} />
// //                   </span>
// //                 </button>

// //                 <button
// //                   onClick={handleAddToCalendar}
// //                   className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#E0C58F] bg-[#E0C58F]/30 hover:bg-[#E0C58F] text-[#112250] text-sm font-medium transition-colors cursor-pointer"
// //                 >
// //                   <Calendar size={15} className="text-[#112250]" />
// //                   <span>Add to calendar</span>
// //                 </button>
// //               </div>
// //             </div>

// //             {/* Right Column: Royal Blue & Gold Sand "Event Pass" Showcase Frame */}
// //             <div className="lg:col-span-6 relative flex justify-center lg:justify-end ep-rise">
// //               <div className="relative w-full max-w-[540px]">
// //                 {/* Gold Sand angled backing card */}
// //                 <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-3.5 sm:translate-y-3.5 rounded-[2rem] bg-[#E0C58F] border border-[#112250]/10 pointer-events-none" />

// //                 {/* Royal Blue Showcase Card */}
// //                 <div className="relative rounded-[2rem] bg-[#112250] text-[#F5F0E9] p-3.5 sm:p-4 shadow-[0_26px_60px_rgba(17,34,80,0.24)] border border-[#E0C58F]/30">

// //                   {/* Poster Photo Viewport */}
// //                   <div className="relative aspect-[16/10] rounded-[1.4rem] overflow-hidden bg-[#3C507D]/30 group">
// //                     <img
// //                       src={event.imageUrl || '/events/conference.jpg'}
// //                       alt={event.title || 'Event poster'}
// //                       onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
// //                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
// //                     />
// //                     <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/65 via-transparent to-transparent pointer-events-none" />

// //                     {/* Subtle Gold Top Corner Tag */}
// //                     <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#F5F0E9]/95 text-[#112250] text-[11px] font-bold tracking-wide shadow-xs">
// //                       {event.filterType || event.category || 'Featured Event'}
// //                     </span>

// //                     {hasHighlights && (
// //                       <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-3.5 left-3.5 px-3 py-1 rounded-full bg-[#112250]/85 backdrop-blur-sm border border-[#E0C58F]/40 text-[11px] font-medium text-[#E0C58F]">
// //                         <Sparkles size={11} />
// //                         <span>{highlightsData.length} Highlights{hasSpeakers ? ` • ${speakersData.length} Speakers` : ''}</span>
// //                       </span>
// //                     )}
// //                   </div>

// //                   {/* Ticket-Stub Divider */}
// //                   <div className="my-3.5 border-t border-dashed border-[#E0C58F]/40 relative">
// //                     <span className="hidden sm:block absolute -left-5 -top-2.5 w-5 h-5 rounded-full bg-[#F5F0E9]" />
// //                     <span className="hidden sm:block absolute -right-5 -top-2.5 w-5 h-5 rounded-full bg-[#F5F0E9]" />
// //                   </div>

// //                   {/* Royal Blue & Gold Pass Footer */}
// //                   <div className="px-1.5 pb-1 flex items-center justify-between gap-4">
// //                     <div className="flex items-center gap-3.5 min-w-0">
// //                       <div className="px-3.5 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none shrink-0">
// //                         <span style={SERIF} className="block text-2xl sm:text-3xl font-medium leading-none">
// //                           {event.dateDay || '01'}
// //                         </span>
// //                         <span className="block text-[10px] font-bold uppercase tracking-wider mt-1">
// //                           {event.dateMonth || 'MAR'} {event.dateYear || ''}
// //                         </span>
// //                       </div>

// //                       <div className="min-w-0">
// //                         <p className="text-[10px] font-bold uppercase tracking-widest text-[#E0C58F]">
// //                           {organizedBy ? 'Organized by' : 'Event Schedule'}
// //                         </p>
// //                         <p className="text-xs sm:text-sm font-medium text-[#F5F0E9] truncate mt-0.5">
// //                           {organizedBy || venue || 'University of Kerala'}
// //                         </p>
// //                         {closingDate && (
// //                           <p className="text-[11px] text-[#D9CBC2] mt-0.5 truncate">
// //                             Closes: <span className="text-[#E0C58F] font-semibold">{closingDate}</span>
// //                           </p>
// //                         )}
// //                       </div>
// //                     </div>

// //                     <button
// //                       type="button"
// //                       onClick={() => setIsRegisterModalOpen(true)}
// //                       aria-label="Quick register"
// //                       className="w-10 h-10 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
// //                     >
// //                       <ArrowUpRight size={18} />
// //                     </button>
// //                   </div>

// //                 </div>
// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ===================== DETAILS BAND (#ECE4D9 matching Home sections) ===================== */}
// //       <section className="relative py-14 sm:py-20 bg-[#ECE4D9]">
// //         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

// //             {/* Left Column: About, Highlights, Distinguished Speakers */}
// //             <div className="lg:col-span-7 space-y-8">

// //               {/* About the Event */}
// //               {hasAbout && (
// //                 <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-7 sm:p-10">
// //                   <Label>Overview</Label>
// //                   <h2 style={SERIF} className="text-3xl sm:text-4xl font-normal text-[#112250] leading-[1.08] tracking-tight mb-5">
// //                     About the <span className="italic text-[#3C507D]">event</span>
// //                   </h2>
// //                   <div className="text-[#3C507D] text-sm sm:text-base leading-[1.8] whitespace-pre-line font-normal">
// //                     {aboutText}
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Highlights Grid */}
// //               {hasHighlights && (
// //                 <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-7 sm:p-10">
// //                   <Label>Key elements</Label>
// //                   <h2 style={SERIF} className="text-3xl sm:text-4xl font-normal text-[#112250] leading-[1.08] tracking-tight mb-7">
// //                     Event <span className="italic text-[#3C507D]">highlights</span>
// //                   </h2>

// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                     {highlightsData.map((item, idx) => (
// //                       <div
// //                         key={idx}
// //                         className="group rounded-2xl p-5 bg-[#ECE4D9]/75 hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2]/70 hover:border-[#112250] transition-colors flex items-start gap-4"
// //                       >
// //                         <span className="w-11 h-11 rounded-xl bg-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0">
// //                           {renderIcon(item.icon, 20)}
// //                         </span>
// //                         <div className="min-w-0">
// //                           <h3 className="text-sm sm:text-base font-semibold leading-snug">
// //                             {item.title}
// //                           </h3>
// //                           {item.desc && (
// //                             <p className="text-xs sm:text-sm text-[#3C507D] group-hover:text-[#D9CBC2] mt-1 leading-relaxed transition-colors">
// //                               {item.desc}
// //                             </p>
// //                           )}
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Distinguished Speakers */}
// //               {hasSpeakers && (
// //                 <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-7 sm:p-10">
// //                   <Label>Distinguished voices</Label>
// //                   <h2 style={SERIF} className="text-3xl sm:text-4xl font-normal text-[#112250] leading-[1.08] tracking-tight mb-7">
// //                     Key <span className="italic text-[#3C507D]">speakers</span>
// //                   </h2>

// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
// //                     {speakersData.map((spk, idx) => (
// //                       <div
// //                         key={idx}
// //                         className="rounded-2xl p-5 bg-[#ECE4D9]/65 border border-[#D9CBC2] hover:border-[#112250]/40 transition-colors flex items-start gap-4"
// //                       >
// //                         <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[#D9CBC2] bg-[#D9CBC2] shrink-0">
// //                           <img
// //                             src={spk.imageUrl || '/events/e1.png'}
// //                             referrerPolicy="no-referrer"
// //                             alt={spk.name || 'Keynote Speaker'}
// //                             className="w-full h-full object-cover"
// //                             onError={(e) => {
// //                               e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80';
// //                             }}
// //                           />
// //                         </div>
// //                         <div className="min-w-0 flex-1">
// //                           <h3 style={SERIF} className="text-xl font-medium text-[#112250] leading-tight">
// //                             {spk.name || 'Speaker'}
// //                           </h3>
// //                           {spk.role && (
// //                             <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#E0C58F]/55 text-[#112250] text-[11px] font-semibold">
// //                               {spk.role.split('\n')[0]}
// //                             </span>
// //                           )}
// //                           {spk.organization && (
// //                             <p className="text-xs text-[#3C507D] font-medium mt-1.5 leading-snug">
// //                               {spk.organization}
// //                             </p>
// //                           )}
// //                           {spk.bio && (
// //                             <p className="text-xs text-[#3C507D]/90 leading-relaxed mt-1.5 line-clamp-3">
// //                               {spk.bio}
// //                             </p>
// //                           )}
// //                         </div>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               )}

// //               {!hasAbout && !hasHighlights && !hasSpeakers && (
// //                 <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-8 sm:p-10">
// //                   <Label>Event details</Label>
// //                   <h2 style={SERIF} className="text-3xl font-normal text-[#112250] mb-3">
// //                     Programme overview
// //                   </h2>
// //                   <p className="text-sm sm:text-base text-[#3C507D] leading-relaxed">
// //                     {event.subtitle || 'Full session schedule and programme details will be shared with registered participants.'}
// //                   </p>
// //                 </div>
// //               )}

// //             </div>

// //             {/* Right Sidebar: Navy Ink "Event at a Glance" Card + Downloads */}
// //             <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
// //               <div className="relative rounded-3xl bg-[#112250] text-[#F5F0E9] p-7 sm:p-9 overflow-hidden">
// //                 <div className="ep-dots absolute inset-0 pointer-events-none" />
// //                 <div className="relative">
// //                   <Label light>Quick facts</Label>
// //                   <h3 style={SERIF} className="text-3xl font-normal text-[#F5F0E9] leading-tight mb-6">
// //                     Event at a glance
// //                   </h3>

// //                   {glanceItems.length > 0 && (
// //                     <div className="space-y-4">
// //                       {glanceItems.map((item, idx) => (
// //                         <div key={idx} className="flex gap-3.5 items-start">
// //                           <span className="w-9 h-9 rounded-xl bg-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
// //                             <item.icon size={16} strokeWidth={1.9} />
// //                           </span>
// //                           <div className="min-w-0 flex-1">
// //                             <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E0C58F]">
// //                               {item.label}
// //                             </p>
// //                             <p className="text-sm text-[#F5F0E9]/95 leading-snug mt-0.5">
// //                               {item.value}
// //                             </p>
// //                           </div>
// //                         </div>
// //                       ))}
// //                     </div>
// //                   )}

// //                   <div className="mt-7 pt-6 border-t border-[#F5F0E9]/15 space-y-3">
// //                     <button
// //                       onClick={() => setIsRegisterModalOpen(true)}
// //                       className="group w-full py-3.5 px-6 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
// //                     >
// //                       <span>Register now</span>
// //                       <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
// //                     </button>
// //                     {closingDate && (
// //                       <p className="text-xs text-[#D9CBC2] text-center">
// //                         Registration closes on <span className="text-[#E0C58F] font-semibold">{closingDate}</span>
// //                       </p>
// //                     )}
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Event Resources */}
// //               {resources.length > 0 && (
// //                 <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-8 space-y-4">
// //                   <Label>Downloads</Label>
// //                   <h3 style={SERIF} className="text-2xl font-normal text-[#112250]">
// //                     Event resources
// //                   </h3>
// //                   <div className="space-y-2.5">
// //                     {resources.map((doc, idx) => (
// //                       <a
// //                         key={idx}
// //                         href={doc.link && doc.link !== '#' ? doc.link : undefined}
// //                         target={doc.link && doc.link !== '#' ? '_blank' : undefined}
// //                         rel="noopener noreferrer"
// //                         className="group flex items-center justify-between p-3.5 rounded-2xl bg-[#ECE4D9]/70 hover:bg-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] transition-colors cursor-pointer"
// //                       >
// //                         <div className="flex items-center gap-3 min-w-0">
// //                           <span className="w-9 h-9 rounded-xl bg-[#F5F0E9] text-[#112250] flex items-center justify-center shrink-0">
// //                             <Download size={16} />
// //                           </span>
// //                           <div className="min-w-0">
// //                             <h4 className="text-sm font-semibold truncate">{doc.title}</h4>
// //                             <p className="text-xs text-[#3C507D] group-hover:text-[#D9CBC2]">{doc.type}</p>
// //                           </div>
// //                         </div>
// //                         <ArrowUpRight size={16} className="shrink-0 text-[#3C507D] group-hover:text-[#E0C58F]" />
// //                       </a>
// //                     ))}
// //                   </div>
// //                 </div>
// //               )}

// //               <Link
// //                 href="/events"
// //                 className="flex items-center justify-between p-5 rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250]/40 text-sm font-medium text-[#112250] transition-colors group"
// //               >
// //                 <span>Explore all upcoming events</span>
// //                 <span className="w-9 h-9 rounded-full bg-[#ECE4D9] group-hover:bg-[#112250] group-hover:text-[#F5F0E9] flex items-center justify-center transition-colors">
// //                   <ChevronRight size={16} />
// //                 </span>
// //               </Link>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ===================== REGISTRATION MODAL (Home Modal Style) ===================== */}
// //       {isRegisterModalOpen && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
// //           <div
// //             className="absolute inset-0 bg-[#112250]/65 backdrop-blur-sm"
// //             onClick={() => !isSubmitting && !isSuccess && setIsRegisterModalOpen(false)}
// //           />
// //           <div className="relative bg-[#F5F0E9] w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-[#D9CBC2] p-7 sm:p-8">
// //             <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D9CBC2]">
// //               <div>
// //                 <h3 style={SERIF} className="text-3xl font-normal text-[#112250]">Register for event</h3>
// //                 <p className="text-xs text-[#3C507D] mt-1 line-clamp-1">{event.title}</p>
// //               </div>
// //               {!isSubmitting && !isSuccess && (
// //                 <button
// //                   onClick={() => setIsRegisterModalOpen(false)}
// //                   aria-label="Close registration modal"
// //                   className="w-9 h-9 rounded-full border border-[#112250]/20 hover:bg-[#ECE4D9] text-[#112250] flex items-center justify-center transition-colors cursor-pointer shrink-0"
// //                 >
// //                   <X size={16} />
// //                 </button>
// //               )}
// //             </div>

// //             <div className="pt-5">
// //               {isSuccess ? (
// //                 <div className="text-center py-6 space-y-3">
// //                   <div className="w-14 h-14 bg-[#E0C58F] rounded-full flex items-center justify-center mx-auto text-[#112250]">
// //                     <CheckCircle2 size={28} />
// //                   </div>
// //                   <h4 style={SERIF} className="text-3xl font-normal text-[#112250]">You&apos;re registered</h4>
// //                   <p className="text-sm text-[#3C507D] leading-relaxed max-w-xs mx-auto">
// //                     Thank you for registering. Cohort updates and event details will be shared with you soon.
// //                   </p>
// //                 </div>
// //               ) : (
// //                 <form onSubmit={handleRegisterSubmit} className="space-y-4">
// //                   {regError && (
// //                     <div className="p-3 bg-[#ECE4D9] border border-[#112250]/30 rounded-xl text-[#112250] text-xs font-semibold flex items-center gap-2">
// //                       <AlertCircle size={15} className="shrink-0" />
// //                       <span>{regError}</span>
// //                     </div>
// //                   )}

// //                   <div>
// //                     <label className="block text-xs font-semibold text-[#112250] mb-1.5">Full name</label>
// //                     <input
// //                       required
// //                       type="text"
// //                       placeholder="e.g. Rahul Sharma"
// //                       value={registrationForm.name}
// //                       onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
// //                       className={inputCls}
// //                     />
// //                   </div>

// //                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
// //                     <div>
// //                       <label className="block text-xs font-semibold text-[#112250] mb-1.5">Phone number</label>
// //                       <input
// //                         required
// //                         type="tel"
// //                         placeholder="+91 9876543210"
// //                         value={registrationForm.phone}
// //                         onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
// //                         className={inputCls}
// //                       />
// //                     </div>
// //                     <div>
// //                       <label className="block text-xs font-semibold text-[#112250] mb-1.5">Date of birth</label>
// //                       <input
// //                         required
// //                         type="date"
// //                         value={registrationForm.dob}
// //                         onChange={(e) => setRegistrationForm({ ...registrationForm, dob: e.target.value })}
// //                         className={inputCls}
// //                       />
// //                     </div>
// //                   </div>

// //                   <div>
// //                     <label className="block text-xs font-semibold text-[#112250] mb-1.5">School / College name</label>
// //                     <input
// //                       required
// //                       type="text"
// //                       placeholder="e.g. Govt Model Higher Secondary School"
// //                       value={registrationForm.institution}
// //                       onChange={(e) => setRegistrationForm({ ...registrationForm, institution: e.target.value })}
// //                       className={inputCls}
// //                     />
// //                   </div>

// //                   <button
// //                     type="submit"
// //                     disabled={isSubmitting}
// //                     className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
// //                   >
// //                     {isSubmitting ? (
// //                       <><Loader2 size={16} className="animate-spin" /> Processing...</>
// //                     ) : (
// //                       <><span>Complete registration</span><ArrowRight size={15} /></>
// //                     )}
// //                   </button>
// //                 </form>
// //               )}
// //             </div>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// 'use client';
// import React, { useState, useEffect, useLayoutEffect } from 'react';
// import Link from 'next/link';
// import {
//   ArrowRight,
//   ArrowUpRight,
//   Calendar,
//   Clock,
//   MapPin,
//   Users,
//   User,
//   Building,
//   Sparkles,
//   Download,
//   CheckCircle2,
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

// const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

// /* Brand tokens
//    ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const EVENT_PAGE_CSS = `
// /* One orchestrated entrance, hero only */
// @keyframes ep-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
// @keyframes ep-arch { from { opacity: 0; transform: translateY(28px) scale(.97); } to { opacity: 1; transform: none; } }
// .ep-rise { animation: ep-rise .8s cubic-bezier(.22,1,.36,1) both; }
// .ep-arch { animation: ep-arch 1s cubic-bezier(.22,1,.36,1) .15s both; }
// .ep-d1 { animation-delay: .05s; } .ep-d2 { animation-delay: .15s; } .ep-d3 { animation-delay: .25s; } .ep-d4 { animation-delay: .35s; }

// .ep-root a:focus-visible, .ep-root button:focus-visible, .ep-root input:focus-visible {
//   outline: 2px solid #E0C58F; outline-offset: 3px;
// }
// .ep-grain {
//   background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px);
//   background-size: 22px 22px;
// }
// .ep-ticket-notch::before, .ep-ticket-notch::after {
//   content: ''; position: absolute; top: -12px; width: 24px; height: 24px; border-radius: 9999px; background: #ECE4D9;
// }
// .ep-ticket-notch::before { left: -12px; }
// .ep-ticket-notch::after { right: -12px; }
// @keyframes ep-sheet { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
// .ep-sheet { animation: ep-sheet .35s cubic-bezier(.22,1,.36,1) both; }
// @media (prefers-reduced-motion: reduce) {
//   .ep-rise, .ep-arch, .ep-sheet { animation: none !important; }
// }
// `;

// const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// const monthIndex = (monthStr) => {
//   const idx = MONTHS.indexOf(String(monthStr).toUpperCase().trim().slice(0, 3));
//   if (idx !== -1) return idx;
//   const n = parseInt(monthStr, 10);
//   if (!isNaN(n) && n >= 1 && n <= 12) return n - 1;
//   return -1;
// };

// const formatDateDDMMYYYY = (day, monthStr, year) => {
//   if (!day && !monthStr && !year) return '';
//   const mIdx = monthIndex(monthStr);
//   const mm = String((mIdx === -1 ? 0 : mIdx) + 1).padStart(2, '0');
//   const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
//   const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
//   const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
//   const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
//   return `${dd}/${mm}/${yyyy}`;
// };

// const parseEventDate = (day, monthStr, year) => {
//   const mIdx = monthIndex(monthStr);
//   const d = parseInt(String(day).replace(/[^\d]/g, ''), 10);
//   const y = parseInt(String(year).replace(/[^\d]/g, ''), 10);
//   if (mIdx === -1 || isNaN(d) || isNaN(y)) return null;
//   return new Date(y, mIdx, d);
// };

// /* Small section heading: a short sand rule + serif title */
// function SectionTitle({ children, sub }) {
//   return (
//     <div className="mb-8 sm:mb-10">
//       <div className="flex items-center gap-4">
//         <h2 style={SERIF} className="text-4xl sm:text-5xl font-medium text-[#112250] leading-none tracking-tight">
//           {children}
//         </h2>
//         <span className="h-px flex-1 bg-[#D9CBC2]" />
//       </div>
//       {sub && <p className="mt-3 text-sm text-[#3C507D]">{sub}</p>}
//     </div>
//   );
// }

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

//   // Registration modal state
//   const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
//   const [registrationForm, setRegistrationForm] = useState({ name: '', phone: '', dob: '', institution: '' });
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isSuccess, setIsSuccess] = useState(false);
//   const [regError, setRegError] = useState('');

//   // Days-to-go label (computed on the client to avoid hydration mismatch)
//   const [countdown, setCountdown] = useState('');

//   useEffect(() => {
//     const onKey = (e) => {
//       if (e.key === 'Escape' && !isSubmitting) {
//         setIsRegisterModalOpen(false);
//       }
//     };
//     window.addEventListener('keydown', onKey);
//     return () => window.removeEventListener('keydown', onKey);
//   }, [isSubmitting]);

//   // Lock page scroll while the modal is open
//   useEffect(() => {
//     if (!isRegisterModalOpen) return;
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     return () => { document.body.style.overflow = prev; };
//   }, [isRegisterModalOpen]);

//   useEffect(() => {
//     if (!event) return;
//     const d = parseEventDate(event.dateDay, event.dateMonth, event.dateYear);
//     if (!d) { setCountdown(''); return; }
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
//     if (diff > 1) setCountdown(`${diff} days to go`);
//     else if (diff === 1) setCountdown('Tomorrow');
//     else if (diff === 0) setCountdown('Happening today');
//     else setCountdown('Event has ended');
//   }, [event]);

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
//         setRegError(errData.error || 'Registration failed. Please try again.');
//       }
//     } catch (err) {
//       console.error('Error registering:', err);
//       setRegError('Network error. Please try again.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const handleAddToCalendar = () => {
//     try {
//       const mIdx = monthIndex(event?.dateMonth);
//       const mm = mIdx !== -1 ? String(mIdx + 1).padStart(2, '0') : '01';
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
//         if (!hasCached) setLoading(true);
//         const res = await fetch(`/api/events/${encodeURIComponent(eventSlug)}`);
//         if (res.ok) {
//           const data = await res.json();
//           if (data && isMounted) {
//             setEvent(data);
//             setInCache(`clese_event_${eventSlug}_cache`, data);
//             setError(null);
//           }
//         } else if (isMounted && !hasCached) {
//           setError('Event not found');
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
//       Star, User, Users, MapPin, Clock, Calendar, Building, Mic, Projector,
//       FlaskConical, Network, GraduationCap, Briefcase, Monitor, Microscope, Sparkles, BookOpen, Lightbulb
//     }[iconName] || Star;
//     return <IconComponent size={size} strokeWidth={1.6} className={className} />;
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center px-6" style={SANS}>
//         <LoadingSpinner message="Loading Event Details..." />
//       </div>
//     );
//   }

//   if (error || !event) {
//     return (
//       <div className="min-h-screen bg-[#112250] text-[#F5F0E9] flex items-center justify-center p-6" style={SANS}>
//         <div className="text-center space-y-5 max-w-md">
//           <div className="w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center mx-auto">
//             <AlertCircle size={26} />
//           </div>
//           <h2 style={SERIF} className="text-5xl font-medium">Event not found</h2>
//           <p className="text-sm text-[#D9CBC2]">This event doesn&apos;t exist or has moved. Browse the current list to find it.</p>
//           <Link
//             href="/events"
//             className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors"
//           >
//             <ArrowRight size={15} className="rotate-180" />
//             <span>Back to events</span>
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

//   // Split about text: first paragraph becomes a larger lead
//   const aboutParas = aboutText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
//   const aboutLead = aboutParas[0] || '';
//   const aboutRest = aboutParas.slice(1);

//   let mainTitle = event.title;
//   let highlightTitle = '';
//   if (event.title?.includes('Across Kerala')) {
//     mainTitle = event.title.replace('Across Kerala', '').trim();
//     highlightTitle = 'Across Kerala';
//   } else if (event.title?.includes(' - ')) {
//     const parts = event.title.split(' - ');
//     mainTitle = parts[0];
//     highlightTitle = parts.slice(1).join(' - ');
//   }

//   const highlightsData = Array.isArray(details.highlights)
//     ? details.highlights.filter(h => h && h.title && h.title.trim())
//     : [];
//   const hasHighlights = highlightsData.length > 0;

//   const speakersData = Array.isArray(details.speakers)
//     ? details.speakers.filter(s => s && (
//       (s.name && s.name.trim()) ||
//       (s.role && s.role.trim()) ||
//       (s.organization && s.organization.trim()) ||
//       (s.bio && s.bio.trim())
//     ))
//     : [];
//   const hasSpeakers = speakersData.length > 0;

//   const factItems = [
//     { icon: MapPin, label: 'Venue', value: venue },
//     { icon: Clock, label: 'Time', value: time },
//     { icon: Users, label: 'Mode', value: mode },
//     { icon: Building, label: 'Organized by', value: organizedBy },
//     { icon: User, label: 'Chief guest', value: chiefGuest },
//     { icon: Sparkles, label: 'Inauguration', value: inauguration }
//   ].filter(item => Boolean(item.value && String(item.value).trim()));

//   const fullDate = event.dateDay && event.dateMonth
//     ? formatDateDDMMYYYY(event.dateDay, event.dateMonth, event.dateYear)
//     : '';

//   const inputCls =
//     'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/80 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

//   const openRegister = () => setIsRegisterModalOpen(true);

//   return (
//     <div className="ep-root min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 pb-24 lg:pb-0" style={SANS}>
//       <style dangerouslySetInnerHTML={{ __html: EVENT_PAGE_CSS }} />

//       {/* ===================== HERO ===================== */}
//       <section className="relative bg-[#112250] text-[#F5F0E9] pt-24 sm:pt-28 lg:pt-32 overflow-hidden">
//         <div className="ep-grain absolute inset-0 pointer-events-none" />
//         <div className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
//         <div className="absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />

//         <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

//           {/* Breadcrumb */}
//           <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#D9CBC2] mb-10 sm:mb-14">
//             <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#E0C58F] transition-colors">
//               <Home size={13} />
//               <span>Home</span>
//             </Link>
//             <span className="opacity-40">/</span>
//             <Link href="/events" className="hover:text-[#E0C58F] transition-colors">Events</Link>
//             <span className="opacity-40">/</span>
//             <span className="text-[#F5F0E9] line-clamp-1 max-w-[220px] sm:max-w-md">{event.title}</span>
//           </nav>

//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-end">

//             {/* Left: title + actions */}
//             <div className="lg:col-span-7 pb-4 lg:pb-14">
//               <div className="ep-rise ep-d1 flex flex-wrap items-center gap-2.5 mb-6">
//                 <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-medium">
//                   {event.category || event.filterType || 'Event'}
//                 </span>
//                 {countdown && (
//                   <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E0C58F]/45 text-[#E0C58F] text-sm">
//                     <span className="relative flex w-2 h-2">
//                       <span className="absolute inset-0 rounded-full bg-[#E0C58F] opacity-60 animate-ping motion-reduce:animate-none" />
//                       <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
//                     </span>
//                     {countdown}
//                   </span>
//                 )}
//               </div>

//               <h1
//                 style={SERIF}
//                 className="ep-rise ep-d2 text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.025em] font-medium text-[#F5F0E9]"
//               >
//                 {mainTitle}
//                 {highlightTitle && (
//                   <span className="block italic font-normal text-[#E0C58F] mt-1.5">{highlightTitle}</span>
//                 )}
//               </h1>

//               {event.subtitle && (
//                 <p className="ep-rise ep-d3 mt-6 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl">
//                   {event.subtitle}
//                 </p>
//               )}

//               <div className="ep-rise ep-d4 mt-9 flex flex-wrap items-center gap-3">
//                 <button
//                   onClick={openRegister}
//                   className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors cursor-pointer"
//                 >
//                   <span>Register now</span>
//                   <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//                     <ArrowRight size={16} />
//                   </span>
//                 </button>
//                 <button
//                   onClick={handleAddToCalendar}
//                   className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer"
//                 >
//                   <Calendar size={15} />
//                   <span>Add to calendar</span>
//                 </button>
//               </div>
//             </div>

//             {/* Right: arch poster + big date */}
//             <div className="lg:col-span-5 ep-arch relative flex justify-center lg:justify-end">
//               <div className="relative w-full max-w-[420px]">
//                 {/* Sand arch outline, offset */}
//                 <div className="absolute inset-0 translate-x-4 -translate-y-3 rounded-t-[999px] rounded-b-[2rem] border border-[#E0C58F]/60 pointer-events-none" />

//                 <div className="relative aspect-[4/5] rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-[#3C507D]/40">
//                   <img
//                     src={event.imageUrl || '/events/conference.jpg'}
//                     alt={event.title || 'Event poster'}
//                     onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
//                     className="w-full h-full object-cover"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/70 via-transparent to-transparent pointer-events-none" />
//                 </div>

//                 {/* The memorable thing: oversized date */}
//                 <div className="absolute -bottom-6 -left-3 sm:-left-10 bg-[#E0C58F] text-[#112250] rounded-3xl px-6 pt-4 pb-5 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
//                   <span style={SERIF} className="block text-[5.5rem] sm:text-[7rem] font-medium leading-[0.82] tracking-tight">
//                     {event.dateDay || '01'}
//                   </span>
//                   <span className="block mt-2 text-sm font-semibold tracking-wide">
//                     {event.dateMonth || 'MAR'} {event.dateYear || ''}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Facts strip */}
//           {factItems.length > 0 && (
//             <div className="mt-20 sm:mt-24 border-t border-[#F5F0E9]/15 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-7">
//               {factItems.map((item, idx) => (
//                 <div key={idx} className="flex gap-3.5 items-start min-w-0">
//                   <span className="w-10 h-10 rounded-full border border-[#E0C58F]/50 text-[#E0C58F] flex items-center justify-center shrink-0">
//                     <item.icon size={17} strokeWidth={1.7} />
//                   </span>
//                   <div className="min-w-0">
//                     <p className="text-xs text-[#E0C58F]">{item.label}</p>
//                     <p className="text-sm text-[#F5F0E9] leading-snug mt-1">{item.value}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </section>

//       {/* ===================== BODY ===================== */}
//       <section className="relative bg-[#ECE4D9] py-16 sm:py-24">
//         <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">

//             {/* Main column: open editorial layout, no card boxes */}
//             <div className="lg:col-span-8 space-y-20 sm:space-y-24">

//               {/* About */}
//               {hasAbout && (
//                 <div>
//                   <SectionTitle>About the event</SectionTitle>
//                   <p style={SERIF} className="text-2xl sm:text-[1.9rem] leading-[1.35] text-[#112250] whitespace-pre-line max-w-[34ch] sm:max-w-none">
//                     {aboutLead}
//                   </p>
//                   {aboutRest.length > 0 && (
//                     <div className="mt-7 space-y-5 max-w-[68ch] text-[#3C507D] text-base leading-[1.85]">
//                       {aboutRest.map((p, i) => (
//                         <p key={i} className="whitespace-pre-line">{p}</p>
//                       ))}
//                     </div>
//                   )}
//                 </div>
//               )}

//               {/* Highlights */}
//               {hasHighlights && (
//                 <div>
//                   <SectionTitle sub={`${highlightsData.length} things you can look forward to`}>
//                     Highlights
//                   </SectionTitle>
//                   <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
//                     {highlightsData.map((item, idx) => (
//                       <li key={idx} className="flex items-start gap-4 py-6 border-t border-[#112250]/15">
//                         <span className="w-12 h-12 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center shrink-0">
//                           {renderIcon(item.icon, 20)}
//                         </span>
//                         <div className="min-w-0">
//                           <h3 style={SERIF} className="text-2xl font-medium leading-tight text-[#112250]">
//                             {item.title}
//                           </h3>
//                           {item.desc && (
//                             <p className="text-sm text-[#3C507D] mt-1.5 leading-relaxed">{item.desc}</p>
//                           )}
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Speakers */}
//               {hasSpeakers && (
//                 <div>
//                   <SectionTitle sub="Hear from people working in the field">Speakers</SectionTitle>
//                   <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
//                     {speakersData.map((spk, idx) => (
//                       <article key={idx} className="group">
//                         <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#D9CBC2]">
//                           <img
//                             src={spk.imageUrl || '/events/e1.png'}
//                             referrerPolicy="no-referrer"
//                             alt={spk.name || 'Speaker'}
//                             className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
//                             onError={(e) => {
//                               e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80';
//                             }}
//                           />
//                         </div>
//                         <h3 style={SERIF} className="mt-4 text-2xl font-medium text-[#112250] leading-tight">
//                           {spk.name || 'Speaker'}
//                         </h3>
//                         {spk.role && (
//                           <p className="text-sm font-medium text-[#3C507D] mt-1 leading-snug">
//                             {spk.role.split('\n')[0]}
//                           </p>
//                         )}
//                         {spk.organization && (
//                           <p className="text-xs text-[#3C507D]/80 mt-0.5 leading-snug">{spk.organization}</p>
//                         )}
//                         {spk.bio && (
//                           <p className="text-xs text-[#3C507D]/90 leading-relaxed mt-2 line-clamp-3">{spk.bio}</p>
//                         )}
//                       </article>
//                     ))}
//                   </div>
//                 </div>
//               )}

//               {!hasAbout && !hasHighlights && !hasSpeakers && (
//                 <div>
//                   <SectionTitle>Programme</SectionTitle>
//                   <p style={SERIF} className="text-2xl leading-snug text-[#112250] max-w-xl">
//                     {event.subtitle || 'The full schedule will be shared with registered participants.'}
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Sidebar: ticket */}
//             <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
//               <div className="rounded-[2rem] bg-[#E0C58F] text-[#112250] overflow-hidden shadow-[0_24px_50px_rgba(17,34,80,0.18)]">
//                 <div className="p-7 sm:p-8">
//                   <p className="text-sm font-medium text-[#112250]/70">Your seat</p>
//                   <h3 style={SERIF} className="text-4xl font-medium leading-none mt-2">Join this event</h3>

//                   {fullDate && (
//                     <div className="mt-6 flex items-end gap-3">
//                       <span style={SERIF} className="text-6xl font-medium leading-[0.8]">{event.dateDay}</span>
//                       <span className="text-sm font-semibold pb-0.5">
//                         {event.dateMonth} {event.dateYear}
//                         {time && <span className="block font-normal text-[#112250]/75 mt-0.5">{time}</span>}
//                       </span>
//                     </div>
//                   )}
//                 </div>

//                 {/* Perforation */}
//                 <div className="ep-ticket-notch relative border-t-2 border-dashed border-[#112250]/30 mx-0" />

//                 <div className="p-7 sm:p-8 pt-6 space-y-3">
//                   <button
//                     onClick={openRegister}
//                     className="group w-full py-3.5 px-6 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
//                   >
//                     <span>Register now</span>
//                     <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
//                   </button>
//                   <button
//                     onClick={handleAddToCalendar}
//                     className="w-full py-3 px-6 rounded-full border border-[#112250]/35 hover:bg-[#112250]/10 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
//                   >
//                     <Calendar size={15} />
//                     <span>Add to calendar</span>
//                   </button>
//                   {closingDate && (
//                     <p className="text-xs text-center text-[#112250]/80 pt-1">
//                       Registration closes on <span className="font-semibold">{closingDate}</span>
//                     </p>
//                   )}
//                 </div>
//               </div>

//               {resources.length > 0 && (
//                 <div className="rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-7">
//                   <h3 style={SERIF} className="text-3xl font-medium">Downloads</h3>
//                   <ul className="mt-4 divide-y divide-[#D9CBC2]">
//                     {resources.map((doc, idx) => (
//                       <li key={idx}>
//                         <a
//                           href={doc.link && doc.link !== '#' ? doc.link : undefined}
//                           target={doc.link && doc.link !== '#' ? '_blank' : undefined}
//                           rel="noopener noreferrer"
//                           className="group flex items-center justify-between gap-3 py-3.5"
//                         >
//                           <span className="flex items-center gap-3 min-w-0">
//                             <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center shrink-0">
//                               <Download size={15} />
//                             </span>
//                             <span className="min-w-0">
//                               <span className="block text-sm font-semibold truncate group-hover:underline underline-offset-4">{doc.title}</span>
//                               <span className="block text-xs text-[#3C507D]">{doc.type}</span>
//                             </span>
//                           </span>
//                           <ArrowUpRight size={16} className="shrink-0 text-[#3C507D] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
//                         </a>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </aside>
//           </div>
//         </div>
//       </section>

//       {/* ===================== CLOSING BAND ===================== */}
//       <section className="bg-[#112250] text-[#F5F0E9] relative overflow-hidden">
//         <div className="ep-grain absolute inset-0 pointer-events-none" />
//         <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
//           <h2 style={SERIF} className="text-4xl sm:text-6xl font-medium leading-[1.02] tracking-tight max-w-2xl">
//             Not the right one? <span className="italic font-normal text-[#E0C58F]">See what else is on.</span>
//           </h2>
//           <Link
//             href="/events"
//             className="group inline-flex items-center gap-3 self-start md:self-auto pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
//           >
//             <span>Browse all events</span>
//             <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//               <ArrowRight size={16} />
//             </span>
//           </Link>
//         </div>
//       </section>

//       {/* ===================== MOBILE STICKY REGISTER BAR ===================== */}
//       {!isRegisterModalOpen && (
//         <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#112250]/95 backdrop-blur border-t border-[#E0C58F]/30 px-4 py-3 flex items-center justify-between gap-3">
//           <div className="min-w-0">
//             <p className="text-sm font-medium text-[#F5F0E9] truncate">{event.title}</p>
//             <p className="text-xs text-[#E0C58F]">{countdown || fullDate}</p>
//           </div>
//           <button
//             onClick={openRegister}
//             className="shrink-0 px-5 py-2.5 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-semibold cursor-pointer"
//           >
//             Register
//           </button>
//         </div>
//       )}

//       {/* ===================== REGISTRATION MODAL ===================== */}
//       {isRegisterModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Register for event">
//           <div
//             className="absolute inset-0 bg-[#112250]/70 backdrop-blur-sm"
//             onClick={() => !isSubmitting && !isSuccess && setIsRegisterModalOpen(false)}
//           />
//           <div className="ep-sheet relative bg-[#F5F0E9] w-full sm:max-w-md rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
//             {/* Header */}
//             <div className="relative bg-[#112250] text-[#F5F0E9] px-7 pt-7 pb-6">
//               <div className="ep-grain absolute inset-0 pointer-events-none" />
//               <div className="relative flex items-start justify-between gap-4">
//                 <div className="min-w-0">
//                   <h3 style={SERIF} className="text-4xl font-medium leading-none">Register</h3>
//                   <p className="text-sm text-[#E0C58F] mt-2 line-clamp-1">{event.title}</p>
//                 </div>
//                 {!isSubmitting && !isSuccess && (
//                   <button
//                     onClick={() => setIsRegisterModalOpen(false)}
//                     aria-label="Close registration"
//                     className="w-9 h-9 rounded-full border border-[#F5F0E9]/30 hover:bg-[#F5F0E9]/10 flex items-center justify-center transition-colors cursor-pointer shrink-0"
//                   >
//                     <X size={16} />
//                   </button>
//                 )}
//               </div>
//             </div>

//             <div className="p-7">
//               {isSuccess ? (
//                 <div className="text-center py-6 space-y-3">
//                   <div className="w-16 h-16 bg-[#E0C58F] rounded-full flex items-center justify-center mx-auto text-[#112250]">
//                     <CheckCircle2 size={30} />
//                   </div>
//                   <h4 style={SERIF} className="text-4xl font-medium text-[#112250]">You&apos;re registered</h4>
//                   <p className="text-sm text-[#3C507D] leading-relaxed max-w-xs mx-auto">
//                     We&apos;ll share event updates with you soon.
//                   </p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleRegisterSubmit} className="space-y-4">
//                   {regError && (
//                     <div className="p-3 bg-[#ECE4D9] border border-[#112250]/30 rounded-xl text-[#112250] text-xs font-semibold flex items-center gap-2" role="alert">
//                       <AlertCircle size={15} className="shrink-0" />
//                       <span>{regError}</span>
//                     </div>
//                   )}

//                   <div>
//                     <label htmlFor="reg-name" className="block text-sm font-medium text-[#112250] mb-1.5">Full name</label>
//                     <input
//                       id="reg-name"
//                       required
//                       type="text"
//                       placeholder="e.g. Rahul Sharma"
//                       value={registrationForm.name}
//                       onChange={(e) => setRegistrationForm({ ...registrationForm, name: e.target.value })}
//                       className={inputCls}
//                     />
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
//                     <div>
//                       <label htmlFor="reg-phone" className="block text-sm font-medium text-[#112250] mb-1.5">Phone number</label>
//                       <input
//                         id="reg-phone"
//                         required
//                         type="tel"
//                         placeholder="+91 9876543210"
//                         value={registrationForm.phone}
//                         onChange={(e) => setRegistrationForm({ ...registrationForm, phone: e.target.value })}
//                         className={inputCls}
//                       />
//                     </div>
//                     <div>
//                       <label htmlFor="reg-dob" className="block text-sm font-medium text-[#112250] mb-1.5">Date of birth</label>
//                       <input
//                         id="reg-dob"
//                         required
//                         type="date"
//                         value={registrationForm.dob}
//                         onChange={(e) => setRegistrationForm({ ...registrationForm, dob: e.target.value })}
//                         className={inputCls}
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label htmlFor="reg-inst" className="block text-sm font-medium text-[#112250] mb-1.5">School / College name</label>
//                     <input
//                       id="reg-inst"
//                       required
//                       type="text"
//                       placeholder="e.g. Govt Model Higher Secondary School"
//                       value={registrationForm.institution}
//                       onChange={(e) => setRegistrationForm({ ...registrationForm, institution: e.target.value })}
//                       className={inputCls}
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     disabled={isSubmitting}
//                     className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
//                   >
//                     {isSubmitting ? (
//                       <><Loader2 size={16} className="animate-spin" /> Registering...</>
//                     ) : (
//                       <><span>Complete registration</span><ArrowRight size={15} /></>
//                     )}
//                   </button>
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
  Projector
} from 'lucide-react';
import { getFromCache, setInCache } from '../../../lib/clientCache';
import LoadingSpinner from '../../../components/LoadingSpinner';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Brand tokens
   ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const EVENT_PAGE_CSS = `
/* One orchestrated entrance, hero only */
@keyframes ep-rise { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ep-arch { from { opacity: 0; transform: translateY(28px) scale(.97); } to { opacity: 1; transform: none; } }
.ep-rise { animation: ep-rise .8s cubic-bezier(.22,1,.36,1) both; }
.ep-arch { animation: ep-arch 1s cubic-bezier(.22,1,.36,1) .15s both; }
.ep-d1 { animation-delay: .05s; } .ep-d2 { animation-delay: .15s; } .ep-d3 { animation-delay: .25s; } .ep-d4 { animation-delay: .35s; }

.ep-root a:focus-visible, .ep-root button:focus-visible, .ep-root input:focus-visible {
  outline: 2px solid #E0C58F; outline-offset: 3px;
}
.ep-grain {
  background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px);
  background-size: 22px 22px;
}
.ep-ticket-notch::before, .ep-ticket-notch::after {
  content: ''; position: absolute; top: -12px; width: 24px; height: 24px; border-radius: 9999px; background: #ECE4D9;
}
.ep-ticket-notch::before { left: -12px; }
.ep-ticket-notch::after { right: -12px; }
@keyframes ep-sheet { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
.ep-sheet { animation: ep-sheet .35s cubic-bezier(.22,1,.36,1) both; }
@media (prefers-reduced-motion: reduce) {
  .ep-rise, .ep-arch, .ep-sheet { animation: none !important; }
}
`;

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
  const d = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const y = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  if (mIdx === -1 || isNaN(d) || isNaN(y)) return null;
  return new Date(y, mIdx, d);
};

/* Small section heading: a short sand rule + serif title */
function SectionTitle({ children, sub }) {
  return (
    <div className="mb-8 sm:mb-10">
      <div className="flex items-center gap-4">
        <h2 style={SERIF} className="text-4xl sm:text-5xl font-medium text-[#112250] leading-none tracking-tight">
          {children}
        </h2>
        <span className="h-px flex-1 bg-[#D9CBC2]" />
      </div>
      {sub && <p className="mt-3 text-sm text-[#3C507D]">{sub}</p>}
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

  // Days-to-go label (computed on the client to avoid hydration mismatch)
  const [countdown, setCountdown] = useState('');
  const [mounted, setMounted] = useState(false);
  const regLockRef = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) {
        setIsRegisterModalOpen(false);
      }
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
    const d = parseEventDate(event.dateDay, event.dateMonth, event.dateYear);
    if (!d) { setCountdown(''); return; }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((d.getTime() - today.getTime()) / 86400000);
    if (diff > 1) setCountdown(`${diff} days to go`);
    else if (diff === 1) setCountdown('Tomorrow');
    else if (diff === 0) setCountdown('Happening today');
    else setCountdown('Event has ended');
  }, [event]);

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    if (regLockRef.current || isSubmitting) return;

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
        body: JSON.stringify({
          name: cleanName,
          phone: cleanPhone,
          dob: cleanDob,
          institution: cleanInst
        })
      });
      if (res.ok) {
        setIsSuccess(true);
        try { localStorage.removeItem('clese_events_cache'); } catch {}
        try { sessionStorage.removeItem('clese_events_cache'); } catch {}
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
        if (isMounted && !hasCached) {
          setError('Error connecting to database');
        }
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
      <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center px-6" style={SANS}>
        <LoadingSpinner message="Loading Event Details..." />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-screen bg-[#112250] text-[#F5F0E9] flex items-center justify-center p-6" style={SANS}>
        <div className="text-center space-y-5 max-w-md">
          <div className="w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center mx-auto">
            <AlertCircle size={26} />
          </div>
          <h2 style={SERIF} className="text-5xl font-medium">Event not found</h2>
          <p className="text-sm text-[#D9CBC2]">The event you are looking for does not exist or has been relocated.</p>
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors"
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

  // Split about text: first paragraph becomes a larger lead
  const aboutParas = aboutText.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const aboutLead = aboutParas[0] || '';
  const aboutRest = aboutParas.slice(1);

  let mainTitle = event.title;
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

  const factItems = [
    { icon: Calendar, label: 'Dates', value: fullDate },
    { icon: MapPin, label: 'Venue', value: venue },
    { icon: Clock, label: 'Time', value: time },
    { icon: Users, label: 'Mode', value: mode },
    { icon: Building, label: 'Organized by', value: organizedBy },
    { icon: User, label: 'Chief guest', value: chiefGuest },
    { icon: Sparkles, label: 'Inauguration', value: inauguration }
  ].filter(item => Boolean(item.value && String(item.value).trim()));

  const inputCls =
    'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/80 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

  const openRegister = () => {
    setRegError('');
    setIsSuccess(false);
    regLockRef.current = false;
    setIsRegisterModalOpen(true);
  };

  return (
    <div className="ep-root min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 pb-24 lg:pb-0" style={SANS}>
      <style dangerouslySetInnerHTML={{ __html: EVENT_PAGE_CSS }} />

      {/* ===================== HERO ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] pt-24 sm:pt-28 lg:pt-32 overflow-hidden">
        <div className="ep-grain absolute inset-0 pointer-events-none" />
        <div className="absolute -top-40 -right-32 w-[560px] h-[560px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">

          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#D9CBC2] mb-10 sm:mb-14">
            <Link href="/" className="inline-flex items-center gap-1.5 hover:text-[#E0C58F] transition-colors">
              <Home size={13} />
              <span>Home</span>
            </Link>
            <span className="opacity-40">/</span>
            <Link href="/events" className="hover:text-[#E0C58F] transition-colors">Events</Link>
            <span className="opacity-40">/</span>
            <span className="text-[#F5F0E9] line-clamp-1 max-w-[220px] sm:max-w-md">{event.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-end">

            {/* Left: title + actions */}
            <div className="lg:col-span-7 pb-4 lg:pb-14">
              <div className="ep-rise ep-d1 flex flex-wrap items-center gap-2.5 mb-6">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-medium">
                  {event.category || event.filterType || 'Event'}
                </span>
                {countdown && (
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E0C58F]/45 text-[#E0C58F] text-sm">
                    <span className="relative flex w-2 h-2">
                      <span className="absolute inset-0 rounded-full bg-[#E0C58F] opacity-60 animate-ping motion-reduce:animate-none" />
                      <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
                    </span>
                    {countdown}
                  </span>
                )}
              </div>

              <h1
                style={SERIF}
                className="ep-rise ep-d2 text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.98] tracking-[-0.025em] font-medium text-[#F5F0E9]"
              >
                {mainTitle}
                {highlightTitle && (
                  <span className="block italic font-normal text-[#E0C58F] mt-1.5">{highlightTitle}</span>
                )}
              </h1>

              {event.subtitle && (
                <p className="ep-rise ep-d3 mt-6 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl">
                  {event.subtitle}
                </p>
              )}

              <div className="ep-rise ep-d4 mt-9 flex flex-wrap items-center gap-3">
                <button
                  onClick={openRegister}
                  className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Register now</span>
                  <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight size={16} />
                  </span>
                </button>
                <button
                  onClick={handleAddToCalendar}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors cursor-pointer"
                >
                  <Calendar size={15} />
                  <span>Add to calendar</span>
                </button>
              </div>
            </div>

            {/* Right: arch poster + big date */}
            <div className="lg:col-span-5 ep-arch relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px]">
                {/* Sand arch outline, offset */}
                <div className="absolute inset-0 translate-x-4 -translate-y-3 rounded-t-[999px] rounded-b-[2rem] border border-[#E0C58F]/60 pointer-events-none" />

                <div className="relative aspect-[4/5] rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-[#3C507D]/40">
                  <img
                    src={event.imageUrl || '/events/conference.jpg'}
                    alt={event.title || 'Event poster'}
                    onError={(e) => { e.currentTarget.src = '/events/conference.jpg'; }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/70 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute top-14 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#F5F0E9]/95 text-[#112250] text-[11px] font-bold tracking-wide whitespace-nowrap">
                    {event.filterType || event.category || 'Featured Event'}
                  </span>
                  {hasHighlights && (
                    <span className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-4 right-4 px-3 py-1 rounded-full bg-[#112250]/85 backdrop-blur-sm border border-[#E0C58F]/40 text-[11px] font-medium text-[#E0C58F]">
                      <Sparkles size={11} />
                      <span>{highlightsData.length} Highlights{hasSpeakers ? ` • ${speakersData.length} Speakers` : ''}</span>
                    </span>
                  )}
                </div>

                {/* The memorable thing: oversized date */}
                <div className="absolute -bottom-6 -left-3 sm:-left-10 bg-[#E0C58F] text-[#112250] rounded-3xl px-6 pt-4 pb-5 shadow-[0_20px_40px_rgba(0,0,0,0.3)]">
                  <span style={SERIF} className="block text-[5.5rem] sm:text-[7rem] font-medium leading-[0.82] tracking-tight">
                    {event.dateDay || '01'}
                  </span>
                  <span className="block mt-2 text-sm font-semibold tracking-wide">
                    {event.dateMonth || 'MAR'} {event.dateYear || ''}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Facts strip */}
          {factItems.length > 0 && (
            <div className="mt-20 sm:mt-24 border-t border-[#F5F0E9]/15 py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-7">
              <h2 style={SERIF} className="col-span-full text-3xl font-medium text-[#F5F0E9]">Event at a glance</h2>
              {factItems.map((item, idx) => (
                <div key={idx} className="flex gap-3.5 items-start min-w-0">
                  <span className="w-10 h-10 rounded-full border border-[#E0C58F]/50 text-[#E0C58F] flex items-center justify-center shrink-0">
                    <item.icon size={17} strokeWidth={1.7} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-[#E0C58F]">{item.label}</p>
                    <p className="text-sm text-[#F5F0E9] leading-snug mt-1">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================== BODY ===================== */}
      <section className="relative bg-[#ECE4D9] py-16 sm:py-24">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">

            {/* Main column: open editorial layout, no card boxes */}
            <div className="lg:col-span-8 space-y-20 sm:space-y-24">

              {/* About */}
              {hasAbout && (
                <div>
                  <SectionTitle>About the event</SectionTitle>
                  <p style={SERIF} className="text-2xl sm:text-[1.9rem] leading-[1.35] text-[#112250] whitespace-pre-line max-w-[34ch] sm:max-w-none">
                    {aboutLead}
                  </p>
                  {aboutRest.length > 0 && (
                    <div className="mt-7 space-y-5 max-w-[68ch] text-[#3C507D] text-base leading-[1.85]">
                      {aboutRest.map((p, i) => (
                        <p key={i} className="whitespace-pre-line">{p}</p>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Highlights */}
              {hasHighlights && (
                <div>
                  <SectionTitle>Event highlights</SectionTitle>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
                    {highlightsData.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-4 py-6 border-t border-[#112250]/15">
                        <span className="w-12 h-12 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center shrink-0">
                          {renderIcon(item.icon, 20)}
                        </span>
                        <div className="min-w-0">
                          <h3 style={SERIF} className="text-2xl font-medium leading-tight text-[#112250]">
                            {item.title}
                          </h3>
                          {item.desc && (
                            <p className="text-sm text-[#3C507D] mt-1.5 leading-relaxed">{item.desc}</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Speakers */}
              {hasSpeakers && (
                <div>
                  <SectionTitle>Key speakers</SectionTitle>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-10">
                    {speakersData.map((spk, idx) => (
                      <article key={idx} className="group">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-2xl bg-[#D9CBC2]">
                          <img
                            src={spk.imageUrl || '/events/e1.png'}
                            referrerPolicy="no-referrer"
                            alt={spk.name || 'Speaker'}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                            onError={(e) => {
                              e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80';
                            }}
                          />
                        </div>
                        <h3 style={SERIF} className="mt-4 text-2xl font-medium text-[#112250] leading-tight">
                          {spk.name || 'Speaker'}
                        </h3>
                        {spk.role && (
                          <p className="text-sm font-medium text-[#3C507D] mt-1 leading-snug">
                            {spk.role.split('\n')[0]}
                          </p>
                        )}
                        {spk.organization && (
                          <p className="text-xs text-[#3C507D]/80 mt-0.5 leading-snug">{spk.organization}</p>
                        )}
                        {spk.bio && (
                          <p className="text-xs text-[#3C507D]/90 leading-relaxed mt-2 line-clamp-3">{spk.bio}</p>
                        )}
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {!hasAbout && !hasHighlights && !hasSpeakers && (
                <div>
                  <SectionTitle>Programme overview</SectionTitle>
                  <p style={SERIF} className="text-2xl leading-snug text-[#112250] max-w-xl">
                    {event.subtitle || 'Full session schedule and programme details will be shared with registered participants.'}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar: ticket */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-[2rem] bg-[#E0C58F] text-[#112250] overflow-hidden shadow-[0_24px_50px_rgba(17,34,80,0.18)]">
                <div className="p-7 sm:p-8">
                  <h3 style={SERIF} className="text-4xl font-medium leading-none">Register for event</h3>

                  {fullDate && (
                    <div className="mt-6 flex items-end gap-3">
                      <span style={SERIF} className="text-6xl font-medium leading-[0.8]">{event.dateDay}</span>
                      <span className="text-sm font-semibold pb-0.5">
                        {event.dateMonth} {event.dateYear}
                        {time && <span className="block font-normal text-[#112250]/75 mt-0.5">{time}</span>}
                      </span>
                    </div>
                  )}
                </div>

                {/* Perforation */}
                <div className="ep-ticket-notch relative border-t-2 border-dashed border-[#112250]/30 mx-0" />

                <div className="p-7 sm:p-8 pt-6 space-y-3">
                  <button
                    onClick={openRegister}
                    className="group w-full py-3.5 px-6 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Register now</span>
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </button>
                  <button
                    onClick={handleAddToCalendar}
                    className="w-full py-3 px-6 rounded-full border border-[#112250]/35 hover:bg-[#112250]/10 text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Calendar size={15} />
                    <span>Add to calendar</span>
                  </button>
                  {closingDate && (
                    <p className="text-xs text-center text-[#112250]/80 pt-1">
                      Registration closes on <span className="font-semibold">{closingDate}</span>
                    </p>
                  )}
                </div>
              </div>

              {resources.length > 0 && (
                <div className="rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-7">
                  <h3 style={SERIF} className="text-3xl font-medium">Event resources</h3>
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
                            <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center shrink-0">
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
              )}
            </aside>
          </div>
        </div>
      </section>

      {/* ===================== CLOSING BAND ===================== */}
      <section className="bg-[#112250] text-[#F5F0E9] relative overflow-hidden">
        <div className="ep-grain absolute inset-0 pointer-events-none" />
        <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-14 flex">
          
          <Link
            href="/events"
            className="group inline-flex items-center gap-3 self-start md:self-auto pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
          >
            <span>Explore all upcoming events</span>
            <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <ArrowRight size={16} />
            </span>
          </Link>
        </div>
      </section>

      {/* ===================== MOBILE STICKY REGISTER BAR (portaled to document.body) ===================== */}
      {mounted && !isRegisterModalOpen && createPortal(
        <div className="lg:hidden fixed bottom-0 inset-x-0 z-[9990] bg-[#112250]/95 backdrop-blur border-t border-[#E0C58F]/30 px-4 py-3 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[#F5F0E9] truncate">{event.title}</p>
            <p className="text-xs text-[#E0C58F]">{countdown || fullDate}</p>
          </div>
          <button
            onClick={openRegister}
            className="shrink-0 px-5 py-2.5 rounded-full bg-[#E0C58F] text-[#112250] text-sm font-semibold cursor-pointer"
          >
            Register
          </button>
        </div>,
        document.body
      )}

      {/* ===================== REGISTRATION MODAL (portaled to document.body, centered in viewport) ===================== */}
      {mounted && isRegisterModalOpen && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Register for event">
          <div
            className="fixed inset-0 bg-[#112250]/70 backdrop-blur-sm"
            onClick={() => !isSubmitting && !isSuccess && setIsRegisterModalOpen(false)}
          />
          <div className="ep-sheet relative z-10 bg-[#F5F0E9] w-full max-w-md rounded-[2rem] shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto border border-[#D9CBC2]">
            {/* Header */}
            <div className="relative bg-[#112250] text-[#F5F0E9] px-7 pt-7 pb-6">
              <div className="ep-grain absolute inset-0 pointer-events-none" />
              <div className="relative flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 style={SERIF} className="text-4xl font-medium leading-none">Register for event</h3>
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
                  <div className="w-16 h-16 bg-[#E0C58F] rounded-full flex items-center justify-center mx-auto text-[#112250]">
                    <CheckCircle2 size={30} />
                  </div>
                  <h4 style={SERIF} className="text-4xl font-medium text-[#112250]">You&apos;re registered</h4>
                  <p className="text-sm text-[#3C507D] leading-relaxed max-w-xs mx-auto">
                    Thank you for registering. Cohort updates and event details will be shared with you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  {regError && (
                    <div className="p-3 bg-[#ECE4D9] border border-[#112250]/30 rounded-xl text-[#112250] text-xs font-semibold flex items-center gap-2" role="alert">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{regError}</span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="reg-name" className="block text-sm font-medium text-[#112250] mb-1.5">Full name</label>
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
                      <label htmlFor="reg-phone" className="block text-sm font-medium text-[#112250] mb-1.5">Phone number</label>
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
                      <label htmlFor="reg-dob" className="block text-sm font-medium text-[#112250] mb-1.5">Date of birth</label>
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
                    <label htmlFor="reg-inst" className="block text-sm font-medium text-[#112250] mb-1.5">School / College name</label>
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
                    className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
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