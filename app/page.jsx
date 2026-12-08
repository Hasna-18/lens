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
const SHINE_CLS = "relative overflow-hidden after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_32%,rgba(245,240,233,.45)_50%,transparent_68%)] after:-translate-x-[130%] after:transition-transform after:duration-[900ms] hover:after:translate-x-[130%] motion-reduce:after:hidden";
const SPOT_CLS = "relative after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(320px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.32),transparent_62%)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100";
const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const SCROLL_CLS = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
const FOCUS_RING_CLS = '[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#E0C58F] [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-[#E0C58F] [&_button:focus-visible]:outline-offset-[3px] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-[#E0C58F] [&_input:focus-visible]:outline-offset-[3px] [&_select:focus-visible]:outline [&_select:focus-visible]:outline-2 [&_select:focus-visible]:outline-[#E0C58F] [&_select:focus-visible]:outline-offset-[3px]';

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
      className={`${SHINE_CLS} group inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full text-sm font-semibold transition-colors ${light ? 'bg-[#E0C58F] text-[#112250] hover:bg-[#F5F0E9]' : 'bg-[#112250] text-[#F5F0E9] hover:bg-[#3C507D]'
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
  const offeringsSectionRef = useRef(null);
  const offeringTabListRef = useRef(null);
  const offeringTabRefs = useRef([]);
  const manualOfferingUntilRef = useRef(0);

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

  /* Mobile: auto-advance Offerings box smoothly as user scrolls through the section */
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const onScroll = () => {
      if (window.innerWidth >= 1024) return;
      if (Date.now() < manualOfferingUntilRef.current) return;
      const el = offeringsSectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.top < vh * 0.78 && rect.bottom > vh * 0.22) {
        const span = Math.max(1, rect.height - vh * 0.2);
        const progress = Math.min(0.999, Math.max(0, (vh * 0.78 - rect.top) / span));
        const nextIdx = Math.min(4, Math.floor(progress * 5));
        setActiveOffering((prev) => (prev === nextIdx ? prev : nextIdx));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Keep the active mobile tab pill centered in the horizontal strip */
  useEffect(() => {
    if (typeof window === 'undefined' || window.innerWidth >= 1024) return;
    const list = offeringTabListRef.current;
    const btn = offeringTabRefs.current[activeOffering];
    if (!list || !btn) return;
    const targetLeft = btn.offsetLeft - list.clientWidth / 2 + btn.clientWidth / 2;
    list.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [activeOffering]);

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
    {
      id: 1,
      tag: 'Flagship Track',
      title: 'STEM education',
      subtitle: 'Build, explore and invent with hands-on microcontroller & science labs across Kerala schools.',
      img: 'https://images.pexels.com/photos/37563954/pexels-photo-37563954.jpeg',
      fallbackImg: '/events/workshop.jpg',
      icon: GraduationCap,
      link: '/academics',
      cls: 'lg:col-span-2 lg:row-span-2'
    },
    {
      id: 2,
      tag: 'Exchange',
      title: 'Global learning',
      subtitle: 'Connect with Clarkson, Hornby Trust & international educators',
      img: 'https://images.unsplash.com/photo-1782455799976-8d9b850f8976?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
      fallbackImg: '/events/training_showcase.jpg',
      icon: Globe,
      link: '/about',
      cls: ''
    },
    {
      id: 3,
      tag: 'Applied Inquiry',
      title: 'Research',
      subtitle: 'Turn classroom ideas into measurable climate & learning impact',
      img: 'https://images.pexels.com/photos/4031319/pexels-photo-4031319.jpeg',
      fallbackImg: '/events/events_book_plant.jpg',
      icon: FlaskConical,
      link: '/initiatives',
      cls: ''
    },
    {
      id: 4,
      tag: 'Makerspace',
      title: 'Innovation lab',
      subtitle: 'Prototype sustainable engineering solutions and educator toolkits for a better tomorrow',
      img: 'https://images.pexels.com/photos/35595049/pexels-photo-35595049.jpeg',
      fallbackImg: '/home/campus_building.jpg',
      icon: Cpu,
      link: '/academics',
      cls: 'lg:col-span-2'
    }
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
    <div className={`min-h-screen font-sans bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 ${FOCUS_RING_CLS}`}>

      {/* ===================== 1. HERO (Light Swan Wing Theme) ===================== */}
      <section className="relative isolate overflow-hidden bg-[#F5F0E9] text-[#112250]">
        {/* Editorial grain & ambient radial lighting */}
        <div className="bg-[radial-gradient(rgba(17,34,80,.055)_1px,transparent_1px)] [background-size:22px_22px] pointer-events-none absolute inset-0" />
        <div className="animate-ep-drift motion-reduce:animate-none pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(224,197,143,0.28)_0%,transparent_65%)]" />
        <div className="animate-ep-drift motion-reduce:animate-none pointer-events-none absolute -left-40 bottom-0 h-[440px] w-[440px] rounded-full bg-[#3C507D]/10 blur-[120px] [animation-delay:-8s]" />

        <div className="relative flex flex-col lg:min-h-[calc(100svh-68px)] lg:max-h-[820px] lg:flex-row lg:items-center">

          {/* Desktop hero photograph — placed after left copy with swept organic curve + Quicksand crescent */}
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[55%] overflow-visible lg:block">
            {/* Reusable SVG curve definition */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="hp-hero-lens" clipPathUnits="objectBoundingBox">
                  <path d="M 0.29 0 C 0.14 0.17, 0.02 0.39, 0.03 0.62 C 0.04 0.82, 0.12 0.94, 0.22 1 L 1 1 L 1 0 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Clipped photograph container */}
            <div
              className="group pointer-events-auto relative h-full w-full overflow-hidden bg-[#ECE4D9] [clip-path:url(#hp-hero-lens)]"
            >
              <img
                src="https://images.unsplash.com/photo-1692269725827-699e04a11cdf?q=90&w=1800&auto=format&fit=crop"
                alt="Students participating in experiential learning"
                fetchPriority="high"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/home/campus_building.jpg';
                }}
                className="h-full w-full object-cover object-[58%_35%] brightness-[1.04] saturate-[1.06] transition-transform duration-[2500ms] ease-out motion-safe:group-hover:scale-105"
              />
              {/* Soft edge depth & top-right readability scrim */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112250]/65 via-transparent to-[#112250]/45" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_90%_10%,rgba(17,34,80,0.65),transparent_48%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(224,197,143,0.12),transparent_58%)]" />
            </div>

            {/* Tapered Quicksand crescent ribbon + delicate outer hairline curve */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hp-crescent-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#E0C58F" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#E0C58F" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#F5F0E9" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              <path
                d="M 29 0 C 14 17, 2 39, 3 62 C 4 82, 12 94, 22 100 L 23.2 100 C 13.6 93.6, 5.4 81, 4.6 62 C 3.8 39.5, 16.5 18, 32.5 0 Z"
                fill="url(#hp-crescent-grad)"
              />
              <path
                d="M 24.5 0 C 8.5 19, -1.5 42, 0.4 67 C 1.8 84, 9 95, 18 100"
                fill="none"
                stroke="#E0C58F"
                strokeOpacity="0.42"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>

          {/* Top-right institution mark over photo (desktop) */}
          <div className="animate-ep-pop motion-reduce:animate-none [animation-delay:.85s] pointer-events-none absolute right-8 top-8 z-20 hidden items-center gap-3 text-right lg:flex xl:right-14">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E0C58F]/35 bg-[#112250]/65 text-[#E0C58F] backdrop-blur-md">
              <GraduationCap size={18} strokeWidth={1.6} />
            </span>
            <div>
              <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#F5F0E9]">
                University of Kerala
              </p>
              <p className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#E0C58F]">
                Est. 2024
              </p>
            </div>
          </div>

          {/* Floating Swan Wing "LEnSE Hub" card bridging the lower curve (desktop) */}
          <div
            className="animate-ep-pop motion-reduce:animate-none [animation-delay:.95s] absolute bottom-8 left-[45%] z-20 hidden items-center gap-3.5 rounded-2xl border-b-[3px] border-r-[3px] border-[#E0C58F] bg-[#F5F0E9] px-4 py-3 text-[#112250] shadow-[0_22px_50px_rgba(0,0,0,0.38)] lg:flex xl:left-[44%] xl:bottom-10"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#112250] text-[#E0C58F]">
              <Leaf size={20} strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-serif text-xl font-semibold leading-tight text-[#112250]">
                LEnSE Hub
              </p>
              <p className="text-[11px] font-medium text-[#3C507D]">
                STEM · Climate · Innovation
              </p>
            </div>
          </div>

          {/* Main editorial copy (top on mobile, left on laptop) */}
          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-24 pb-6 sm:px-8 sm:pt-28 sm:pb-8 lg:px-12 lg:py-20">
            <div className="max-w-[540px] lg:max-w-[46%]">

              {/* Eyebrow */}
              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.08s] mb-6 flex items-center gap-3">
                <span className="h-px w-9 shrink-0 bg-[#E0C58F]" />
                <span className="text-xs font-medium tracking-wide text-[#3C507D] sm:text-sm">
                  Centre for Learning Engineering &amp; Sustainability
                </span>
              </div>

              {/* Main heading with masked entrance & shimmer */}
              <h1
                className="font-serif text-[clamp(2.75rem,4.6vw,4.85rem)] font-medium leading-[1.01] tracking-[-0.03em]"
              >
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.18s] block text-[#112250]">
                    Empowering minds,
                  </span>
                </span>
                <span className="relative mt-1 inline-block">
                  <span className="block overflow-hidden pb-[0.14em] pr-2">
                    <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.34s] block italic font-normal">
                      <span className="bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#112250] bg-[length:250%_100%] bg-clip-text text-transparent animate-ep-shim motion-reduce:animate-none">
                        engineering the future.
                      </span>
                    </span>
                  </span>
                  <svg
                    className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full max-w-[330px]"
                    viewBox="0 0 400 14"
                    preserveAspectRatio="none"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      className="[stroke-dasharray:1] [stroke-dashoffset:1] animate-ep-draw motion-reduce:animate-none motion-reduce:[stroke-dashoffset:0]"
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

              {/* Description */}
              <p className="animate-ep-rise motion-reduce:animate-none [animation-delay:.5s] mt-6 max-w-[490px] text-base leading-[1.78] text-[#3C507D] sm:text-lg">
                Innovative education uniting learning sciences, experiential STEM labs, and sustainability for a smarter, more inclusive tomorrow at the University of Kerala.
              </p>

              {/* Action buttons */}
              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.65s] mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
                <Link
                  href="/academics"
                  className={`${SHINE_CLS} group inline-flex items-center gap-4 rounded-full bg-[#112250] py-2 pl-6 pr-2 text-sm font-semibold text-[#F5F0E9] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3C507D] hover:shadow-[0_14px_36px_rgba(17,34,80,0.22)]`}
                >
                  <span>Explore Programs</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E0C58F] text-[#112250]">
                    <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>

              {/* Statistics (same placement + icons on both mobile and laptop) */}
              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.8s] mt-9 grid max-w-[500px] grid-cols-3 gap-3 border-t border-[#D9CBC2] pt-6 sm:gap-6 lg:mt-11">
                {[
                  { value: '56+', label: 'Gifted students mentored', icon: Users },
                  { value: '41', label: 'Districts across Kerala', icon: MapPin },
                  { value: '44+', label: 'Partner schools & labs', icon: FlaskConical }
                ].map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={index}
                      className={`group flex items-start gap-2 sm:gap-2.5 ${index > 0 ? 'border-l border-[#D9CBC2] pl-2.5 sm:pl-5' : ''}`}
                    >
                      <StatIcon strokeWidth={1.6} className="mt-1 h-4 w-4 shrink-0 text-[#3C507D] sm:mt-1.5 sm:h-[17px] sm:w-[17px]" />
                      <div>
                        <p
                          className="font-serif text-2xl leading-none text-[#112250] transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-4xl"
                        >
                          {stat.value}
                        </p>
                        <p className="mt-1.5 text-[11px] leading-snug text-[#3C507D] sm:text-xs">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>

          {/* Mobile hero photograph — same swept organic curve + Quicksand crescent + floating badges as laptop */}
          <div className="relative mt-2 h-[330px] w-full overflow-visible sm:h-[400px] lg:hidden">
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="hp-hero-lens-mob" clipPathUnits="objectBoundingBox">
                  <path d="M 0 0.28 C 0.30 0.08, 0.66 0.02, 1 0.05 L 1 1 L 0 1 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Clipped mobile hero photo */}
            <div
              className="group relative h-full w-full overflow-hidden bg-[#ECE4D9] [clip-path:url(#hp-hero-lens-mob)]"
            >
              <img
                src="https://images.unsplash.com/photo-1692269725827-699e04a11cdf?q=90&w=1200&auto=format&fit=crop"
                alt="Students participating in experiential learning"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = '/home/campus_building.jpg';
                }}
                className="h-full w-full object-cover object-[50%_28%] brightness-[1.04] saturate-[1.06] transition-transform duration-[2500ms] ease-out motion-safe:group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#112250]/75 via-transparent to-[#112250]/40" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_88%_14%,rgba(17,34,80,0.65),transparent_52%)]" />
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(224,197,143,0.12),transparent_58%)]" />
            </div>

            {/* Tapered Quicksand crescent ribbon + delicate outer hairline curve (mobile) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="hp-crescent-grad-mob" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#E0C58F" stopOpacity="0.95" />
                  <stop offset="60%" stopColor="#E0C58F" stopOpacity="0.78" />
                  <stop offset="100%" stopColor="#F5F0E9" stopOpacity="0.25" />
                </linearGradient>
              </defs>
              <path
                d="M 0 28 C 30 8, 66 2, 100 5 L 100 6.5 C 66 4.2, 31 11.2, 0 32.5 Z"
                fill="url(#hp-crescent-grad-mob)"
              />
              <path
                d="M 0 22 C 30 3, 66 -2, 100 2"
                fill="none"
                stroke="#E0C58F"
                strokeOpacity="0.42"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            {/* Top-right institution mark over photo (mobile) */}
            <div className="animate-ep-pop motion-reduce:animate-none [animation-delay:.85s] pointer-events-none absolute right-4 top-8 z-20 flex items-center gap-2.5 text-right sm:right-8 sm:top-10">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E0C58F]/35 bg-[#112250]/65 text-[#E0C58F] backdrop-blur-md">
                <GraduationCap size={15} strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F5F0E9]">
                  University of Kerala
                </p>
                <p className="text-[9px] font-medium tracking-[0.16em] uppercase text-[#E0C58F]">
                  Est. 2024
                </p>
              </div>
            </div>

            {/* Floating Swan Wing "LEnSE Hub" card bridging lower photo curve (mobile) */}
            <div className="animate-ep-pop motion-reduce:animate-none [animation-delay:.95s] absolute bottom-4 left-4 right-4 z-20 flex items-end justify-between gap-3 sm:bottom-6 sm:left-8 sm:right-8">
              <div className="flex items-center gap-3 rounded-2xl border-b-[3px] border-r-[3px] border-[#E0C58F] bg-[#F5F0E9] px-3.5 py-2.5 text-[#112250] shadow-[0_20px_45px_rgba(0,0,0,0.38)]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#112250] text-[#E0C58F]">
                  <Leaf size={18} strokeWidth={1.7} />
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold leading-tight text-[#112250]">LEnSE Hub</p>
                  <p className="text-[10px] font-medium text-[#3C507D]">STEM · Climate · Innovation</p>
                </div>
              </div>
              <a
                href="#offerings"
                aria-label="Explore what we offer"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E0C58F] text-[#112250] shadow-lg transition-transform active:scale-95"
              >
                <ArrowRight size={16} className="rotate-90" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ===================== 2. OFFERINGS ===================== */}
      <section ref={offeringsSectionRef} id="offerings" className="relative py-20 sm:py-28 bg-[#F5F0E9] scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <Eyebrow>What we offer</Eyebrow>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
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
            <div ref={offeringTabListRef} className={`lg:col-span-5 flex lg:flex-col gap-3 overflow-x-auto ${SCROLL_CLS} -mx-5 px-5 lg:mx-0 lg:px-0 pb-2 lg:pb-0`} role="tablist" aria-label="Offerings">
              {offerings.map((item, idx) => {
                const Icon = item.icon;
                const selected = activeOffering === idx;
                return (
                  <button
                    key={item.id}
                    ref={(el) => { offeringTabRefs.current[idx] = el; }}
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      manualOfferingUntilRef.current = Date.now() + 3500;
                      setActiveOffering(idx);
                    }}
                    onMouseEnter={() => {
                      manualOfferingUntilRef.current = Date.now() + 3500;
                      setActiveOffering(idx);
                    }}
                    onMouseMove={spot}
                    className={`${SPOT_CLS} group overflow-hidden shrink-0 flex items-center justify-between gap-3 text-left px-5 py-4 rounded-[1.35rem] border transition-all duration-300 cursor-pointer ${selected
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
                        <span className={`font-serif block text-xl sm:text-2xl font-medium whitespace-nowrap lg:whitespace-normal leading-tight transition-colors duration-300 ${selected ? 'text-[#F5F0E9]' : 'text-[#112250] group-hover:text-[#F5F0E9]'}`}>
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
                className={`${SPOT_CLS} animate-ep-pop motion-reduce:animate-none h-full rounded-[2rem] bg-[#ECE4D9]/70 border border-[#D9CBC2] shadow-[0_24px_60px_rgba(17,34,80,0.08)] overflow-hidden flex flex-col justify-between`}
              >
                <div className="bg-[#112250] text-[#F5F0E9] px-7 sm:px-10 py-5 flex items-center justify-between gap-4 border-b-2 border-[#E0C58F]">
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-2xl italic text-[#E0C58F]">0{activeOffering + 1}</span>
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
                    <h3 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#112250] leading-[1.06]">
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
                className="font-serif text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.03] font-medium tracking-tight"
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
      {/* ===================== 4. PROGRAMS ===================== */}

<section className="relative isolate overflow-hidden bg-[#112250] py-20 text-[#F5F0E9] sm:py-28 lg:py-32">

  {/* Background texture & animated ambient glows */}
  <div
    className={`${GRAIN_CLS} absolute inset-0 pointer-events-none opacity-50`}
  />

  <div className="animate-ep-drift motion-reduce:animate-none pointer-events-none absolute -top-40 -right-40 h-[650px] w-[650px] rounded-full bg-[#3C507D]/35 blur-[140px]" />

  <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-8s] pointer-events-none absolute -bottom-40 -left-40 h-[440px] w-[440px] rounded-full bg-[#E0C58F]/12 blur-[120px]" />

  {/* Decorative circles + rotating dotted orbital ring */}
  <div className="pointer-events-none absolute -right-48 top-10 hidden h-[600px] w-[600px] rounded-full border border-[#E0C58F]/12 lg:block" />

  <div className="pointer-events-none absolute -right-40 top-20 hidden h-[520px] w-[520px] lg:block">
    <svg viewBox="0 0 100 100" className="h-full w-full animate-spin [animation-duration:90s] motion-reduce:animate-none" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="49" stroke="#E0C58F" strokeOpacity=".22" strokeWidth=".35" strokeDasharray=".4 1.8" strokeLinecap="round" />
    </svg>
  </div>

  <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">

    {/* Section heading */}
    <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-16 md:flex-row md:items-end">

      <div>
        <Eyebrow light>Our programs</Eyebrow>

        <RevealText
          as="h2"
          className="font-serif text-4xl font-medium leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl"
          parts={[
            { t: 'Explore our focused ' },
            {
              t: 'learning areas.',
              c: 'italic font-normal text-[#E0C58F]'
            }
          ]}
        />
      </div>

      <Reveal delay={200}>
        <Link
          href="/academics"
          className={`${SHINE_CLS} group inline-flex w-fit shrink-0 items-center gap-5 rounded-full border border-[#E0C58F]/40 bg-[#F5F0E9]/[0.04] py-2 pl-5 pr-2 text-sm font-medium text-[#E0C58F] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#E0C58F] hover:bg-[#E0C58F] hover:text-[#112250]`}
        >
          <span>All academics</span>

          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E0C58F] text-[#112250] transition-all duration-300 group-hover:bg-[#112250] group-hover:text-[#E0C58F]">
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </Link>
      </Reveal>

    </div>

    {/* Main program layout */}
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7">

      {/* Featured STEM program */}
      {programs.slice(0, 1).map((card) => {
        const Icon = card.icon;

        return (
          <Reveal
            key={card.id}
            variant="up"
            className="lg:col-span-6"
          >
            <Link
              href={card.link}
              onMouseMove={spot}
              aria-label={`Learn more about ${card.title}`}
              className={`${SPOT_CLS} ${SHINE_CLS} group relative flex h-full min-h-[490px] flex-col overflow-hidden rounded-[2rem] border border-[#F5F0E9]/15 bg-[#192D64] shadow-[0_28px_60px_rgba(0,0,0,0.34)] transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E0C58F]/80 sm:min-h-[560px]`}
            >

              {/* Featured photograph */}
              <div className="relative min-h-[280px] flex-1 overflow-hidden sm:min-h-[340px]">

                <img
                  src={card.img}
                  alt={card.title}
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src =
                      card.fallbackImg ||
                      '/events/training_showcase.jpg';
                  }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out motion-safe:group-hover:scale-[1.06]"
                />

                {/* Blended dark Royal Blue scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#192D64] via-[#112250]/25 to-[#112250]/15" />

                {/* Featured pulsing label */}
                <div className="absolute left-5 top-5 sm:left-7 sm:top-7">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E0C58F]/45 bg-[#112250]/85 px-4 py-2 text-[11px] font-semibold text-[#E0C58F] backdrop-blur-md shadow-lg">
                    <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                      <span className="animate-ep-ping motion-reduce:hidden absolute inline-flex h-full w-full rounded-full bg-[#E0C58F] opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E0C58F]" />
                    </span>
                    {card.tag}
                  </span>
                </div>

                {/* Floating icon */}
                <div className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#E0C58F]/45 bg-[#112250]/80 text-[#E0C58F] backdrop-blur-md shadow-xl transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-[#E0C58F] group-hover:text-[#112250] sm:bottom-7 sm:right-7">
                  <Icon size={24} strokeWidth={1.5} />
                </div>

              </div>

              {/* Featured content */}
              <div className="relative shrink-0 overflow-hidden bg-[#192D64] p-6 sm:p-8 lg:p-9">
                <Icon
                  size={170}
                  strokeWidth={0.5}
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-8 text-[#E0C58F]/[0.07] transition-all duration-700 group-hover:rotate-6 group-hover:scale-105 group-hover:text-[#E0C58F]/[0.12]"
                />

                <div className="relative mb-4 flex items-center gap-3">
                  <span className="font-serif text-xl italic text-[#E0C58F]">
                    01
                  </span>

                  <span className="h-[2px] w-8 bg-[#E0C58F]/75 transition-[width] duration-500 group-hover:w-14" />

                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D9CBC2]">
                    {card.tag}
                  </span>
                </div>

                <h3 className="relative font-serif text-4xl font-medium leading-tight tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E0C58F] sm:text-5xl">
                  {card.title}
                </h3>

                <p className="relative mt-3 max-w-md text-sm leading-relaxed text-[#D9CBC2] sm:text-base">
                  {card.subtitle}
                </p>

                {/* Bottom link */}
                <div className="relative mt-6 flex items-center justify-between border-t border-[#F5F0E9]/15 pt-5">

                  <span className="text-sm font-medium text-[#E0C58F]">
                    Explore program
                  </span>

                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E0C58F]/40 text-[#E0C58F] transition-all duration-300 group-hover:rotate-12 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250]">

                    <ArrowUpRight size={18} />

                  </span>
                </div>

              </div>

            </Link>
          </Reveal>
        );
      })}

      {/* Remaining three programs */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:col-span-6 lg:grid-rows-3">

        {programs.slice(1).map((card, index) => {
          const Icon = card.icon;

          return (
            <Reveal
              key={card.id}
              delay={120 + index * 100}
              variant="up"
              className="h-full"
            >

              <Link
                href={card.link}
                onMouseMove={spot}
                aria-label={`Learn more about ${card.title}`}
                className={`${SPOT_CLS} ${SHINE_CLS} group relative grid h-full grid-cols-1 overflow-hidden rounded-[1.5rem] border border-[#F5F0E9]/15 bg-[#192D64] shadow-[0_18px_40px_rgba(0,0,0,0.22)] transition-all duration-500 hover:-translate-y-1 hover:border-[#E0C58F]/70 hover:bg-[#203663] hover:shadow-[0_24px_52px_rgba(0,0,0,0.34)] min-[480px]:grid-cols-[38%_1fr]`}
              >

                {/* Program photograph */}
                <div className="relative h-[220px] overflow-hidden min-[480px]:h-full min-[480px]:min-h-[185px]">

                  <img
                    src={card.img}
                    alt={card.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src =
                        card.fallbackImg ||
                        '/events/training_showcase.jpg';
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 motion-safe:group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/45 via-transparent to-[#112250]/10 min-[480px]:bg-gradient-to-r min-[480px]:from-transparent min-[480px]:via-transparent min-[480px]:to-[#192D64]/70" />

                  {/* Image icon */}
                  <span className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#E0C58F]/40 bg-[#112250]/75 text-[#E0C58F] backdrop-blur-md shadow-lg transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-[#E0C58F] group-hover:text-[#112250]">

                    <Icon size={17} strokeWidth={1.6} />

                  </span>

                </div>

                {/* Program information */}
                <div className="relative flex min-w-0 flex-col justify-center overflow-hidden p-5 sm:p-6">
                  <Icon
                    size={110}
                    strokeWidth={0.5}
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-6 -right-6 text-[#E0C58F]/[0.06] transition-all duration-500 group-hover:rotate-6 group-hover:scale-105 group-hover:text-[#E0C58F]/[0.12]"
                  />

                  <div className="relative mb-2.5 flex flex-wrap items-center gap-2">

                    <span className="font-serif text-base italic text-[#E0C58F]">
                      {String(index + 2).padStart(2, '0')}
                    </span>

                    <span className="h-[2px] w-5 bg-[#E0C58F]/60 transition-[width] duration-500 group-hover:w-10" />

                    <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#E0C58F]">
                      {card.tag}
                    </span>

                  </div>

                  <h3 className="relative font-serif text-3xl font-medium leading-[1.1] tracking-tight transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E0C58F] lg:text-[clamp(1.65rem,2.2vw,2.25rem)]">
                    {card.title}
                  </h3>

                  <p className="relative mt-2 text-xs leading-relaxed text-[#D9CBC2] sm:text-sm">
                    {card.subtitle}
                  </p>

                  <div className="relative mt-4 flex items-center justify-between gap-3">

                    <span className="text-xs font-medium text-[#E0C58F]">
                      Explore program
                    </span>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E0C58F]/35 text-[#E0C58F] transition-all duration-300 group-hover:rotate-12 group-hover:border-[#E0C58F] group-hover:bg-[#E0C58F] group-hover:text-[#112250]">

                      <ArrowUpRight
                        size={15}
                      />

                    </span>

                  </div>

                </div>

              </Link>

            </Reveal>
          );
        })}

      </div>

    </div>

    {/* Decorative bottom divider */}
    <div className="mt-12 flex items-center gap-4 sm:mt-16">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#E0C58F]/35" />

      <span className="h-2 w-2 rotate-45 border border-[#E0C58F]/70" />

      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#E0C58F]/35" />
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
                className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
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

          <div ref={ecoRef} className={`${SCROLL_CLS} flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth`}>
            {ecosystemItems.map((item) => (
              <Link
                key={item.id}
                href={item.link}
                onMouseMove={spot}
                aria-label={`Explore ${item.title}`}
                className={`${SPOT_CLS} group snap-start shrink-0 w-[82%] sm:w-[48%] lg:w-[calc(33.333%-0.85rem)] rounded-[2rem]`}
              >
                <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-[#D9CBC2] border border-[#D9CBC2] group-hover:border-[#112250] transition-colors shadow-[0_18px_40px_rgba(17,34,80,0.08)]">
                  <img src={item.img} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/85 via-[#112250]/15 to-transparent" />
                  <h3 className="font-serif absolute bottom-6 left-6 right-16 text-3xl font-medium text-[#F5F0E9] leading-tight transition-transform duration-300 group-hover:translate-x-1">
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
              <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#3C507D]/50 blur-3xl pointer-events-none" />
              <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-7s] absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center p-7 sm:p-12 lg:p-16">
                <div className="lg:col-span-7">
                  <Eyebrow light>In focus: featured initiative</Eyebrow>
                  <RevealText
                    as="h3"
                    className="font-serif text-6xl sm:text-7xl lg:text-8xl leading-none font-medium tracking-tight"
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
                    className={`${SHINE_CLS} group mt-9 inline-flex items-center gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-colors`}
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
                className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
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
              <h3 className="font-serif text-3xl">No events scheduled yet</h3>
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
                  className={`${SPOT_CLS} group ${horizontal ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                    } ${dark
                      ? 'bg-[#112250] text-[#F5F0E9]'
                      : 'bg-[#ECE4D9]/75 hover:bg-[#ECE4D9] text-[#112250] border border-[#D9CBC2]/60'
                    } rounded-3xl overflow-hidden transition-colors ${className}`}
                >
                  <div
                    className={`relative overflow-hidden ${horizontal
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
                      className={`absolute inset-0 ${dark
                        ? 'bg-gradient-to-t from-[#112250] via-transparent to-transparent'
                        : 'bg-gradient-to-t from-[#112250]/45 via-transparent to-transparent'
                        }`}
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F5F0E9] text-xs font-semibold text-[#112250]">
                      {evt.category || evt.filterType || 'Event'}
                    </span>
                    <div className="absolute top-4 right-4 px-3.5 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none">
                      <span className="font-serif block text-2xl">{evt.dateDay || '01'}</span>
                      <span className="block text-[11px] font-semibold mt-1">{evt.dateMonth || 'Mar'} {evt.dateYear || ''}</span>
                    </div>
                  </div>

                  <div className={`flex-1 flex flex-col p-6 ${horizontal ? 'lg:col-span-6 sm:p-8 lg:p-10 justify-center' : 'sm:p-7'}`}>
                    <span className={`inline-flex items-center gap-2 text-xs font-semibold ${dark ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${dark ? 'bg-[#E0C58F]' : 'bg-[#3C507D]'}`} />
                      {upcoming ? 'Next up' : 'Featured'}
                    </span>
                    <h3
                      className={`font-serif mt-3 leading-tight line-clamp-2 transition-colors ${horizontal ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl'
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
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors ${dark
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
                  className={`${SPOT_CLS} group flex-1 flex items-center gap-3.5 sm:gap-4 rounded-3xl bg-[#ECE4D9]/60 hover:bg-[#ECE4D9] border border-transparent hover:border-[#D9CBC2] transition-colors min-w-0 ${dense ? 'p-3 sm:p-3.5' : 'p-4 sm:p-5'
                    }`}
                >
                  <div
                    className={`shrink-0 text-center rounded-2xl bg-[#F5F0E9] group-hover:bg-[#112250] transition-colors ${dense ? 'w-14 py-2' : 'w-16 py-2.5'
                      }`}
                  >
                    <span
                      className={`font-serif block leading-none text-[#112250] group-hover:text-[#F5F0E9] transition-colors ${dense ? 'text-2xl' : 'text-3xl'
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
                    className={`hidden xs:block rounded-2xl overflow-hidden shrink-0 bg-[#D9CBC2] ${dense ? 'w-16 h-16' : 'w-20 h-20'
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
                      className={`font-serif leading-snug line-clamp-1 ${dense ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'}`}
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
              <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5">
                  <Eyebrow light>Get connected</Eyebrow>
                  <RevealText
                    as="h2"
                    className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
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
                    const cls = `${SPOT_CLS} group flex flex-col items-start text-left p-5 sm:p-6 rounded-2xl bg-[#F5F0E9]/[0.08] border border-[#F5F0E9]/15 text-[#F5F0E9] hover:bg-[#E0C58F] hover:text-[#112250] hover:border-[#E0C58F] backdrop-blur-sm transition-colors`;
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
                className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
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
                    className={`${SPOT_CLS} group flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#ECE4D9]/80 border border-[#D9CBC2] hover:bg-[#112250] hover:border-[#112250] hover:text-[#F5F0E9] text-sm font-medium transition-colors`}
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
          <div className="animate-ep-sheet motion-reduce:animate-none relative w-full max-w-2xl bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowVideoModal(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} />
            </button>
            <h3 className="font-serif text-2xl sm:text-3xl pr-10 leading-tight">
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
          <div className="animate-ep-sheet motion-reduce:animate-none relative w-full max-w-md bg-[#F5F0E9] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-5" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setEnrollModalOpen(false)} aria-label="Close" className="absolute top-4 right-4 w-9 h-9 rounded-full hover:bg-[#D9CBC2]/50 flex items-center justify-center transition-colors cursor-pointer">
              <X size={18} />
            </button>
            <div>
              <h3 className="font-serif text-3xl">Enroll with LEnSE</h3>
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
