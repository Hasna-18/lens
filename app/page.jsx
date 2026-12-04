'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { prefetchEndpoint } from '../lib/clientCache';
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

  React.useEffect(() => {
    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/event-settings', 'clese_event_settings_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');
  }, []);

  // 1. Offerings bar data (Matches "EXPLORE OUR OFFERINGS" in the mockup)
  const offerings = [
    {
      id: 'stem',
      title: 'STEM Education',
      icon: GraduationCap,
      badgeColor: 'bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]/60' // Quicksand
    },
    {
      id: 'research',
      title: 'Research & Innovation',
      icon: FlaskConical,
      badgeColor: 'bg-[#3C507D]/15 text-[#3C507D] border border-[#3C507D]/30' // Sapphire
    },
    {
      id: 'student-life',
      title: 'Student Life',
      icon: Users,
      badgeColor: 'bg-[#D9CBC2]/45 text-[#112250] border border-[#D9CBC2]/70' // Shell Stone
    },
    {
      id: 'admissions',
      title: 'Admissions',
      icon: Award,
      badgeColor: 'bg-[#112250]/10 text-[#112250] border border-[#112250]/25' // Royal Blue
    },
    {
      id: 'global',
      title: 'Global Opportunities',
      icon: Globe,
      badgeColor: 'bg-[#E0C58F]/25 text-[#112250] border border-[#E0C58F]/50' // Quicksand Accent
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
    <div className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250] relative" style={SANS}>

      {/* ========================================================================= */}
      {/* ORGANIC BACKGROUND CONTOURS & SOFT FLOWING WAVES (BRAND PALETTE)         */}
      {/* ========================================================================= */}
      {/* Upper right soft organic wave (Shell Stone #D9CBC2) */}
      <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      {/* Golden organic fluid wave ribbon accent (Quicksand #E0C58F) */}
      <div className="absolute top-[16%] left-0 right-0 w-full h-[520px] pointer-events-none opacity-50 z-0 overflow-hidden">
        <svg viewBox="0 0 1440 400" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
          <path
            d="M-50,220 C280,380 480,100 850,250 C1200,380 1350,140 1500,200"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M-50,240 C300,390 500,120 860,260 C1220,390 1360,160 1500,220"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Middle right soft organic wave (Shell Stone #D9CBC2) */}
      <div className="absolute top-[32%] -right-20 w-[45vw] max-w-[620px] h-[650px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M280,40 C410,60 530,150 550,280 C570,410 470,520 350,550 C230,580 110,510 60,400 C10,290 50,170 140,90 C190,50 230,30 280,40 Z" />
        </svg>
      </div>

      {/* Lower golden wave ribbon accent (Quicksand #E0C58F) */}
      <div className="absolute top-[68%] left-0 right-0 w-full h-[450px] pointer-events-none opacity-45 z-0 overflow-hidden">
        <svg viewBox="0 0 1440 350" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
          <path
            d="M-50,120 C320,280 620,40 980,180 C1250,280 1380,100 1500,150"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      {/* Lower left soft wave (Shell Stone #D9CBC2) */}
      <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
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
              {/* Eyebrow: LEARNING · INNOVATION · IMPACT (Sapphire #3C507D + Quicksand #E0C58F) */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
                  LEARNING &middot; INNOVATION &middot; IMPACT
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              </div>

              {/* Headline with Royal Blue & Italic Sapphire */}
              <h1
                style={SERIF}
                className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
              >
                Empowering minds,<br />
                <span className="italic font-normal text-[#3C507D]">Engineering the future.</span>
              </h1>

              {/* Subtitle */}
              <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
                Innovative education for a smarter, more inclusive tomorrow.
              </p>

              {/* Action Buttons: Royal Blue Pill + Quicksand Bordered Pill */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/academics"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98]"
                >
                  <span>Explore Programs</span>
                  <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => setShowVideoModal(true)}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 group active:scale-[0.98] cursor-pointer"
                >
                  <span>Learn More</span>
                  <Play size={9} fill="currentColor" className="ml-0.5 text-[#112250]" />
                </button>
              </div>
            </div>

            {/* Right Architectural Campus Image with Sapphire Backdrop & Quicksand Ring */}
            <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] aspect-[4/3] sm:aspect-[16/11]">
                {/* Soft Sapphire fluid backdrop shape extending behind and to the left of the building */}
                <div className="absolute -top-7 -left-7 sm:-top-10 sm:-left-10 w-[110%] h-[110%] bg-[#3C507D]/12 rounded-tl-[90px] rounded-br-[90px] rounded-tr-[45px] rounded-bl-[45px] pointer-events-none -rotate-2" />

                {/* Golden organic contour ring (Quicksand #E0C58F) */}
                <div className="absolute -inset-2.5 sm:-inset-3.5 rounded-tl-[78px] rounded-br-[78px] rounded-tr-[34px] rounded-bl-[34px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                {/* Building card with Shell Stone border (#D9CBC2) */}
                <div className="relative w-full h-full rounded-tl-[70px] rounded-br-[70px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
                  <img
                    src="/campus_building.jpg"
                    alt="LENSE Academic Campus Architecture"
                    className="w-full h-full object-cover object-center group-hover:scale-104 transition-transform duration-700 ease-out"
                  />

                  {/* Subtle gradient vignette */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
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
            <span className="w-12 sm:w-20 h-[1.5px] bg-[#E0C58F]"></span>
            <span className="text-[10px] xs:text-[11px] font-semibold tracking-[0.25em] text-[#3C507D] uppercase">
              EXPLORE OUR OFFERINGS
            </span>
            <span className="w-12 sm:w-20 h-[1.5px] bg-[#E0C58F]"></span>
          </div>

          {/* White Capsule Bar */}
          <div className="bg-[#F5F0E9]/95 backdrop-blur-md rounded-full border border-[#D9CBC2] shadow-[0_6px_30px_rgba(17,34,80,0.06)] py-2 sm:py-2.5 px-4 sm:px-8 max-w-5xl mx-auto">
            <div className="flex items-center justify-between gap-3 overflow-x-auto no-scrollbar scroll-smooth">
              {offerings.map((item, idx) => {
                const isSelected = activeOffering === idx;
                const Icon = item.icon;

                return (
                  <button
                    key={item.id}
                    onClick={(e) => {
                      setActiveOffering(idx);
                      e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                    }}
                    className={`flex items-center gap-2 sm:gap-2.5 px-4 py-2 rounded-full whitespace-nowrap text-xs sm:text-[13px] font-medium transition-all duration-200 shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#112250] text-[#F5F0E9] shadow-sm'
                        : 'text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${isSelected ? 'bg-[#F5F0E9]/20 text-[#F5F0E9]' : item.badgeColor}`}>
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

            {/* Left: Academic Photo with Play Button */}
            <div className="md:col-span-5 lg:col-span-5">
              <div className="relative group aspect-[4/3] w-full">
                {/* Golden contour frame accent (#E0C58F) */}
                <div className="absolute -inset-2.5 rounded-[2.3rem] sm:rounded-[2.7rem] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                <div className="relative rounded-[2rem] sm:rounded-[2.4rem] overflow-hidden bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_14px_35px_rgba(17,34,80,0.07)] w-full h-full">
                  <img
                    src="/about/about3.png"
                    alt="Students collaborating and learning"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Centered Frosted Play button */}
                  <button
                    onClick={() => setShowVideoModal(true)}
                    aria-label="Play introductory video"
                    className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#F5F0E9]/95 hover:bg-[#E0C58F] text-[#112250] backdrop-blur-md shadow-lg ring-2 ring-[#E0C58F] flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
                  >
                    <Play size={16} fill="currentColor" className="ml-0.5 text-[#112250]" />
                  </button>
                </div>
              </div>
            </div>

            {/* Middle: Narrative and Discover CTA */}
            <div className="md:col-span-4 lg:col-span-4 space-y-3 sm:space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#3C507D] uppercase">
                  ABOUT LENSE
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              </div>

              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-[40px] leading-[1.15] font-normal text-[#112250] tracking-tight"
              >
                Learning beyond<br /><span className="italic font-normal text-[#3C507D]">boundaries.</span>
              </h2>

              <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed font-normal">
                A dynamic platform for curious minds to learn, innovate and grow together.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                >
                  <span>Discover</span>
                  <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Right: Vertical White Pill Card (Learn, Innovate, Make an impact) */}
            <div className="md:col-span-3 lg:col-span-3 flex justify-center lg:justify-end">
              <div className="w-full max-w-[210px] bg-[#F5F0E9] rounded-3xl p-6 sm:p-7 border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.06)] flex flex-col items-center justify-between text-center space-y-4 min-h-[280px]">

                {/* 1. Learn */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
                    <GraduationCap size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
                    Learn
                  </span>
                </div>

                {/* Dotted Divider with #E0C58F */}
                <div className="flex items-center gap-1 text-[#E0C58F]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                </div>

                {/* 2. Innovate */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
                    <Sparkles size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
                    Innovate
                  </span>
                </div>

                {/* Dotted Divider with #E0C58F */}
                <div className="flex items-center gap-1 text-[#E0C58F]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                </div>

                {/* 3. Make an impact */}
                <div className="flex flex-col items-center space-y-1.5">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250]">
                    <HeartHandshake size={18} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold text-[#112250] tracking-wide">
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
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                OUR PROGRAMS
              </span>
              <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
            </div>
            <h2
              style={SERIF}
              className="text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-normal text-[#112250] tracking-tight leading-snug"
            >
              Explore our focused<br /><span className="italic font-normal text-[#3C507D]">learning areas</span>
            </h2>
          </div>

          {/* 4 Cards in responsive grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {programs.map((card) => {
              const Icon = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-[#F5F0E9] rounded-3xl overflow-hidden border border-[#D9CBC2] hover:border-[#E0C58F] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.1)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div>
                    {/* Image with top-left floating icon badge */}
                    <div className="relative aspect-[16/11] overflow-hidden bg-[#F5F0E9] p-2 sm:p-2.5 pb-0">
                      <div className="w-full h-full rounded-2xl overflow-hidden relative">
                        <img
                          src={card.img}
                          alt={card.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                      </div>

                      {/* Floating circular icon badge top-left */}
                      <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md shadow-xs border border-[#D9CBC2] flex items-center justify-center text-[#112250] group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] transition-colors">
                        <Icon size={14} />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-4 sm:p-5 pt-3 sm:pt-4">
                      <h3
                        style={SERIF}
                        className="text-lg sm:text-xl font-normal text-[#112250] tracking-tight group-hover:text-[#3C507D] transition-colors"
                      >
                        {card.title}
                      </h3>
                      <p className="text-[#3C507D] text-xs sm:text-[13px] mt-1 line-clamp-2">
                        {card.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Bottom Right Arrow Button */}
                  <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0 flex justify-end">
                    <Link
                      href={card.link}
                      aria-label={`Learn more about ${card.title}`}
                      className="w-8 h-8 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center shadow-xs group-hover:scale-105 transition-all"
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

          <div className="bg-[#F5F0E9] rounded-[2rem] sm:rounded-[2.4rem] border border-[#D9CBC2] shadow-[0_12px_35px_rgba(17,34,80,0.06)] p-6 sm:p-10 lg:p-12 overflow-hidden relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-center">

              {/* Left Column */}
              <div className="lg:col-span-7 space-y-3 sm:space-y-4">

                {/* Eyebrow */}
                <div className="flex items-center gap-2 pb-2 border-b border-[#D9CBC2]/40">
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                    IN FOCUS
                  </span>
                  <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
                </div>

                {/* Headline: CREATE & Full Program Title */}
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-[#E0C58F]/30 text-[#112250] border border-[#E0C58F] mb-2">
                    FEATURED INITIATIVE
                  </span>
                  <h3
                    style={SERIF}
                    className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight leading-none"
                  >
                    CREATE
                  </h3>
                  <p className="text-xs sm:text-sm lg:text-[14.5px] font-medium text-[#3C507D] mt-2 leading-snug">
                    Climate Science Research, Energy Education and Training for Ecological Sustainability
                  </p>
                </div>

                <p className="text-[#3C507D] text-xs sm:text-sm lg:text-base leading-relaxed max-w-xl font-normal">
                  CREATE empowers learners through energy education and climate science, building knowledge, responsibility, and action for a resilient, sustainable planet.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href="https://www.createsparc.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                  >
                    <span>Know More</span>
                    <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Column: CREATE Official Logo Display with #E0C58F border */}
              <div className="lg:col-span-5 flex items-center justify-center">
                <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-2xl sm:rounded-3xl bg-[#F5F0E9] border-2 border-[#E0C58F] p-6 sm:p-8 lg:p-10 flex items-center justify-center shadow-[0_8px_30px_rgba(224,197,143,0.18)] group">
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
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                  OUR ECOSYSTEM
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              </div>
              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#112250] tracking-tight"
              >
                Key areas of <span className="italic font-normal text-[#3C507D]">focus</span>
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handlePrevEcosystem}
                aria-label="Previous focus area"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-[#112250] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={handleNextEcosystem}
                aria-label="Next focus area"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-[#112250] shadow-xs flex items-center justify-center transition-all cursor-pointer active:scale-95"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* 3 Focus Area Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {ecosystemItems.map((item, idx) => (
              <div
                key={item.id}
                className={`bg-[#F5F0E9] rounded-3xl overflow-hidden border border-[#D9CBC2] shadow-[0_6px_25px_rgba(17,34,80,0.04)] hover:shadow-[0_16px_40px_rgba(17,34,80,0.1)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between ${
                  ecosystemIndex === idx ? 'ring-2 ring-[#E0C58F] border-[#E0C58F] shadow-[0_14px_35px_rgba(224,197,143,0.25)]' : ''
                }`}
              >
                <div>
                  {/* Top Image Banner */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#F5F0E9]">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-out"
                    />

                    {/* Badge top-left for Teacher Empowerment */}
                    {item.hasBadge && (
                      <div className="absolute top-3 left-3 w-7 h-7 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md flex items-center justify-center text-[#112250] shadow-xs border border-[#D9CBC2]">
                        <GraduationCap size={13} />
                      </div>
                    )}
                  </div>

                  {/* Card Title */}
                  <div className="p-5 pb-2">
                    <h3
                      style={SERIF}
                      className="text-xl sm:text-2xl font-normal text-[#112250] tracking-tight group-hover:text-[#3C507D] transition-colors leading-snug"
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
                    className="w-8 h-8 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] flex items-center justify-center shadow-xs group-hover:scale-105 transition-all"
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

          <div className="bg-[#112250] rounded-[2rem] sm:rounded-[2.5rem] p-8 sm:p-12 lg:p-14 text-[#F5F0E9] text-center shadow-[0_20px_50px_rgba(17,34,80,0.25)] relative overflow-hidden">

            {/* Ambient background glows with #E0C58F & #3C507D accents */}
            <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto space-y-2 sm:space-y-3 mb-8 sm:mb-12">
              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] tracking-tight"
              >
                Join our learning <span className="italic font-normal text-[#E0C58F]">community</span>
              </h2>
              <p className="text-[#D9CBC2] text-xs sm:text-sm font-normal max-w-xl mx-auto">
                Be a part of a growing ecosystem of learners, educators and innovators.
              </p>
            </div>

            {/* 4 Frosted Action Cards */}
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
                      className="bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#F5F0E9]/15 hover:border-[#E0C58F] flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250] flex items-center justify-center text-[#F5F0E9] mb-2.5 group-hover:scale-108 transition-all">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium text-[#F5F0E9] flex items-center gap-1">
                        <span>{card.label}</span>
                        <ArrowRight size={12} className="text-[#E0C58F] group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </Link>
                  );
                }

                return (
                  <button
                    key={idx}
                    onClick={card.onClick}
                    className="bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-[#F5F0E9]/15 hover:border-[#E0C58F] flex flex-col items-center justify-center text-center group transition-all duration-200 hover:-translate-y-0.5 active:scale-98 cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250] flex items-center justify-center text-[#F5F0E9] mb-2.5 group-hover:scale-108 transition-all">
                      <Icon size={18} />
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium text-[#F5F0E9] flex items-center gap-1">
                      <span>{card.label}</span>
                      <ArrowRight size={12} className="text-[#E0C58F] group-hover:translate-x-0.5 transition-transform" />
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
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                  LATEST NEWS
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]"></span>
              </div>

              <h2
                style={SERIF}
                className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight"
              >
                Building a Smarter,<br /><span className="italic font-normal text-[#3C507D]">Kinder Tomorrow</span>
              </h2>

              <p className="text-[#3C507D] text-xs sm:text-sm leading-relaxed font-normal">
                From classrooms to communities &mdash; see how we&apos;re making a difference.
              </p>

              <div className="pt-1">
                <Link
                  href="/news"
                  onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')}
                  className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-[13px] font-medium tracking-wide shadow-sm hover:shadow transition-all group"
                >
                  <span>Read More</span>
                  <ArrowRight size={13} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Column 2 (Center): Photo Card with #E0C58F offset contour */}
            <div className="lg:col-span-4">
              <div className="relative group aspect-[4/3] sm:aspect-[16/11]">
                {/* Golden contour frame accent (#E0C58F) */}
                <div className="absolute -inset-2.5 rounded-2xl sm:rounded-3xl border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

                <div className="relative w-full h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#F5F0E9] border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)]">
                  <img
                    src="/about/about3.png"
                    alt="Students collaborating at academic workshop"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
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
                      className="bg-[#F5F0E9] rounded-2xl border border-[#D9CBC2] hover:border-[#E0C58F] p-4 sm:p-5 flex flex-col items-center justify-center text-center shadow-[0_4px_18px_rgba(17,34,80,0.04)] hover:shadow-md transition-all duration-200 group active:scale-98"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] group-hover:bg-[#E0C58F]/25 border border-transparent group-hover:border-[#E0C58F]/40 flex items-center justify-center text-[#112250] mb-2 group-hover:scale-108 transition-all">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs sm:text-[13px] font-medium text-[#112250] group-hover:text-[#3C507D] tracking-wide">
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 shadow-2xl space-y-4 border border-[#D9CBC2] animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowVideoModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 flex items-center justify-center text-[#112250] transition-colors"
            >
              <X size={18} />
            </button>
            <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#112250] pr-8">
              Centre for Learning Engineering & Sustainability Education
            </h3>
            <p className="text-xs sm:text-sm text-[#3C507D]">
              Discover how LEnSE fosters educational excellence, collaborative learning models, and sustainable STEM growth.
            </p>
            <div className="aspect-video bg-[#112250] rounded-2xl overflow-hidden flex items-center justify-center text-[#F5F0E9] relative">
              <img
                src="/campus_building.jpg"
                alt="LEnSE Campus"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#112250]/50">
                <Play size={40} className="text-[#E0C58F] mb-2" fill="#E0C58F" />
                <p className="text-[11px] uppercase tracking-widest text-[#F5F0E9]/90">University of Kerala &bull; Estd. 2024</p>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Link
                href="/about"
                onClick={() => setShowVideoModal(false)}
                className="px-6 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold shadow-sm transition"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/75 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4 border border-[#D9CBC2] animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setEnrollModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 flex items-center justify-center text-[#112250] transition-colors"
            >
              <X size={18} />
            </button>
            <h3 style={SERIF} className="text-2xl font-normal text-[#112250]">
              Enroll with LEnSE
            </h3>
            <p className="text-xs text-[#3C507D]">
              Join upcoming cohorts, research fellowships, and certified STEM pedagogy courses.
            </p>

            {enrollSuccess ? (
              <div className="p-6 text-center space-y-2 bg-[#E0C58F]/25 rounded-2xl border border-[#E0C58F]">
                <CheckCircle2 size={36} className="text-[#112250] mx-auto" />
                <h4 className="text-sm font-semibold text-[#112250]">Application Received!</h4>
                <p className="text-xs text-[#3C507D]">
                  Our admissions coordinator will contact you with course schedules shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEnrollSubmit} className="space-y-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={enrollForm.name}
                    onChange={(e) => setEnrollForm({ ...enrollForm, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={enrollForm.email}
                    onChange={(e) => setEnrollForm({ ...enrollForm, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block mb-1">Program of Interest</label>
                  <select
                    value={enrollForm.program}
                    onChange={(e) => setEnrollForm({ ...enrollForm, program: e.target.value })}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-[#D9CBC2] text-[#112250] focus:outline-none focus:ring-2 focus:ring-[#112250]/20 focus:border-[#112250] bg-[#F5F0E9]"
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
                  className="w-full py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold tracking-wide shadow-sm transition-all"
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


// 'use client';
// import React, { useState, useEffect, useRef } from 'react';
// import Link from 'next/link';
// import { prefetchEndpoint } from '../lib/clientCache';
// import {
//   ArrowRight, ChevronLeft, ChevronRight, Play, GraduationCap, Globe, FlaskConical, Sparkles,
//   HeartHandshake, Award, Users, Calendar, X, CheckCircle2, BookOpen, Newspaper, Image as ImageIcon,
//   Cpu, Leaf, Lightbulb
// } from 'lucide-react';

// /* Royal Blue #112250 · Sapphire #3C507D · Quicksand #E0C58F · Shell Stone #D9CBC2 · Swan Wing #F5F0E9 */
// const SERIF = { fontFamily: "'Cormorant Garamond','Playfair Display',Georgia,serif" };
// const SANS = { fontFamily: "'DM Sans','Plus Jakarta Sans',system-ui,sans-serif" };

// function useInView(t = 0.15) {
//   const ref = useRef(null); const [seen, setSeen] = useState(false);
//   useEffect(() => {
//     const el = ref.current; if (!el) return;
//     const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: t });
//     io.observe(el); return () => io.disconnect();
//   }, [t]);
//   return [ref, seen];
// }
// const Reveal = ({ children, delay = 0, className = '' }) => {
//   const [ref, seen] = useInView();
//   return <div ref={ref} className={`lx-rv ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
// };
// function Counter({ to, suffix = '' }) {
//   const [ref, seen] = useInView(0.5); const [n, setN] = useState(0);
//   useEffect(() => {
//     if (!seen) return; let raf, t0;
//     const f = (t) => { t0 = t0 || t; const p = Math.min((t - t0) / 1600, 1); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(f); };
//     raf = requestAnimationFrame(f); return () => cancelAnimationFrame(raf);
//   }, [seen, to]);
//   return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
// }
// const Eyebrow = ({ children, light }) => (
//   <div className={`flex items-center gap-3 text-sm font-medium ${light ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}><span className="w-8 h-[1.5px] bg-[#E0C58F]" />{children}</div>
// );
// const Head = ({ eyebrow, children, center }) => (
//   <div className={`space-y-3 ${center ? 'text-center max-w-xl mx-auto' : 'max-w-2xl'}`}>
//     <div className={center ? 'flex justify-center' : ''}><Eyebrow>{eyebrow}</Eyebrow></div>
//     <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">{children}</h2>
//   </div>
// );

// const offerings = [
//   { id: 'stem', title: 'STEM Education', icon: GraduationCap, text: 'Hands-on labs and project-based classrooms across science, technology, engineering and maths.', link: '/academics' },
//   { id: 'research', title: 'Research & Innovation', icon: FlaskConical, text: 'Climate, energy and learning research shared through conferences, papers and open resources.', link: '/initiatives' },
//   { id: 'life', title: 'Student Life', icon: Users, text: 'Clubs, mentorship and collaborative projects that make learning a community effort.', link: '/events' },
//   { id: 'adm', title: 'Admissions', icon: Award, text: 'Clear pathways into cohorts, fellowships and certified courses, with a team to guide you.', link: '/contact' },
//   { id: 'global', title: 'Global Opportunities', icon: Globe, text: 'Partnerships and exchanges connecting learners in Kerala with peers worldwide.', link: '/about' }
// ];
// const programs = [
//   { title: 'STEM Education', sub: 'Build, explore and invent', img: '/events/conference.jpg', icon: GraduationCap, link: '/academics' },
//   { title: 'Research', sub: 'Turn ideas into impact', img: '/events/stem_labs_showcase.jpg', icon: FlaskConical, link: '/initiatives' },
//   { title: 'Global Learning', sub: 'Learn without borders', img: '/events/training_showcase.jpg', icon: Globe, link: '/about' },
//   { title: 'Innovation Lab', sub: 'Create for a better tomorrow', img: '/events/workshop.jpg', icon: Cpu, link: '/academics' }
// ];
// const ecosystem = [
//   { title: 'STEM Education', img: '/events/stem_labs_showcase.jpg', link: '/academics' },
//   { title: 'Sustainability', img: '/events/sustainability.jpg', link: '/initiatives' },
//   { title: 'Teacher Empowerment', img: '/about/kerala_clocktower.jpg', link: '/about', badge: true },
//   { title: 'Innovation Lab', img: '/events/workshop.jpg', link: '/academics' }
// ];
// const journey = [
//   { icon: BookOpen, t: 'Learn', d: 'Core concepts through guided courses and workshops.' },
//   { icon: Lightbulb, t: 'Build', d: 'Apply them in labs, prototypes and classroom projects.' },
//   { icon: FlaskConical, t: 'Research', d: 'Test real questions with mentors and peers.' },
//   { icon: Leaf, t: 'Make an impact', d: 'Share results with schools and communities.' }
// ];

// const css = `
// @keyframes lx-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
// @keyframes lx-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
// @keyframes lx-draw{to{stroke-dashoffset:0}}
// @keyframes lx-pulse{0%{box-shadow:0 0 0 0 rgba(224,197,143,.6)}100%{box-shadow:0 0 0 14px rgba(224,197,143,0)}}
// @keyframes lx-pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
// .lx-hero>*{opacity:0;animation:lx-up .9s cubic-bezier(.2,.7,.2,1) forwards}
// .lx-hero>*:nth-child(1){animation-delay:.05s}.lx-hero>*:nth-child(2){animation-delay:.18s}.lx-hero>*:nth-child(3){animation-delay:.3s}.lx-hero>*:nth-child(4){animation-delay:.42s}
// .lx-himg{opacity:0;animation:lx-up 1.1s .25s cubic-bezier(.2,.7,.2,1) forwards}
// .lx-draw{stroke-dasharray:1800;stroke-dashoffset:1800;animation:lx-draw 3.5s .3s ease-out forwards}
// .lx-float{animation:lx-float 6s ease-in-out infinite}.lx-float2{animation:lx-float 7s -3s ease-in-out infinite}
// .lx-pulse{animation:lx-pulse 2s ease-out infinite}
// .lx-rv{opacity:0;transform:translateY(24px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}.lx-rv.in{opacity:1;transform:none}
// .lx-pop{animation:lx-pop .4s ease both}
// .lx-bar{transform-origin:left;transform:scaleX(0);transition:transform 1.8s .2s cubic-bezier(.2,.7,.2,1)}.in .lx-bar{transform:scaleX(1)}
// .lx-snap::-webkit-scrollbar{display:none}.lx-snap{scrollbar-width:none}
// .lx-dots{background-image:radial-gradient(rgba(245,240,233,.12) 1px,transparent 1px);background-size:22px 22px}
// @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.lx-rv,.lx-hero>*,.lx-himg{opacity:1!important;transform:none!important}.lx-draw{stroke-dashoffset:0}.lx-bar{transform:none}}
// `;

// export default function HomePage() {
//   const [off, setOff] = useState(0);
//   const [videoOpen, setVideoOpen] = useState(false);
//   const [enrollOpen, setEnrollOpen] = useState(false);
//   const [form, setForm] = useState({ name: '', email: '', program: 'CREATE 2026 / STEM' });
//   const [done, setDone] = useState(false);
//   const slider = useRef(null);

//   useEffect(() => {
//     [['events', 'clese_events_cache'], ['event-settings', 'clese_event_settings_cache'], ['news', 'clese_news_cache'], ['initiatives', 'clese_initiatives_cache'], ['resources', 'clese_resources_cache']]
//       .forEach(([a, b]) => prefetchEndpoint(`/api/${a}`, b));
//   }, []);

//   const slide = (d) => { const el = slider.current; if (el) el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 20), behavior: 'smooth' }); };
//   const submit = (e) => {
//     e.preventDefault(); setDone(true);
//     setTimeout(() => { setDone(false); setEnrollOpen(false); setForm({ name: '', email: '', program: 'CREATE 2026 / STEM' }); }, 2500);
//   };

//   const O = offerings[off];
//   const btn = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 group active:scale-[0.97]';
//   const btnDark = `${btn} bg-[#112250] text-[#F5F0E9] hover:bg-[#3C507D] shadow-sm hover:shadow-lg`;
//   const btnGold = `${btn} bg-[#E0C58F] text-[#112250] hover:bg-[#F5F0E9]`;
//   const arrow = <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />;
//   const wrap = 'max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12';

//   return (
//     <div className="min-h-screen bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60" style={SANS}>
//       <style>{css}</style>

//       {/* ============ 1. HERO ============ */}
//       <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden">
//         <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 700" preserveAspectRatio="none" fill="none" aria-hidden="true">
//           <path className="lx-draw" d="M-40,560 C260,680 480,380 820,480 C1120,570 1260,300 1500,400" stroke="#E0C58F" strokeWidth="2" strokeDasharray="1800" />
//         </svg>
//         <div className="absolute -top-20 right-[-10%] w-[560px] h-[560px] rounded-full bg-[#D9CBC2]/50 blur-3xl pointer-events-none" />
//         <div className={`${wrap} relative grid lg:grid-cols-12 gap-12 lg:gap-8 items-center`}>
//           <div className="lg:col-span-6 space-y-6 lx-hero">
//             <Eyebrow>Learning · Innovation · Impact</Eyebrow>
//             <h1 style={SERIF} className="text-[42px] sm:text-6xl xl:text-[76px] leading-[1.04] tracking-tight">
//               Empowering minds,<br />
//               <span className="italic text-[#3C507D]">engineering the future.</span>
//             </h1>
//             <p className="text-base sm:text-lg text-[#3C507D] max-w-md leading-relaxed">Innovative education for a smarter, more inclusive tomorrow.</p>
//             <div className="flex flex-wrap gap-3">
//               <Link href="/academics" className={btnDark}>Explore programs {arrow}</Link>
//               <button onClick={() => setVideoOpen(true)} className={`${btn} border-2 border-[#E0C58F] hover:bg-[#E0C58F]/25`}>
//                 Learn more <Play size={10} fill="currentColor" />
//               </button>
//             </div>
//           </div>

//           <div className="lg:col-span-6 lx-himg">
//             <div className="relative max-w-[600px] mx-auto lg:ml-auto">
//               <div className="absolute -top-6 -left-6 w-full h-full rounded-[2.5rem] bg-[#3C507D]/12 -rotate-3" />
//               <div className="absolute -inset-3 rounded-[2.6rem] border-2 border-[#E0C58F]/80 rotate-1" />
//               <div className="relative aspect-[4/3] rounded-[2.2rem] overflow-hidden border border-[#D9CBC2] shadow-[0_30px_60px_rgba(17,34,80,0.18)] group">
//                 <img src="/campus_building.jpg" alt="LEnSE campus building" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1400ms]" />
//                 <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/25 to-transparent" />
//               </div>
//               <div className="lx-float absolute -bottom-5 left-3 sm:-left-8 bg-[#F5F0E9] border border-[#D9CBC2] rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
//                 <span className="w-10 h-10 rounded-full bg-[#E0C58F]/50 flex items-center justify-center"><Leaf size={17} /></span>
//                 <div className="text-xs"><p className="font-semibold text-sm">CREATE 2026</p><p className="text-[#3C507D]">Climate and energy education</p></div>
//               </div>
//               <div className="lx-float2 absolute -top-4 right-3 sm:-right-5 bg-[#112250] text-[#F5F0E9] rounded-2xl px-4 py-3 shadow-xl text-xs">
//                 <p className="text-sm font-semibold">University of Kerala</p><p className="text-[#D9CBC2]">Est. 2024</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ============ 2. EXPLORE OUR OFFERINGS ============ */}
//       <section className="pb-16 sm:pb-24">
//         <div className={wrap}>
//           <div className="flex items-center justify-center gap-3 mb-5 text-sm font-medium text-[#3C507D]"><span className="w-8 h-[1.5px] bg-[#E0C58F]" />Explore our offerings<span className="w-8 h-[1.5px] bg-[#E0C58F]" /></div>
//           <div className="max-w-4xl mx-auto bg-[#F5F0E9] border border-[#D9CBC2] rounded-[2rem] shadow-[0_14px_40px_rgba(17,34,80,0.07)] p-3">
//             <div className="flex flex-wrap justify-center gap-2" role="tablist">
//               {offerings.map((o, i) => {
//                 const Icon = o.icon; return (
//                   <button key={o.id} role="tab" aria-selected={off === i} onClick={() => setOff(i)}
//                     className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 ${off === i ? 'bg-[#112250] text-[#F5F0E9] shadow-md' : 'text-[#3C507D] hover:bg-[#D9CBC2]/40'}`}>
//                     <Icon size={14} />{o.title}</button>);
//               })}
//             </div>
//             <div key={O.id} className="lx-pop mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#D9CBC2]/30 rounded-2xl px-5 py-4">
//               <p className="text-sm">{O.text}</p>
//               <Link href={O.link} className="shrink-0 text-sm font-semibold flex items-center gap-1.5 group">Learn more <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ============ 3. ABOUT LENSE ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={`${wrap} grid md:grid-cols-12 gap-8 lg:gap-12 items-center`}>
//           <Reveal className="md:col-span-6 lg:col-span-5">
//             <div className="relative group">
//               <div className="absolute -inset-2.5 rounded-[2.2rem] border-2 border-[#E0C58F]/80 -rotate-1" />
//               <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border border-[#D9CBC2] shadow-[0_24px_50px_rgba(17,34,80,0.14)]">
//                 <img src="/about/about3.png" alt="Students collaborating and learning" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1400ms]" />
//                 <button onClick={() => setVideoOpen(true)} aria-label="Play introductory video" className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-[#F5F0E9]/95 hover:bg-[#E0C58F] ring-4 ring-[#E0C58F]/60 flex items-center justify-center hover:scale-110 transition-all lx-pulse">
//                   <Play size={20} fill="currentColor" className="ml-1" /></button>
//               </div>
//             </div>
//           </Reveal>
//           <Reveal delay={120} className="md:col-span-6 lg:col-span-4 space-y-5">
//             <Eyebrow>About LEnSE</Eyebrow>
//             <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl leading-[1.1] tracking-tight">Learning beyond <span className="italic text-[#3C507D]">boundaries.</span></h2>
//             <p className="text-[#3C507D] leading-relaxed">A dynamic platform for curious minds to learn, innovate and grow together.</p>
//             <Link href="/about" className={btnDark}>Discover {arrow}</Link>
//           </Reveal>
//           <Reveal delay={240} className="md:col-span-12 lg:col-span-3">
//             <div className="bg-[#112250] text-[#F5F0E9] rounded-[2rem] p-6 grid grid-cols-3 lg:grid-cols-1 gap-4 text-center shadow-[0_20px_45px_rgba(17,34,80,0.22)]">
//               {[[GraduationCap, 'Learn'], [Sparkles, 'Innovate'], [HeartHandshake, 'Make an impact']].map(([Ic, l]) => (
//                 <div key={l} className="flex flex-col items-center gap-2 lg:py-2 lg:border-b last:border-0 border-[#E0C58F]/25">
//                   <span className="w-11 h-11 rounded-full border border-[#E0C58F]/60 text-[#E0C58F] flex items-center justify-center"><Ic size={19} /></span>
//                   <span className="text-sm font-semibold">{l}</span>
//                 </div>))}
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ============ 4. OUR PROGRAMS ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <Reveal className="mb-12"><Head eyebrow="Our programs" center>Explore our focused <span className="italic text-[#3C507D]">learning areas</span></Head></Reveal>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//             {programs.map((c, i) => {
//               const Icon = c.icon; return (
//                 <Reveal key={c.title} delay={i * 100}>
//                   <Link href={c.link} className="group block h-full bg-[#F5F0E9] rounded-3xl border border-[#D9CBC2] hover:border-[#E0C58F] overflow-hidden shadow-[0_8px_26px_rgba(17,34,80,0.05)] hover:shadow-[0_24px_50px_rgba(17,34,80,0.14)] hover:-translate-y-1.5 transition-all duration-500">
//                     <div className="relative aspect-[4/3] overflow-hidden">
//                       <img src={c.img} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]" />
//                       <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#F5F0E9]/95 group-hover:bg-[#E0C58F] flex items-center justify-center transition-colors"><Icon size={15} /></span>
//                     </div>
//                     <div className="p-5 flex items-end justify-between gap-3">
//                       <div><h3 style={SERIF} className="text-2xl leading-tight">{c.title}</h3><p className="text-sm text-[#3C507D] mt-1">{c.sub}</p></div>
//                       <span className="w-9 h-9 shrink-0 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center transition-colors"><ArrowRight size={14} /></span>
//                     </div>
//                   </Link>
//                 </Reveal>);
//             })}
//           </div>
//         </div>
//       </section>

//       {/* ============ 5. STATS ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <div className="bg-[#D9CBC2]/45 border border-[#D9CBC2] rounded-[2rem] px-6 py-10 sm:p-12 grid grid-cols-2 lg:grid-cols-4 gap-y-8">
//             {/* TODO: replace with your real figures */}
//             {[[40, '+', 'Workshops and trainings'], [1200, '+', 'Learners and teachers reached'], [15, '+', 'Partner institutions'], [8, '', 'Active research initiatives']].map(([n, s, l], i) => (
//               <div key={l} className={`text-center px-3 ${i ? 'lg:border-l border-[#3C507D]/20' : ''}`}>
//                 <p style={SERIF} className="text-5xl sm:text-6xl"><Counter to={n} suffix={s} /></p>
//                 <p className="text-sm text-[#3C507D] mt-2">{l}</p>
//               </div>))}
//           </div>
//         </div>
//       </section>

//       {/* ============ 6. IN FOCUS: CREATE ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <Reveal>
//             <div className="relative bg-[#112250] text-[#F5F0E9] rounded-[2rem] overflow-hidden p-7 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-10 items-center">
//               <div className="absolute inset-0 lx-dots" />
//               <div className="absolute -top-24 -right-16 w-96 h-96 rounded-full bg-[#E0C58F]/20 blur-3xl" />
//               <div className="relative lg:col-span-7 space-y-4">
//                 <Eyebrow light>In focus</Eyebrow>
//                 <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-[#E0C58F]/20 border border-[#E0C58F] text-[#E0C58F]">Featured initiative</span>
//                 <h3 style={SERIF} className="text-6xl sm:text-7xl leading-none text-[#E0C58F]">CREATE</h3>
//                 <p className="font-medium max-w-xl">Climate Science Research, Energy Education and Training for Ecological Sustainability</p>
//                 <p className="text-[#D9CBC2] leading-relaxed max-w-xl">CREATE empowers learners through energy education and climate science, building knowledge, responsibility and action for a resilient, sustainable planet.</p>
//                 <a href="https://www.createsparc.com/" target="_blank" rel="noopener noreferrer" className={btnGold}>Know more {arrow}</a>
//               </div>
//               <div className="relative lg:col-span-5 flex justify-center">
//                 <div className="lx-float w-full max-w-[320px] aspect-square rounded-[2rem]">
//                   <img src="/create.png" alt="CREATE: Educate. Empower. Sustain." className="w-full h-full object-contain" />
//                 </div>
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ============ 7. OUR ECOSYSTEM ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <div className="flex items-end justify-between gap-4 mb-8">
//             <Reveal><Head eyebrow="Our ecosystem">Key areas of <span className="italic text-[#3C507D]">focus</span></Head></Reveal>
//             <div className="flex gap-2 shrink-0">
//               {[[ChevronLeft, -1, 'Previous focus area'], [ChevronRight, 1, 'Next focus area']].map(([Ic, d, l]) => (
//                 <button key={l} aria-label={l} onClick={() => slide(d)} className="w-11 h-11 rounded-full border border-[#D9CBC2] hover:bg-[#112250] hover:text-[#F5F0E9] hover:border-[#112250] flex items-center justify-center transition-all active:scale-95"><Ic size={18} /></button>))}
//             </div>
//           </div>
//           <div ref={slider} className="lx-snap flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-1 px-1">
//             {ecosystem.map((it) => (
//               <Link key={it.title} href={it.link} className="group snap-start shrink-0 w-[84%] sm:w-[46%] lg:w-[calc((100%-2.5rem)/3)] bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] rounded-3xl overflow-hidden shadow-[0_8px_26px_rgba(17,34,80,0.05)] hover:shadow-[0_24px_50px_rgba(17,34,80,0.14)] transition-all duration-500">
//                 <div className="relative aspect-[16/11] overflow-hidden">
//                   <img src={it.img} alt={it.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1200ms]" />
//                   {it.badge && <span className="absolute top-3 left-3 w-9 h-9 rounded-full bg-[#F5F0E9]/95 flex items-center justify-center"><GraduationCap size={16} /></span>}
//                 </div>
//                 <div className="p-5 flex items-center justify-between">
//                   <h3 style={SERIF} className="text-2xl">{it.title}</h3>
//                   <span className="w-9 h-9 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center transition-colors"><ArrowRight size={14} /></span>
//                 </div>
//               </Link>))}
//           </div>
//         </div>
//       </section>

//       {/* ============ 8. LEARNING JOURNEY ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <Reveal className="mb-12"><Head eyebrow="The learning journey">From first lesson to <span className="italic text-[#3C507D]">real impact</span></Head></Reveal>
//           <Reveal>
//             <div className="relative grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
//               <div className="hidden md:block absolute top-7 left-7 right-7 h-[2px] bg-[#D9CBC2]"><div className="lx-bar h-full bg-[#E0C58F]" /></div>
//               {journey.map((s, i) => {
//                 const Icon = s.icon; return (
//                   <div key={s.t} className="relative">
//                     <div className="relative z-10 w-14 h-14 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center ring-8 ring-[#F5F0E9]"><Icon size={22} /></div>
//                     <p className="text-xs text-[#3C507D] mt-4">Step {i + 1}</p>
//                     <h3 style={SERIF} className="text-2xl mt-0.5">{s.t}</h3>
//                     <p className="text-sm text-[#3C507D] mt-2 leading-relaxed max-w-[230px]">{s.d}</p>
//                   </div>);
//               })}
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ============ 9. JOIN OUR LEARNING COMMUNITY ============ */}
//       <section className="pb-20 sm:pb-28">
//         <div className={wrap}>
//           <Reveal>
//             <div className="relative bg-gradient-to-br from-[#112250] to-[#3C507D] text-[#F5F0E9] rounded-[2rem] p-7 sm:p-14 text-center overflow-hidden shadow-[0_24px_60px_rgba(17,34,80,0.25)]">
//               <div className="absolute inset-0 lx-dots" />
//               <div className="absolute top-0 right-1/4 w-72 h-72 bg-[#E0C58F]/25 rounded-full blur-3xl" />
//               <div className="relative max-w-2xl mx-auto space-y-3 mb-9">
//                 <h2 style={SERIF} className="text-3xl sm:text-5xl leading-tight">Join our learning <span className="italic text-[#E0C58F]">community</span></h2>
//                 <p className="text-[#D9CBC2]">Be a part of a growing ecosystem of learners, educators and innovators.</p>
//               </div>
//               <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto">
//                 {[{ l: 'Apply now', i: GraduationCap, fn: () => setEnrollOpen(true) }, { l: 'Explore programs', i: BookOpen, h: '/academics' }, { l: 'Attend events', i: Calendar, h: '/events' }, { l: 'Get involved', i: HeartHandshake, h: '/contact' }].map((c) => {
//                   const Ic = c.i;
//                   const inner = (<><span className="w-11 h-11 rounded-2xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:bg-[#E0C58F] group-hover:text-[#112250] group-hover:border-[#E0C58F] flex items-center justify-center mb-3 transition-all"><Ic size={19} /></span>
//                     <span className="text-sm font-medium flex items-center gap-1.5">{c.l}<ArrowRight size={13} className="text-[#E0C58F] group-hover:translate-x-1 transition-transform" /></span></>);
//                   const cls = 'group bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 rounded-2xl p-5 border border-[#F5F0E9]/15 hover:border-[#E0C58F] flex flex-col items-center transition-all duration-300 hover:-translate-y-1 cursor-pointer';
//                   return c.h ? <Link key={c.l} href={c.h} className={cls}>{inner}</Link> : <button key={c.l} onClick={c.fn} className={cls}>{inner}</button>;
//                 })}
//               </div>
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ============ 10. LATEST NEWS ============ */}
//       <section className="pb-24 sm:pb-32">
//         <div className={`${wrap} grid lg:grid-cols-12 gap-10 items-center`}>
//           <Reveal className="lg:col-span-4 space-y-5">
//             <Eyebrow>Latest news</Eyebrow>
//             <h2 style={SERIF} className="text-3xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-tight">Building a smarter, <span className="italic text-[#3C507D]">kinder tomorrow</span></h2>
//             <p className="text-[#3C507D] leading-relaxed">From classrooms to communities, see how we are making a difference.</p>
//             <Link href="/news" onMouseEnter={() => prefetchEndpoint('/api/news', 'clese_news_cache')} className={btnDark}>Read more {arrow}</Link>
//           </Reveal>
//           <Reveal delay={120} className="lg:col-span-4">
//             <div className="relative group">
//               <div className="absolute -inset-2.5 rounded-[1.8rem] border-2 border-[#E0C58F]/80 -rotate-1" />
//               <div className="relative aspect-[4/3] rounded-[1.6rem] overflow-hidden border border-[#D9CBC2] shadow-[0_20px_45px_rgba(17,34,80,0.12)]">
//                 <img src="/about/about3.png" alt="Students collaborating at an academic workshop" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1400ms]" />
//               </div>
//             </div>
//           </Reveal>
//           <Reveal delay={240} className="lg:col-span-4">
//             <div className="grid grid-cols-2 gap-4">
//               {[['Events', Calendar, '/events'], ['News & Updates', Newspaper, '/news'], ['Research +', FlaskConical, '/initiatives'], ['Media Gallery', ImageIcon, '/about']].map(([t, Ic, h]) => (
//                 <Link key={t} href={h} className="group bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] rounded-2xl p-5 flex flex-col gap-6 shadow-[0_6px_20px_rgba(17,34,80,0.05)] hover:shadow-[0_18px_40px_rgba(17,34,80,0.13)] hover:-translate-y-1 transition-all duration-300">
//                   <span className="w-11 h-11 rounded-xl bg-[#112250] text-[#E0C58F] flex items-center justify-center"><Ic size={19} /></span>
//                   <span className="text-sm font-semibold flex items-center justify-between">{t}<ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" /></span>
//                 </Link>))}
//             </div>
//           </Reveal>
//         </div>
//       </section>

//       {/* ============ VIDEO MODAL ============ */}
//       {videoOpen && (
//         <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#112250]/80 backdrop-blur-md p-4" onClick={() => setVideoOpen(false)}>
//           <div className="lx-pop relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 border border-[#D9CBC2] space-y-4" onClick={(e) => e.stopPropagation()}>
//             <button onClick={() => setVideoOpen(false)} aria-label="Close" className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center"><X size={18} /></button>
//             <h3 style={SERIF} className="text-2xl pr-8">Centre for Learning Engineering &amp; Sustainability Education</h3>
//             <p className="text-sm text-[#3C507D]">Discover how LEnSE fosters educational excellence, collaborative learning and sustainable STEM growth.</p>
//             <div className="aspect-video rounded-2xl overflow-hidden relative bg-[#112250]">
//               <img src="/campus_building.jpg" alt="LEnSE campus" className="w-full h-full object-cover opacity-80" />
//               <div className="absolute inset-0 bg-[#112250]/50 flex flex-col items-center justify-center text-center">
//                 <Play size={40} className="text-[#E0C58F] mb-2" fill="#E0C58F" />
//                 <p className="text-xs tracking-widest text-[#F5F0E9]/90">University of Kerala · Estd. 2024</p>
//               </div>
//             </div>
//             <div className="flex justify-end"><Link href="/about" onClick={() => setVideoOpen(false)} className={btnDark}>Explore the About page {arrow}</Link></div>
//           </div>
//         </div>
//       )}

//       {/* ============ ENROLL MODAL ============ */}
//       {enrollOpen && (
//         <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#112250]/80 backdrop-blur-md p-4" onClick={() => setEnrollOpen(false)}>
//           <div className="lx-pop relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-7 border border-[#D9CBC2] space-y-4" onClick={(e) => e.stopPropagation()}>
//             <button onClick={() => setEnrollOpen(false)} aria-label="Close" className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center"><X size={18} /></button>
//             <h3 style={SERIF} className="text-3xl">Enroll with LEnSE</h3>
//             <p className="text-sm text-[#3C507D]">Join upcoming cohorts, research fellowships and certified STEM pedagogy courses.</p>
//             {done ? (
//               <div className="p-6 text-center space-y-2 bg-[#E0C58F]/25 rounded-2xl border border-[#E0C58F]">
//                 <CheckCircle2 size={36} className="mx-auto" /><h4 className="font-semibold">Application received</h4>
//                 <p className="text-sm text-[#3C507D]">Our admissions coordinator will contact you with course schedules shortly.</p>
//               </div>
//             ) : (
//               <form onSubmit={submit} className="space-y-3">
//                 {[['Full name', 'name', 'text', 'Jane Doe'], ['Email address', 'email', 'email', 'jane@example.com']].map(([l, k, t, ph]) => (
//                   <label key={k} className="block text-xs font-semibold">{l}
//                     <input type={t} required value={form[k]} placeholder={ph} onChange={(e) => setForm({ ...form, [k]: e.target.value })}
//                       className="mt-1 w-full px-4 py-2.5 text-sm font-normal rounded-xl border border-[#D9CBC2] bg-white/60 focus:outline-none focus:ring-2 focus:ring-[#E0C58F] focus:border-[#112250]" /></label>))}
//                 <label className="block text-xs font-semibold">Program of interest
//                   <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} className="mt-1 w-full px-4 py-2.5 text-sm font-normal rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] focus:outline-none focus:ring-2 focus:ring-[#E0C58F]">
//                     <option value="CREATE 2026 / STEM">CREATE / Climate Science &amp; Ecological Sustainability</option>
//                     <option>STEM Education</option><option>Research &amp; Innovation</option><option>Innovation Lab Fellowship</option><option>Teacher Empowerment Workshop</option>
//                   </select></label>
//                 <button type="submit" className="w-full py-3 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold transition-all">Submit application</button>
//               </form>)}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }