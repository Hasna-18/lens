// // 'use client';
// // import React, { useState } from 'react';
// // import Link from 'next/link';
// // import {
// //   ArrowRight,
// //   Cpu,
// //   FlaskConical,
// //   BookOpen,
// //   Leaf,
// //   GraduationCap,
// //   Users,
// //   HeartHandshake,
// //   TrendingUp,
// //   MapPin,
// //   Mail,
// //   Calendar,
// //   X,
// //   CheckCircle2
// // } from 'lucide-react';

// // /* Typography definitions matching the mockup design system */
// // const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// // const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// // export default function AboutPage() {
// //   const [activeInitiative, setActiveInitiative] = useState(0);
// //   const [meetingModalOpen, setMeetingModalOpen] = useState(false);
// //   const [meetingForm, setMeetingForm] = useState({ name: '', email: '', date: '', message: '' });
// //   const [meetingSuccess, setMeetingSuccess] = useState(false);

// //   // Key initiatives data matching the mockup stepper
// //   const initiatives = [
// //     {
// //       id: 0,
// //       title: 'STEM Learning Lab',
// //       desc: 'Hands-on practical activity-based STEM engineering and science training for schools, fostering curiosity, computational problem-solving, and scientific thinking.'
// //     },
// //     {
// //       id: 1,
// //       title: 'Prompt Engineering & AI Tools',
// //       desc: 'Specialized workshops for educators and researchers on generative AI, prompt engineering, instructional quality improvement, and AI-driven pedagogical tools.'
// //     },
// //     {
// //       id: 2,
// //       title: 'Modular Course Series',
// //       desc: 'Comprehensive digital learning packages and modular curricula integrating cognitive multimedia theory, formative quizzes, and structured reflection modules.'
// //     },
// //     {
// //       id: 3,
// //       title: 'STEM for Global Students',
// //       desc: 'Statewide and international talent camps providing hands-on robotics, electronics, and engineering training for gifted and underprivileged students.'
// //     },
// //     {
// //       id: 4,
// //       title: 'Global Academic Engagement',
// //       desc: 'International collaborations with academic centers like Clarkson University (USA) and SIET Kerala for cross-border research, curriculum innovation, and scholar exchange.'
// //     }
// //   ];

// //   // Core Objectives matching the mockup 01 - 05
// //   const coreObjectives = [
// //     {
// //       n: '01',
// //       title: 'Advanced Computing & Learning Solutions',
// //       desc: 'To explore and develop innovative computing and learning solutions.'
// //     },
// //     {
// //       n: '02',
// //       title: 'Innovative Engagement',
// //       desc: 'To create learner-centred and technology-enabled engagement strategies.'
// //     },
// //     {
// //       n: '03',
// //       title: 'Partnerships and Networks',
// //       desc: 'To build strong academic, industry, and community partnerships.'
// //     },
// //     {
// //       n: '04',
// //       title: 'Sustainability in Education',
// //       desc: 'To embed sustainability principles in learning, research, and practice.'
// //     },
// //     {
// //       n: '05',
// //       title: 'Global Collaboration',
// //       desc: 'To foster global collaboration in learning enhancement and educational innovation.'
// //     }
// //   ];

// //   const handleMeetingSubmit = (e) => {
// //     e.preventDefault();
// //     setMeetingSuccess(true);
// //     setTimeout(() => {
// //       setMeetingSuccess(false);
// //       setMeetingModalOpen(false);
// //       setMeetingForm({ name: '', email: '', date: '', message: '' });
// //     }, 2200);
// //   };

// //   return (
// //     <div
// //       className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] relative"
// //       style={SANS}
// //     >
// //       {/* Subtle organic flowing wave background accents */}
// //       <div className="absolute top-20 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-30 z-0 overflow-hidden">
// //         <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
// //           <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
// //         </svg>
// //       </div>

// //       {/* ========================================================================= */}
// //       {/* 1. HERO SECTION (MATCHES MOCKUP EXACTLY)                                 */}
// //       {/* ========================================================================= */}
// //       <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-20 overflow-hidden">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

// //             {/* Left Narrative Column */}
// //             <div className="lg:col-span-6 space-y-4 sm:space-y-6">
// //               {/* Eyebrow: ABOUT LENSE ———— */}
// //               <div className="flex items-center gap-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                   ABOUT LENSE
// //                 </span>
// //                 <span className="w-10 sm:w-16 h-[1px] bg-[#D9CBC2]"></span>
// //               </div>

// //               {/* Headline with Serif & Italic Blue: Engineering learning. Sustaining tomorrow. */}
// //               <h1
// //                 style={SERIF}
// //                 className="text-4xl xs:text-5xl sm:text-6xl lg:text-[64px] xl:text-[70px] leading-[1.06] sm:leading-[1.03] font-normal text-[#112250] tracking-tight"
// //               >
// //                 Engineering learning.<br />
// //                 <span className="italic text-[#3C507D]">Sustaining tomorrow.</span>
// //               </h1>

// //               {/* Subtitle */}
// //               <p className="text-[#3C507D] text-sm xs:text-base sm:text-lg leading-relaxed max-w-[500px] font-normal">
// //                 The Centre for Learning Engineering and Sustainability Education (LENSE) is dedicated to advancing innovative, inclusive, and sustainability-focused learning experiences.
// //               </p>

// //               {/* Action Buttons: Explore More About Us → & Our Initiatives → */}
// //               <div className="flex flex-wrap items-center gap-3 pt-2">
// //                 <a
// //                   href="#centre-intro"
// //                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all duration-200 group active:scale-[0.98]"
// //                 >
// //                   <span>Explore More About Us</span>
// //                   <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
// //                 </a>

// //                 <Link
// //                   href="/initiatives"
// //                   className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/30 text-[#112250] border border-[#D9CBC2] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98]"
// //                 >
// //                   <span>Our Initiatives</span>
// //                   <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
// //                 </Link>
// //               </div>
// //             </div>

// //             {/* Right Architectural Campus Image with Sweeping Convex Wave Cutout */}
// //             <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
// //               <div className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11]">

// //                 {/* Gold contour stroke wave flowing below and along the curve */}
// //                 <div className="absolute -bottom-4 -left-4 w-[105%] h-[105%] rounded-bl-[140px] sm:rounded-bl-[200px] border-b-2 border-l-2 border-[#E0C58F]/60 pointer-events-none -rotate-1" />

// //                 {/* Building photo with sweeping curved arch on bottom-left */}
// //                 <div className="relative w-full h-full rounded-tl-[40px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[120px] sm:rounded-bl-[180px] overflow-hidden shadow-[0_20px_50px_rgba(17,34,80,0.09)] border border-[#D9CBC2] bg-[#F5F0E9] group">
// //                   <img
// //                     src="https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
// //                     alt="Centre for Learning Engineering and Sustainability Education Campus"
// //                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
// //                 </div>

// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 2. ABOUT THE CENTRE SECTION (STUDENTS PHOTO & NARRATIVE)                 */}
// //       {/* ========================================================================= */}
// //       <section id="centre-intro" className="relative py-12 sm:py-16 scroll-mt-24">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">

// //             {/* Left Column: Organic Cutout Students Collaborating Photo */}
// //             <div className="lg:col-span-6 flex items-center justify-center lg:justify-start">
// //               <div className="relative w-full max-w-[520px] aspect-[4/3] sm:aspect-[16/11]">
// //                 {/* Thin gold contour outline floating around the shape */}
// //                 <div className="absolute -inset-2.5 rounded-tl-[100px] sm:rounded-tl-[140px] rounded-br-[100px] sm:rounded-br-[140px] rounded-tr-[36px] rounded-bl-[36px] border border-[#E0C58F]/80 pointer-events-none -rotate-1" />

// //                 {/* Photo frame */}
// //                 <div className="relative w-full h-full rounded-tl-[90px] sm:rounded-tl-[130px] rounded-br-[90px] sm:rounded-br-[130px] rounded-tr-[30px] rounded-bl-[30px] overflow-hidden shadow-[0_16px_40px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
// //                   <img
// //                     src="https://plus.unsplash.com/premium_photo-1681987448179-4a93b7975018?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
// //                     alt="Students collaborating at LENSE"
// //                     className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
// //                 </div>
// //               </div>
// //             </div>

// //             {/* Right Column: Narrative with Gold Pill Button */}
// //             <div className="lg:col-span-6 space-y-4 sm:space-y-5 relative">

// //               {/* Eyebrow: ABOUT THE CENTRE ———— */}
// //               <div className="flex items-center gap-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                   ABOUT THE CENTRE
// //                 </span>
// //                 <span className="w-10 sm:w-16 h-[1px] bg-[#D9CBC2]"></span>
// //               </div>

// //               {/* Title with Serif & Blue Italic */}
// //               <h2
// //                 style={SERIF}
// //                 className="text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal text-[#112250] tracking-tight"
// //               >
// //                 Centre for Learning Engineering<br />
// //                 and <span className="italic text-[#3C507D]">Sustainability Education</span>
// //               </h2>

// //               {/* Paragraph */}
// //               <p className="text-[#3C507D] text-sm sm:text-base leading-relaxed max-w-xl font-normal">
// //                 The Centre for Learning Engineering and Sustainability Education (LENSE) is a multidisciplinary hub that brings together engineering, learning sciences, educational innovation, and sustainability-focused education.
// //               </p>

// //               {/* Warm Sand / Amber Button: Explore Our Initiatives → */}
// //               <div className="pt-2">
// //                 <Link
// //                   href="/initiatives"
// //                   className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] text-xs sm:text-sm font-semibold tracking-wide shadow-xs hover:shadow transition-all group"
// //                 >
// //                   <span>Explore Our Initiatives</span>
// //                   <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
// //                 </Link>
// //               </div>

// //               {/* Decorative subtle dot matrix grid on far right */}
// //               <div className="hidden xl:grid absolute -right-6 top-1/2 -translate-y-1/2 grid-cols-4 gap-2 opacity-25 pointer-events-none select-none">
// //                 {Array.from({ length: 24 }).map((_, i) => (
// //                   <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#112250]" />
// //                 ))}
// //               </div>

// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 3. OUR FOCUS AREAS RIBBON (SOFT BLUE ICE GRADIENT WITH 4 PILLARS)         */}
// //       {/* ========================================================================= */}
// //       <section className="relative py-12 sm:py-16 my-8">

// //         {/* Soft fluid ice-blue wave background ribbon */}
// //         <div className="absolute inset-0 bg-gradient-to-r from-[#D9CBC2]/35 via-[#E0C58F]/15 to-[#D9CBC2]/35 -skew-y-0.5 border-y border-[#D9CBC2] pointer-events-none" />

// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

// //             {/* Left Header */}
// //             <div className="lg:col-span-5 space-y-2">
// //               <div className="flex items-center gap-2 mb-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                   OUR FOCUS AREAS
// //                 </span>
// //                 <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
// //               </div>

// //               <h2
// //                 style={SERIF}
// //                 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-normal text-[#112250] tracking-tight"
// //               >
// //                 Pioneering Learning<br />
// //                 Engineering &amp;<br />
// //                 <span className="italic text-[#3C507D]">Educational Sciences.</span>
// //               </h2>
// //             </div>

// //             {/* Right: 4 Focus Pillars in a Row with Vertical Dividers */}
// //             <div className="lg:col-span-7">
// //               <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2] bg-[#F5F0E9]/60 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border border-[#D9CBC2] shadow-[0_6px_25px_rgba(17,34,80,0.03)]">

// //                 {/* 1. Learning Engineering & AI */}
// //                 <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
// //                     <Cpu size={22} strokeWidth={1.8} />
// //                   </span>
// //                   <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
// //                     Learning<br />Engineering &amp; AI
// //                   </h4>
// //                 </div>

// //                 {/* 2. Educational STEM Labs */}
// //                 <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
// //                     <FlaskConical size={22} strokeWidth={1.8} />
// //                   </span>
// //                   <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
// //                     Educational<br />STEM Labs
// //                   </h4>
// //                 </div>

// //                 {/* 3. Pedagogical Capacity Building */}
// //                 <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
// //                     <BookOpen size={22} strokeWidth={1.8} />
// //                   </span>
// //                   <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
// //                     Pedagogical<br />Capacity Building
// //                   </h4>
// //                 </div>

// //                 {/* 4. Sustainability by Design */}
// //                 <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
// //                     <Leaf size={22} strokeWidth={1.8} />
// //                   </span>
// //                   <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
// //                     Sustainability<br />by Design
// //                   </h4>
// //                 </div>

// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 4. OUR KEY INITIATIVES SECTION (VERTICAL TIMELINE + LIBRARY CUTOUT)       */}
// //       {/* ========================================================================= */}
// //       <section className="relative py-12 sm:py-18">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

// //             {/* Left Column: Vertical Timeline Stepper */}
// //             <div className="lg:col-span-5 space-y-4">

// //               <div className="flex items-center gap-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                   OUR KEY INITIATIVES
// //                 </span>
// //                 <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
// //               </div>

// //               <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[46px] leading-tight font-normal text-[#112250]">
// //                 Key <span className="italic text-[#3C507D]">Initiatives</span>
// //               </h2>

// //               <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed max-w-md font-normal">
// //                 A set of focused initiatives that drive innovation, learning, and global engagement in engineering education.
// //               </p>

// //               {/* Vertical Stepper with Golden Nodes */}
// //               <div className="relative pl-6 sm:pl-7 pt-4 space-y-3.5">

// //                 {/* Continuous Gold Vertical Guide Line */}
// //                 <div className="absolute left-[9px] top-7 bottom-4 w-[2px] bg-[#E0C58F]/60 pointer-events-none" />

// //                 {initiatives.map((item, idx) => {
// //                   const isActive = activeInitiative === idx;
// //                   return (
// //                     <div
// //                       key={item.id}
// //                       onClick={() => setActiveInitiative(idx)}
// //                       className={`relative flex items-center justify-between p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer select-none group ${
// //                         isActive
// //                           ? 'bg-[#F5F0E9] border-[#E0C58F] shadow-sm'
// //                           : 'bg-transparent hover:bg-[#F5F0E9]/60 border-transparent hover:border-[#D9CBC2]'
// //                       }`}
// //                     >
// //                       {/* Golden Dot Node on the line */}
// //                       <span
// //                         className={`absolute -left-[19px] sm:-left-[23px] w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center ${
// //                           isActive
// //                             ? 'bg-[#3C507D] ring-4 ring-[#E0C58F]'
// //                             : 'bg-[#E0C58F] group-hover:scale-125'
// //                         }`}
// //                       />

// //                       <div className="pr-2">
// //                         <span className={`text-xs sm:text-sm font-semibold transition-colors ${
// //                           isActive ? 'text-[#112250]' : 'text-[#112250] group-hover:text-[#112250]'
// //                         }`}>
// //                           {item.title}
// //                         </span>
// //                         {isActive && (
// //                           <p className="text-[11px] text-[#3C507D] mt-1 leading-snug max-w-sm">
// //                             {item.desc}
// //                           </p>
// //                         )}
// //                       </div>

// //                       <ArrowRight
// //                         size={12}
// //                         className={`shrink-0 transition-transform ${
// //                           isActive ? 'text-[#3C507D] translate-x-0.5' : 'text-[#D9CBC2] group-hover:text-[#112250]'
// //                         }`}
// //                       />
// //                     </div>
// //                   );
// //                 })}

// //               </div>

// //             </div>

// //             {/* Right Column: Swooping Elliptical Cutout Student in Library Photo */}
// //             <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
// //               <div className="relative w-full max-w-[620px] h-[380px] sm:h-[460px] lg:h-[500px]">

// //                 {/* Fluid soft sky-blue backdrop wave shape extending behind image */}
// //                 <div className="absolute -top-5 -left-5 sm:-top-7 sm:-left-7 w-[106%] h-[106%] bg-[#3C507D]/15 rounded-tl-[160px] sm:rounded-tl-[200px] rounded-br-[160px] sm:rounded-br-[200px] rounded-tr-[50px] rounded-bl-[50px] pointer-events-none -rotate-2" />

// //                 {/* Thin gold contour accent ring */}
// //                 <div className="absolute -inset-2 rounded-tl-[145px] sm:rounded-tl-[185px] rounded-br-[145px] sm:rounded-br-[185px] rounded-tr-[42px] rounded-bl-[42px] border-2 border-[#E0C58F]/70 pointer-events-none" />

// //                 {/* Student studying in library photo frame */}
// //                 <div className="relative w-full h-full rounded-tl-[135px] sm:rounded-tl-[175px] rounded-br-[135px] sm:rounded-br-[175px] rounded-tr-[36px] rounded-bl-[36px] overflow-hidden shadow-[0_20px_50px_rgba(17,34,80,0.09)] border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
// //                   <img
// //                     src="https://images.unsplash.com/photo-1692269725911-87697c558be1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
// //                     alt="Student engaged in research and key initiatives at LENSE"
// //                     className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
// //                   />
// //                   <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/15 via-transparent to-transparent pointer-events-none" />
// //                 </div>

// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 5. OUR PARTNERSHIPS SECTION (5 PARTNERS WITH CLEAN DIVIDERS)             */}
// //       {/* ========================================================================= */}
// //       <section className="relative py-12 sm:py-16">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
// //           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

// //             {/* Left Header */}
// //             <div className="lg:col-span-4 space-y-2">
// //               <div className="flex items-center gap-2 mb-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                   OUR PARTNERSHIPS
// //                 </span>
// //                 <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
// //               </div>

// //               <h2
// //                 style={SERIF}
// //                 className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-normal text-[#112250]"
// //               >
// //                 Collaborating for<br />
// //                 <span className="italic text-[#3C507D]">greater impact.</span>
// //               </h2>
// //             </div>

// //             {/* Right: 5 Partners Row with Vertical Dividers */}
// //             <div className="lg:col-span-8">
// //               <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2] bg-[#F5F0E9] rounded-3xl p-4 sm:p-6 border border-[#D9CBC2] shadow-[0_4px_20px_rgba(17,34,80,0.03)]">

// //                 {/* 1. STEM Schools */}
// //                 <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <GraduationCap size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
// //                   <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
// //                     STEM Schools
// //                   </h4>
// //                 </div>

// //                 {/* 2. Global Academy */}
// //                 <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <Users size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
// //                   <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
// //                     Global Academy
// //                   </h4>
// //                 </div>

// //                 {/* 3. Community Partners */}
// //                 <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <HeartHandshake size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
// //                   <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
// //                     Community<br />Partners
// //                   </h4>
// //                 </div>

// //                 {/* 4. Industry Labs */}
// //                 <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <TrendingUp size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
// //                   <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
// //                     Industry Labs
// //                   </h4>
// //                 </div>

// //                 {/* 5. Sustainability Forum */}
// //                 <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
// //                   <Leaf size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
// //                   <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
// //                     Sustainability<br />Forum
// //                   </h4>
// //                 </div>

// //               </div>
// //             </div>

// //           </div>
// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 6. CORE OBJECTIVES OF CLESE (GOLDEN HORIZONTAL STEPPER 01 - 05)           */}
// //       {/* ========================================================================= */}
// //       <section className="relative py-14 sm:py-20 bg-[#D9CBC2]/20">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

// //           {/* Header */}
// //           <div className="mb-10 sm:mb-14">
// //             <div className="flex items-center gap-2 mb-2">
// //               <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //                 CORE OBJECTIVES
// //               </span>
// //               <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
// //             </div>
// //             <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#112250]">
// //               Core Objectives of CLESE
// //             </h2>
// //           </div>

// //           {/* Golden Horizontal Timeline Nodes (01 to 05) */}
// //           <div className="relative">

// //             {/* Horizontal Golden Guide Line connecting the numbered circles */}
// //             <div className="hidden lg:block absolute top-[21px] left-[6%] right-[6%] h-[2px] bg-[#E0C58F]/60 z-0 pointer-events-none" />

// //             {/* 5 Nodes Grid */}
// //             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 relative z-10">
// //               {coreObjectives.map((item) => (
// //                 <div key={item.n} className="flex flex-col items-center text-center group">

// //                   {/* Numbered Gold Circle Node */}
// //                   <span
// //                     style={SERIF}
// //                     className="w-11 h-11 rounded-full bg-[#E0C58F] border-2 border-[#F5F0E9] shadow-xs text-[#112250] font-semibold text-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#D9CBC2] transition-all"
// //                   >
// //                     {item.n}
// //                   </span>

// //                   {/* Title */}
// //                   <h4 className="text-sm font-semibold text-[#112250] mb-2 leading-snug">
// //                     {item.title}
// //                   </h4>

// //                   {/* Description */}
// //                   <p className="text-xs text-[#3C507D] leading-relaxed font-normal">
// //                     {item.desc}
// //                   </p>
// //                 </div>
// //               ))}
// //             </div>

// //           </div>

// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 7. CENTRE LEADERSHIP (DIRECTOR Dr. Divya C. Senan CARD)                   */}
// //       {/* ========================================================================= */}
// //       <section className="relative py-12 sm:py-16">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

// //           <div className="flex items-center gap-2 mb-6">
// //             <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
// //               CENTRE LEADERSHIP
// //             </span>
// //             <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
// //           </div>

// //           <div className="bg-[#F5F0E9] rounded-3xl sm:rounded-[2.5rem] p-7 sm:p-10 border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.05)]">
// //             <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

// //               {/* Left: Director Photograph with Asymmetrical Curved Pebble Border */}
// //               <div className="md:col-span-4 flex items-center justify-center md:justify-start">
// //                 <div className="relative w-[210px] sm:w-[240px] aspect-[4/5]">
// //                   {/* Gold accent border */}
// //                   <div className="absolute -inset-2 rounded-tl-[70px] rounded-br-[70px] rounded-tr-[24px] rounded-bl-[24px] border border-[#E0C58F]/70 pointer-events-none" />

// //                   {/* Frame */}
// //                   <div className="relative w-full h-full rounded-tl-[60px] rounded-br-[60px] rounded-tr-[20px] rounded-bl-[20px] overflow-hidden shadow-sm border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
// //                     <img
// //                       src="/divya1.png"
// //                       alt="Dr. Divya C. Senan, Centre Director"
// //                       className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
// //                     />
// //                   </div>
// //                 </div>
// //               </div>

// //               {/* Center & Right Details */}
// //               <div className="md:col-span-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

// //                 {/* Director Name, Title & Action Buttons */}
// //                 <div className="lg:col-span-7 space-y-4">
// //                   <div>
// //                     <h3 style={SERIF} className="text-2xl sm:text-3xl lg:text-[34px] font-normal text-[#112250]">
// //                       Dr. Divya C. Senan
// //                     </h3>
// //                     <p className="text-xs sm:text-sm font-semibold text-[#3C507D] tracking-wide mt-1">
// //                       Centre Director
// //                     </p>
// //                   </div>

// //                   <div className="flex flex-wrap items-center gap-3 pt-1">
// //                     <Link
// //                       href="/contact"
// //                       className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
// //                     >
// //                       <span>Contact the Centre</span>
// //                       <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
// //                     </Link>

// //                     <button
// //                       onClick={() => setMeetingModalOpen(true)}
// //                       className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/30 text-[#112250] border border-[#D9CBC2] text-xs sm:text-[13px] font-medium tracking-wide shadow-xs transition-all active:scale-[0.98] cursor-pointer"
// //                     >
// //                       <Calendar size={13} className="text-[#112250]" />
// //                       <span>Schedule a Meeting</span>
// //                     </button>
// //                   </div>
// //                 </div>

// //                 {/* Right Info: Address and Official Email */}
// //                 <div className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-[#D9CBC2] space-y-3.5 text-xs sm:text-[12.5px] text-[#3C507D]">
// //                   <div className="flex items-start gap-2.5">
// //                     <MapPin size={16} className="text-[#3C507D] shrink-0 mt-0.5" />
// //                     <span className="leading-relaxed">
// //                       Centre for Learning Engineering and Sustainability Education (LENSE)<br />
// //                       University of Kerala, Thiruvananthapuram, Kerala
// //                     </span>
// //                   </div>

// //                   <div className="flex items-center gap-2.5">
// //                     <Mail size={16} className="text-[#3C507D] shrink-0" />
// //                     <a
// //                       href="mailto:lense@keralauniversity.ac.in"
// //                       className="text-[#112250] hover:text-[#3C507D] font-medium transition-colors"
// //                     >
// //                       lense@keralauniversity.ac.in
// //                     </a>
// //                   </div>
// //                 </div>

// //               </div>

// //             </div>
// //           </div>

// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 8. FOOTER CTA BANNER: SHAPE THE FUTURE OF LEARNING ENGINEERING             */}
// //       {/* ========================================================================= */}
// //       <section className="relative pt-8 pb-14 sm:pb-20">
// //         <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">

// //           <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 lg:p-14 shadow-[0_25px_60px_rgba(17,34,80,0.3)]">

// //             {/* Subtle background campus building silhouette */}
// //             <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[45%] opacity-15 pointer-events-none overflow-hidden">
// //               <img
// //                 src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
// //                 alt="Campus watermark"
// //                 className="w-full h-full object-cover object-left"
// //               />
// //             </div>

// //             {/* Content Grid */}
// //             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">

// //               {/* Left Column: Eyebrow + Headline */}
// //               <div className="lg:col-span-5 space-y-2">
// //                 <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#D9CBC2] uppercase block">
// //                   BE PART OF OUR JOURNEY
// //                 </span>
// //                 <h2
// //                   style={SERIF}
// //                   className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-normal tracking-tight text-[#F5F0E9]"
// //                 >
// //                   Shape the future of<br />
// //                   <span className="italic font-light">Learning Engineering.</span>
// //                 </h2>
// //               </div>

// //               {/* Center Column: Description */}
// //               <div className="lg:col-span-4 text-xs sm:text-sm text-[#D9CBC2] leading-relaxed font-normal">
// //                 Collaborate with us in advancing learning engineering, sustainability education, and inclusive learning for a better tomorrow.
// //               </div>

// //               {/* Right Column: Warm Gold Pill Button */}
// //               <div className="lg:col-span-3 lg:text-right">
// //                 <Link
// //                   href="/contact"
// //                   className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] font-semibold text-xs sm:text-[13px] tracking-wide shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
// //                 >
// //                   <span>Get Involved</span>
// //                   <ArrowRight size={13} className="text-[#112250]" />
// //                 </Link>
// //               </div>

// //             </div>

// //           </div>

// //         </div>
// //       </section>

// //       {/* ========================================================================= */}
// //       {/* 9. SCHEDULE A MEETING MODAL                                              */}
// //       {/* ========================================================================= */}
// //       {meetingModalOpen && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112250]/70 backdrop-blur-sm animate-in fade-in duration-200">
// //           <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">

// //             <button
// //               onClick={() => setMeetingModalOpen(false)}
// //               className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#D9CBC2]/40 hover:bg-[#D9CBC2]/60 text-[#112250] flex items-center justify-center transition-colors"
// //               aria-label="Close modal"
// //             >
// //               <X size={16} />
// //             </button>

// //             {meetingSuccess ? (
// //               <div className="text-center py-8 space-y-3">
// //                 <div className="w-12 h-12 rounded-full bg-[#E0C58F]/30 text-[#112250] mx-auto flex items-center justify-center">
// //                   <CheckCircle2 size={24} />
// //                 </div>
// //                 <h3 style={SERIF} className="text-2xl text-[#112250]">Request Submitted!</h3>
// //                 <p className="text-xs text-[#3C507D]">
// //                   Thank you. Dr. wa C. Senan's office will review your request and get in touch with you shortly.
// //                 </p>
// //               </div>
// //             ) : (
// //               <form onSubmit={handleMeetingSubmit} className="space-y-4">
// //                 <div>
// //                   <span className="text-[10px] font-bold tracking-[0.2em] text-[#3C507D] uppercase block">
// //                     LENSE LEADERSHIP
// //                   </span>
// //                   <h3 style={SERIF} className="text-2xl text-[#112250] font-normal mt-0.5">
// //                     Schedule a Meeting
// //                   </h3>
// //                   <p className="text-xs text-[#3C507D] mt-1">
// //                     Request an appointment with Dr. Divya C. Senan, Centre Director.
// //                   </p>
// //                 </div>

// //                 <div>
// //                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Your Name</label>
// //                   <input
// //                     type="text"
// //                     required
// //                     value={meetingForm.name}
// //                     onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
// //                     placeholder="Prof. John Doe"
// //                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Email Address</label>
// //                   <input
// //                     type="email"
// //                     required
// //                     value={meetingForm.email}
// //                     onChange={(e) => setMeetingForm({ ...meetingForm, email: e.target.value })}
// //                     placeholder="john@university.edu"
// //                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
// //                   />
// //                 </div>

// //                 <div>
// //                   <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Preferred Date / Topic</label>
// //                   <input
// //                     type="text"
// //                     required
// //                     value={meetingForm.date}
// //                     onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
// //                     placeholder="E.g. Next Tuesday / Joint STEM research"
// //                     className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
// //                   />
// //                 </div>

// //                 <button
// //                   type="submit"
// //                   className="w-full py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide shadow-sm transition-all"
// //                 >
// //                   Submit Meeting Request &rarr;
// //                 </button>
// //               </form>
// //             )}

// //           </div>
// //         </div>
// //       )}

// //     </div>
// //   );
// // }


// 'use client';
// import React, { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import {
//   ArrowRight,
//   Cpu,
//   FlaskConical,
//   BookOpen,
//   Leaf,
//   GraduationCap,
//   Users,
//   HeartHandshake,
//   TrendingUp,
//   MapPin,
//   Mail,
//   Calendar,
//   X,
//   CheckCircle2
// } from 'lucide-react';

// /* Brand tokens
//    ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
// const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
// const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

// const HERO_IMG = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1613&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
// const STUDENTS_IMG = 'https://plus.unsplash.com/premium_photo-1681987448179-4a93b7975018?q=85&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
// const CAMPUS_IMG = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80';
// const LIBRARY_IMG = 'https://images.unsplash.com/photo-1692269725911-87697c558be1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

// const ABOUT_CSS = `
// /* ---------- entrance (hero) ---------- */
// @keyframes ab-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
// @keyframes ab-line  { from { transform: translateY(108%); } to { transform: none; } }
// @keyframes ab-pop   { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }
// @keyframes ab-sheet { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
// @keyframes ab-img   { from { opacity: 0; transform: scale(.88) rotate(-4deg); } to { opacity: 1; transform: none; } }
// .ab-rise  { animation: ab-rise .8s cubic-bezier(.22,1,.36,1) both; }
// .ab-line  { animation: ab-line 1s cubic-bezier(.22,1,.36,1) both; }
// .ab-pop   { animation: ab-pop .55s cubic-bezier(.22,1,.36,1) both; }
// .ab-sheet { animation: ab-sheet .35s cubic-bezier(.22,1,.36,1) both; }
// .ab-img   { animation: ab-img 1.2s cubic-bezier(.22,1,.36,1) .2s both; }


// /* hero: arch triptych + marquee + underline */
// @keyframes ab-arch { from { opacity: 0; transform: translateY(80px); } to { opacity: 1; transform: none; } }
// @keyframes ab-marq { to { transform: translateX(-50%); } }
// @keyframes ab-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
// .ab-arch { animation: ab-arch 1.1s cubic-bezier(.22,1,.36,1) both; }
// .ab-marq { animation: ab-marq 40s linear infinite; }
// .ab-marq:hover { animation-play-state: paused; }
// .ab-draw { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ab-draw 1.2s cubic-bezier(.65,0,.35,1) 1.1s forwards; }

// /* ---------- ambient loops ---------- */
// @keyframes ab-morph {
//   0%,100% { border-radius: 58% 42% 55% 45% / 48% 55% 45% 52%; }
//   33%     { border-radius: 44% 56% 40% 60% / 56% 42% 58% 44%; }
//   66%     { border-radius: 52% 48% 62% 38% / 42% 60% 40% 58%; }
// }
// @keyframes ab-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
// @keyframes ab-spin  { to { transform: rotate(360deg); } }
// @keyframes ab-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-40px,30px); } }
// @keyframes ab-zoom  { from { transform: scale(1.05); } to { transform: scale(1.16); } }
// .ab-morph   { animation: ab-morph 14s ease-in-out infinite; }
// .ab-morph-r { animation: ab-morph 14s ease-in-out infinite reverse; }
// .ab-float   { animation: ab-float 6s ease-in-out infinite; }
// .ab-spin    { animation: ab-spin 50s linear infinite; }
// .ab-spin-r  { animation: ab-spin 70s linear infinite reverse; }
// .ab-drift   { animation: ab-drift 16s ease-in-out infinite; }
// .ab-zoom    { animation: ab-zoom 18s ease-in-out infinite alternate; }

// .ab-par { transition: transform .35s ease-out; will-change: transform; }
// .ab-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }
// .ab-root a:focus-visible, .ab-root button:focus-visible, .ab-root input:focus-visible { outline: 2px solid #E0C58F; outline-offset: 3px; }

// @media (prefers-reduced-motion: reduce) {
//   .ab-arch,.ab-marq,.ab-rise,.ab-line,.ab-pop,.ab-sheet,.ab-img,.ab-morph,.ab-morph-r,.ab-float,.ab-spin,.ab-spin-r,.ab-drift,.ab-zoom { animation: none !important; }
//   .ab-par { transform: none !important; }
//   .ab-draw { stroke-dashoffset: 0; }
// }
// `;

// /* Scroll-triggered reveal (fires once). Falls back to visible without IntersectionObserver / with reduced motion. */
// function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '' }) {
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
//     const io = new IntersectionObserver(
//       ([entry]) => {
//         if (entry.isIntersecting) {
//           setShown(true);
//           io.disconnect();
//         }
//       },
//       { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
//     );
//     io.observe(el);
//     return () => io.disconnect();
//   }, []);

//   const hidden = {
//     up: 'translate3d(0,36px,0)',
//     left: 'translate3d(-48px,0,0)',
//     right: 'translate3d(48px,0,0)',
//     scale: 'scale(.93)'
//   }[variant];

//   return (
//     <Tag
//       ref={ref}
//       className={className}
//       style={{
//         opacity: shown ? 1 : 0,
//         transform: shown ? 'none' : hidden,
//         transition: 'opacity .9s cubic-bezier(.22,1,.36,1), transform .9s cubic-bezier(.22,1,.36,1)',
//         transitionDelay: `${delay}ms`
//       }}
//     >
//       {children}
//     </Tag>
//   );
// }

// /* Small section label: short sand rule + text */
// function Eyebrow({ children, light = false }) {
//   return (
//     <div className="flex items-center gap-3 mb-4">
//       <span className="w-8 h-px bg-[#E0C58F]" />
//       <span className={`text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>{children}</span>
//     </div>
//   );
// }

// export default function AboutPage() {
//   const [activeInitiative, setActiveInitiative] = useState(0);
//   const [scrollFocusIdx, setScrollFocusIdx] = useState(-1);
//   const [scrollPartnerIdx, setScrollPartnerIdx] = useState(-1);
//   const [scrollObjectiveIdx, setScrollObjectiveIdx] = useState(-1);
//   const [meetingModalOpen, setMeetingModalOpen] = useState(false);
//   const [meetingForm, setMeetingForm] = useState({ name: '', email: '', date: '', message: '' });
//   const [meetingSuccess, setMeetingSuccess] = useState(false);

//   const focusSectionRef = useRef(null);
//   const partnersSectionRef = useRef(null);
//   const initiativeRowRefs = useRef([]);
//   const objectiveRowRefs = useRef([]);
//   const manualInitiativeUntilRef = useRef(0);

//   const initiatives = [
//     {
//       id: 0,
//       title: 'STEM Learning Lab',
//       desc: 'Hands-on practical activity-based STEM engineering and science training for schools, fostering curiosity, computational problem-solving, and scientific thinking.'
//     },
//     {
//       id: 1,
//       title: 'Prompt Engineering & AI Tools',
//       desc: 'Specialized workshops for educators and researchers on generative AI, prompt engineering, instructional quality improvement, and AI-driven pedagogical tools.'
//     },
//     {
//       id: 2,
//       title: 'Modular Course Series',
//       desc: 'Comprehensive digital learning packages and modular curricula integrating cognitive multimedia theory, formative quizzes, and structured reflection modules.'
//     },
//     {
//       id: 3,
//       title: 'STEM for Global Students',
//       desc: 'Statewide and international talent camps providing hands-on robotics, electronics, and engineering training for gifted and underprivileged students.'
//     },
//     {
//       id: 4,
//       title: 'Global Academic Engagement',
//       desc: 'International collaborations with academic centers like Clarkson University (USA) and SIET Kerala for cross-border research, curriculum innovation, and scholar exchange.'
//     }
//   ];

//   const coreObjectives = [
//     { n: '01', title: 'Advanced Computing & Learning Solutions', desc: 'To explore and develop innovative computing and learning solutions.' },
//     { n: '02', title: 'Innovative Engagement', desc: 'To create learner-centred and technology-enabled engagement strategies.' },
//     { n: '03', title: 'Partnerships and Networks', desc: 'To build strong academic, industry, and community partnerships.' },
//     { n: '04', title: 'Sustainability in Education', desc: 'To embed sustainability principles in learning, research, and practice.' },
//     { n: '05', title: 'Global Collaboration', desc: 'To foster global collaboration in learning enhancement and educational innovation.' }
//   ];

//   const focusAreas = [
//     { icon: Cpu, lines: ['Learning', 'Engineering & AI'] },
//     { icon: FlaskConical, lines: ['Educational', 'STEM Labs'] },
//     { icon: BookOpen, lines: ['Pedagogical', 'Capacity Building'] },
//     { icon: Leaf, lines: ['Sustainability', 'by Design'] }
//   ];

//   const partners = [
//     { icon: GraduationCap, lines: ['STEM Schools'] },
//     { icon: Users, lines: ['Global Academy'] },
//     { icon: HeartHandshake, lines: ['Community', 'Partners'] },
//     { icon: TrendingUp, lines: ['Industry Labs'] },
//     { icon: Leaf, lines: ['Sustainability', 'Forum'] }
//   ];

//   const handleMeetingSubmit = (e) => {
//     e.preventDefault();
//     setMeetingSuccess(true);
//     setTimeout(() => {
//       setMeetingSuccess(false);
//       setMeetingModalOpen(false);
//       setMeetingForm({ name: '', email: '', date: '', message: '' });
//     }, 2200);
//   };

//   // Escape closes modal, page scroll locks while open
//   useEffect(() => {
//     if (!meetingModalOpen) return;
//     const onKey = (e) => { if (e.key === 'Escape') setMeetingModalOpen(false); };
//     window.addEventListener('keydown', onKey);
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     return () => {
//       window.removeEventListener('keydown', onKey);
//       document.body.style.overflow = prev;
//     };
//   }, [meetingModalOpen]);

//   // Activate hover animations on scroll across Focus Areas, Key Initiatives, Partnerships, and Core Objectives
//   useEffect(() => {
//     if (typeof window === 'undefined') return;
//     const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
//     if (reduce) return;

//     const getSectionProgressIndex = (el, count) => {
//       if (!el || !count) return -1;
//       const rect = el.getBoundingClientRect();
//       const vh = window.innerHeight || 800;
//       const start = vh * 0.86;
//       const end = vh * 0.18;
//       const travel = rect.height + (start - end);
//       if (rect.top > start || rect.bottom < end || travel <= 0) return -1;
//       const progress = (start - rect.top) / travel;
//       if (progress < 0.08 || progress > 0.94) return -1;
//       const normalized = Math.min(0.9999, Math.max(0, (progress - 0.08) / 0.86));
//       return Math.floor(normalized * count);
//     };

//     const getClosestRowIndex = (refs, targetRatio = 0.52) => {
//       const vh = window.innerHeight || 800;
//       const targetY = vh * targetRatio;
//       let bestIdx = -1;
//       let bestDist = Infinity;
//       refs.forEach((el, idx) => {
//         if (!el) return;
//         const rect = el.getBoundingClientRect();
//         if (rect.bottom < vh * 0.16 || rect.top > vh * 0.86) return;
//         const center = rect.top + rect.height / 2;
//         const dist = Math.abs(center - targetY);
//         if (dist < bestDist) {
//           bestDist = dist;
//           bestIdx = idx;
//         }
//       });
//       return bestIdx;
//     };

//     let rafId = 0;
//     const updateOnScroll = () => {
//       rafId = 0;
//       setScrollFocusIdx(getSectionProgressIndex(focusSectionRef.current, focusAreas.length));
//       setScrollPartnerIdx(getSectionProgressIndex(partnersSectionRef.current, partners.length));
//       setScrollObjectiveIdx(getClosestRowIndex(objectiveRowRefs.current, 0.54));

//       if (Date.now() > manualInitiativeUntilRef.current) {
//         const initIdx = getClosestRowIndex(initiativeRowRefs.current, 0.52);
//         if (initIdx !== -1) {
//           setActiveInitiative(initIdx);
//         }
//       }
//     };

//     const scheduleUpdate = () => {
//       if (!rafId) rafId = window.requestAnimationFrame(updateOnScroll);
//     };

//     updateOnScroll();
//     window.addEventListener('scroll', scheduleUpdate, { passive: true });
//     window.addEventListener('resize', scheduleUpdate, { passive: true });
//     return () => {
//       if (rafId) window.cancelAnimationFrame(rafId);
//       window.removeEventListener('scroll', scheduleUpdate);
//       window.removeEventListener('resize', scheduleUpdate);
//     };
//   }, []);

//   const inputCls =
//     'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/80 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

//   const activeIdx = activeInitiative;

//   return (
//     <div className="ab-root min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60" style={SANS}>
//       <style dangerouslySetInnerHTML={{ __html: ABOUT_CSS }} />

//       {/* ===================== 1. HERO ===================== */}
//       <section className="relative bg-[#112250] text-[#F5F0E9] overflow-hidden">
//         <div className="ab-grain absolute inset-0 pointer-events-none" />
//         <div className="ab-drift absolute -top-48 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
//         <div className="ab-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

//         <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-end">

//             {/* Left: copy */}
//             <div className="lg:col-span-7 lg:pb-6">
//               <div className="ab-rise" style={{ animationDelay: '.1s' }}>
//                 <Eyebrow light>About LENSE</Eyebrow>
//               </div>

//               <h1
//                 style={SERIF}
//                 className="text-[clamp(2.8rem,5.5vw,5.3rem)] leading-[1] tracking-[-0.025em] font-medium"
//               >
//                 <span className="block overflow-hidden pb-[0.1em]">
//                   <span className="ab-line block lg:whitespace-nowrap" style={{ animationDelay: '.2s' }}>
//                     Engineering learning.
//                   </span>
//                 </span>
//                 <span className="relative inline-block">
//                   <span className="block overflow-hidden pb-[0.16em] pr-3">
//                     <span className="ab-line block italic font-normal text-[#E0C58F] lg:whitespace-nowrap" style={{ animationDelay: '.38s' }}>
//                       Sustaining tomorrow.
//                     </span>
//                   </span>
//                   {/* hand-drawn underline */}
//                   <svg
//                     className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none"
//                     viewBox="0 0 400 14"
//                     preserveAspectRatio="none"
//                     fill="none"
//                     aria-hidden="true"
//                   >
//                     <path
//                       className="ab-draw"
//                       pathLength="1"
//                       d="M3 9 C70 2, 130 12, 200 7 S330 4, 397 8"
//                       stroke="#E0C58F"
//                       strokeWidth="2.4"
//                       strokeLinecap="round"
//                       vectorEffect="non-scaling-stroke"
//                     />
//                   </svg>
//                 </span>
//               </h1>

//               <p className="ab-rise mt-9 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl" style={{ animationDelay: '.6s' }}>
//                 The Centre for Learning Engineering and Sustainability Education (LENSE) is dedicated to advancing innovative, inclusive, and sustainability-focused learning experiences.
//               </p>

//               <div className="ab-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '.75s' }}>
//                 <a
//                   href="#centre-intro"
//                   className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
//                 >
//                   <span>Explore More About Us</span>
//                   <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-y-0.5">
//                     <ArrowRight size={16} className="rotate-90" />
//                   </span>
//                 </a>
//                 <Link
//                   href="/initiatives"
//                   className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors"
//                 >
//                   <span>Our Initiatives</span>
//                   <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
//                 </Link>
//               </div>
//             </div>

//             {/* Right: three staggered arches cutting into one continuous image */}
//             <div className="lg:col-span-5">
//               <div className="group/triptych relative mx-auto lg:ml-auto w-full max-w-[560px] h-[400px] sm:h-[500px] lg:h-[590px] flex items-end gap-3 sm:gap-4">
//                 {[
//                   { h: '66%', delay: '.35s', leftClass: 'left-0', alt: 'Centre for Learning Engineering and Sustainability Education Campus — left arch' },
//                   { h: '100%', delay: '.2s', leftClass: 'left-[calc(-100%-0.75rem)] sm:left-[calc(-100%-1rem)]', alt: 'Centre for Learning Engineering and Sustainability Education Campus — center arch', outline: true },
//                   { h: '80%', delay: '.5s', leftClass: 'left-[calc(-200%-1.5rem)] sm:left-[calc(-200%-2rem)]', alt: 'Centre for Learning Engineering and Sustainability Education Campus — right arch' }
//                 ].map((a, i) => (
//                   <div key={i} className="ab-arch relative flex-1" style={{ height: a.h, animationDelay: a.delay }}>
//                     {a.outline && (
//                       <div className="absolute inset-0 -translate-y-3 translate-x-2.5 rounded-t-[999px] rounded-b-[1.25rem] border border-[#E0C58F]/70 pointer-events-none" />
//                     )}
//                     <div className="relative w-full h-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] bg-[#3C507D]/40 shadow-[0_26px_60px_rgba(0,0,0,0.35)]">
//                       <img
//                         src={HERO_IMG}
//                         alt={a.alt}
//                         className={`ab-zoom absolute bottom-0 ${a.leftClass} max-w-none w-[calc(300%+1.5rem)] sm:w-[calc(300%+2rem)] h-[400px] sm:h-[500px] lg:h-[590px] object-cover transition-transform duration-700 group-hover/triptych:scale-105 motion-reduce:transition-none`}
//                         style={{ objectPosition: '50% 42%' }}
//                       />
//                       <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/55 via-transparent to-transparent pointer-events-none" />
//                     </div>
//                   </div>
//                 ))}

//                 {/* Rotating text badge */}
//                 <a
//                   href="#centre-intro"
//                   aria-label="Explore More About Us"
//                   className="absolute -left-2 sm:-left-8 bottom-4 sm:bottom-8 z-20 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_18px_40px_rgba(0,0,0,0.35)] flex items-center justify-center hover:bg-[#F5F0E9] transition-colors"
//                 >
//                   <svg viewBox="0 0 120 120" className="ab-spin absolute inset-0 w-full h-full" aria-hidden="true">
//                     <defs>
//                       <path id="ab-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
//                     </defs>
//                     <text fontSize="9.4" fontWeight="600" fill="#112250" textLength="280" lengthAdjust="spacing">
//                       <textPath href="#ab-circ">Learning Engineering • Sustainability Education •</textPath>
//                     </text>
//                   </svg>
//                   <ArrowRight size={22} className="rotate-90" />
//                 </a>
//               </div>
//             </div>

//           </div>
//         </div>

//         {/* Marquee band: existing focus-area names */}
//         <div className="relative bg-[#E0C58F] text-[#112250] overflow-hidden" aria-hidden="true">
//           <div className="ab-marq flex w-max items-center py-4 sm:py-5">
//             {[0, 1].map((k) => (
//               <div key={k} className="flex items-center shrink-0">
//                 {focusAreas.map((f, i) => (
//                   <React.Fragment key={i}>
//                     <span style={SERIF} className="text-2xl sm:text-4xl italic whitespace-nowrap px-6 sm:px-10">
//                       {f.lines.join(' ')}
//                     </span>
//                     <span className="w-2.5 h-2.5 rotate-45 bg-[#112250]" />
//                   </React.Fragment>
//                 ))}
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ===================== 2. ABOUT THE CENTRE ===================== */}
//       <section id="centre-intro" className="relative py-20 sm:py-28 scroll-mt-20">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

//             <Reveal variant="left" className="lg:col-span-6 flex justify-center lg:justify-start">
//               <div className="group relative w-full max-w-[460px] sm:max-w-[500px]">
//                 {/* Leaf-shaped outline; both shapes swap their corners on hover */}
//                 <div className="absolute -inset-3 -rotate-2 rounded-[6.5rem_2rem_6.5rem_2rem] group-hover:rounded-[2rem_6.5rem_2rem_6.5rem] border border-[#E0C58F] transition-[border-radius] duration-700 ease-out pointer-events-none" />
//                 <div className="relative aspect-[4/5] sm:aspect-[10/11] rounded-[6rem_2rem_6rem_2rem] group-hover:rounded-[2rem_6rem_2rem_6rem] overflow-hidden bg-[#D9CBC2]/40 transition-[border-radius] duration-700 ease-out shadow-[0_24px_50px_rgba(17,34,80,0.14)]">
//                   <img
//                     src={STUDENTS_IMG}
//                     alt="Students collaborating at LENSE"
//                     className="w-full h-full object-cover object-[50%_22%] transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
//                   />
//                 </div>
//                 {/* Floating badge */}
//                 <div className="ab-float absolute -bottom-6 -right-2 sm:-right-6">
//                   <span className="w-20 h-20 rounded-full bg-[#112250] text-[#E0C58F] border-4 border-[#F5F0E9] flex items-center justify-center shadow-xl">
//                     <Leaf size={28} strokeWidth={1.6} />
//                   </span>
//                 </div>
//               </div>
//             </Reveal>

//             <Reveal variant="right" delay={120} className="lg:col-span-6">
//               <Eyebrow>About the Centre</Eyebrow>
//               <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] font-medium tracking-tight">
//                 Centre for Learning Engineering and <span className="italic font-normal text-[#3C507D]">Sustainability Education</span>
//               </h2>
//               <p className="mt-6 text-[#3C507D] text-base sm:text-lg leading-[1.8] max-w-xl">
//                 The Centre for Learning Engineering and Sustainability Education (LENSE) is a multidisciplinary hub that brings together engineering, learning sciences, educational innovation, and sustainability-focused education.
//               </p>
//               <div className="mt-8">
//                 <Link
//                   href="/initiatives"
//                   className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors"
//                 >
//                   <span>Explore Our Initiatives</span>
//                   <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//                     <ArrowRight size={16} />
//                   </span>
//                 </Link>
//               </div>
//             </Reveal>

//           </div>
//         </div>
//       </section>

//       {/* ===================== 3. FOCUS AREAS ===================== */}
//       <section ref={focusSectionRef} className="bg-[#ECE4D9] py-20 sm:py-24">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <Reveal className="mb-12 lg:max-w-[58%]">
//             <Eyebrow>Our Focus Areas</Eyebrow>
//             <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight">
//               Pioneering Learning Engineering &amp; <span className="italic font-normal text-[#3C507D]">Educational Sciences.</span>
//             </h2>
//           </Reveal>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
//             {focusAreas.map((f, i) => {
//               const isLit = scrollFocusIdx === i;
//               return (
//                 <Reveal key={i} delay={i * 110} className="h-full">
//                   <div
//                     className={`group relative h-full overflow-hidden rounded-[2rem] bg-[#F5F0E9] border p-6 sm:p-8 min-h-[220px] sm:min-h-[270px] flex flex-col justify-between transition-colors duration-300 ${
//                       isLit ? 'border-[#112250]' : 'border-[#D9CBC2] hover:border-[#112250]'
//                     }`}
//                   >
//                     {/* ink fill rising from the bottom on hover and scroll */}
//                     <span
//                       className={`absolute inset-x-0 bottom-0 bg-[#112250] transition-[height] duration-500 ease-out motion-reduce:transition-none ${
//                         isLit ? 'h-full' : 'h-0 group-hover:h-full'
//                       }`}
//                     />
//                     <span
//                       className={`relative w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-500 motion-reduce:transition-none ${
//                         isLit ? 'rotate-[-10deg] scale-110' : 'group-hover:rotate-[-10deg] group-hover:scale-110'
//                       }`}
//                     >
//                       <f.icon size={24} strokeWidth={1.7} />
//                     </span>
//                     <h3
//                       style={SERIF}
//                       className={`relative text-2xl sm:text-[1.9rem] leading-[1.05] font-medium transition-colors duration-300 ${
//                         isLit ? 'text-[#F5F0E9]' : 'text-[#112250] group-hover:text-[#F5F0E9]'
//                       }`}
//                     >
//                       {f.lines.map((l, j) => (
//                         <span key={j} className="block">{l}</span>
//                       ))}
//                     </h3>
//                   </div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ===================== 4. KEY INITIATIVES ===================== */}
//       <section className="relative bg-[#112250] text-[#F5F0E9] py-20 sm:py-28 overflow-hidden">
//         <div className="ab-grain absolute inset-0 pointer-events-none" />
//         <div className="ab-drift absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-[#3C507D]/40 blur-3xl pointer-events-none" />
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

//             <Reveal variant="left" className="lg:col-span-6">
//               <Eyebrow light>Our Key Initiatives</Eyebrow>
//               <h2 style={SERIF} className="text-5xl sm:text-6xl font-medium leading-none tracking-tight">
//                 Key <span className="italic font-normal text-[#E0C58F]">Initiatives</span>
//               </h2>
//               <p className="mt-5 text-[#D9CBC2] text-base leading-relaxed max-w-md">
//                 A set of focused initiatives that drive innovation, learning, and global engagement in engineering education.
//               </p>

//               <ul className="mt-9 border-t border-[#F5F0E9]/15">
//                 {initiatives.map((item, idx) => {
//                   const isActive = activeIdx === idx;
//                   return (
//                     <li
//                       key={item.id}
//                       ref={(el) => {
//                         initiativeRowRefs.current[idx] = el;
//                       }}
//                       className="border-b border-[#F5F0E9]/15"
//                     >
//                       <button
//                         type="button"
//                         onClick={() => {
//                           manualInitiativeUntilRef.current = Date.now() + 4500;
//                           setActiveInitiative(idx);
//                         }}
//                         aria-expanded={isActive}
//                         className="w-full text-left py-5 px-2 -mx-2 rounded-xl flex items-start gap-4 group cursor-pointer transition-colors duration-300 hover:bg-[#F5F0E9]/[0.04]"
//                       >
//                         <span
//                           style={SERIF}
//                           className={`text-xl w-8 shrink-0 pt-0.5 transition-colors ${isActive ? 'text-[#E0C58F]' : 'text-[#F5F0E9]/40 group-hover:text-[#E0C58F]'}`}
//                         >
//                           {String(idx + 1).padStart(2, '0')}
//                         </span>
//                         <span className="flex-1 min-w-0">
//                           <span
//                             style={SERIF}
//                             className={`block text-2xl sm:text-[1.7rem] leading-tight font-medium transition-all duration-300 ${isActive ? 'text-[#F5F0E9] translate-x-1' : 'text-[#F5F0E9]/70 group-hover:text-[#F5F0E9] group-hover:translate-x-1'
//                               }`}
//                           >
//                             {item.title}
//                           </span>
//                           {/* smooth open/close */}
//                           <span
//                             className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
//                               }`}
//                             aria-hidden={!isActive}
//                           >
//                             <span className="overflow-hidden block">
//                               <span className="block pt-2.5 text-sm text-[#D9CBC2] leading-relaxed max-w-md">{item.desc}</span>
//                             </span>
//                           </span>
//                         </span>
//                         <span
//                           className={`mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'bg-[#E0C58F] text-[#112250]' : 'border border-[#F5F0E9]/25 text-[#F5F0E9]/60 group-hover:border-[#E0C58F] group-hover:text-[#E0C58F]'
//                             }`}
//                         >
//                           <ArrowRight size={15} className={`transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
//                         </span>
//                       </button>
//                     </li>
//                   );
//                 })}
//               </ul>
//             </Reveal>

//             {/* Egg-shaped photo inside rotating rings */}
//             <Reveal variant="right" delay={120} className="lg:col-span-6 flex justify-center lg:justify-end">
//               <div className="relative w-full max-w-[440px]">
//                 <div className="absolute left-1/2 top-1/2 w-[132%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none">
//                   <svg viewBox="0 0 100 100" className="ab-spin w-full h-full" fill="none">
//                     <circle cx="50" cy="50" r="49" stroke="#E0C58F" strokeOpacity=".5" strokeWidth=".35" strokeDasharray=".3 1.6" strokeLinecap="round" />
//                     <circle cx="50" cy="1" r="1.4" fill="#E0C58F" />
//                   </svg>
//                 </div>
//                 <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[50%_50%_50%_50%/58%_58%_42%_42%] bg-[#3C507D]/45 pointer-events-none" />

//                 <div className="group relative aspect-[4/5] rounded-[50%_50%_50%_50%/58%_58%_42%_42%] overflow-hidden bg-[#3C507D]/40 border border-[#E0C58F]/40 shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
//                   <img
//                     src={LIBRARY_IMG}
//                     alt="Student engaged in research and key initiatives at LENSE"
//                     className="ab-zoom w-full h-full object-cover object-center"
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-[#112250]/10 to-transparent pointer-events-none" />
//                   <div key={activeIdx} className="ab-pop absolute bottom-[13%] inset-x-[12%] text-center text-[#F5F0E9]">
//                     <span style={SERIF} className="block text-6xl sm:text-7xl font-medium leading-none text-[#E0C58F]">
//                       {String(activeIdx + 1).padStart(2, '0')}
//                     </span>
//                     <p style={SERIF} className="mt-2 text-xl sm:text-2xl leading-tight">{initiatives[activeIdx].title}</p>
//                   </div>
//                 </div>
//               </div>
//             </Reveal>

//           </div>
//         </div>
//       </section>

//       {/* ===================== 5. PARTNERSHIPS ===================== */}
//       <section ref={partnersSectionRef} className="py-20 sm:py-28">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <Reveal className="mb-12">
//             <Eyebrow>Our Partnerships</Eyebrow>
//             <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight">
//               Collaborating for <span className="italic font-normal text-[#3C507D]">greater impact.</span>
//             </h2>
//           </Reveal>

//           <div className="grid grid-cols-2 md:grid-cols-5 border-t border-l border-[#D9CBC2]">
//             {partners.map((p, i) => {
//               const isLit = scrollPartnerIdx === i;
//               return (
//                 <Reveal
//                   key={i}
//                   delay={i * 90}
//                   variant="scale"
//                   className={i === partners.length - 1 ? 'col-span-2 md:col-span-1' : ''}
//                 >
//                   <div className="group relative h-full overflow-hidden border-r border-b border-[#D9CBC2] p-7 sm:p-8 flex flex-col items-start gap-8 transition-colors">
//                     <span
//                       className={`absolute inset-0 bg-[#ECE4D9] origin-bottom transition-transform duration-500 ease-out motion-reduce:transition-none ${
//                         isLit ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
//                       }`}
//                     />
//                     <span
//                       className={`relative w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${
//                         isLit
//                           ? 'bg-[#112250] text-[#E0C58F] border-[#112250] -translate-y-1'
//                           : 'border-[#112250]/25 text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F] group-hover:border-[#112250] group-hover:-translate-y-1'
//                       }`}
//                     >
//                       <p.icon size={21} strokeWidth={1.7} />
//                     </span>
//                     <h3 style={SERIF} className="relative text-2xl leading-[1.1] font-medium text-[#112250]">
//                       {p.lines.map((l, j) => (
//                         <span key={j} className="block">{l}</span>
//                       ))}
//                     </h3>
//                   </div>
//                 </Reveal>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ===================== 6. CORE OBJECTIVES ===================== */}
//       <section className="bg-[#ECE4D9] py-20 sm:py-28">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <Reveal className="mb-12 sm:mb-14">
//             <Eyebrow>Core Objectives</Eyebrow>
//             <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.02] tracking-tight">
//               Core Objectives of CLESE
//             </h2>
//           </Reveal>

//           <ol className="border-t border-[#112250]/20">
//             {coreObjectives.map((item, i) => {
//               const isLit = scrollObjectiveIdx === i;
//               return (
//                 <Reveal as="li" key={item.n} delay={i * 80}>
//                   <div
//                     ref={(el) => {
//                       objectiveRowRefs.current[i] = el;
//                     }}
//                     className="group relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-2 py-7 sm:py-9 md:px-4 border-b border-[#112250]/20 items-baseline"
//                   >
//                     <span
//                       className={`absolute inset-y-0 left-0 bg-[#F5F0E9]/70 transition-[width] duration-500 ease-out pointer-events-none motion-reduce:transition-none ${
//                         isLit ? 'w-full' : 'w-0 group-hover:w-full'
//                       }`}
//                     />
//                     <span
//                       style={SERIF}
//                       className={`relative md:col-span-2 text-6xl sm:text-7xl leading-none font-medium italic transition-all duration-300 ${
//                         isLit
//                           ? 'text-[#112250] translate-x-2'
//                           : 'text-[#E0C58F] group-hover:text-[#112250] group-hover:translate-x-2'
//                       }`}
//                     >
//                       {item.n}
//                     </span>
//                     <h3 style={SERIF} className="relative md:col-span-5 text-2xl sm:text-3xl leading-tight font-medium text-[#112250]">
//                       {item.title}
//                     </h3>
//                     <p className="relative md:col-span-5 text-sm sm:text-base text-[#3C507D] leading-relaxed">
//                       {item.desc}
//                     </p>
//                   </div>
//                 </Reveal>
//               );
//             })}
//           </ol>
//         </div>
//       </section>

//       {/* ===================== 7. CENTRE LEADERSHIP ===================== */}
//       <section className="py-20 sm:py-28">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <Reveal><Eyebrow>Centre Leadership</Eyebrow></Reveal>

//           <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-14 items-center">
//             <Reveal variant="left" className="md:col-span-4 flex justify-center md:justify-start">
//               <div className="group relative w-[250px] sm:w-[290px] aspect-[4/5]">
//                 <div className="absolute inset-0 translate-x-3 translate-y-3 group-hover:translate-x-5 group-hover:translate-y-5 rounded-t-[999px] rounded-b-[2rem] bg-[#E0C58F] transition-transform duration-500 pointer-events-none" />
//                 <div className="relative w-full h-full rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-[#D9CBC2]/40 shadow-[0_24px_50px_rgba(17,34,80,0.16)]">
//                   <img
//                     src="/divya1.png"
//                     alt="Dr. Divya C. Senan, Centre Director"
//                     className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
//                   />
//                 </div>
//                 <div className="ab-float absolute -top-3 -right-3 sm:-right-6">
//                   <span className="w-14 h-14 rounded-full bg-[#112250] text-[#E0C58F] border-4 border-[#F5F0E9] flex items-center justify-center shadow-lg">
//                     <GraduationCap size={22} strokeWidth={1.6} />
//                   </span>
//                 </div>
//               </div>
//             </Reveal>

//             <Reveal variant="right" delay={120} className="md:col-span-8">
//               <h3 style={SERIF} className="text-5xl sm:text-6xl lg:text-7xl font-medium leading-[0.98] tracking-tight">
//                 Dr. Divya C. Senan
//               </h3>
//               <p className="mt-3 text-base font-medium text-[#3C507D]">Centre Director</p>

//               <div className="mt-7 flex flex-wrap items-center gap-3">
//                 <Link
//                   href="/contact"
//                   className="group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors"
//                 >
//                   <span>Contact the Centre</span>
//                   <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//                     <ArrowRight size={15} />
//                   </span>
//                 </Link>
//                 <button
//                   onClick={() => setMeetingModalOpen(true)}
//                   className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#112250]/35 hover:bg-[#112250] hover:text-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors cursor-pointer"
//                 >
//                   <Calendar size={15} />
//                   <span>Schedule a Meeting</span>
//                 </button>
//               </div>

//               <div className="mt-9 pt-7 border-t border-[#D9CBC2] grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#3C507D]">
//                 <div className="flex items-start gap-3">
//                   <span className="w-10 h-10 rounded-full bg-[#ECE4D9] text-[#112250] flex items-center justify-center shrink-0">
//                     <MapPin size={17} />
//                   </span>
//                   <span className="leading-relaxed pt-0.5">
//                     Centre for Learning Engineering and Sustainability Education (LENSE)<br />
//                     University of Kerala, Thiruvananthapuram, Kerala
//                   </span>
//                 </div>
//                 <div className="flex items-start gap-3">
//                   <span className="w-10 h-10 rounded-full bg-[#ECE4D9] text-[#112250] flex items-center justify-center shrink-0">
//                     <Mail size={17} />
//                   </span>
//                   <a
//                     href="mailto:lense@keralauniversity.ac.in"
//                     className="pt-2 text-[#112250] hover:text-[#3C507D] font-medium underline underline-offset-4 decoration-[#E0C58F] transition-colors break-all"
//                   >
//                     lense@keralauniversity.ac.in
//                   </a>
//                 </div>
//               </div>
//             </Reveal>
//           </div>
//         </div>
//       </section>

//       {/* ===================== 8. FOOTER CTA ===================== */}
//       <section className="pb-16 sm:pb-24">
//         <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
//           <Reveal variant="scale">
//             <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-14 lg:p-16">
//               <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 pointer-events-none overflow-hidden">
//                 <img
//                   src={CAMPUS_IMG}
//                   alt="Campus watermark"
//                   className="ab-zoom w-full h-full object-cover object-left"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#112250] via-[#112250]/60 to-transparent" />
//               </div>
//               <div className="ab-grain absolute inset-0 pointer-events-none" />
//               <div className="ab-drift absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

//               <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
//                 <div className="lg:col-span-7">
//                   <Eyebrow light>Be Part of Our Journey</Eyebrow>
//                   <h2 style={SERIF} className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight">
//                     Shape the future of <span className="italic font-normal text-[#E0C58F]">Learning Engineering.</span>
//                   </h2>
//                 </div>
//                 <div className="lg:col-span-5 space-y-6">
//                   <p className="text-sm sm:text-base text-[#D9CBC2] leading-relaxed">
//                     Collaborate with us in advancing learning engineering, sustainability education, and inclusive learning for a better tomorrow.
//                   </p>
//                   <Link
//                     href="/contact"
//                     className="group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
//                   >
//                     <span>Get Involved</span>
//                     <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
//                       <ArrowRight size={16} />
//                     </span>
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ===================== 9. SCHEDULE A MEETING MODAL ===================== */}
//       {meetingModalOpen && (
//         <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Schedule a Meeting">
//           <div className="absolute inset-0 bg-[#112250]/70 backdrop-blur-sm" onClick={() => setMeetingModalOpen(false)} />
//           <div className="ab-sheet relative bg-[#F5F0E9] w-full sm:max-w-md rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">

//             <div className="relative bg-[#112250] text-[#F5F0E9] px-7 pt-7 pb-6">
//               <div className="ab-grain absolute inset-0 pointer-events-none" />
//               <div className="relative flex items-start justify-between gap-4">
//                 <div>
//                   <span className="text-sm text-[#E0C58F] block">LENSE Leadership</span>
//                   <h3 style={SERIF} className="text-4xl font-medium leading-none mt-1.5">Schedule a Meeting</h3>
//                 </div>
//                 <button
//                   onClick={() => setMeetingModalOpen(false)}
//                   className="w-9 h-9 rounded-full border border-[#F5F0E9]/30 hover:bg-[#F5F0E9]/10 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
//                   aria-label="Close modal"
//                 >
//                   <X size={16} />
//                 </button>
//               </div>
//             </div>

//             <div className="p-7">
//               {meetingSuccess ? (
//                 <div className="text-center py-6 space-y-3">
//                   <div className="ab-pop w-16 h-16 rounded-full bg-[#E0C58F] text-[#112250] mx-auto flex items-center justify-center">
//                     <CheckCircle2 size={30} />
//                   </div>
//                   <h3 style={SERIF} className="text-4xl font-medium text-[#112250]">Request Submitted!</h3>
//                   <p className="text-sm text-[#3C507D] leading-relaxed">
//                     Thank you. Dr. Divya C. Senan&apos;s office will review your request and get in touch with you shortly.
//                   </p>
//                 </div>
//               ) : (
//                 <form onSubmit={handleMeetingSubmit} className="space-y-4">
//                   <p className="text-sm text-[#3C507D]">
//                     Request an appointment with Dr. Divya C. Senan, Centre Director.
//                   </p>

//                   <div>
//                     <label htmlFor="mt-name" className="text-sm font-medium text-[#112250] block mb-1.5">Your Name</label>
//                     <input
//                       id="mt-name"
//                       type="text"
//                       required
//                       value={meetingForm.name}
//                       onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
//                       placeholder="Prof. John Doe"
//                       className={inputCls}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="mt-email" className="text-sm font-medium text-[#112250] block mb-1.5">Email Address</label>
//                     <input
//                       id="mt-email"
//                       type="email"
//                       required
//                       value={meetingForm.email}
//                       onChange={(e) => setMeetingForm({ ...meetingForm, email: e.target.value })}
//                       placeholder="john@university.edu"
//                       className={inputCls}
//                     />
//                   </div>

//                   <div>
//                     <label htmlFor="mt-date" className="text-sm font-medium text-[#112250] block mb-1.5">Preferred Date / Topic</label>
//                     <input
//                       id="mt-date"
//                       type="text"
//                       required
//                       value={meetingForm.date}
//                       onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
//                       placeholder="E.g. Next Tuesday / Joint STEM research"
//                       className={inputCls}
//                     />
//                   </div>

//                   <button
//                     type="submit"
//                     className="w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
//                   >
//                     <span>Submit Meeting Request</span>
//                     <ArrowRight size={15} />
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
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Cpu,
  FlaskConical,
  BookOpen,
  Leaf,
  GraduationCap,
  Users,
  HeartHandshake,
  TrendingUp,
  MapPin,
  Mail,
  Calendar,
  X,
  CheckCircle2
} from 'lucide-react';

/* Brand tokens
   ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9 */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

const HERO_IMG = 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1613&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
const STUDENTS_IMG = 'https://plus.unsplash.com/premium_photo-1681987448179-4a93b7975018?q=85&w=1400&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';
const CAMPUS_IMG = 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80';
const LIBRARY_IMG = 'https://images.unsplash.com/photo-1692269725911-87697c558be1?q=80&w=1632&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D';

const ABOUT_CSS = `
/* ---------- hero entrance ---------- */
@keyframes ab-rise  { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@keyframes ab-line  { from { transform: translateY(108%); } to { transform: none; } }
@keyframes ab-pop   { from { opacity: 0; transform: translateY(14px) scale(.98); } to { opacity: 1; transform: none; } }
@keyframes ab-sheet { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
@keyframes ab-arch  { from { opacity: 0; transform: translateY(36px); } to { opacity: 1; transform: none; } }
@keyframes ab-draw  { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes ab-marq  { to { transform: translateX(-50%); } }
@keyframes ab-spin  { to { transform: rotate(360deg); } }
@keyframes ab-drift { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-40px,30px); } }
@keyframes ab-shim  { from { background-position: 100% 0; } to { background-position: -100% 0; } }

.ab-rise  { animation: ab-rise .8s cubic-bezier(.22,1,.36,1) both; }
.ab-line  { animation: ab-line 1s cubic-bezier(.22,1,.36,1) both; }
.ab-pop   { animation: ab-pop .55s cubic-bezier(.22,1,.36,1) both; }
.ab-sheet { animation: ab-sheet .35s cubic-bezier(.22,1,.36,1) both; }
.ab-arch  { animation: ab-arch .9s cubic-bezier(.22,1,.36,1) both; }
.ab-draw  { stroke-dasharray: 1; stroke-dashoffset: 1; animation: ab-draw 1.2s cubic-bezier(.65,0,.35,1) 1.1s forwards; }
.ab-marq  { animation: ab-marq 40s linear infinite; }
.ab-marq:hover { animation-play-state: paused; }
.ab-spin  { animation: ab-spin 50s linear infinite; }
.ab-drift { animation: ab-drift 16s ease-in-out infinite; }

/* light sweeping across the headline accent */
.ab-shimmer {
  background: linear-gradient(100deg, #E0C58F 0%, #E0C58F 38%, #FFF4D6 50%, #E0C58F 62%, #E0C58F 100%);
  background-size: 250% 100%;
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent; color: transparent;
  animation: ab-shim 5s ease-in-out 1.8s infinite;
}

/* button shine on hover */
.ab-shine { position: relative; overflow: hidden; }
.ab-shine::after {
  content: ''; position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(110deg, transparent 32%, rgba(255,255,255,.5) 50%, transparent 68%);
  transform: translateX(-130%); transition: transform .9s ease;
}
.ab-shine:hover::after { transform: translateX(130%); }

/* cursor-following glow on boxes */
.ab-spot { position: relative; }
.ab-spot::after {
  content: ''; position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background: radial-gradient(320px circle at var(--sx, 50%) var(--sy, 50%), rgba(224,197,143,.34), transparent 62%);
  opacity: 0; transition: opacity .35s ease;
}
.ab-spot:hover::after { opacity: 1; }

.ab-grain { background-image: radial-gradient(rgba(245,240,233,.07) 1px, transparent 1px); background-size: 22px 22px; }
.ab-root a:focus-visible, .ab-root button:focus-visible, .ab-root input:focus-visible { outline: 2px solid #E0C58F; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .ab-rise,.ab-line,.ab-pop,.ab-sheet,.ab-arch,.ab-marq,.ab-spin,.ab-drift,.ab-shimmer { animation: none !important; }
  .ab-draw { stroke-dashoffset: 0; animation: none !important; }
  .ab-shine::after { display: none; }
}
`;

/* ---------- helpers ---------- */

/* Fires once when the element scrolls into view. Always "shown" for reduced motion / no IntersectionObserver. */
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

/* Block reveal. Images use the calm 'fade'; text and boxes slide. */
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

/* Headline whose words slide up out of a mask, one after another. parts: [{ t: 'text', c: 'extra classes' }] */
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

/* Section label: the sand rule draws itself, then the text fades in */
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

/* A hairline that draws left to right when scrolled into view */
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

/* Feeds the cursor position to .ab-spot */
const spot = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`);
};

export default function AboutPage() {
  const [activeInitiative, setActiveInitiative] = useState(0);
  const [scrollFocusIdx, setScrollFocusIdx] = useState(-1);
  const [scrollPartnerIdx, setScrollPartnerIdx] = useState(-1);
  const [scrollObjectiveIdx, setScrollObjectiveIdx] = useState(-1);
  const [meetingModalOpen, setMeetingModalOpen] = useState(false);
  const [meetingForm, setMeetingForm] = useState({ name: '', email: '', date: '', message: '' });
  const [meetingSuccess, setMeetingSuccess] = useState(false);

  const focusSectionRef = useRef(null);
  const partnersSectionRef = useRef(null);
  const initiativeRowRefs = useRef([]);
  const objectiveRowRefs = useRef([]);
  const manualInitiativeUntilRef = useRef(0);

  const initiatives = [
    {
      id: 0,
      title: 'STEM Learning Lab',
      desc: 'Hands-on practical activity-based STEM engineering and science training for schools, fostering curiosity, computational problem-solving, and scientific thinking.'
    },
    {
      id: 1,
      title: 'Prompt Engineering & AI Tools',
      desc: 'Specialized workshops for educators and researchers on generative AI, prompt engineering, instructional quality improvement, and AI-driven pedagogical tools.'
    },
    {
      id: 2,
      title: 'Modular Course Series',
      desc: 'Comprehensive digital learning packages and modular curricula integrating cognitive multimedia theory, formative quizzes, and structured reflection modules.'
    },
    {
      id: 3,
      title: 'STEM for Global Students',
      desc: 'Statewide and international talent camps providing hands-on robotics, electronics, and engineering training for gifted and underprivileged students.'
    },
    {
      id: 4,
      title: 'Global Academic Engagement',
      desc: 'International collaborations with academic centers like Clarkson University (USA) and SIET Kerala for cross-border research, curriculum innovation, and scholar exchange.'
    }
  ];

  const coreObjectives = [
    { n: '01', title: 'Advanced Computing & Learning Solutions', desc: 'To explore and develop innovative computing and learning solutions.' },
    { n: '02', title: 'Innovative Engagement', desc: 'To create learner-centred and technology-enabled engagement strategies.' },
    { n: '03', title: 'Partnerships and Networks', desc: 'To build strong academic, industry, and community partnerships.' },
    { n: '04', title: 'Sustainability in Education', desc: 'To embed sustainability principles in learning, research, and practice.' },
    { n: '05', title: 'Global Collaboration', desc: 'To foster global collaboration in learning enhancement and educational innovation.' }
  ];

  const focusAreas = [
    { icon: Cpu, lines: ['Learning', 'Engineering & AI'] },
    { icon: FlaskConical, lines: ['Educational', 'STEM Labs'] },
    { icon: BookOpen, lines: ['Pedagogical', 'Capacity Building'] },
    { icon: Leaf, lines: ['Sustainability', 'by Design'] }
  ];

  const partners = [
    { icon: GraduationCap, lines: ['STEM Schools'] },
    { icon: Users, lines: ['Global Academy'] },
    { icon: HeartHandshake, lines: ['Community', 'Partners'] },
    { icon: TrendingUp, lines: ['Industry Labs'] },
    { icon: Leaf, lines: ['Sustainability', 'Forum'] }
  ];

  const handleMeetingSubmit = (e) => {
    e.preventDefault();
    setMeetingSuccess(true);
    setTimeout(() => {
      setMeetingSuccess(false);
      setMeetingModalOpen(false);
      setMeetingForm({ name: '', email: '', date: '', message: '' });
    }, 2200);
  };

  // Escape closes modal, page scroll locks while open
  useEffect(() => {
    if (!meetingModalOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setMeetingModalOpen(false); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [meetingModalOpen]);

  // Activate hover animations on scroll across Focus Areas, Key Initiatives, Partnerships, and Core Objectives
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const getSectionProgressIndex = (el, count) => {
      if (!el || !count) return -1;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.86;
      const end = vh * 0.18;
      const travel = rect.height + (start - end);
      if (rect.top > start || rect.bottom < end || travel <= 0) return -1;
      const progress = (start - rect.top) / travel;
      if (progress < 0.08 || progress > 0.94) return -1;
      const normalized = Math.min(0.9999, Math.max(0, (progress - 0.08) / 0.86));
      return Math.floor(normalized * count);
    };

    const getClosestRowIndex = (refs, targetRatio = 0.52) => {
      const vh = window.innerHeight || 800;
      const targetY = vh * targetRatio;
      let bestIdx = -1;
      let bestDist = Infinity;
      refs.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < vh * 0.16 || rect.top > vh * 0.86) return;
        const center = rect.top + rect.height / 2;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    let rafId = 0;
    const updateOnScroll = () => {
      rafId = 0;
      setScrollFocusIdx(getSectionProgressIndex(focusSectionRef.current, focusAreas.length));
      setScrollPartnerIdx(getSectionProgressIndex(partnersSectionRef.current, partners.length));
      setScrollObjectiveIdx(getClosestRowIndex(objectiveRowRefs.current, 0.54));

      if (Date.now() > manualInitiativeUntilRef.current) {
        const initIdx = getClosestRowIndex(initiativeRowRefs.current, 0.52);
        if (initIdx !== -1) {
          setActiveInitiative(initIdx);
        }
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  const inputCls =
    'w-full px-4 py-3 text-sm rounded-xl border border-[#D9CBC2] bg-white/80 text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250]';

  const activeIdx = activeInitiative;

  return (
    <div className="ab-root min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60" style={SANS}>
      <style dangerouslySetInnerHTML={{ __html: ABOUT_CSS }} />

      {/* ===================== 1. HERO ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] overflow-hidden">
        <div className="ab-grain absolute inset-0 pointer-events-none" />
        <div className="ab-drift absolute -top-48 right-[-10%] w-[680px] h-[680px] rounded-full bg-[#3C507D]/45 blur-3xl pointer-events-none" />
        <div className="ab-drift absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" style={{ animationDelay: '-8s' }} />

        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-end">

            {/* Left: copy */}
            <div className="lg:col-span-7 lg:pb-6">
              <div className="ab-rise" style={{ animationDelay: '.1s' }}>
                <Eyebrow light>About LENSE</Eyebrow>
              </div>

              <h1
                style={SERIF}
                className="text-[clamp(2.8rem,5.5vw,5.3rem)] leading-[1] tracking-[-0.025em] font-medium"
              >
                <span className="block overflow-hidden pb-[0.1em]">
                  <span className="ab-line block lg:whitespace-nowrap" style={{ animationDelay: '.2s' }}>
                    Engineering learning.
                  </span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.16em] pr-3">
                    <span className="ab-line block italic font-normal lg:whitespace-nowrap" style={{ animationDelay: '.38s' }}>
                      <span className="ab-shimmer">Sustaining tomorrow.</span>
                    </span>
                  </span>
                  {/* hand-drawn underline */}
                  <svg
                    className="absolute left-0 -bottom-1 w-full h-3 sm:h-4 pointer-events-none"
                    viewBox="0 0 400 14"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="ab-draw"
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

              <p className="ab-rise mt-9 text-base sm:text-lg leading-relaxed text-[#D9CBC2] max-w-xl" style={{ animationDelay: '.6s' }}>
                The Centre for Learning Engineering and Sustainability Education (LENSE) is dedicated to advancing innovative, inclusive, and sustainability-focused learning experiences.
              </p>

              <div className="ab-rise mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: '.75s' }}>
                <a
                  href="#centre-intro"
                  className="ab-shine group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
                >
                  <span>Explore More About Us</span>
                  <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-y-0.5">
                    <ArrowRight size={16} className="rotate-90" />
                  </span>
                </a>
                <Link
                  href="/initiatives"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors"
                >
                  <span>Our Initiatives</span>
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right: three staggered arches cutting into one continuous image */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto lg:ml-auto w-full max-w-[560px] h-[400px] sm:h-[500px] lg:h-[590px] flex items-end gap-3 sm:gap-4">
                {[
                  { h: '66%', delay: '.35s', leftClass: 'left-0', alt: 'Centre for Learning Engineering and Sustainability Education Campus — left arch' },
                  { h: '100%', delay: '.2s', leftClass: 'left-[calc(-100%-0.75rem)] sm:left-[calc(-100%-1rem)]', alt: 'Centre for Learning Engineering and Sustainability Education Campus — center arch', outline: true },
                  { h: '80%', delay: '.5s', leftClass: 'left-[calc(-200%-1.5rem)] sm:left-[calc(-200%-2rem)]', alt: 'Centre for Learning Engineering and Sustainability Education Campus — right arch' }
                ].map((a, i) => (
                  <div key={i} className="ab-arch relative flex-1" style={{ height: a.h, animationDelay: a.delay }}>
                    {a.outline && (
                      <div className="absolute inset-0 -translate-y-3 translate-x-2.5 rounded-t-[999px] rounded-b-[1.25rem] border border-[#E0C58F]/70 pointer-events-none" />
                    )}
                    <div className="relative w-full h-full overflow-hidden rounded-t-[999px] rounded-b-[1.25rem] bg-[#3C507D]/40 shadow-[0_26px_60px_rgba(0,0,0,0.35)]">
                      <img
                        src={HERO_IMG}
                        alt={a.alt}
                        className={`absolute bottom-0 ${a.leftClass} max-w-none w-[calc(300%+1.5rem)] sm:w-[calc(300%+2rem)] h-[400px] sm:h-[500px] lg:h-[590px] object-cover`}
                        style={{ objectPosition: '50% 42%' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/55 via-transparent to-transparent pointer-events-none" />
                    </div>
                  </div>
                ))}

                {/* Rotating text badge */}
                <a
                  href="#centre-intro"
                  aria-label="Explore More About Us"
                  className="absolute -left-2 sm:-left-8 bottom-4 sm:bottom-8 z-20 w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_18px_40px_rgba(0,0,0,0.35)] flex items-center justify-center hover:bg-[#F5F0E9] transition-colors"
                >
                  <svg viewBox="0 0 120 120" className="ab-spin absolute inset-0 w-full h-full" aria-hidden="true">
                    <defs>
                      <path id="ab-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                    </defs>
                    <text fontSize="9.4" fontWeight="600" fill="#112250" textLength="280" lengthAdjust="spacing">
                      <textPath href="#ab-circ">Learning Engineering • Sustainability Education •</textPath>
                    </text>
                  </svg>
                  <ArrowRight size={22} className="rotate-90" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Marquee band: existing focus-area names */}
        <div className="relative bg-[#E0C58F] text-[#112250] overflow-hidden" aria-hidden="true">
          <div className="ab-marq flex w-max items-center py-4 sm:py-5">
            {[0, 1].map((k) => (
              <div key={k} className="flex items-center shrink-0">
                {focusAreas.map((f, i) => (
                  <React.Fragment key={i}>
                    <span style={SERIF} className="text-2xl sm:text-4xl italic whitespace-nowrap px-6 sm:px-10">
                      {f.lines.join(' ')}
                    </span>
                    <span className="w-2.5 h-2.5 rotate-45 bg-[#112250]" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 2. ABOUT THE CENTRE ===================== */}
      <section id="centre-intro" className="relative py-20 sm:py-28 scroll-mt-20">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

            <Reveal variant="fade" className="lg:col-span-6 flex justify-center lg:justify-start">
              <div className="relative w-full max-w-[460px] sm:max-w-[500px]">
                <div className="absolute -inset-3 -rotate-2 rounded-[6.5rem_2rem_6.5rem_2rem] border border-[#E0C58F] pointer-events-none" />
                <div className="relative aspect-[4/5] sm:aspect-[10/11] rounded-[6rem_2rem_6rem_2rem] overflow-hidden bg-[#D9CBC2]/40 shadow-[0_24px_50px_rgba(17,34,80,0.14)]">
                  <img
                    src={STUDENTS_IMG}
                    alt="Students collaborating at LENSE"
                    className="w-full h-full object-cover object-[50%_22%]"
                  />
                </div>
                <div className="absolute -bottom-6 -right-2 sm:-right-6">
                  <span className="w-20 h-20 rounded-full bg-[#112250] text-[#E0C58F] border-4 border-[#F5F0E9] flex items-center justify-center shadow-xl">
                    <Leaf size={28} strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="lg:col-span-6">
              <Eyebrow>About the Centre</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] font-medium tracking-tight"
                parts={[
                  { t: 'Centre for Learning Engineering and ' },
                  { t: 'Sustainability Education', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
              <Reveal delay={250}>
                <p className="mt-6 text-[#3C507D] text-base sm:text-lg leading-[1.8] max-w-xl">
                  The Centre for Learning Engineering and Sustainability Education (LENSE) is a multidisciplinary hub that brings together engineering, learning sciences, educational innovation, and sustainability-focused education.
                </p>
              </Reveal>
              <Reveal delay={400}>
                <div className="mt-8">
                  <Link
                    href="/initiatives"
                    className="ab-shine group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors"
                  >
                    <span>Explore Our Initiatives</span>
                    <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== 3. FOCUS AREAS ===================== */}
      <section ref={focusSectionRef} className="bg-[#ECE4D9] py-20 sm:py-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12 lg:max-w-[58%]">
            <Eyebrow>Our Focus Areas</Eyebrow>
            <RevealText
              as="h2"
              style={SERIF}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight"
              parts={[
                { t: 'Pioneering Learning Engineering & ' },
                { t: 'Educational Sciences.', c: 'italic font-normal text-[#3C507D]' }
              ]}
            />
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {focusAreas.map((f, i) => {
              const isLit = scrollFocusIdx === i;
              return (
                <Reveal key={i} delay={i * 120} variant="up" className="h-full">
                  <div
                    onMouseMove={spot}
                    className={`ab-spot group relative h-full overflow-hidden rounded-[2rem] bg-[#F5F0E9] border p-6 sm:p-8 min-h-[220px] sm:min-h-[270px] flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_26px_50px_rgba(17,34,80,0.18)] ${isLit ? 'border-[#112250] -translate-y-2 shadow-[0_26px_50px_rgba(17,34,80,0.18)]' : 'border-[#D9CBC2] hover:border-[#112250]'
                      }`}
                  >
                    {/* ink fill rising from the bottom on hover and scroll */}
                    <span
                      className={`absolute inset-x-0 bottom-0 bg-[#112250] transition-[height] duration-500 ease-out motion-reduce:transition-none ${isLit ? 'h-full' : 'h-0 group-hover:h-full'
                        }`}
                    />
                    <span
                      className={`relative w-14 h-14 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-500 motion-reduce:transition-none ${isLit ? 'rotate-[-10deg] scale-110' : 'group-hover:rotate-[-10deg] group-hover:scale-110'
                        }`}
                    >
                      <f.icon size={24} strokeWidth={1.7} />
                    </span>
                    <h3
                      style={SERIF}
                      className={`relative text-2xl sm:text-[1.9rem] leading-[1.05] font-medium transition-all duration-500 ${isLit ? 'text-[#F5F0E9] translate-x-1' : 'text-[#112250] group-hover:text-[#F5F0E9] group-hover:translate-x-1'
                        }`}
                    >
                      {f.lines.map((l, j) => (
                        <span key={j} className="block">{l}</span>
                      ))}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== 4. KEY INITIATIVES ===================== */}
      <section className="relative bg-[#112250] text-[#F5F0E9] py-20 sm:py-28 overflow-hidden">
        <div className="ab-grain absolute inset-0 pointer-events-none" />
        <div className="ab-drift absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-[#3C507D]/40 blur-3xl pointer-events-none" />
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

            <div className="lg:col-span-6">
              <Eyebrow light>Our Key Initiatives</Eyebrow>
              <RevealText
                as="h2"
                style={SERIF}
                className="text-5xl sm:text-6xl font-medium leading-none tracking-tight"
                parts={[
                  { t: 'Key ' },
                  { t: 'Initiatives', c: 'italic font-normal text-[#E0C58F]' }
                ]}
              />
              <Reveal delay={200}>
                <p className="mt-5 text-[#D9CBC2] text-base leading-relaxed max-w-md">
                  A set of focused initiatives that drive innovation, learning, and global engagement in engineering education.
                </p>
              </Reveal>

              <ul className="mt-9 border-t border-[#F5F0E9]/15">
                {initiatives.map((item, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <Reveal as="li" key={item.id} delay={idx * 80} variant="left">
                      <div
                        ref={(el) => {
                          initiativeRowRefs.current[idx] = el;
                        }}
                        className="relative border-b border-[#F5F0E9]/15"
                      >
                        {/* sand line grows under the active row */}
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 bottom-[-1px] h-px bg-[#E0C58F] transition-[width] duration-700 ease-out ${isActive ? 'w-full' : 'w-0'}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            manualInitiativeUntilRef.current = Date.now() + 4500;
                            setActiveInitiative(idx);
                          }}
                          aria-expanded={isActive}
                          className={`w-full text-left py-5 px-2 -mx-2 rounded-xl flex items-start gap-4 group cursor-pointer transition-colors duration-300 ${isActive ? 'bg-[#F5F0E9]/[0.06]' : 'hover:bg-[#F5F0E9]/[0.04]'
                            }`}
                        >
                          <span
                            style={SERIF}
                            className={`text-xl w-8 shrink-0 pt-0.5 transition-colors ${isActive ? 'text-[#E0C58F]' : 'text-[#F5F0E9]/40 group-hover:text-[#E0C58F]'}`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span
                              style={SERIF}
                              className={`block text-2xl sm:text-[1.7rem] leading-tight font-medium transition-all duration-300 ${isActive ? 'text-[#F5F0E9] translate-x-1' : 'text-[#F5F0E9]/70 group-hover:text-[#F5F0E9] group-hover:translate-x-1'}`}
                            >
                              {item.title}
                            </span>
                            {/* smooth open/close */}
                            <span
                              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                              aria-hidden={!isActive}
                            >
                              <span className="overflow-hidden block">
                                <span className="block pt-2.5 text-sm text-[#D9CBC2] leading-relaxed max-w-md">{item.desc}</span>
                              </span>
                            </span>
                          </span>
                          <span
                            className={`mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive ? 'bg-[#E0C58F] text-[#112250]' : 'border border-[#F5F0E9]/25 text-[#F5F0E9]/60 group-hover:border-[#E0C58F] group-hover:text-[#E0C58F]'}`}
                          >
                            <ArrowRight size={15} className={`transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                          </span>
                        </button>
                      </div>
                    </Reveal>
                  );
                })}
              </ul>
            </div>

            {/* Egg-shaped photo, static */}
            <Reveal variant="fade" className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[440px]">
                <div className="absolute left-1/2 top-1/2 w-[132%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
                    <circle cx="50" cy="50" r="49" stroke="#E0C58F" strokeOpacity=".45" strokeWidth=".35" strokeDasharray=".3 1.6" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[50%_50%_50%_50%/58%_58%_42%_42%] bg-[#3C507D]/45 pointer-events-none" />

                <div className="relative aspect-[4/5] rounded-[50%_50%_50%_50%/58%_58%_42%_42%] overflow-hidden bg-[#3C507D]/40 border border-[#E0C58F]/40 shadow-[0_30px_60px_rgba(0,0,0,0.3)]">
                  <img
                    src={LIBRARY_IMG}
                    alt="Student engaged in research and key initiatives at LENSE"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/80 via-[#112250]/10 to-transparent pointer-events-none" />
                  <div key={activeIdx} className="ab-pop absolute bottom-[13%] inset-x-[12%] text-center text-[#F5F0E9]">
                    <span style={SERIF} className="block text-6xl sm:text-7xl font-medium leading-none text-[#E0C58F]">
                      {String(activeIdx + 1).padStart(2, '0')}
                    </span>
                    <p style={SERIF} className="mt-2 text-xl sm:text-2xl leading-tight">{initiatives[activeIdx].title}</p>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ===================== 5. PARTNERSHIPS ===================== */}
      <section ref={partnersSectionRef} className="py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12">
            <Eyebrow>Our Partnerships</Eyebrow>
            <RevealText
              as="h2"
              style={SERIF}
              className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight"
              parts={[
                { t: 'Collaborating for ' },
                { t: 'greater impact.', c: 'italic font-normal text-[#3C507D]' }
              ]}
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 border-t border-l border-[#D9CBC2]">
            {partners.map((p, i) => {
              const isLit = scrollPartnerIdx === i;
              return (
                <Reveal
                  key={i}
                  delay={i * 100}
                  variant="up"
                  className={i === partners.length - 1 ? 'col-span-2 md:col-span-1' : ''}
                >
                  <div
                    onMouseMove={spot}
                    className="ab-spot group relative h-full overflow-hidden border-r border-b border-[#D9CBC2] p-7 sm:p-8 flex flex-col items-start gap-8 transition-colors"
                  >
                    <span
                      className={`absolute inset-0 bg-[#ECE4D9] origin-bottom transition-transform duration-500 ease-out motion-reduce:transition-none ${isLit ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-100'
                        }`}
                    />
                    <span
                      className={`relative w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${isLit
                          ? 'bg-[#112250] text-[#E0C58F] border-[#112250] -translate-y-1.5 rotate-[-8deg]'
                          : 'border-[#112250]/25 text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F] group-hover:border-[#112250] group-hover:-translate-y-1.5 group-hover:rotate-[-8deg]'
                        }`}
                    >
                      <p.icon size={21} strokeWidth={1.7} />
                    </span>
                    <h3
                      style={SERIF}
                      className={`relative text-2xl leading-[1.1] font-medium text-[#112250] transition-transform duration-500 ${isLit ? 'translate-x-1' : 'group-hover:translate-x-1'}`}
                    >
                      {p.lines.map((l, j) => (
                        <span key={j} className="block">{l}</span>
                      ))}
                    </h3>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== 6. CORE OBJECTIVES ===================== */}
      <section className="bg-[#ECE4D9] py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mb-12 sm:mb-14">
            <Eyebrow>Core Objectives</Eyebrow>
            <RevealText
              as="h2"
              style={SERIF}
              className="text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.02] tracking-tight"
              parts={[{ t: 'Core Objectives of CLESE' }]}
            />
          </div>

          <ol className="border-t border-[#112250]/20">
            {coreObjectives.map((item, i) => {
              const isLit = scrollObjectiveIdx === i;
              return (
                <Reveal as="li" key={item.n} delay={i * 80} variant="right">
                  <div
                    ref={(el) => {
                      objectiveRowRefs.current[i] = el;
                    }}
                    onMouseMove={spot}
                    className="ab-spot group relative overflow-hidden grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-2 py-7 sm:py-9 md:px-4 items-baseline"
                  >
                    <DrawLine delay={i * 120} className="bg-[#112250]/20" />
                    <span
                      className={`absolute inset-y-0 left-0 bg-[#F5F0E9]/70 transition-[width] duration-500 ease-out pointer-events-none motion-reduce:transition-none ${isLit ? 'w-full' : 'w-0 group-hover:w-full'
                        }`}
                    />
                    <span
                      style={SERIF}
                      className={`relative md:col-span-2 text-6xl sm:text-7xl leading-none font-medium italic transition-all duration-300 ${isLit
                          ? 'text-[#112250] translate-x-2'
                          : 'text-[#E0C58F] group-hover:text-[#112250] group-hover:translate-x-2'
                        }`}
                    >
                      {item.n}
                    </span>
                    <h3
                      style={SERIF}
                      className={`relative md:col-span-5 text-2xl sm:text-3xl leading-tight font-medium text-[#112250] transition-transform duration-500 ${isLit ? 'translate-x-2' : 'group-hover:translate-x-2'}`}
                    >
                      {item.title}
                    </h3>
                    <p className="relative md:col-span-5 text-sm sm:text-base text-[#3C507D] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ===================== 7. CENTRE LEADERSHIP ===================== */}
      <section className="py-20 sm:py-28">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <Eyebrow>Centre Leadership</Eyebrow>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-14 items-center">
            <Reveal variant="fade" className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-[250px] sm:w-[290px] aspect-[4/5]">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-[999px] rounded-b-[2rem] bg-[#E0C58F] pointer-events-none" />
                <div className="relative w-full h-full rounded-t-[999px] rounded-b-[2rem] overflow-hidden bg-[#D9CBC2]/40 shadow-[0_24px_50px_rgba(17,34,80,0.16)]">
                  <img
                    src="/divya1.png"
                    alt="Dr. Divya C. Senan, Centre Director"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -top-3 -right-3 sm:-right-6">
                  <span className="w-14 h-14 rounded-full bg-[#112250] text-[#E0C58F] border-4 border-[#F5F0E9] flex items-center justify-center shadow-lg">
                    <GraduationCap size={22} strokeWidth={1.6} />
                  </span>
                </div>
              </div>
            </Reveal>

            <div className="md:col-span-8">
              <RevealText
                as="h3"
                style={SERIF}
                className="text-5xl sm:text-6xl lg:text-7xl font-medium leading-[0.98] tracking-tight"
                parts={[{ t: 'Dr. Divya C. Senan' }]}
              />
              <Reveal delay={250}>
                <p className="mt-3 text-base font-medium text-[#3C507D]">Centre Director</p>
              </Reveal>

              <Reveal delay={350}>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="ab-shine group inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium transition-colors"
                  >
                    <span>Contact the Centre</span>
                    <span className="w-8 h-8 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight size={15} />
                    </span>
                  </Link>
                  <button
                    onClick={() => setMeetingModalOpen(true)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#112250]/35 hover:bg-[#112250] hover:text-[#F5F0E9] text-[#112250] text-sm font-medium transition-colors cursor-pointer"
                  >
                    <Calendar size={15} />
                    <span>Schedule a Meeting</span>
                  </button>
                </div>
              </Reveal>

              <div className="mt-9 pt-7 relative grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-[#3C507D]">
                <DrawLine className="bg-[#D9CBC2]" />
                <Reveal delay={450} variant="up">
                  <div className="group flex items-start gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#ECE4D9] text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <MapPin size={17} />
                    </span>
                    <span className="leading-relaxed pt-0.5">
                      Centre for Learning Engineering and Sustainability Education (LENSE)<br />
                      University of Kerala, Thiruvananthapuram, Kerala
                    </span>
                  </div>
                </Reveal>
                <Reveal delay={580} variant="up">
                  <div className="group flex items-start gap-3">
                    <span className="w-10 h-10 rounded-full bg-[#ECE4D9] text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F] flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Mail size={17} />
                    </span>
                    <a
                      href="mailto:lense@keralauniversity.ac.in"
                      className="pt-2 text-[#112250] hover:text-[#3C507D] font-medium underline underline-offset-4 decoration-[#E0C58F] transition-colors break-all"
                    >
                      lense@keralauniversity.ac.in
                    </a>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 8. FOOTER CTA ===================== */}
      <section className="pb-16 sm:pb-24">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-[2rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-14 lg:p-16">
              <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 pointer-events-none overflow-hidden">
                <img
                  src={CAMPUS_IMG}
                  alt="Campus watermark"
                  className="w-full h-full object-cover object-left"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#112250] via-[#112250]/60 to-transparent" />
              </div>
              <div className="ab-grain absolute inset-0 pointer-events-none" />
              <div className="ab-drift absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-7">
                  <Eyebrow light>Be Part of Our Journey</Eyebrow>
                  <RevealText
                    as="h2"
                    style={SERIF}
                    className="text-4xl sm:text-5xl lg:text-6xl leading-[1.02] font-medium tracking-tight"
                    parts={[
                      { t: 'Shape the future of ' },
                      { t: 'Learning Engineering.', c: 'italic font-normal text-[#E0C58F]' }
                    ]}
                  />
                </div>
                <div className="lg:col-span-5 space-y-6">
                  <Reveal delay={300}>
                    <p className="text-sm sm:text-base text-[#D9CBC2] leading-relaxed">
                      Collaborate with us in advancing learning engineering, sustainability education, and inclusive learning for a better tomorrow.
                    </p>
                  </Reveal>
                  <Reveal delay={450}>
                    <Link
                      href="/contact"
                      className="ab-shine group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors"
                    >
                      <span>Get Involved</span>
                      <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                        <ArrowRight size={16} />
                      </span>
                    </Link>
                  </Reveal>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===================== 9. SCHEDULE A MEETING MODAL ===================== */}
      {meetingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4" role="dialog" aria-modal="true" aria-label="Schedule a Meeting">
          <div className="absolute inset-0 bg-[#112250]/70 backdrop-blur-sm" onClick={() => setMeetingModalOpen(false)} />
          <div className="ab-sheet relative bg-[#F5F0E9] w-full sm:max-w-md rounded-t-[2rem] sm:rounded-[2rem] shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">

            <div className="relative bg-[#112250] text-[#F5F0E9] px-7 pt-7 pb-6">
              <div className="ab-grain absolute inset-0 pointer-events-none" />
              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <span className="text-sm text-[#E0C58F] block">LENSE Leadership</span>
                  <h3 style={SERIF} className="text-4xl font-medium leading-none mt-1.5">Schedule a Meeting</h3>
                </div>
                <button
                  onClick={() => setMeetingModalOpen(false)}
                  className="w-9 h-9 rounded-full border border-[#F5F0E9]/30 hover:bg-[#F5F0E9]/10 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="p-7">
              {meetingSuccess ? (
                <div className="text-center py-6 space-y-3">
                  <div className="ab-pop w-16 h-16 rounded-full bg-[#E0C58F] text-[#112250] mx-auto flex items-center justify-center">
                    <CheckCircle2 size={30} />
                  </div>
                  <h3 style={SERIF} className="text-4xl font-medium text-[#112250]">Request Submitted!</h3>
                  <p className="text-sm text-[#3C507D] leading-relaxed">
                    Thank you. Dr. Divya C. Senan&apos;s office will review your request and get in touch with you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleMeetingSubmit} className="space-y-4">
                  <p className="text-sm text-[#3C507D]">
                    Request an appointment with Dr. Divya C. Senan, Centre Director.
                  </p>

                  <div>
                    <label htmlFor="mt-name" className="text-sm font-medium text-[#112250] block mb-1.5">Your Name</label>
                    <input
                      id="mt-name"
                      type="text"
                      required
                      value={meetingForm.name}
                      onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
                      placeholder="Prof. John Doe"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="mt-email" className="text-sm font-medium text-[#112250] block mb-1.5">Email Address</label>
                    <input
                      id="mt-email"
                      type="email"
                      required
                      value={meetingForm.email}
                      onChange={(e) => setMeetingForm({ ...meetingForm, email: e.target.value })}
                      placeholder="john@university.edu"
                      className={inputCls}
                    />
                  </div>

                  <div>
                    <label htmlFor="mt-date" className="text-sm font-medium text-[#112250] block mb-1.5">Preferred Date / Topic</label>
                    <input
                      id="mt-date"
                      type="text"
                      required
                      value={meetingForm.date}
                      onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
                      placeholder="E.g. Next Tuesday / Joint STEM research"
                      className={inputCls}
                    />
                  </div>

                  <button
                    type="submit"
                    className="ab-shine w-full py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-medium flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Submit Meeting Request</span>
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}