// 'use client';
// import React, { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import {
//   Mail,
//   MapPin,
//   Send,
//   CheckCircle2,
//   Building2,
//   Clock,
//   ArrowRight,
//   BookOpen,
//   Users,
//   Lightbulb,
//   Leaf,
//   AlertCircle,
//   User,
//   ListFilter,
//   ChevronDown
// } from 'lucide-react';

// /* Shared typography matching Home page */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const CONTACT_CSS = `
// @keyframes ct-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
// @keyframes ct-line  { from { transform: translateY(108%); } to { transform: none; } }
// @keyframes ct-arch  { from { opacity: 0; transform: translateY(32px); } to { opacity: 1; transform: none; } }
// @keyframes ct-draw  { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
// @keyframes ct-marq  { to { transform: translateX(-50%); } }
// @keyframes ct-spin  { to { transform: rotate(360deg); } }
// @keyframes ct-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-36px,26px); } }
// @keyframes ct-ping  { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }

// .ct-rise  { animation: ct-rise .8s cubic-bezier(.22,1,.36,1) both; }
// .ct-line  { animation: ct-line 1s cubic-bezier(.22,1,.36,1) both; }
// .ct-arch  { animation: ct-arch .9s cubic-bezier(.22,1,.36,1) both; }
// .ct-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ct-draw 1.2s cubic-bezier(.65,0,.35,1) 1s forwards; }
// .ct-marq  { animation: ct-marq 42s linear infinite; }
// .ct-marq:hover { animation-play-state: paused; }
// .ct-spin  { animation: ct-spin 55s linear infinite; }
// .ct-drift { animation: ct-drift 16s ease-in-out infinite; }
// .ct-ping  { animation: ct-ping 2s ease-out infinite; }

// .ct-shine { position: relative; overflow: hidden; }
// .ct-shine::after {
//   content: ''; position: absolute; inset: 0; pointer-events: none;
//   background: linear-gradient(110deg, transparent 32%, rgba(255,255,255,.45) 50%, transparent 68%);
//   transform: translateX(-130%); transition: transform .9s ease;
// }
// .ct-shine:hover::after { transform: translateX(130%); }
// .ct-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }

// @media (prefers-reduced-motion: reduce) {
//   .ct-rise,.ct-line,.ct-arch,.ct-marq,.ct-spin,.ct-drift,.ct-ping { animation: none !important; }
//   .ct-draw { stroke-dashoffset: 0; animation: none !important; }
//   .ct-shine::after { display: none; }
// }
// `;

// function ScrollProgressBar() {
//   const barRef = useRef(null);
//   useEffect(() => {
//     let raf = 0;
//     const update = () => {
//       raf = 0;
//       const el = barRef.current;
//       if (!el) return;
//       const max = document.documentElement.scrollHeight - window.innerHeight;
//       const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
//       el.style.transform = `scaleX(${p})`;
//     };
//     const onScroll = () => {
//       if (!raf) raf = requestAnimationFrame(update);
//     };
//     update();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     window.addEventListener('resize', onScroll, { passive: true });
//     return () => {
//       if (raf) cancelAnimationFrame(raf);
//       window.removeEventListener('scroll', onScroll);
//       window.removeEventListener('resize', onScroll);
//     };
//   }, []);
//   return (
//     <div className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent" aria-hidden="true">
//       <div
//         ref={barRef}
//         className="h-full w-full origin-left bg-gradient-to-r from-[#E0C58F] via-[#F2D9A6] to-[#E0C58F] transition-transform duration-75"
//         style={{ transform: 'scaleX(0)' }}
//       />
//     </div>
//   );
// }

// export default function ContactPage() {
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     subject: 'General Enquiry',
//     organization: '',
//     message: ''
//   });
//   const [submitted, setSubmitted] = useState(false);
//   const [errorMessage, setErrorMessage] = useState('');
//   const [isSubmitting, setIsSubmitting] = useState(false);

//   useEffect(() => {
//     if (typeof window === 'undefined') return;
//     const action = new URLSearchParams(window.location.search).get('action');
//     if (action === 'enroll') {
//       const timer = setTimeout(() => {
//         const el = document.getElementById('contact-form-section');
//         if (el) {
//           el.scrollIntoView({ behavior: 'smooth', block: 'start' });
//         }
//       }, 180);
//       return () => clearTimeout(timer);
//     }
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.message) return;

//     setIsSubmitting(true);
//     setErrorMessage('');
//     try {
//       const res = await fetch('/api/enquiries', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(form)
//       });

//       if (res.ok) {
//         setSubmitted(true);
//         setTimeout(() => {
//           setSubmitted(false);
//           setForm({ name: '', email: '', subject: 'General Enquiry', organization: '', message: '' });
//         }, 4500);
//       } else {
//         const errData = await res.json().catch(() => ({}));
//         setErrorMessage(errData.error || 'Something went wrong. Please try again.');
//       }
//     } catch (error) {
//       console.warn('Enquiry submission notice:', error?.message || error);
//       setErrorMessage('Failed to send message. Please check your connection.');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const scrollToForm = () => {
//     const el = document.getElementById('contact-form-section');
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }
//   };

//   const scrollToOffice = () => {
//     const el = document.getElementById('director-office-card');
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth', block: 'start' });
//     }
//   };

//   return (
//     <div
//       className="min-h-screen bg-[#F5F0E9] text-[#112250] relative overflow-x-clip selection:bg-[#E0C58F]/60 selection:text-[#112250]"
//       style={SANS}
//     >
//       <style dangerouslySetInnerHTML={{ __html: CONTACT_CSS }} />
//       <ScrollProgressBar />

//       {/* ========================================================================= */}
//       {/* 1. HERO SECTION (LIGHT EDITORIAL THEME)                                   */}
//       {/* ========================================================================= */}
//       <section className="relative bg-[#F5F0E9] text-[#112250] overflow-hidden border-b border-[#D9CBC2]">
//         <div
//           className="absolute inset-0 pointer-events-none opacity-60"
//           style={{
//             backgroundImage:
//               'linear-gradient(to right, rgba(60,80,125,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,80,125,0.05) 1px, transparent 1px)',
//             backgroundSize: '56px 56px'
//           }}
//         />
//         <div className="ct-drift absolute -top-40 right-[-8%] w-[560px] h-[560px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
//         <div className="ct-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

//         <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-14 sm:pb-20">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

//             <div className="lg:col-span-6 space-y-5">
//               <div className="ct-rise flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#3C507D]" style={{ animationDelay: '.05s' }}>
//                 <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
//                 <span className="text-[#D9CBC2]">/</span>
//                 <span className="text-[#112250] font-semibold">Contact</span>
//                 <span className="inline-flex items-center gap-2 ml-1 px-3 py-1 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[11px] text-[#112250]">
//                   <span className="relative flex w-2 h-2">
//                     <span className="ct-ping absolute inset-0 rounded-full bg-[#E0C58F]" />
//                     <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
//                   </span>
//                   Official Desk
//                 </span>
//               </div>

//               <div className="ct-rise flex items-center gap-2" style={{ animationDelay: '.12s' }}>
//                 <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
//                   CONNECT &bull; COLLABORATE &bull; ENGAGE
//                 </span>
//                 <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
//               </div>

//               <h1
//                 style={SERIF}
//                 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.03] font-medium text-[#112250] tracking-tight"
//               >
//                 <span className="block overflow-hidden pb-[0.08em]">
//                   <span className="ct-line block" style={{ animationDelay: '.18s' }}>
//                     Get in Touch with
//                   </span>
//                 </span>
//                 <span className="relative inline-block">
//                   <span className="block overflow-hidden pb-[0.14em] pr-2">
//                     <span className="ct-line block italic font-normal text-[#3C507D]" style={{ animationDelay: '.34s' }}>
//                       LEnSE.
//                     </span>
//                   </span>
//                   <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
//                     <path className="ct-draw" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
//                   </svg>
//                 </span>
//               </h1>

//               <p className="ct-rise text-[#3C507D] text-base sm:text-lg leading-relaxed max-w-xl font-normal" style={{ animationDelay: '.5s' }}>
//                 We welcome academic collaborations, research partnerships, institutional inquiries, and invitations for school STEM camps across Kerala and beyond.
//               </p>

//               <div className="ct-rise flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: '.62s' }}>
//                 <button
//                   onClick={scrollToForm}
//                   className="ct-shine group inline-flex items-center justify-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold shadow-[0_14px_30px_rgba(17,34,80,0.16)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] cursor-pointer"
//                 >
//                   <span>Send a Message</span>
//                   <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//                     <ArrowRight size={14} />
//                   </span>
//                 </button>

//                 <button
//                   onClick={scrollToOffice}
//                   className="ct-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FDFBF7] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250] text-sm font-semibold shadow-xs transition-all duration-300 active:scale-[0.98] cursor-pointer"
//                 >
//                   <Building2 size={15} />
//                   <span>Director&apos;s Office</span>
//                 </button>
//               </div>
//             </div>

//             {/* Right Rectangular Campus Photo */}
//             <div className="lg:col-span-6">
//               <div className="ct-arch group/hero relative w-full" style={{ animationDelay: '.28s' }}>
//                 <svg
//                   className="ct-spin pointer-events-none absolute -top-8 -right-6 w-36 h-36 text-[#E0C58F]/70 hidden sm:block z-0"
//                   viewBox="0 0 120 120"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
//                   <circle cx="60" cy="6" r="3" fill="#112250" />
//                 </svg>
//                 <div className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-[2rem] border-2 border-[#E0C58F]/85 pointer-events-none transition-transform duration-500 group-hover/hero:translate-x-3 group-hover/hero:translate-y-3" />

//                 <div className="ct-shine relative w-full h-[280px] sm:h-[360px] lg:h-[420px] rounded-[1.75rem] overflow-hidden shadow-[0_24px_56px_rgba(17,34,80,0.14)] border-4 border-[#FDFBF7] ring-1 ring-[#D9CBC2] bg-[#ECE4D9]">
//                   <img
//                     src="https://images.pexels.com/photos/5636692/pexels-photo-5636692.jpeg"
//                     alt="LEnSE Campus at University of Kerala"
//                     className="w-full h-full object-cover object-center group-hover/hero:scale-105 transition-transform duration-700 ease-out"
//                     onError={(e) => {
//                       e.currentTarget.onerror = null;
//                       e.currentTarget.src = '/campus_building.jpg';
//                     }}
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/20 via-transparent to-transparent pointer-events-none" />
//                 </div>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Gold Sand Architectural Marquee Ribbon */}
//         <div className="relative overflow-hidden bg-[#E0C58F] text-[#112250] border-t border-[#112250]/10 py-3">
//           <div className="ct-marq flex w-max items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
//             {[0, 1].map((dup) => (
//               <div key={dup} className="flex items-center gap-8 shrink-0">
//                 <span>Academic Collaborations</span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
//                 <span>School STEM Camps</span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
//                 <span>Teacher Capacity Building</span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
//                 <span>Research Enquiries</span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
//                 <span>University of Kerala</span>
//                 <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <div className="relative z-10 bg-[#ECE4D9]/45 py-14 sm:py-20">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">

//           {/* ========================================================================= */}
//           {/* 2. FOUR QUICK CONTACT CAPSULE DOCK                                        */}
//           {/* ========================================================================= */}
//           <div className="relative z-20 max-w-6xl mx-auto">
//             <div className="p-2.5 sm:p-3 rounded-3xl bg-[#FDFBF7] border border-[#D9CBC2] shadow-[0_12px_34px_rgba(17,34,80,0.06)]">
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/60">

//                 {/* 1. Email Us */}
//                 <div className="flex flex-col items-center text-center py-5 px-4 hover:bg-[#ECE4D9]/55 rounded-2xl transition-all duration-200 group">
//                   <div className="w-11 h-11 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-3 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#E0C58F] transition-all duration-200">
//                     <Mail size={18} strokeWidth={1.8} />
//                   </div>
//                   <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
//                     Email Us
//                   </span>
//                   <a href="mailto:lenseedu24@gmail.com" className="text-xs text-[#3C507D] hover:text-[#112250] font-medium leading-tight">
//                     lenseedu24@gmail.com
//                   </a>
//                   <span className="text-[10.5px] text-[#3C507D]/80 font-normal mt-1">Official enquiries</span>
//                 </div>

//                 {/* 2. Visit Campus */}
//                 <div className="flex flex-col items-center text-center py-5 px-4 hover:bg-[#ECE4D9]/55 rounded-2xl transition-all duration-200 group">
//                   <div className="w-11 h-11 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-3 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#E0C58F] transition-all duration-200">
//                     <MapPin size={18} strokeWidth={1.8} />
//                   </div>
//                   <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
//                     Visit Campus
//                   </span>
//                   <p className="text-xs text-[#3C507D] font-normal leading-tight">
//                     Kariavattom Campus, TVM
//                   </p>
//                   <a
//                     href="https://maps.google.com/?q=University+of+Kerala+Kariavattom+Campus"
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#112250] hover:text-[#3C507D] mt-1 group/link"
//                   >
//                     <span>View on Maps</span>
//                     <ArrowRight size={11} className="group-hover/link:translate-x-0.5 transition-transform" />
//                   </a>
//                 </div>

//                 {/* 3. Centre Office */}
//                 <div className="flex flex-col items-center text-center py-5 px-4 hover:bg-[#ECE4D9]/55 rounded-2xl transition-all duration-200 group">
//                   <div className="w-11 h-11 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-3 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#E0C58F] transition-all duration-200">
//                     <Building2 size={18} strokeWidth={1.8} />
//                   </div>
//                   <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
//                     Centre Office
//                   </span>
//                   <p className="text-xs text-[#3C507D] font-normal leading-tight">
//                     Dept. of Education, TVM
//                   </p>
//                   <a
//                     href="#director-office-card"
//                     className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#112250] hover:text-[#3C507D] mt-1 group/link"
//                   >
//                     <span>Get Directions</span>
//                     <ArrowRight size={11} className="group-hover/link:translate-x-0.5 transition-transform" />
//                   </a>
//                 </div>

//                 {/* 4. Office Hours */}
//                 <div className="flex flex-col items-center text-center py-5 px-4 hover:bg-[#ECE4D9]/55 rounded-2xl transition-all duration-200 group">
//                   <div className="w-11 h-11 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-3 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#E0C58F] transition-all duration-200">
//                     <Clock size={18} strokeWidth={1.8} />
//                   </div>
//                   <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
//                     Office Hours
//                   </span>
//                   <p className="text-xs text-[#3C507D] font-normal leading-tight">
//                     09:30 AM – 05:00 PM
//                   </p>
//                   <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F] font-semibold text-[10px]">
//                     Mon – Fri
//                   </span>
//                 </div>

//               </div>
//             </div>
//           </div>

//           {/* ========================================================================= */}
//           {/* 3. MAIN INTERACTIVE FORM & DIRECTOR OFFICE GRID                           */}
//           {/* ========================================================================= */}
//           <div id="contact-form-section" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">

//             {/* Left Column: Contact Form (7 cols) */}
//             <div className="lg:col-span-7 rounded-[2rem] bg-[#FDFBF7] border border-[#D9CBC2] p-6 sm:p-10 shadow-[0_18px_48px_rgba(17,34,80,0.07)] relative overflow-hidden space-y-6">

//               <div className="space-y-2 relative z-10">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
//                     DIRECT ENQUIRY
//                   </span>
//                   <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
//                 </div>
//                 <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
//                   Send us a <span className="italic font-normal text-[#3C507D]">Message.</span>
//                 </h2>
//                 <p className="text-xs sm:text-sm text-[#3C507D] font-normal leading-relaxed max-w-lg">
//                   Submit your query, institutional collaboration proposal, or camp request. We typically respond within 1–2 working days.
//                 </p>
//               </div>

//               {submitted ? (
//                 <div className="p-10 rounded-3xl bg-[#F5F0E9] border border-[#E0C58F] text-center space-y-4 mt-4 animate-in fade-in zoom-in-95 duration-500">
//                   <div className="w-16 h-16 bg-[#112250] rounded-full flex items-center justify-center text-[#E0C58F] mx-auto shadow-md">
//                     <CheckCircle2 size={32} />
//                   </div>
//                   <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250]">Message Received!</h3>
//                   <p className="text-xs sm:text-sm text-[#3C507D] max-w-sm mx-auto font-normal">
//                     Your enquiry has been securely sent to the Director&apos;s Office. We will contact you shortly at <span className="font-semibold text-[#112250]">{form.email}</span>.
//                   </p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
//                   {errorMessage && (
//                     <div className="p-4 rounded-2xl bg-[#D9CBC2]/45 border border-[#3C507D] text-[#112250] text-xs font-semibold flex items-center gap-2.5">
//                       <AlertCircle size={16} className="shrink-0" />
//                       <span>{errorMessage}</span>
//                     </div>
//                   )}

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div className="space-y-1.5">
//                       <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
//                         Your Name <span className="text-[#112250]">*</span>
//                       </label>
//                       <div className="relative group/input">
//                         <input
//                           type="text"
//                           required
//                           value={form.name}
//                           onChange={(e) => setForm({ ...form, name: e.target.value })}
//                           className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-1.5">
//                       <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
//                         Email Address <span className="text-[#112250]">*</span>
//                       </label>
//                       <div className="relative group/input">
//                         <input
//                           type="email"
//                           required
//                           value={form.email}
//                           onChange={(e) => setForm({ ...form, email: e.target.value })}
//                           className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
//                         />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//                     <div className="space-y-1.5">
//                       <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
//                         Organization / School
//                       </label>
//                       <div className="relative group/input">
//                         <input
//                           type="text"
//                           value={form.organization}
//                           onChange={(e) => setForm({ ...form, organization: e.target.value })}
//                           className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
//                         />
//                       </div>
//                     </div>

//                     <div className="space-y-1.5">
//                       <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
//                         Inquiry Category
//                       </label>
//                       <div className="relative">
//                         <ListFilter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D] pointer-events-none" />
//                         <select
//                           value={form.subject}
//                           onChange={(e) => setForm({ ...form, subject: e.target.value })}
//                           className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all cursor-pointer appearance-none"
//                         >
//                           <option value="General Enquiry">General Enquiry</option>
//                           <option value="Research Collaboration">Research &amp; Academic Collaboration</option>
//                           <option value="School STEM Camp Request">School STEM Camp / Workshop Request</option>
//                           <option value="Teacher Development">Teacher Capacity Building Program</option>
//                           <option value="Scholar Connect">Scholar Connect Series Participation</option>
//                         </select>
//                         <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3C507D] pointer-events-none" />
//                       </div>
//                     </div>
//                   </div>

//                   <div className="space-y-1.5">
//                     <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
//                       Message Details <span className="text-[#112250]">*</span>
//                     </label>
//                     <textarea
//                       required
//                       rows={5}
//                       maxLength={500}
//                       value={form.message}
//                       onChange={(e) => setForm({ ...form, message: e.target.value })}
//                       className="w-full p-4 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 resize-y transition-all min-h-[140px]"
//                     />
//                     <div className="text-right">
//                       <span className="text-[11px] text-[#3C507D]/80 font-mono">{form.message.length}/500</span>
//                     </div>
//                   </div>

//                   <div className="pt-2">
//                     <button
//                       type="submit"
//                       disabled={isSubmitting}
//                       className="ct-shine px-8 py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] font-semibold text-xs sm:text-sm tracking-wide inline-flex items-center justify-center gap-2.5 shadow-[0_12px_28px_rgba(17,34,80,0.16)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
//                     >
//                       <Send size={14} />
//                       <span>{isSubmitting ? 'Sending...' : 'Submit Message'}</span>
//                       <ArrowRight size={14} />
//                     </button>
//                   </div>
//                 </form>
//               )}
//             </div>

//             {/* Right Column: Director Office Card & Academic Partners (5 cols) */}
//             <div className="lg:col-span-5 space-y-6">

//               {/* DIRECTOR OFFICE CARD */}
//               <div
//                 id="director-office-card"
//                 className="scroll-mt-28 rounded-[2rem] bg-[#FDFBF7] border border-[#D9CBC2] hover:border-[#E0C58F] p-6 sm:p-8 space-y-6 shadow-[0_18px_48px_rgba(17,34,80,0.07)] transition-all duration-300 group"
//               >
//                 <div className="flex items-center gap-5">
//                   <div className="relative shrink-0">
//                     <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#E0C58F] shadow-sm bg-[#F5F0E9]">
//                       <img
//                         src="/divya1.png"
//                         alt="Dr. Divya C. Senan"
//                         className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
//                       />
//                     </div>
//                   </div>

//                   <div className="space-y-1 flex-1 min-w-0">
//                     <div className="flex items-center gap-2 mb-0.5">
//                       <span className="text-[10px] font-semibold tracking-[0.22em] text-[#3C507D] uppercase">
//                         DIRECTOR&apos;S OFFICE
//                       </span>
//                       <span className="w-6 h-[1.5px] bg-[#E0C58F]" />
//                     </div>
//                     <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal leading-snug text-[#112250] tracking-tight">
//                       Dr. Divya C. Senan
//                     </h3>
//                     <p className="text-xs sm:text-sm text-[#3C507D] font-medium leading-relaxed">
//                       Director, CLESE
//                     </p>
//                     <p className="text-xs text-[#3C507D] font-normal leading-tight">
//                       Associate Professor, University of Kerala
//                     </p>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   {[
//                     { icon: Building2, label: 'Centre', value: 'Centre for Learning Engineering & Sustainability Education' },
//                     { icon: MapPin, label: 'Location', value: 'Dept. of Education, Kariavattom Campus, TVM – 695581' },
//                     { icon: Mail, label: 'Email', value: 'lenseedu24@gmail.com', isLink: true }
//                   ].map((item, idx) => (
//                     <div key={idx} className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5F0E9]/80 border border-[#D9CBC2]/70 hover:border-[#E0C58F] transition-all duration-200">
//                       <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
//                         <item.icon size={17} strokeWidth={1.8} />
//                       </div>
//                       <div className="space-y-0.5 min-w-0">
//                         <span className="block text-[10px] font-semibold text-[#3C507D] uppercase tracking-wider">{item.label}</span>
//                         {item.isLink ? (
//                           <a href={`mailto:${item.value}`} className="text-[#112250] font-medium text-xs block hover:text-[#3C507D] transition-colors truncate">{item.value}</a>
//                         ) : (
//                           <span className="text-[#3C507D] text-xs font-normal leading-snug block">{item.value}</span>
//                         )}
//                       </div>
//                     </div>
//                   ))}
//                 </div>

//                 <div className="pt-1">
//                   <a
//                     href="mailto:lenseedu24@gmail.com"
//                     className="ct-shine w-full py-3.5 px-6 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] font-semibold text-xs sm:text-[13px] tracking-wide text-center flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all duration-200 active:scale-[0.98] cursor-pointer"
//                   >
//                     <Mail size={15} />
//                     <span>Email Director</span>
//                     <ArrowRight size={14} />
//                   </a>
//                 </div>
//               </div>

//               {/* ACADEMIC PARTNERS CARD */}

//               <div className="rounded-[2rem] bg-[#FDFBF7] border border-[#D9CBC2] p-6 sm:p-7 shadow-[0_18px_48px_rgba(17,34,80,0.07)] space-y-4">
//                 <div className="flex items-center justify-between pb-2 border-b border-[#D9CBC2]/60">
//                   <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#112250] tracking-tight flex items-center gap-2.5">
//                     <Users size={19} className="text-[#3C507D]" />
//                     <span>Academic Partners</span>
//                   </h3>
//                 </div>

//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
//                   {[
//                     { name: 'SIET Kerala', sub: 'Govt. of Kerala', img: '/siet_kerala.png' },
//                     { name: 'Clarkson University', sub: 'STEM Curriculum, USA', img: '/cu.png' },
//                     { name: 'ICSSR New Delhi', sub: 'Social Science Research', img: '/ICSSR.png' },
//                     { name: 'Child Dev Centre', sub: 'Kerala Association', img: '/cdc.png' }
//                   ].map((partner, idx) => (
//                     <div key={idx} className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F5F0E9]/85 border border-[#D9CBC2]/70 hover:border-[#E0C58F] hover:-translate-y-0.5 transition-all duration-200 cursor-default">
//                       <div className="w-11 h-11 rounded-full bg-[#F5F0E9] border border-[#E0C58F] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
//                         <img
//                           src={partner.img}
//                           alt={partner.name}
//                           loading="lazy"
//                           className="w-full h-full object-contain"
//                         />
//                       </div>
//                       <div className="min-w-0">
//                         <span className="block font-medium text-[#112250] leading-tight truncate">{partner.name}</span>
//                         <span className="block text-[10.5px] font-normal text-[#3C507D] truncate">{partner.sub}</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//             </div>
//           </div>

//           {/* ========================================================================= */}
//           {/* 4. BOTTOM VALUE BANNER (HOME NAVY BANNER THEME)                           */}
//           {/* ========================================================================= */}
//           <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 shadow-[0_24px_56px_rgba(17,34,80,0.25)] relative overflow-hidden">
//             <div className="ct-grain absolute inset-0 pointer-events-none" />
//             <div className="ct-drift absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/20 rounded-full blur-3xl pointer-events-none" />
//             <div className="ct-drift absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />
//             <svg
//               className="ct-spin pointer-events-none -bottom-10 -right-10 w-44 h-44 text-[#E0C58F]/20 absolute hidden md:block"
//               viewBox="0 0 120 120"
//               fill="none"
//               aria-hidden="true"
//             >
//               <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
//             </svg>

//             <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">

//               <div className="lg:col-span-5 space-y-3">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#E0C58F] uppercase">
//                     OUR CORE COMMITMENT
//                   </span>
//                   <span className="w-8 h-[1.5px] bg-[#E0C58F]/70" />
//                 </div>
//                 <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] leading-[1.15] tracking-tight">
//                   &ldquo;Knowledge shared today<br />
//                   builds a more equitable and<br />
//                   <span className="italic font-normal text-[#E0C58F]">sustainable tomorrow.&rdquo;</span>
//                 </h2>
//               </div>

//               <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
//                 {[
//                   { icon: BookOpen, title: 'Open Access', sub: 'For all learners' },
//                   { icon: Users, title: 'Stronger Communities', sub: 'Social empowerment' },
//                   { icon: Lightbulb, title: 'Innovative Education', sub: 'Hands-on pedagogy' },
//                   { icon: Leaf, title: 'Sustainable Impact', sub: 'Long-term change' }
//                 ].map((pill, idx) => (
//                   <div key={idx} className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md border border-[#F5F0E9]/15 hover:border-[#E0C58F] hover:-translate-y-0.5 transition-all duration-200 group">
//                     <div className="w-11 h-11 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center mb-3 transition-all duration-200">
//                       <pill.icon size={20} strokeWidth={1.8} />
//                     </div>
//                     <span className="text-xs sm:text-[13px] text-[#F5F0E9] font-medium leading-tight block mb-0.5">
//                       {pill.title}
//                     </span>
//                     <span className="text-[11px] text-[#D9CBC2] font-normal leading-tight block">
//                       {pill.sub}
//                     </span>
//                   </div>
//                 ))}
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


'use client';
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Mail, MapPin, Send, Building2, Clock, ArrowRight, BookOpen, Users, Lightbulb, Leaf,
  AlertCircle, ChevronDown, ChevronUp, Copy, Check, Loader2, ArrowUpRight
} from 'lucide-react';

const EMAIL = 'lenseedu24@gmail.com';
const MAX = 500;

const CONTACT_CSS = `
@keyframes ct-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ct-line  { from { transform: translateY(108%); } to { transform: none; } }
@keyframes ct-arch  { from { opacity: 0; transform: translateY(32px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes ct-draw  { to { stroke-dashoffset: 0; } }
@keyframes ct-marq  { to { transform: translateX(-50%); } }
@keyframes ct-spin  { to { transform: rotate(360deg); } }
@keyframes ct-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-36px,26px); } }
@keyframes ct-ping  { 0% { transform: scale(1); opacity: .7; } 100% { transform: scale(2.4); opacity: 0; } }
@keyframes ct-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
@keyframes ct-pop   { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: none; } }
@keyframes ct-shake { 0%,100% { transform: none; } 20%,60% { transform: translateX(-6px); } 40%,80% { transform: translateX(6px); } }
@keyframes ct-flow  { to { background-position: 200% 0; } }

.ct-rise  { animation: ct-rise .8s cubic-bezier(.22,1,.36,1) both; }
.ct-line  { animation: ct-line 1s cubic-bezier(.22,1,.36,1) both; }
.ct-arch  { animation: ct-arch .9s cubic-bezier(.22,1,.36,1) both; }
.ct-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ct-draw 1.2s cubic-bezier(.65,0,.35,1) 1s forwards; }
.ct-draw-fast { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ct-draw .7s cubic-bezier(.65,0,.35,1) .25s forwards; }
.ct-marq  { animation: ct-marq 42s linear infinite; }
.ct-marq:hover { animation-play-state: paused; }
.ct-spin  { animation: ct-spin 55s linear infinite; }
.ct-drift { animation: ct-drift 16s ease-in-out infinite; }
.ct-ping  { animation: ct-ping 2s ease-out infinite; }
.ct-float { animation: ct-float 6s ease-in-out infinite; }
.ct-pop   { animation: ct-pop .5s cubic-bezier(.22,1,.36,1) both; }
.ct-shake { animation: ct-shake .45s ease; }
.ct-flow  { background-size: 200% 100%; animation: ct-flow 6s linear infinite; }

.ct-shine { position: relative; overflow: hidden; }
.ct-shine::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 32%, rgba(255,255,255,.45) 50%, transparent 68%);
  transform: translateX(-130%); transition: transform .9s ease;
}
.ct-shine:hover::after { transform: translateX(130%); }
.ct-spot { position: relative; }
.ct-spot::before {
  content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit; opacity: 0;
  background: radial-gradient(280px circle at var(--sx,50%) var(--sy,50%), rgba(224,197,143,.28), transparent 62%);
  transition: opacity .3s ease;
}
.ct-spot:hover::before { opacity: 1; }
.ct-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }

@media (prefers-reduced-motion: reduce) {
  .ct-rise,.ct-line,.ct-arch,.ct-marq,.ct-spin,.ct-drift,.ct-ping,.ct-float,.ct-pop,.ct-shake,.ct-flow { animation: none !important; }
  .ct-draw,.ct-draw-fast { stroke-dashoffset: 0; animation: none !important; }
  .ct-shine::after { display: none; }
}
`;

const FOCUS = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E0C58F]';
const CARD = 'rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_18px_48px_rgba(17,34,80,0.07)]';

const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};
const reduced = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });

function Reveal({ children, delay = 0, variant = 'up', className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced() || typeof IntersectionObserver === 'undefined') {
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
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const from = { up: 'translate3d(0,26px,0)', left: 'translate3d(-28px,0,0)', right: 'translate3d(28px,0,0)', scale: 'scale(.96)' }[variant] || 'none';
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : from,
        transition: 'opacity .8s cubic-bezier(.22,1,.36,1), transform .8s cubic-bezier(.22,1,.36,1)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  );
}

function ScrollDock() {
  const barRef = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      setVisible(window.scrollY > 520);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <>
      <div className="fixed top-0 inset-x-0 z-50 h-[3px] pointer-events-none" aria-hidden="true">
        <div ref={barRef} className="h-full w-full origin-left bg-gradient-to-r from-[#E0C58F] via-[#F2D9A6] to-[#112250] shadow-[0_0_12px_rgba(224,197,143,.8)]" style={{ transform: 'scaleX(0)' }} />
      </div>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' })}
        className={`fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#112250] text-[#E0C58F] shadow-[0_14px_30px_rgba(17,34,80,.3)] flex items-center justify-center hover:-translate-y-1 hover:bg-[#3C507D] transition-all duration-500 cursor-pointer ${FOCUS}`}
        style={{ opacity: visible ? 1 : 0, transform: visible ? undefined : 'translateY(20px)', pointerEvents: visible ? 'auto' : 'none' }}
      >
        <ChevronUp size={18} />
      </button>
    </>
  );
}

/* null until mounted (no hydration mismatch). Hours: Mon–Fri 09:30–17:00 IST */
function useOpenNow() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const calc = () => {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      const get = (t) => parts.find((p) => p.type === t)?.value;
      const mins = (Number(get('hour')) % 24) * 60 + Number(get('minute'));
      setOpen(['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].includes(get('weekday')) && mins >= 570 && mins < 1020);
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, []);
  return open;
}

/* Minimal underline-only floating-label field with custom LEnSE-themed dropdown */
function FloatField({ id, label, required, error, as: Tag = 'input', value, onChange, onBlur, options, children, hint, ...rest }) {
  const [focus, setFocus] = useState(false);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const fieldRef = useRef(null);

  useEffect(() => {
    if (Tag !== 'textarea' || !fieldRef.current) return;
    const el = fieldRef.current;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, 112)}px`;
  }, [value, Tag]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false);
        setFocus(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setFocus(false);
      }
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const lifted = focus || open || Tag === 'select' || String(value).length > 0;
  const lineTone = error ? 'border-[#B4443C]' : 'border-[#D9CBC2] hover:border-[#3C507D]/60';
  const barTone = error ? 'bg-[#B4443C]' : 'bg-[#112250]';

  if (Tag === 'select') {
    const list = options || [];
    const selected = list.find(([v]) => v === value);
    return (
      <div ref={wrapRef} className="relative">
        <div className={`relative border-b transition-colors duration-300 ${lineTone}`}>
          <button
            id={id}
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-describedby={`${id}-msg`}
            onClick={() => {
              setOpen((o) => !o);
              setFocus(true);
            }}
            onBlur={() => {
              if (!open) setFocus(false);
              onBlur?.();
            }}
            className="w-full bg-transparent px-0 pt-6 pb-2.5 pr-8 text-left text-[15px] font-medium text-[#112250] focus:outline-none cursor-pointer truncate"
          >
            {selected ? selected[1] : value}
          </button>
          <label
            htmlFor={id}
            className={`absolute left-0 top-4 origin-left pointer-events-none text-[15px] transition-all duration-200 ease-out -translate-y-3 scale-[.76] font-semibold ${error ? 'text-[#B4443C]' : open || focus ? 'text-[#112250]' : 'text-[#3C507D]'}`}
          >
            {label}
            {required && <span className="text-[#B4443C]"> *</span>}
          </label>
          <ChevronDown
            size={16}
            className={`absolute right-0 top-1/2 -translate-y-1/2 text-[#3C507D] pointer-events-none transition-transform duration-300 ${open ? 'rotate-180 text-[#112250]' : ''}`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left transition-transform duration-300 ease-out ${barTone} ${open || focus || error ? 'scale-x-100' : 'scale-x-0'}`}
          />
        </div>

        {open && (
          <ul
            role="listbox"
            aria-labelledby={id}
            className="ct-pop absolute left-0 right-0 mt-2 z-40 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_20px_50px_rgba(17,34,80,0.16)] p-1.5 space-y-0.5 max-h-64 overflow-y-auto"
          >
            {list.map(([v, l]) => {
              const active = v === value;
              return (
                <li key={v}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange?.({ target: { value: v } });
                      setOpen(false);
                      setFocus(false);
                    }}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm transition-all duration-200 cursor-pointer ${active
                        ? 'bg-[#112250] text-[#E0C58F] font-semibold'
                        : 'text-[#112250] hover:bg-[#ECE4D9] font-medium'
                      }`}
                  >
                    <span className="truncate">{l}</span>
                    {active && <Check size={14} className="shrink-0 text-[#E0C58F]" />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div id={`${id}-msg`} className="flex items-center justify-between gap-3 min-h-[1.25rem] pt-1">
          <p role={error ? 'alert' : undefined} className={`flex items-center gap-1.5 text-xs font-medium text-[#B4443C] transition-all duration-300 ${error ? 'opacity-100' : 'opacity-0'}`}>
            {error && <AlertCircle size={12} className="shrink-0" />}
            <span>{error}</span>
          </p>
          {hint}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={`relative border-b transition-colors duration-300 ${lineTone}`}>
        <Tag
          ref={fieldRef}
          id={id}
          value={value}
          onChange={onChange}
          onFocus={() => setFocus(true)}
          onBlur={(e) => {
            setFocus(false);
            onBlur?.(e);
          }}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-msg`}
          className={`peer w-full bg-transparent px-0 pt-6 pb-2.5 text-[15px] font-medium text-[#112250] focus:outline-none ${Tag === 'textarea' ? 'min-h-[112px] overflow-hidden resize-none pt-7' : ''}`}
          {...rest}
        >
          {children}
        </Tag>
        <label
          htmlFor={id}
          className={`absolute left-0 top-4 origin-left pointer-events-none text-[15px] transition-all duration-200 ease-out ${lifted ? `-translate-y-3 scale-[.76] font-semibold ${error ? 'text-[#B4443C]' : focus ? 'text-[#112250]' : 'text-[#3C507D]'}` : 'text-[#3C507D]/75'}`}
        >
          {label}
          {required && <span className="text-[#B4443C]"> *</span>}
        </label>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left transition-transform duration-300 ease-out ${barTone} ${focus || error ? 'scale-x-100' : 'scale-x-0'}`}
        />
      </div>
      <div id={`${id}-msg`} className="flex items-center justify-between gap-3 min-h-[1.25rem] pt-1">
        <p role={error ? 'alert' : undefined} className={`flex items-center gap-1.5 text-xs font-medium text-[#B4443C] transition-all duration-300 ${error ? 'opacity-100' : 'opacity-0'}`}>
          {error && <AlertCircle size={12} className="shrink-0" />}
          <span>{error}</span>
        </p>
        {hint}
      </div>
    </div>
  );
}

const CATEGORIES = [
  ['General Enquiry', 'General enquiry'],
  ['Research Collaboration', 'Research & academic collaboration'],
  ['School STEM Camp Request', 'School STEM camp / workshop request'],
  ['Teacher Development', 'Teacher capacity building programme'],
  ['Scholar Connect', 'Scholar Connect series participation']
];
const EMPTY = { name: '', email: '', subject: 'General Enquiry', organization: '', message: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Enter a valid email, like name@example.com.';
  if (f.message.trim().length < 10) e.message = 'Please write at least 10 characters.';
  return e;
}

export default function ContactPage() {
  const [form, setForm] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [attempted, setAttempted] = useState(false);
  const [shake, setShake] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [sentTo, setSentTo] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const openNow = useOpenNow();

  const errors = validate(form);
  const err = (k) => ((touched[k] || attempted) && errors[k]) || '';
  const bind = (k) => ({
    value: form[k],
    onChange: (e) => setForm((f) => ({ ...f, [k]: e.target.value })),
    onBlur: () => setTouched((t) => ({ ...t, [k]: true })),
    error: err(k)
  });

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('action') !== 'enroll') return;
    const t = setTimeout(() => goTo('contact-form-section'), 180);
    return () => clearTimeout(t);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAttempted(true);
    const bad = ['name', 'email', 'message'].find((k) => errors[k]);
    if (bad) {
      setShake((n) => n + 1);
      document.getElementById(bad)?.focus();
      return;
    }
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, name: form.name.trim(), email: form.email.trim(), message: form.message.trim() })
      });
      if (res.ok) {
        setSentTo(form.email.trim());
        setSubmitted(true);
      } else {
        const d = await res.json().catch(() => ({}));
        setErrorMessage(d.error || 'Something went wrong. Please try again.');
      }
    } catch (ex) {
      console.warn('Enquiry submission notice:', ex?.message || ex);
      setErrorMessage('Failed to send message. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const reset = () => {
    setForm(EMPTY);
    setTouched({});
    setAttempted(false);
    setSubmitted(false);
  };

  const info = [
    { icon: Mail, label: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, extra: { text: copied ? 'Copied' : 'Copy', icon: copied ? Check : Copy, onClick: copyEmail } },
    { icon: MapPin, label: 'Campus', value: 'Kariavattom Campus, Thiruvananthapuram', href: 'https://maps.google.com/?q=University+of+Kerala+Kariavattom+Campus', external: true },
    { icon: Building2, label: 'Centre office', value: 'Dept. of Education, University of Kerala', href: '#director-office-card' },
    { icon: Clock, label: 'Office hours', value: 'Mon – Fri, 09:30 AM – 05:00 PM', open: true }
  ];

  return (
    <div className="min-h-screen font-sans bg-[#F5F0E9] text-[#112250] relative overflow-x-clip selection:bg-[#E0C58F]/60 selection:text-[#112250]">
      <style dangerouslySetInnerHTML={{ __html: CONTACT_CSS }} />
      <ScrollDock />

      {/* ============================ 1. HERO ============================ */}
      <section className="relative bg-[#F5F0E9] overflow-hidden border-b border-[#D9CBC2] lg:min-h-[100svh] lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 pointer-events-none opacity-60" style={{ backgroundImage: 'linear-gradient(to right, rgba(60,80,125,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,80,125,0.05) 1px, transparent 1px)', backgroundSize: '56px 56px' }} />
        <div className="ct-drift absolute -top-40 right-[-8%] w-[560px] h-[560px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
        <div className="ct-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-10 sm:pb-12 lg:py-8 lg:flex-1 lg:flex lg:flex-col lg:justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="ct-rise flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#3C507D]" style={{ animationDelay: '.05s' }}>
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">/</span>
                <span className="text-[#112250] font-semibold">Contact</span>
                <span className="inline-flex items-center gap-2 ml-1 px-3 py-1 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[11px] text-[#112250]">
                  <span className="relative flex w-2 h-2">
                    <span className="ct-ping absolute inset-0 rounded-full bg-[#E0C58F]" />
                    <span className="relative w-2 h-2 rounded-full bg-[#E0C58F]" />
                  </span>
                  Official desk
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.03] font-medium text-[#112250] tracking-tight">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="ct-line block" style={{ animationDelay: '.18s' }}>Get in Touch with</span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.14em] pr-2">
                    <span className="ct-line block italic font-normal text-[#3C507D]" style={{ animationDelay: '.34s' }}>LEnSE.</span>
                  </span>
                  <svg className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none" viewBox="0 0 400 14" preserveAspectRatio="none" fill="none" aria-hidden="true">
                    <path className="ct-draw" pathLength="1" d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8" stroke="#E0C58F" strokeWidth="2.4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                </span>
              </h1>

              <p className="ct-rise text-[#3C507D] text-base sm:text-lg leading-relaxed max-w-xl" style={{ animationDelay: '.5s' }}>
                We welcome academic collaborations, research partnerships, institutional inquiries, and invitations for school STEM camps across Kerala and beyond.
              </p>

              <div className="ct-rise flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: '.62s' }}>
                <button onClick={() => goTo('contact-form-section')} className={`ct-shine group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold shadow-[0_14px_30px_rgba(17,34,80,0.16)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] cursor-pointer ${FOCUS}`}>
                  <span>Send a message</span>
                  <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                    <ArrowRight size={14} />
                  </span>
                </button>
                <button onClick={() => goTo('director-office-card')} className={`ct-shine inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FDFBF7] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] hover:border-[#112250] text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer ${FOCUS}`}>
                  <Building2 size={15} />
                  <span>Director&apos;s office</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="ct-arch group/hero relative w-full" style={{ animationDelay: '.28s' }}>
                <svg className="ct-spin pointer-events-none absolute -top-8 -right-6 w-36 h-36 text-[#E0C58F]/70 hidden sm:block" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
                  <circle cx="60" cy="6" r="3" fill="#112250" />
                </svg>
                <div className="hidden sm:block absolute -inset-2.5 translate-x-2 translate-y-2 rounded-[2rem] border-2 border-[#E0C58F]/85 pointer-events-none transition-transform duration-500 group-hover/hero:translate-x-3 group-hover/hero:translate-y-3" />
                <div className="relative w-full h-[250px] sm:h-[320px] lg:h-[350px] xl:h-[380px] rounded-[1.75rem] overflow-hidden shadow-[0_24px_56px_rgba(17,34,80,0.14)] border-4 border-[#F5F0E9] ring-1 ring-[#D9CBC2] bg-[#ECE4D9]">
                  <img
                    src="https://images.pexels.com/photos/5636692/pexels-photo-5636692.jpeg"
                    alt="LEnSE Campus at University of Kerala"
                    className="w-full h-full object-cover object-center group-hover/hero:scale-105 transition-transform duration-700 ease-out"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/campus_building.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/30 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="ct-float absolute -bottom-5 left-4 sm:-left-6 z-10">
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#FDFBF7]/95 backdrop-blur-md border border-[#D9CBC2] shadow-[0_16px_36px_rgba(17,34,80,0.16)]">
                    <span className="w-9 h-9 rounded-xl bg-[#112250] text-[#E0C58F] flex items-center justify-center"><Mail size={16} /></span>
                    <div>
                      <p className="text-[13px] font-bold leading-tight">Replies in 1–2 working days</p>
                      <p className="text-[11px] text-[#3C507D]">Director&apos;s Office, CLESE</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden bg-[#ECE4D9]/70 border-t border-[#D9CBC2] py-4">
          <div className="ct-marq flex w-max items-center gap-5">
            {[0, 1, 2].map((dup) => (
              <div key={dup} className="flex items-center gap-5 shrink-0" aria-hidden={dup > 0}>
                {[
                  { name: 'SIET Kerala', sub: 'Govt. of Kerala', img: '/siet_kerala.png' },
                  { name: 'Clarkson University', sub: 'STEM Curriculum, USA', img: '/cu.png' },
                  { name: 'ICSSR New Delhi', sub: 'Social Science Research', img: '/ICSSR.png' },
                  { name: 'Child Dev Centre', sub: 'Kerala Association', img: '/cdc.png' }
                ].map((p) => (
                  <div
                    key={`${dup}-${p.name}`}
                    className="group/p flex items-center gap-3 px-4 py-2 rounded-full bg-[#F5F0E9] hover:bg-[#112250] border border-[#D9CBC2] hover:border-[#112250] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(17,34,80,0.14)] transition-all duration-300 cursor-default"
                  >
                    <span className="w-9 h-9 rounded-full bg-[#F5F0E9] border border-[#E0C58F] flex items-center justify-center shrink-0 overflow-hidden p-1 group-hover/p:scale-110 transition-transform duration-300">
                      <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-contain" />
                    </span>
                    <span className="min-w-0 pr-1">
                      <span className="block text-xs font-semibold text-[#112250] group-hover/p:text-[#E0C58F] leading-tight whitespace-nowrap transition-colors duration-300">
                        {p.name}
                      </span>
                      <span className="block text-[10.5px] text-[#3C507D] group-hover/p:text-[#D9CBC2] whitespace-nowrap transition-colors duration-300">
                        {p.sub}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="relative z-10 bg-[#ECE4D9]/45 py-10 sm:py-12">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">

          {/* ================= 2. SPLIT CONTACT CARD: INFO + FORM ================= */}
          <Reveal variant="scale">
            <div id="contact-form-section" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden border border-[#D9CBC2] shadow-[0_28px_70px_rgba(17,34,80,0.14)] bg-[#F5F0E9]">

              {/* Navy info panel (Director's Office) */}
              <aside id="director-office-card" className="scroll-mt-28 lg:col-span-5 relative bg-[#112250] text-[#F5F0E9] p-7 sm:p-9 overflow-hidden flex flex-col">
                <div className="ct-grain absolute inset-0 pointer-events-none" />
                <div className="ct-drift absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#E0C58F]/20 blur-3xl pointer-events-none" />
                <div className="ct-drift absolute -bottom-28 -left-20 w-72 h-72 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />
                <svg className="ct-spin pointer-events-none absolute -bottom-14 -right-14 w-52 h-52 text-[#E0C58F]/25" viewBox="0 0 120 120" fill="none" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 6" />
                  <circle cx="60" cy="60" r="38" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative z-10 flex-1 space-y-6">
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E0C58F] uppercase">Contact information</span>
                      <span className="w-8 h-[1.5px] bg-[#E0C58F]/70" />
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium leading-[1.1] tracking-tight">
                      Let&apos;s start a <span className="italic text-[#E0C58F]">conversation.</span>
                    </h2>
                  </div>

                  {/* Director Portrait & Details */}
                  <div className="group/dir rounded-2xl bg-[#F5F0E9]/[0.08] hover:bg-[#F5F0E9]/[0.12] border border-[#E0C58F]/35 hover:border-[#E0C58F]/70 p-3.5 flex flex-col xs:flex-row items-center gap-4 backdrop-blur-md transition-all duration-300">
                    <div className="relative w-32 h-40 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#E0C58F] bg-[#1A2D63] shrink-0 shadow-[0_12px_28px_rgba(0,0,0,0.3)]">
                      <img
                        src="/divya1.png"
                        alt="Dr. Divya C. Senan"
                        className="w-full h-full object-cover object-top group-hover/dir:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="min-w-0 flex-1 text-center xs:text-left space-y-1.5">
                      <span className="inline-block text-[10px] font-semibold tracking-[0.2em] text-[#E0C58F] uppercase">
                        Director&apos;s Office
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#F5F0E9] leading-tight">
                        Dr. Divya C. Senan
                      </h3>
                      <p className="text-xs font-semibold text-[#E0C58F]/95">
                        Director, CLESE
                      </p>
                      <p className="text-[11.5px] text-[#D9CBC2] leading-snug">
                        Associate Professor, Dept. of Education, University of Kerala
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {info.map((it) => {
                      const Row = (
                        <>
                          <span className="w-11 h-11 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover/row:bg-[#E0C58F] group-hover/row:border-[#E0C58F] group-hover/row:text-[#112250] group-hover/row:-rotate-6 group-hover/row:scale-105 flex items-center justify-center shrink-0 transition-all duration-300">
                            <it.icon size={18} strokeWidth={1.8} />
                          </span>
                          <span className="min-w-0 flex-1 text-left">
                            <span className="block text-[11px] font-semibold text-[#E0C58F]">{it.label}</span>
                            <span className="block text-[13px] text-[#F5F0E9] leading-snug break-words">{it.value}</span>
                            {it.open && (
                              <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 text-[10.5px] font-semibold">
                                <span className={`w-1.5 h-1.5 rounded-full ${openNow ? 'bg-[#5BD08A]' : 'bg-[#D9CBC2]/60'}`} />
                                {openNow === null ? 'IST' : openNow ? 'Open now' : 'Closed now'}
                              </span>
                            )}
                          </span>
                        </>
                      );
                      const rowCls = `group/row flex items-center gap-3.5 p-3 -mx-3 rounded-2xl hover:bg-[#F5F0E9]/10 hover:translate-x-1 transition-all duration-300 ${FOCUS}`;
                      return (
                        <li key={it.label} className="flex items-center gap-1">
                          {it.href ? (
                            <a href={it.href} {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`${rowCls} flex-1 min-w-0`}>{Row}</a>
                          ) : (
                            <div className={`${rowCls} flex-1 min-w-0`}>{Row}</div>
                          )}
                          {it.extra && (
                            <button type="button" onClick={it.extra.onClick} aria-live="polite" className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#F5F0E9]/25 hover:bg-[#E0C58F] hover:text-[#112250] hover:border-[#E0C58F] text-[11px] font-semibold transition-all duration-300 cursor-pointer ${FOCUS}`}>
                              <it.extra.icon size={12} />
                              <span>{it.extra.text}</span>
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

              </aside>

              {/* Form */}
              <div className="lg:col-span-7 relative p-7 sm:p-10 lg:p-12">
                <div className="space-y-2 mb-8">
                  <h2 className="font-serif text-3xl lg:text-[40px] leading-[1.15] font-medium tracking-tight">
                    Send us a <span className="italic text-[#3C507D]">message.</span>
                  </h2>
                  <p className="text-sm text-[#3C507D]">Fields marked <span className="text-[#B4443C] font-semibold">*</span> are required.</p>
                </div>

                {submitted ? (
                  <div className="ct-pop py-12 px-6 rounded-3xl bg-[#F5F0E9] border border-[#E0C58F] text-center space-y-4" role="status">
                    <svg className="mx-auto w-20 h-20" viewBox="0 0 80 80" fill="none" aria-hidden="true">
                      <circle cx="40" cy="40" r="36" fill="#112250" />
                      <circle className="ct-draw-fast" pathLength="1" cx="40" cy="40" r="36" stroke="#E0C58F" strokeWidth="3" transform="rotate(-90 40 40)" />
                      <path className="ct-draw-fast" style={{ animationDelay: '.7s' }} pathLength="1" d="M26 41 l10 10 L55 30" stroke="#E0C58F" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <h3 className="font-serif text-3xl font-medium">Message received</h3>
                    <p className="text-sm text-[#3C507D] max-w-sm mx-auto">
                      Your enquiry is with the Director&apos;s Office. We&apos;ll reply to <span className="font-semibold text-[#112250] break-all">{sentTo}</span> within 1–2 working days.
                    </p>
                    <button type="button" onClick={reset} className={`px-5 py-2.5 rounded-full border border-[#112250] hover:bg-[#112250] hover:text-[#E0C58F] text-xs font-semibold transition-all duration-300 cursor-pointer ${FOCUS}`}>
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form key={shake} onSubmit={handleSubmit} noValidate className={`space-y-3 ${shake ? 'ct-shake' : ''}`}>
                    {errorMessage && (
                      <div role="alert" className="ct-pop mb-3 p-4 rounded-2xl bg-[#B4443C]/10 border border-[#B4443C]/40 text-xs font-semibold flex items-center gap-2.5">
                        <AlertCircle size={16} className="shrink-0 text-[#B4443C]" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <FloatField id="name" label="Full name" required autoComplete="name" {...bind('name')} />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                      <FloatField id="email" label="Email address" required type="email" autoComplete="email" {...bind('email')} />
                      <FloatField id="organization" label="Organization / school" autoComplete="organization" {...bind('organization')} />
                    </div>

                    <FloatField id="subject" label="Enquiry category" as="select" options={CATEGORIES} {...bind('subject')} />

                    <FloatField
                      id="message"
                      label="Your message"
                      required
                      as="textarea"
                      rows={4}
                      maxLength={MAX}
                      {...bind('message')}
                      hint={<span className="text-[11px] tabular-nums text-[#3C507D]/80 shrink-0">{form.message.length}/{MAX}</span>}
                    />

                    <div className="pt-4 flex flex-wrap items-center gap-5">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`ct-shine group w-full sm:w-auto px-10 py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] font-bold text-xs uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2.5 shadow-[0_14px_30px_rgba(17,34,80,0.18)] hover:-translate-y-0.5 transition-all duration-300 active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 ${FOCUS}`}
                      >
                        {isSubmitting ? <Loader2 size={15} className="animate-spin" /> : <Send size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                        <span>{isSubmitting ? 'Sending…' : 'Send'}</span>
                      </button>
                      <p className="text-xs text-[#3C507D] max-w-[230px] leading-snug">
                        Your details are only used to reply to this enquiry.
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </Reveal>

          {/* ================= 3. COMMITMENT BANNER ================= */}
          <Reveal variant="scale">
            <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 shadow-[0_24px_56px_rgba(17,34,80,0.25)] relative overflow-hidden">
              <div className="ct-grain absolute inset-0 pointer-events-none" />
              <div className="ct-drift absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/20 rounded-full blur-3xl pointer-events-none" />
              <div className="ct-drift absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" style={{ animationDelay: '-7s' }} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.22em] text-[#E0C58F] uppercase">Our core commitment</span>
                    <span className="w-8 h-[1.5px] bg-[#E0C58F]/70" />
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.15] tracking-tight">
                    &ldquo;Knowledge shared today builds a more equitable and <span className="italic text-[#E0C58F]">sustainable tomorrow.&rdquo;</span>
                  </h2>
                </div>
                <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
                  {[
                    { icon: BookOpen, title: 'Open Access', sub: 'For all learners' },
                    { icon: Users, title: 'Stronger Communities', sub: 'Social empowerment' },
                    { icon: Lightbulb, title: 'Innovative Education', sub: 'Hands-on pedagogy' },
                    { icon: Leaf, title: 'Sustainable Impact', sub: 'Long-term change' }
                  ].map((pill, i) => (
                    <Reveal key={pill.title} delay={i * 100}>
                      <div className="group h-full flex flex-col items-center text-center p-5 rounded-2xl bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md border border-[#F5F0E9]/15 hover:border-[#E0C58F] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(0,0,0,0.25)] transition-all duration-300">
                        <span className="w-11 h-11 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] group-hover:-rotate-6 group-hover:scale-110 flex items-center justify-center mb-3 transition-all duration-300">
                          <pill.icon size={20} strokeWidth={1.8} />
                        </span>
                        <span className="text-[13px] font-medium leading-tight block mb-0.5">{pill.title}</span>
                        <span className="text-[11px] text-[#D9CBC2] leading-tight block">{pill.sub}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

        </div>
      </div>
    </div>
  );
}

