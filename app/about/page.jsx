'use client';
import React, { useState } from 'react';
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

/* Typography definitions matching the mockup design system */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

export default function AboutPage() {
  const [activeInitiative, setActiveInitiative] = useState(0);
  const [meetingModalOpen, setMeetingModalOpen] = useState(false);
  const [meetingForm, setMeetingForm] = useState({ name: '', email: '', date: '', message: '' });
  const [meetingSuccess, setMeetingSuccess] = useState(false);

  // Key initiatives data matching the mockup stepper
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

  // Core Objectives matching the mockup 01 - 05
  const coreObjectives = [
    {
      n: '01',
      title: 'Advanced Computing & Learning Solutions',
      desc: 'To explore and develop innovative computing and learning solutions.'
    },
    {
      n: '02',
      title: 'Innovative Engagement',
      desc: 'To create learner-centred and technology-enabled engagement strategies.'
    },
    {
      n: '03',
      title: 'Partnerships and Networks',
      desc: 'To build strong academic, industry, and community partnerships.'
    },
    {
      n: '04',
      title: 'Sustainability in Education',
      desc: 'To embed sustainability principles in learning, research, and practice.'
    },
    {
      n: '05',
      title: 'Global Collaboration',
      desc: 'To foster global collaboration in learning enhancement and educational innovation.'
    }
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

  return (
    <div
      className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] relative"
      style={SANS}
    >
      {/* Subtle organic flowing wave background accents */}
      <div className="absolute top-20 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-30 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (MATCHES MOCKUP EXACTLY)                                 */}
      {/* ========================================================================= */}
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-20 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              {/* Eyebrow: ABOUT LENSE ———— */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                  ABOUT LENSE
                </span>
                <span className="w-10 sm:w-16 h-[1px] bg-[#D9CBC2]"></span>
              </div>

              {/* Headline with Serif & Italic Blue: Engineering learning. Sustaining tomorrow. */}
              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[64px] xl:text-[70px] leading-[1.06] sm:leading-[1.03] font-normal text-[#112250] tracking-tight"
              >
                Engineering learning.<br />
                <span className="italic text-[#3C507D]">Sustaining tomorrow.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-[#3C507D] text-sm xs:text-base sm:text-lg leading-relaxed max-w-[500px] font-normal">
                The Centre for Learning Engineering and Sustainability Education (LENSE) is dedicated to advancing innovative, inclusive, and sustainability-focused learning experiences.
              </p>

              {/* Action Buttons: Explore More About Us → & Our Initiatives → */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#centre-intro"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore More About Us</span>
                  <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </a>

                <Link
                  href="/initiatives"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/30 text-[#112250] border border-[#D9CBC2] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Our Initiatives</span>
                  <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right Architectural Campus Image with Sweeping Convex Wave Cutout */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11]">
                
                {/* Gold contour stroke wave flowing below and along the curve */}
                <div className="absolute -bottom-4 -left-4 w-[105%] h-[105%] rounded-bl-[140px] sm:rounded-bl-[200px] border-b-2 border-l-2 border-[#E0C58F]/60 pointer-events-none -rotate-1" />

                {/* Building photo with sweeping curved arch on bottom-left */}
                <div className="relative w-full h-full rounded-tl-[40px] rounded-tr-[30px] rounded-br-[30px] rounded-bl-[120px] sm:rounded-bl-[180px] overflow-hidden shadow-[0_20px_50px_rgba(17,34,80,0.09)] border border-[#D9CBC2] bg-[#F5F0E9] group">
                  <img
                    src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
                    alt="Centre for Learning Engineering and Sustainability Education Campus"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. ABOUT THE CENTRE SECTION (STUDENTS PHOTO & NARRATIVE)                 */}
      {/* ========================================================================= */}
      <section id="centre-intro" className="relative py-12 sm:py-16 scroll-mt-24">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* Left Column: Organic Cutout Students Collaborating Photo */}
            <div className="lg:col-span-6 flex items-center justify-center lg:justify-start">
              <div className="relative w-full max-w-[520px] aspect-[4/3] sm:aspect-[16/11]">
                {/* Thin gold contour outline floating around the shape */}
                <div className="absolute -inset-2.5 rounded-tl-[100px] sm:rounded-tl-[140px] rounded-br-[100px] sm:rounded-br-[140px] rounded-tr-[36px] rounded-bl-[36px] border border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                {/* Photo frame */}
                <div className="relative w-full h-full rounded-tl-[90px] sm:rounded-tl-[130px] rounded-br-[90px] sm:rounded-br-[130px] rounded-tr-[30px] rounded-bl-[30px] overflow-hidden shadow-[0_16px_40px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating at LENSE"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Right Column: Narrative with Gold Pill Button */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-5 relative">
              
              {/* Eyebrow: ABOUT THE CENTRE ———— */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                  ABOUT THE CENTRE
                </span>
                <span className="w-10 sm:w-16 h-[1px] bg-[#D9CBC2]"></span>
              </div>

              {/* Title with Serif & Blue Italic */}
              <h2
                style={SERIF}
                className="text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal text-[#112250] tracking-tight"
              >
                Centre for Learning Engineering<br />
                and <span className="italic text-[#3C507D]">Sustainability Education</span>
              </h2>

              {/* Paragraph */}
              <p className="text-[#3C507D] text-sm sm:text-base leading-relaxed max-w-xl font-normal">
                The Centre for Learning Engineering and Sustainability Education (LENSE) is a multidisciplinary hub that brings together engineering, learning sciences, educational innovation, and sustainability-focused education.
              </p>

              {/* Warm Sand / Amber Button: Explore Our Initiatives → */}
              <div className="pt-2">
                <Link
                  href="/initiatives"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] text-xs sm:text-sm font-semibold tracking-wide shadow-xs hover:shadow transition-all group"
                >
                  <span>Explore Our Initiatives</span>
                  <ArrowRight size={13} className="text-[#112250] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Decorative subtle dot matrix grid on far right */}
              <div className="hidden xl:grid absolute -right-6 top-1/2 -translate-y-1/2 grid-cols-4 gap-2 opacity-25 pointer-events-none select-none">
                {Array.from({ length: 24 }).map((_, i) => (
                  <span key={i} className="w-1.5 h-1.5 rounded-full bg-[#112250]" />
                ))}
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. OUR FOCUS AREAS RIBBON (SOFT BLUE ICE GRADIENT WITH 4 PILLARS)         */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 my-8">
        
        {/* Soft fluid ice-blue wave background ribbon */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#D9CBC2]/35 via-[#E0C58F]/15 to-[#D9CBC2]/35 -skew-y-0.5 border-y border-[#D9CBC2] pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Header */}
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                  OUR FOCUS AREAS
                </span>
                <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
              </div>

              <h2
                style={SERIF}
                className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-normal text-[#112250] tracking-tight"
              >
                Pioneering Learning<br />
                Engineering &amp;<br />
                <span className="italic text-[#3C507D]">Educational Sciences.</span>
              </h2>
            </div>

            {/* Right: 4 Focus Pillars in a Row with Vertical Dividers */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2] bg-[#F5F0E9]/60 backdrop-blur-sm rounded-3xl p-4 sm:p-6 border border-[#D9CBC2] shadow-[0_6px_25px_rgba(17,34,80,0.03)]">
                
                {/* 1. Learning Engineering & AI */}
                <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
                    <Cpu size={22} strokeWidth={1.8} />
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
                    Learning<br />Engineering &amp; AI
                  </h4>
                </div>

                {/* 2. Educational STEM Labs */}
                <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
                    <FlaskConical size={22} strokeWidth={1.8} />
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
                    Educational<br />STEM Labs
                  </h4>
                </div>

                {/* 3. Pedagogical Capacity Building */}
                <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
                    <BookOpen size={22} strokeWidth={1.8} />
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
                    Pedagogical<br />Capacity Building
                  </h4>
                </div>

                {/* 4. Sustainability by Design */}
                <div className="p-4 sm:px-4 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <span className="w-12 h-12 rounded-2xl bg-[#F5F0E9]/90 text-[#3C507D] border border-[#D9CBC2] flex items-center justify-center shadow-xs mb-3 group-hover:scale-110 transition-transform">
                    <Leaf size={22} strokeWidth={1.8} />
                  </span>
                  <h4 className="text-xs sm:text-[13px] font-semibold text-[#112250] leading-snug">
                    Sustainability<br />by Design
                  </h4>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OUR KEY INITIATIVES SECTION (VERTICAL TIMELINE + LIBRARY CUTOUT)       */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-18">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Column: Vertical Timeline Stepper */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                  OUR KEY INITIATIVES
                </span>
                <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
              </div>

              <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[46px] leading-tight font-normal text-[#112250]">
                Key <span className="italic text-[#3C507D]">Initiatives</span>
              </h2>

              <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed max-w-md font-normal">
                A set of focused initiatives that drive innovation, learning, and global engagement in engineering education.
              </p>

              {/* Vertical Stepper with Golden Nodes */}
              <div className="relative pl-6 sm:pl-7 pt-4 space-y-3.5">
                
                {/* Continuous Gold Vertical Guide Line */}
                <div className="absolute left-[9px] top-7 bottom-4 w-[2px] bg-[#E0C58F]/60 pointer-events-none" />

                {initiatives.map((item, idx) => {
                  const isActive = activeInitiative === idx;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveInitiative(idx)}
                      className={`relative flex items-center justify-between p-3 sm:p-3.5 rounded-xl border transition-all cursor-pointer select-none group ${
                        isActive
                          ? 'bg-[#F5F0E9] border-[#E0C58F] shadow-sm'
                          : 'bg-transparent hover:bg-[#F5F0E9]/60 border-transparent hover:border-[#D9CBC2]'
                      }`}
                    >
                      {/* Golden Dot Node on the line */}
                      <span
                        className={`absolute -left-[19px] sm:-left-[23px] w-3.5 h-3.5 rounded-full transition-all flex items-center justify-center ${
                          isActive
                            ? 'bg-[#3C507D] ring-4 ring-[#E0C58F]'
                            : 'bg-[#E0C58F] group-hover:scale-125'
                        }`}
                      />

                      <div className="pr-2">
                        <span className={`text-xs sm:text-sm font-semibold transition-colors ${
                          isActive ? 'text-[#112250]' : 'text-[#112250] group-hover:text-[#112250]'
                        }`}>
                          {item.title}
                        </span>
                        {isActive && (
                          <p className="text-[11px] text-[#3C507D] mt-1 leading-snug max-w-sm">
                            {item.desc}
                          </p>
                        )}
                      </div>

                      <ArrowRight
                        size={12}
                        className={`shrink-0 transition-transform ${
                          isActive ? 'text-[#3C507D] translate-x-0.5' : 'text-[#D9CBC2] group-hover:text-[#112250]'
                        }`}
                      />
                    </div>
                  );
                })}

              </div>

            </div>

            {/* Right Column: Swooping Elliptical Cutout Student in Library Photo */}
            <div className="lg:col-span-7 flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] h-[380px] sm:h-[460px] lg:h-[500px]">
                
                {/* Fluid soft sky-blue backdrop wave shape extending behind image */}
                <div className="absolute -top-5 -left-5 sm:-top-7 sm:-left-7 w-[106%] h-[106%] bg-[#3C507D]/15 rounded-tl-[160px] sm:rounded-tl-[200px] rounded-br-[160px] sm:rounded-br-[200px] rounded-tr-[50px] rounded-bl-[50px] pointer-events-none -rotate-2" />

                {/* Thin gold contour accent ring */}
                <div className="absolute -inset-2 rounded-tl-[145px] sm:rounded-tl-[185px] rounded-br-[145px] sm:rounded-br-[185px] rounded-tr-[42px] rounded-bl-[42px] border-2 border-[#E0C58F]/70 pointer-events-none" />

                {/* Student studying in library photo frame */}
                <div className="relative w-full h-full rounded-tl-[135px] sm:rounded-tl-[175px] rounded-br-[135px] sm:rounded-br-[175px] rounded-tr-[36px] rounded-bl-[36px] overflow-hidden shadow-[0_20px_50px_rgba(17,34,80,0.09)] border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
                  <img
                    src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80"
                    alt="Student engaged in research and key initiatives at LENSE"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/15 via-transparent to-transparent pointer-events-none" />
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OUR PARTNERSHIPS SECTION (5 PARTNERS WITH CLEAN DIVIDERS)             */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Header */}
            <div className="lg:col-span-4 space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                  OUR PARTNERSHIPS
                </span>
                <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
              </div>

              <h2
                style={SERIF}
                className="text-3xl sm:text-4xl lg:text-[42px] leading-[1.12] font-normal text-[#112250]"
              >
                Collaborating for<br />
                <span className="italic text-[#3C507D]">greater impact.</span>
              </h2>
            </div>

            {/* Right: 5 Partners Row with Vertical Dividers */}
            <div className="lg:col-span-8">
              <div className="grid grid-cols-2 sm:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2] bg-[#F5F0E9] rounded-3xl p-4 sm:p-6 border border-[#D9CBC2] shadow-[0_4px_20px_rgba(17,34,80,0.03)]">
                
                {/* 1. STEM Schools */}
                <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <GraduationCap size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
                    STEM Schools
                  </h4>
                </div>

                {/* 2. Global Academy */}
                <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <Users size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
                    Global Academy
                  </h4>
                </div>

                {/* 3. Community Partners */}
                <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <HeartHandshake size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
                    Community<br />Partners
                  </h4>
                </div>

                {/* 4. Industry Labs */}
                <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <TrendingUp size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
                    Industry Labs
                  </h4>
                </div>

                {/* 5. Sustainability Forum */}
                <div className="p-3 sm:px-3 sm:py-2 text-center flex flex-col items-center justify-start group">
                  <Leaf size={26} strokeWidth={1.7} className="text-[#112250] mb-2.5 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs sm:text-[12.5px] font-semibold text-[#112250] leading-snug">
                    Sustainability<br />Forum
                  </h4>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CORE OBJECTIVES OF CLESE (GOLDEN HORIZONTAL STEPPER 01 - 05)           */}
      {/* ========================================================================= */}
      <section className="relative py-14 sm:py-20 bg-[#D9CBC2]/20">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          {/* Header */}
          <div className="mb-10 sm:mb-14">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
                CORE OBJECTIVES
              </span>
              <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
            </div>
            <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[44px] font-normal text-[#112250]">
              Core Objectives of CLESE
            </h2>
          </div>

          {/* Golden Horizontal Timeline Nodes (01 to 05) */}
          <div className="relative">
            
            {/* Horizontal Golden Guide Line connecting the numbered circles */}
            <div className="hidden lg:block absolute top-[21px] left-[6%] right-[6%] h-[2px] bg-[#E0C58F]/60 z-0 pointer-events-none" />

            {/* 5 Nodes Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 relative z-10">
              {coreObjectives.map((item) => (
                <div key={item.n} className="flex flex-col items-center text-center group">
                  
                  {/* Numbered Gold Circle Node */}
                  <span
                    style={SERIF}
                    className="w-11 h-11 rounded-full bg-[#E0C58F] border-2 border-[#F5F0E9] shadow-xs text-[#112250] font-semibold text-sm flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-[#D9CBC2] transition-all"
                  >
                    {item.n}
                  </span>

                  {/* Title */}
                  <h4 className="text-sm font-semibold text-[#112250] mb-2 leading-snug">
                    {item.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-[#3C507D] leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. CENTRE LEADERSHIP (DIRECTOR Dr. Divya C. Senan CARD)                   */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#3C507D] uppercase">
              CENTRE LEADERSHIP
            </span>
            <span className="w-8 sm:w-12 h-[1px] bg-[#D9CBC2]"></span>
          </div>

          <div className="bg-[#F5F0E9] rounded-3xl sm:rounded-[2.5rem] p-7 sm:p-10 border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.05)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              
              {/* Left: Director Photograph with Asymmetrical Curved Pebble Border */}
              <div className="md:col-span-4 flex items-center justify-center md:justify-start">
                <div className="relative w-[210px] sm:w-[240px] aspect-[4/5]">
                  {/* Gold accent border */}
                  <div className="absolute -inset-2 rounded-tl-[70px] rounded-br-[70px] rounded-tr-[24px] rounded-bl-[24px] border border-[#E0C58F]/70 pointer-events-none" />

                  {/* Frame */}
                  <div className="relative w-full h-full rounded-tl-[60px] rounded-br-[60px] rounded-tr-[20px] rounded-bl-[20px] overflow-hidden shadow-sm border border-[#D9CBC2] bg-[#D9CBC2]/30 group">
                    <img
                      src="/divya1.png"
                      alt="Dr. Divya C. Senan, Centre Director"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>

              {/* Center & Right Details */}
              <div className="md:col-span-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                
                {/* Director Name, Title & Action Buttons */}
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <h3 style={SERIF} className="text-2xl sm:text-3xl lg:text-[34px] font-normal text-[#112250]">
                      Dr. Divya C. Senan
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#3C507D] tracking-wide mt-1">
                      Centre Director
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                    >
                      <span>Contact the Centre</span>
                      <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                    </Link>

                    <button
                      onClick={() => setMeetingModalOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/30 text-[#112250] border border-[#D9CBC2] text-xs sm:text-[13px] font-medium tracking-wide shadow-xs transition-all active:scale-[0.98] cursor-pointer"
                    >
                      <Calendar size={13} className="text-[#112250]" />
                      <span>Schedule a Meeting</span>
                    </button>
                  </div>
                </div>

                {/* Right Info: Address and Official Email */}
                <div className="lg:col-span-5 lg:pl-6 lg:border-l lg:border-[#D9CBC2] space-y-3.5 text-xs sm:text-[12.5px] text-[#3C507D]">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={16} className="text-[#3C507D] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      Centre for Learning Engineering and Sustainability Education (LENSE)<br />
                      University of Kerala, Thiruvananthapuram, Kerala
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Mail size={16} className="text-[#3C507D] shrink-0" />
                    <a
                      href="mailto:lense@keralauniversity.ac.in"
                      className="text-[#112250] hover:text-[#3C507D] font-medium transition-colors"
                    >
                      lense@keralauniversity.ac.in
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. FOOTER CTA BANNER: SHAPE THE FUTURE OF LEARNING ENGINEERING             */}
      {/* ========================================================================= */}
      <section className="relative pt-8 pb-14 sm:pb-20">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="relative overflow-hidden rounded-3xl sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 lg:p-14 shadow-[0_25px_60px_rgba(17,34,80,0.3)]">
            
            {/* Subtle background campus building silhouette */}
            <div className="absolute right-0 top-0 bottom-0 w-full sm:w-[45%] opacity-15 pointer-events-none overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80"
                alt="Campus watermark"
                className="w-full h-full object-cover object-left"
              />
            </div>

            {/* Content Grid */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Eyebrow + Headline */}
              <div className="lg:col-span-5 space-y-2">
                <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.24em] text-[#D9CBC2] uppercase block">
                  BE PART OF OUR JOURNEY
                </span>
                <h2
                  style={SERIF}
                  className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.12] font-normal tracking-tight text-[#F5F0E9]"
                >
                  Shape the future of<br />
                  <span className="italic font-light">Learning Engineering.</span>
                </h2>
              </div>

              {/* Center Column: Description */}
              <div className="lg:col-span-4 text-xs sm:text-sm text-[#D9CBC2] leading-relaxed font-normal">
                Collaborate with us in advancing learning engineering, sustainability education, and inclusive learning for a better tomorrow.
              </div>

              {/* Right Column: Warm Gold Pill Button */}
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#E0C58F] hover:bg-[#D9CBC2] text-[#112250] font-semibold text-xs sm:text-[13px] tracking-wide shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
                >
                  <span>Get Involved</span>
                  <ArrowRight size={13} className="text-[#112250]" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. SCHEDULE A MEETING MODAL                                              */}
      {/* ========================================================================= */}
      {meetingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112250]/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] max-w-md w-full p-6 sm:p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setMeetingModalOpen(false)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-[#D9CBC2]/40 hover:bg-[#D9CBC2]/60 text-[#112250] flex items-center justify-center transition-colors"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            {meetingSuccess ? (
              <div className="text-center py-8 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#E0C58F]/30 text-[#112250] mx-auto flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <h3 style={SERIF} className="text-2xl text-[#112250]">Request Submitted!</h3>
                <p className="text-xs text-[#3C507D]">
                  Thank you. Dr. wa C. Senan's office will review your request and get in touch with you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleMeetingSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#3C507D] uppercase block">
                    LENSE LEADERSHIP
                  </span>
                  <h3 style={SERIF} className="text-2xl text-[#112250] font-normal mt-0.5">
                    Schedule a Meeting
                  </h3>
                  <p className="text-xs text-[#3C507D] mt-1">
                    Request an appointment with Dr. Divya C. Senan, Centre Director.
                  </p>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={meetingForm.name}
                    onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
                    placeholder="Prof. John Doe"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={meetingForm.email}
                    onChange={(e) => setMeetingForm({ ...meetingForm, email: e.target.value })}
                    placeholder="john@university.edu"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Preferred Date / Topic</label>
                  <input
                    type="text"
                    required
                    value={meetingForm.date}
                    onChange={(e) => setMeetingForm({ ...meetingForm, date: e.target.value })}
                    placeholder="E.g. Next Tuesday / Joint STEM research"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] focus:outline-none focus:ring-2 focus:ring-[#112250]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide shadow-sm transition-all"
                >
                  Submit Meeting Request &rarr;
                </button>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
