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
                          onMouseEnter={() => {
                            manualInitiativeUntilRef.current = Date.now() + 4500;
                            setActiveInitiative(idx);
                          }}
                          onFocus={() => {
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