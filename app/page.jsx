'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  Users,
  GraduationCap,
  Globe,
  Sparkles,
  HeartHandshake,
  FlaskConical,
  Award,
  Calendar,
  X,
  CheckCircle2,
  BookOpen,
  Newspaper,
  Image as ImageIcon,
  Cpu
} from 'lucide-react';

/* Shared font styling matching high-editorial mockup */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

export default function HomePage() {
  const [activeOffering, setActiveOffering] = useState(0);
  const [ecosystemIndex, setEcosystemIndex] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [enrollModalOpen, setEnrollModalOpen] = useState(false);
  const [enrollForm, setEnrollForm] = useState({ name: '', email: '', program: 'CREATE 2026 / STEM' });
  const [enrollSuccess, setEnrollSuccess] = useState(false);

  // 1. Offerings bar data (Matches "EXPLORE OUR OFFERINGS" in the mockup)
  const offerings = [
    {
      id: 'stem',
      title: 'STEM Education',
      icon: GraduationCap,
      badgeColor: 'bg-[#FEF3C7] text-[#D97706]' // soft amber
    },
    {
      id: 'research',
      title: 'Research & Innovation',
      icon: FlaskConical,
      badgeColor: 'bg-[#EDE9FE] text-[#7C3AED]' // soft violet
    },
    {
      id: 'student-life',
      title: 'Student Life',
      icon: Users,
      badgeColor: 'bg-[#E0F2FE] text-[#0284C7]' // soft sky
    },
    {
      id: 'admissions',
      title: 'Admissions',
      icon: Award,
      badgeColor: 'bg-[#F1F5F9] text-[#475569]' // soft slate
    },
    {
      id: 'global',
      title: 'Global Opportunities',
      icon: Globe,
      badgeColor: 'bg-[#CCFBF1] text-[#0D9488]' // soft teal
    }
  ];

  // 2. Focused learning areas (Matches "OUR PROGRAMS" 4-card grid in mockup — using authentic images from past)
  const programs = [
    {
      id: 1,
      title: 'STEM Education',
      subtitle: 'Build, explore and invent',
      img: '/events/conference.jpg',
      icon: GraduationCap,
      link: '/academics'
    },
    {
      id: 2,
      title: 'Research',
      subtitle: 'Turn ideas into impact',
      img: '/events/stem_labs_showcase.jpg',
      icon: FlaskConical,
      link: '/initiatives'
    },
    {
      id: 3,
      title: 'Global Learning',
      subtitle: 'Learn without borders',
      img: '/events/training_showcase.jpg',
      icon: Globe,
      link: '/about'
    },
    {
      id: 4,
      title: 'Innovation Lab',
      subtitle: 'Create for a better tomorrow',
      img: '/events/workshop.jpg',
      icon: Cpu,
      link: '/academics'
    }
  ];

  // 3. Ecosystem items (Matches Section 6 "Key areas of focus" in mockup — using authentic images from past)
  const ecosystemItems = [
    {
      id: 'eco-stem',
      title: 'STEM Education',
      img: '/events/stem_labs_showcase.jpg',
      hasBadge: false,
      link: '/academics'
    },
    {
      id: 'eco-sustainability',
      title: 'Sustainability',
      img: '/events/sustainability.jpg',
      hasBadge: false,
      link: '/initiatives'
    },
    {
      id: 'eco-teacher',
      title: 'Teacher Empowerment',
      img: '/about/kerala_clocktower.jpg',
      hasBadge: true,
      link: '/about'
    }
  ];

  const handlePrevEcosystem = () => {
    setEcosystemIndex((prev) => (prev === 0 ? ecosystemItems.length - 1 : prev - 1));
  };

  const handleNextEcosystem = () => {
    setEcosystemIndex((prev) => (prev === ecosystemItems.length - 1 ? 0 : prev + 1));
  };

  const handleEnrollSubmit = (e) => {
    e.preventDefault();
    setEnrollSuccess(true);
    setTimeout(() => {
      setEnrollSuccess(false);
      setEnrollModalOpen(false);
      setEnrollForm({ name: '', email: '', program: 'CREATE 2026 / STEM' });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1A202C] overflow-x-hidden selection:bg-[#0F1E36]/15 selection:text-[#0F1E36] relative" style={SANS}>
      
      {/* ========================================================================= */}
      {/* ORGANIC BACKGROUND CONTOURS & SOFT FLOWING WAVES (MATCHES MOCKUP)        */}
      {/* ========================================================================= */}
      {/* Upper right soft organic wave */}
      <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-40 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#EFE7D8]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      {/* Middle right soft organic wave */}
      <div className="absolute top-[32%] -right-20 w-[45vw] max-w-[620px] h-[650px] pointer-events-none opacity-30 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#EDE5D6]" fill="currentColor">
          <path d="M280,40 C410,60 530,150 550,280 C570,410 470,520 350,550 C230,580 110,510 60,400 C10,290 50,170 140,90 C190,50 230,30 280,40 Z" />
        </svg>
      </div>

      {/* Lower left soft wave */}
      <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#EFE7D8]" fill="currentColor">
          <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
        </svg>
      </div>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                          */}
      {/* ========================================================================= */}
      <section className="relative pt-24 xs:pt-28 sm:pt-32 pb-12 sm:pb-20 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              {/* Eyebrow: LEARNING · INNOVATION · IMPACT —— */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
                  LEARNING &middot; INNOVATION &middot; IMPACT
                </span>
                <span className="w-8 sm:w-12 h-[1px] bg-slate-300"></span>
              </div>

              {/* Headline */}
              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.06] sm:leading-[1.03] font-normal text-[#0F1E36] tracking-tight"
              >
                Empowering minds,<br />
                Engineering the future.
              </h1>

              {/* Subtitle */}
              <p className="text-slate-600 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
                Innovative education for a smarter, more inclusive tomorrow.
              </p>

              {/* Action Buttons: Explore Programs → & Learn More ▶ */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/academics"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore Programs</span>
                  <ArrowRight size={14} className="text-white group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => setShowVideoModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0F1E36] border border-[#E2DCD3] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98] cursor-pointer"
                >
                  <span>Learn More</span>
                  <Play size={9} fill="currentColor" className="ml-0.5 text-[#0F1E36]" />
                </button>
              </div>
            </div>

            {/* Right Architectural Campus Image with Soft Curved Sky-Blue Backdrop (Preserving /campus_building.jpg from past) */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11]">
                {/* Sky blue organic fluid backdrop shape extending behind and to the left of the building (Matches mockup) */}
                <div className="absolute -top-7 -left-7 sm:-top-10 sm:-left-10 w-[110%] h-[110%] bg-[#D6E4F0] rounded-tl-[90px] rounded-br-[90px] rounded-tr-[45px] rounded-bl-[45px] pointer-events-none -rotate-2" />

                {/* Building card with organic asymmetrical cutout shape */}
                <div className="relative w-full h-full rounded-tl-[70px] rounded-br-[70px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(15,29,50,0.08)] border border-[#EAE5DC] bg-white group">
                  <img
                    src="/campus_building.jpg"
                    alt="LENSE Academic Campus Architecture"
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                  />

                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0F1E36]/10 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. EXPLORE OUR OFFERINGS (PILL BAR)                                       */}
      {/* ========================================================================= */}
      <section className="relative py-6 sm:py-10 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          {/* Centered label with elegant divider lines */}
          <div className="flex items-center justify-center gap-3 mb-5 sm:mb-7">
            <span className="w-12 sm:w-20 h-[1px] bg-slate-300"></span>
            <span className="text-[10px] xs:text-[11px] font-semibold tracking-[0.25em] text-[#64748B] uppercase">
              EXPLORE OUR OFFERINGS
            </span>
            <span className="w-12 sm:w-20 h-[1px] bg-slate-300"></span>
          </div>

          {/* White Capsule Bar */}
          <div className="bg-white/95 backdrop-blur-md rounded-full border border-[#EAE5DC] shadow-[0_4px_25px_rgba(15,29,50,0.04)] py-2 sm:py-2.5 px-4 sm:px-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-3 overflow-x-auto no-scrollbar scroll-smooth">
              {offerings.map((item, idx) => {
                const isSelected = activeOffering === idx;
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveOffering(idx)}
                    className={`flex items-center gap-2 sm:gap-2.5 px-4 py-2 rounded-full whitespace-nowrap text-xs sm:text-[13px] font-medium transition-all duration-200 shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0F1E36] text-white shadow-sm'
                        : 'text-[#4A5568] hover:text-[#0F1E36] hover:bg-slate-100/70'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-white/20 text-white' : item.badgeColor}`}>
                      <Icon size={12} />
                    </div>
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. ABOUT LENSE SECTION                                                    */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
            
            {/* Left: Academic Photo with Play Button (Preserving /about/about3.png from past) */}
            <div className="md:col-span-5 lg:col-span-5">
              <div className="relative rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden bg-stone-200 border border-[#EAE5DC] shadow-[0_12px_32px_rgba(15,29,50,0.06)] group aspect-[4/3] w-full">
                <img
                  src="/about/about3.png"
                  alt="Students collaborating and learning"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Centered Frosted Play button */}
                <button
                  onClick={() => setShowVideoModal(true)}
                  aria-label="Play introductory video"
                  className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/90 hover:bg-white text-[#0F1E36] backdrop-blur-md shadow-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  <Play size={16} fill="currentColor" className="ml-0.5 text-[#0F1E36]" />
                </button>
              </div>
            </div>

            {/* Middle: Narrative and Discover CTA */}
            <div className="md:col-span-4 lg:col-span-4 space-y-3 sm:space-y-4">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#64748B] uppercase">
                ABOUT LENSE
              </span>

              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-[40px] leading-[1.15] font-normal text-[#0F1E36] tracking-tight"
              >
                Learning beyond<br />boundaries.
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                A dynamic platform for curious minds to learn, innovate and grow together.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                >
                  <span>Discover</span>
                  <ArrowRight size={13} className="text-white group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Vertical White Pill Card (Learn, Innovate, Make an impact) */}
            <div className="md:col-span-3 lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full max-w-[210px] bg-white rounded-3xl p-6 sm:p-7 border border-[#EAE5DC] shadow-[0_8px_30px_rgba(15,29,50,0.04)] flex flex-col items-center justify-between text-center space-y-4 min-h-[280px]">
                
                {/* 1. Learn */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F4F1EA] flex items-center justify-center text-[#0F1E36]">
                    <GraduationCap size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F1E36] tracking-wide">
                    Learn
                  </span>
                </div>

                {/* Dotted Divider */}
                <div className="flex items-center gap-1 text-slate-300">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                </div>

                {/* 2. Innovate */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F4F1EA] flex items-center justify-center text-[#0F1E36]">
                    <Sparkles size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F1E36] tracking-wide">
                    Innovate
                  </span>
                </div>

                {/* Dotted Divider */}
                <div className="flex items-center gap-1 text-slate-300">
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                  <span className="w-1 h-1 rounded-full bg-slate-300" />
                </div>

                {/* 3. Make an impact */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F4F1EA] flex items-center justify-center text-[#0F1E36]">
                    <HeartHandshake size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#0F1E36] tracking-wide">
                    Make an impact
                  </span>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. OUR PROGRAMS (4 CARDS IN A ROW)                                        */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          {/* Centered Heading */}
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-12 space-y-2">
            <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
              &mdash;&mdash; OUR PROGRAMS &mdash;&mdash;
            </span>
            <h2
              style={SERIF}
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-normal text-[#0F1E36] tracking-tight leading-snug"
            >
              Explore our focused<br />learning areas
            </h2>
          </div>

          {/* 4 Cards in responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {programs.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white rounded-3xl overflow-hidden border border-[#EAE5DC] shadow-[0_6px_25px_rgba(15,29,50,0.04)] hover:shadow-[0_12px_35px_rgba(15,29,50,0.08)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Image with top-left floating icon badge */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-stone-100 p-2 sm:p-2.5 pb-0">
                      <div className="w-full h-full rounded-2xl overflow-hidden relative">
                        <img
                          src={card.img}
                          alt={card.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                      </div>

                      {/* Floating circular icon badge top-left */}
                      <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/95 backdrop-blur-md shadow-xs border border-[#EAE5DC] flex items-center justify-center text-[#0F1E36]">
                        <Icon size={14} />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 pt-3 sm:pt-4">
                      <h3
                        style={SERIF}
                        className="text-lg sm:text-xl font-normal text-[#0F1E36] tracking-tight group-hover:text-[#009ab1] transition-colors"
                      >
                        {card.title}
                      </h3>
                      <p className="text-slate-500 text-xs sm:text-[13px] mt-1 line-clamp-2">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Right Arrow Button */}
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 flex justify-end">
                    <Link
                      href={card.link}
                      aria-label={`Learn more about ${card.title}`}
                      className="w-8 h-8 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-all"
                    >
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. IN FOCUS — CREATE 2026 (WITH PROMINENT CREATE LOGO & CAMPUS IMAGE)      */}
      {/* ========================================================================= */}
      <section className="relative py-8 sm:py-12 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="bg-white rounded-[2rem] sm:rounded-[2.4rem] border border-[#EAE5DC] shadow-[0_8px_30px_rgba(15,29,50,0.05)] p-6 sm:p-10 lg:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">
                
                {/* Eyebrow */}
                <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
                    IN FOCUS
                  </span>
                  <span className="w-8 sm:w-12 h-[1px] bg-slate-300"></span>
                </div>

                {/* Headline: CREATE & Full Program Title */}
                <div>
                  <h3
                    style={SERIF}
                    className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#0F1E36] tracking-tight leading-none"
                  >
                    CREATE
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-[14.5px] font-medium text-[#1A4D2E] mt-2 leading-snug">
                    Climate Science Research, Energy Education and Training for Ecological Sustainability
                  </p>
                </div>

                <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl font-normal">
                  CREATE empowers learners through energy education and climate science, building knowledge, responsibility, and action for a resilient, sustainable planet.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.createsparc.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                  >
                    <span>Know More</span>
                    <ArrowRight size={13} className="text-white group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Column: CREATE Official Logo Display */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-2xl sm:rounded-3xl bg-[#FAF7F2] border border-[#EAE5DC] p-6 sm:p-8 lg:p-10 flex items-center justify-center shadow-[0_4px_20px_rgba(15,29,50,0.03)] group">
                  <img
                    src="/create.png"
                    alt="CREATE — Educate. Empower. Sustain."
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ease-out drop-shadow-xs"
                  />
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. OUR ECOSYSTEM — KEY AREAS OF FOCUS (AUTHENTIC IMAGES FROM PAST)        */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          {/* Header Row: Title on Left, Prev/Next Arrows on Right */}
          <div className="flex items-end justify-between gap-4 mb-6 sm:mb-10">
            <div>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase block mb-1">
                OUR ECOSYSTEM
              </span>
              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#0F1E36] tracking-tight"
              >
                Key areas of focus
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handlePrevEcosystem}
                aria-label="Previous focus area"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0F1E36] hover:text-white text-[#0F1E36] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextEcosystem}
                aria-label="Next focus area"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0F1E36] hover:text-white text-[#0F1E36] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 3 Focus Area Cards (Clean layout with authentic images from past) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {ecosystemItems.map((item, idx) => (
              <div
                key={item.id}
                className={`bg-white rounded-3xl overflow-hidden border border-[#EAE5DC] shadow-[0_6px_25px_rgba(15,29,50,0.04)] hover:shadow-[0_12px_32px_rgba(15,29,50,0.08)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between ${
                  ecosystemIndex === idx ? 'ring-2 ring-[#0F1E36]/20' : ''
                }`}
              >
                <div>
                  {/* Top Image Banner (Using authentic images from past) */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                    />

                    {/* Badge top-left for Teacher Empowerment */}
                    {item.hasBadge && (
                      <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-white/95 backdrop-blur-md flex items-center justify-center text-[#0F1E36] shadow-xs border border-white">
                        <GraduationCap size={13} />
                      </div>
                    )}
                  </div>

                  {/* Card Title */}
                  <div className="p-5 pb-2">
                    <h3
                      style={SERIF}
                      className="text-xl sm:text-2xl font-normal text-[#0F1E36] tracking-tight group-hover:text-[#009ab1] transition-colors leading-snug"
                    >
                      {item.title}
                    </h3>
                  </div>
                </div>

                {/* Bottom Right Arrow Button */}
                <div className="px-5 pb-5 pt-0 flex justify-end">
                  <Link
                    href={item.link}
                    aria-label={`Explore ${item.title}`}
                    className="w-8 h-8 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-all"
                  >
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. JOIN OUR LEARNING COMMUNITY (COMMUNITY BANNER)                         */}
      {/* ========================================================================= */}
      <section className="relative py-8 sm:py-12 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="bg-[#0B1A2F] rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 lg:p-14 text-white text-center shadow-[0_16px_40px_rgba(11,26,47,0.18)] relative overflow-hidden">
            
            {/* Ambient background glows */}
            <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#009ab1]/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#8b5cf6]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-8 sm:mb-12">
              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-4xl font-normal text-white tracking-tight"
              >
                Join our learning community
              </h2>
              <p className="text-slate-300 text-xs sm:text-sm font-normal max-w-xl mx-auto">
                Be a part of a growing ecosystem of learners, educators and innovators.
              </p>
            </div>

            {/* 4 Frosted Dark Blue Action Cards */}
            <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto">
              {[
                {
                  label: 'Apply Now',
                  icon: GraduationCap,
                  onClick: () => setEnrollModalOpen(true)
                },
                {
                  label: 'Explore Programs',
                  icon: BookOpen,
                  href: '/academics'
                },
                {
                  label: 'Attend Events',
                  icon: Calendar,
                  href: '/events'
                },
                {
                  label: 'Get Involved',
                  icon: HeartHandshake,
                  href: '/contact'
                }
              ].map((card, idx) => {
                const Icon = card.icon;

                if (card.href) {
                  return (
                    <Link
                      key={idx}
                      href={card.href}
                      className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-2.5 group-hover:scale-108 transition-transform">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium text-white flex items-center gap-1">
                        <span>{card.label}</span>
                        <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  );
                }

                return (
                  <button
                    key={idx}
                    onClick={card.onClick}
                    className="bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-white/15 flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-2.5 group-hover:scale-108 transition-transform">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium text-white flex items-center gap-1">
                      <span>{card.label}</span>
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </button>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. LATEST NEWS SECTION (3-COLUMN ASYMMETRICAL LAYOUT)                     */}
      {/* ========================================================================= */}
      <section className="relative py-12 sm:py-16 z-10">
        <div className="max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Column 1 (Left): Narrative */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-4">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#64748B] uppercase">
                LATEST NEWS
              </span>

              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#0F1E36] tracking-tight"
              >
                Building a Smarter,<br />Kinder Tomorrow
              </h2>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-normal">
                From classrooms to communities &mdash; see how we&apos;re making a difference.
              </p>

              <div className="pt-1">
                <Link
                  href="/news"
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                >
                  <span>Read More</span>
                  <ArrowRight size={13} className="text-white group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Column 2 (Center): Photo Card of Students Meeting (Preserving /about/about3.png from past) */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl sm:rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-stone-100 border border-[#EAE5DC] shadow-[0_6px_25px_rgba(15,29,50,0.04)] group">
                <img
                  src="/about/about3.png"
                  alt="Students collaborating at academic workshop"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
            </div>

            {/* Column 3 (Right): 2x2 Grid of 4 White Cards */}
            <div className="lg:col-span-4">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    title: 'Events',
                    icon: Calendar,
                    href: '/events'
                  },
                  {
                    title: 'News & Updates',
                    icon: Newspaper,
                    href: '/news'
                  },
                  {
                    title: 'Research +',
                    icon: FlaskConical,
                    href: '/initiatives'
                  },
                  {
                    title: 'Media Gallery',
                    icon: ImageIcon,
                    href: '/about'
                  }
                ].map((tile, idx) => {
                  const Icon = tile.icon;

                  return (
                    <Link
                      key={idx}
                      href={tile.href}
                      className="bg-white rounded-2xl border border-[#EAE5DC] p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-[0_4px_18px_rgba(15,29,50,0.03)] hover:shadow-md hover:border-[#0F1E36]/30 transition-all duration-200 group active:scale-98"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F5F2EC] flex items-center justify-center text-[#0F1E36] mb-2 group-hover:scale-108 transition-transform">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium text-[#0F1E36] tracking-wide">
                        {tile.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* INTERACTIVE VIDEO MODAL                                                   */}
      {/* ========================================================================= */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl p-6 shadow-2xl space-y-4">
            <button
              onClick={() => setShowVideoModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <X size={18} />
            </button>
            <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#0F1E36] pr-8">
              Centre for Learning Engineering & Sustainability Education
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              Discover how LEnSE fosters educational excellence, collaborative learning models, and sustainable STEM growth.
            </p>
            <div className="aspect-video bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center text-white relative">
              <img
                src="/campus_building.jpg"
                alt="LEnSE Campus"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-black/40">
                <Play size={40} className="text-white mb-2" fill="white" />
                <p className="text-[11px] uppercase tracking-widest text-white/90">University of Kerala &bull; Estd. 2024</p>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Link
                href="/about"
                onClick={() => setShowVideoModal(false)}
                className="px-6 py-2.5 rounded-full bg-[#0F1E36] text-white text-xs font-semibold hover:bg-[#1A2E4C] transition"
              >
                Explore Full About Page &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* QUICK ENROLLMENT MODAL                                                    */}
      {/* ========================================================================= */}
      {enrollModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4">
            <button
              onClick={() => setEnrollModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-slate-600 hover:text-slate-900 transition-colors"
            >
              <X size={18} />
            </button>
            <h3 style={SERIF} className="text-2xl font-normal text-[#0F1E36]">
              Enroll with LEnSE
            </h3>
            <p className="text-xs text-slate-600">
              Join upcoming cohorts, research fellowships, and certified STEM pedagogy courses.
            </p>

            {enrollSuccess ? (
              <div className="p-6 text-center space-y-2 bg-emerald-50 rounded-2xl border border-emerald-200">
                <CheckCircle2 size={36} className="text-emerald-600 mx-auto" />
                <h4 className="text-sm font-semibold text-emerald-800">Application Received!</h4>
                <p className="text-xs text-emerald-700">
                  Our admissions coordinator will contact you with course schedules shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={enrollForm.name}
                    onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F1E36]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={enrollForm.email}
                    onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F1E36]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-700 uppercase tracking-wider block mb-1">Program of Interest</label>
                  <select
                    value={enrollForm.program}
                    onChange={(e) => setEnrollForm({ ...enrollForm, program: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0F1E36] bg-white"
                  >
                    <option value="CREATE / Climate Science">CREATE / Climate Science & Ecological Sustainability</option>
                    <option value="STEM Education">STEM Education</option>
                    <option value="Research & Innovation">Research & Innovation</option>
                    <option value="Innovation Lab Fellowship">Innovation Lab Fellowship</option>
                    <option value="Teacher Empowerment Workshop">Teacher Empowerment Workshop</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#0F1E36] hover:bg-[#1A2E4C] text-white text-xs font-semibold tracking-wide shadow-sm transition-all"
                >
                  Submit Application &rarr;
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
