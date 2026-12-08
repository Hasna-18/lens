'use client';
import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  MapPin,
  Users,
  School,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Award,
  HeartHandshake,
  Leaf,
  FlaskConical,
  GraduationCap,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  X
} from 'lucide-react';
import { getFromCache, fetchWithCache, prefetchEndpoint } from '../../lib/clientCache';
import LoadingSpinner from '../../components/LoadingSpinner';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Pure Tailwind reusable visual tokens (matching Home & About palette:
   ink #112250 · sapphire #3C507D · sand #E0C58F · stone #D9CBC2 · cream #F5F0E9 · band #ECE4D9) */
const SHINE_CLS = "relative overflow-hidden after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(110deg,transparent_32%,rgba(245,240,233,.45)_50%,transparent_68%)] after:-translate-x-[130%] after:transition-transform after:duration-[900ms] hover:after:translate-x-[130%] motion-reduce:after:hidden";
const SPOT_CLS = "relative after:content-[''] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[radial-gradient(340px_circle_at_var(--sx,50%)_var(--sy,50%),rgba(224,197,143,.34),transparent_62%)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100";
const GRAIN_CLS = 'bg-[radial-gradient(rgba(245,240,233,.07)_1px,transparent_1px)] [background-size:22px_22px]';
const SCROLL_CLS = '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
const FOCUS_RING_CLS = '[&_a:focus-visible]:outline [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-[#E0C58F] [&_a:focus-visible]:outline-offset-[3px] [&_button:focus-visible]:outline [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-[#E0C58F] [&_button:focus-visible]:outline-offset-[3px] [&_input:focus-visible]:outline [&_input:focus-visible]:outline-2 [&_input:focus-visible]:outline-[#E0C58F] [&_input:focus-visible]:outline-offset-[3px]';

function useInView() {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { setShown(true); return; }
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) { setShown(true); return; }
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setShown(true); io.disconnect(); } },
      { threshold: 0, rootMargin: '0px 0px -5% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

/* Smooth GPU-accelerated scroll progress hairline across the top edge */
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      setProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden="true" className="fixed top-0 left-0 right-0 z-50 h-[3px] pointer-events-none bg-transparent">
      <div
        className="h-full w-full origin-left bg-gradient-to-r from-[#E0C58F] via-[#F5F0E9] to-[#E0C58F] transition-transform duration-100 ease-out motion-reduce:hidden"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

/* Animated cubic ease-out number counter triggered on viewport entry */
function CountUp({ to, suffix = '', duration = 1200 }) {
  const [ref, shown] = useInView();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!shown) return;
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(to * eased));
      if (t < 1) {
        raf = window.requestAnimationFrame(tick);
      }
    };
    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, [shown, to, duration]);

  return (
    <span ref={ref}>
      {value.toLocaleString()}
      {suffix}
    </span>
  );
}

function Reveal({ children, delay = 0, variant = 'up', as: Tag = 'div', className = '' }) {
  const [ref, shown] = useInView();
  const hidden = {
    up: 'translate3d(0,34px,0)',
    left: 'translate3d(-38px,0,0)',
    right: 'translate3d(38px,0,0)',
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
        transition: 'opacity .88s cubic-bezier(.22,1,.36,1), transform .88s cubic-bezier(.22,1,.36,1)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </Tag>
  );
}

function RevealText({ as: Tag = 'h2', parts, className = '', delay = 0 }) {
  const [ref, shown] = useInView();
  let w = 0;
  return (
    <Tag ref={ref} className={className}>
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

function Eyebrow({ children, light = false, pulse = false }) {
  const [ref, shown] = useInView();
  return (
    <div ref={ref} className="flex items-center gap-3 mb-4">
      <span
        className="h-px bg-[#E0C58F] block"
        style={{ width: shown ? 32 : 0, transition: 'width .9s cubic-bezier(.22,1,.36,1)' }}
      />
      {pulse && (
        <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
          <span className="animate-ep-ping motion-reduce:hidden absolute inline-flex h-full w-full rounded-full bg-[#E0C58F] opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E0C58F]" />
        </span>
      )}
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
  const [ref, shown] = useInView();
  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={`block h-px w-full origin-left ${className}`}
      style={{
        transform: shown ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'transform 1.2s cubic-bezier(.65,0,.35,1)',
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

const ITEMS_PER_PAGE = 8;
const tidy = (t) => [...new Set(String(t || '').split(/(?<=[.!?])\s+/))].join(' ');
const nice = (t) => { const x = String(t || '').trim().toLowerCase(); return x.charAt(0).toUpperCase() + x.slice(1); };

const CARD_WATERMARKS = [FlaskConical, GraduationCap, Leaf, Sparkles, Award, BookOpen];
const getCardWatermark = (tag, idx) => {
  const lower = String(tag || '').toLowerCase();
  if (lower.includes('girl') || lower.includes('women')) return Sparkles;
  if (lower.includes('climate') || lower.includes('sustain') || lower.includes('green')) return Leaf;
  if (lower.includes('gift') || lower.includes('siet') || lower.includes('camp')) return GraduationCap;
  if (lower.includes('stem') || lower.includes('lab')) return FlaskConical;
  return CARD_WATERMARKS[idx % CARD_WATERMARKS.length];
};

export default function InitiativesPage() {
  const [initiatives, setInitiatives] = useState(() => {
    const cached = getFromCache('clese_initiatives_cache');
    return Array.isArray(cached) && cached.length > 0 ? cached : [];
  });
  const [loading, setLoading] = useState(false);
  const [activeTag, setActiveTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activePillar, setActivePillar] = useState(0);
  const [scrollMetricIdx, setScrollMetricIdx] = useState(-1);

  const metricsSectionRef = useRef(null);
  const pillarSectionRef = useRef(null);
  const pillarRowRefs = useRef([]);
  const manualPillarUntilRef = useRef(0);

  useIsomorphicLayoutEffect(() => {
    let isMounted = true;

    const cached = getFromCache('clese_initiatives_cache');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      setInitiatives(cached);
      setLoading(false);
    }

    fetchWithCache('/api/initiatives', 'clese_initiatives_cache')
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setInitiatives(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.warn('Initiatives fetch notice:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    prefetchEndpoint('/api/events', 'clese_events_cache');
    prefetchEndpoint('/api/news', 'clese_news_cache');
    prefetchEndpoint('/api/resources', 'clese_resources_cache');

    return () => {
      isMounted = false;
    };
  }, []);

  /* Scroll-driven active highlight for Metrics & Interactive Outreach Model (echoing About page) */
  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const handleScroll = () => {
      const vh = window.innerHeight || 1;
      const metricsEl = metricsSectionRef.current;
      if (metricsEl) {
        const mr = metricsEl.getBoundingClientRect();
        if (mr.top < vh * 0.72 && mr.bottom > vh * 0.22) {
          const prog = Math.min(0.999, Math.max(0, (vh * 0.72 - mr.top) / (mr.height + vh * 0.2)));
          setScrollMetricIdx(Math.min(3, Math.floor(prog * 4)));
        } else {
          setScrollMetricIdx(-1);
        }
      }

      const pillarEl = pillarSectionRef.current;
      if (pillarEl && Date.now() > manualPillarUntilRef.current) {
        const pr = pillarEl.getBoundingClientRect();
        if (pr.top < vh * 0.8 && pr.bottom > vh * 0.25) {
          const targetY = vh * 0.48;
          let bestIdx = 0;
          let bestDist = Infinity;
          pillarRowRefs.current.forEach((row, idx) => {
            if (!row) return;
            const r = row.getBoundingClientRect();
            const d = Math.abs((r.top + r.bottom) / 2 - targetY);
            if (d < bestDist) {
              bestDist = d;
              bestIdx = idx;
            }
          });
          setActivePillar(bestIdx);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const availableTags = useMemo(() => {
    const set = new Set();
    for (const item of initiatives) {
      if (item?.tag) set.add(String(item.tag).trim());
    }
    return ['All', ...Array.from(set)];
  }, [initiatives]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredInitiatives = useMemo(() => {
    return initiatives.filter((item) => {
      if (activeTag !== 'All' && String(item?.tag || '').trim() !== activeTag) return false;
      if (!normalizedQuery) return true;
      return [item.title, item.partner, item.locations, item.lead, item.tag, item.desc]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(normalizedQuery));
    });
  }, [initiatives, activeTag, normalizedQuery]);

  const totalItems = filteredInitiatives.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(1);
    }
  }, [currentPage, totalPages]);

  const paginatedInitiatives = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredInitiatives.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredInitiatives, safePage]);

  const handlePageChange = (page) => {
    if (typeof page !== 'number' || page < 1 || page > totalPages) return;
    setCurrentPage(page);
    if (typeof window !== 'undefined') {
      const el = document.getElementById('initiatives-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (safePage <= 4) return [1, 2, 3, 4, 5, '...', totalPages];
    if (safePage >= totalPages - 3) return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    return [1, '...', safePage - 1, safePage, safePage + 1, '...', totalPages];
  };

  const marqueeThemes = [
    'STEM Education Camps',
    'SIET Gifted Bootcamps',
    'STEM 4 Girls',
    'School & Tribal Outreach',
    'Climate & Energy Literacy',
    '14 Districts of Kerala'
  ];

  const metrics = [
    { label: 'Coverage', num: 14, suffix: '', valText: 'Districts of Kerala', icon: MapPin },
    { label: 'Outreach Impact', num: 2000, suffix: '+', valText: 'Gifted Students Reached', icon: Users },
    { label: 'Teacher Training', num: 500, suffix: '+', valText: 'STEM Educators Trained', icon: School },
    { label: 'Equity Focus', num: 100, suffix: '%', valText: 'Free Rural Toolkits', icon: Award }
  ];

  const outreachPillars = [
    {
      id: 0,
      title: 'Hands-On STEM Labs',
      desc: 'Portable engineering, sensor, and microcontroller toolkits brought directly to government, aided, and rural classrooms so students learn by building.'
    },
    {
      id: 1,
      title: 'STEM 4 Girls & Inclusion',
      desc: 'Dedicated mentorship bootcamps, female scientist role-model dialogues, and confidence-building makerspaces bridging the gender gap in engineering.'
    },
    {
      id: 2,
      title: 'SIET Gifted Learner Tracks',
      desc: 'Residential inquiry camps nurturing high-potential students across Kerala through research mentoring, design thinking, and scientific experimentation.'
    },
    {
      id: 3,
      title: 'Climate & Community Action',
      desc: 'Student-led ecological audits, solar & sustainability projects, and zero-cost outreach kits funded 100% through social reinvestment.'
    }
  ];

  const rangeStart = totalItems === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const rangeEnd = Math.min(safePage * ITEMS_PER_PAGE, totalItems);

  return (
    <div className={`min-h-screen font-sans bg-[#F5F0E9] text-[#112250] overflow-x-clip selection:bg-[#E0C58F]/60 ${FOCUS_RING_CLS}`}>
      <ScrollProgressBar />

      {/* ===================== 1. HERO (Light Editorial Theme + Dotted Orbit + Stamp + Marquee) ===================== */}
      <section className="relative bg-[#F5F0E9] text-[#112250] overflow-hidden border-b border-[#D9CBC2]">
        <div
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(60,80,125,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,80,125,0.05) 1px, transparent 1px)',
            backgroundSize: '56px 56px'
          }}
        />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-48 right-[-10%] w-[640px] h-[640px] rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />
        <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-8s] absolute bottom-0 -left-32 w-[420px] h-[420px] rounded-full bg-[#3C507D]/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-24 sm:pt-32 lg:pt-32 pb-14 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">

            {/* Left: editorial copy */}
            <div className="lg:col-span-6">
              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.05s] mb-4 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#3C507D]">
                <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
                <span className="text-[#D9CBC2]">/</span>
                <span className="text-[#112250] font-semibold">Initiatives</span>
              </div>

              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.1s]">
                <Eyebrow pulse>State-Wide Social Impact &amp; Camps</Eyebrow>
              </div>

              <h1 className="font-serif text-[clamp(2.7rem,5vw,4.9rem)] leading-[1.01] tracking-[-0.025em] font-medium text-[#112250]">
                <span className="block overflow-hidden pb-[0.08em]">
                  <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.2s] block lg:whitespace-nowrap">
                    Community &amp;
                  </span>
                </span>
                <span className="relative inline-block">
                  <span className="block overflow-hidden pb-[0.16em] pr-3">
                    <span className="animate-ep-line motion-reduce:animate-none [animation-delay:.38s] block italic font-normal text-[#3C507D] lg:whitespace-nowrap">
                      State Initiatives.
                    </span>
                  </span>
                  <svg
                    className="absolute left-0 -bottom-1 w-full h-3 sm:h-3.5 pointer-events-none"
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

              <p className="animate-ep-rise motion-reduce:animate-none [animation-delay:.55s] mt-6 text-base sm:text-lg leading-relaxed text-[#3C507D] max-w-xl">
                LEnSE operates on an inclusive, socially responsible model through state-wide STEM camps, girls&apos; empowerment, SIET gifted bootcamps, and global partnerships across Kerala.
              </p>

              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.7s] mt-7 sm:mt-8 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-3.5">
                <a
                  href="#initiatives-section"
                  className={`${SHINE_CLS} group inline-flex items-center justify-center gap-3 pl-6 sm:pl-7 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,34,80,0.22)] shadow-[0_14px_34px_rgba(17,34,80,0.16)]`}
                >
                  <span>Explore Initiatives</span>
                  <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5 group-hover:scale-105">
                    <ArrowRight size={16} className="rotate-90" />
                  </span>
                </a>
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#D9CBC2] bg-[#FDFBF7]/85 hover:border-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] hover:-translate-y-0.5 text-[#112250] text-sm font-medium transition-all duration-300"
                >
                  <span>Request Camp</span>
                  <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              {/* Balanced Hero Highlights Strip with CountUp */}
              <div className="animate-ep-rise motion-reduce:animate-none [animation-delay:.85s] mt-8 sm:mt-9 pt-6 border-t border-[#D9CBC2] grid grid-cols-3 gap-2.5 sm:gap-6 max-w-lg">
                {[
                  { num: 14, suffix: '', label: 'Districts Covered', icon: MapPin },
                  { num: 500, suffix: '+', label: 'School & Tribal Labs', icon: School },
                  { num: 100, suffix: '%', label: 'Social Reinvestment', icon: HeartHandshake }
                ].map((stat, idx) => {
                  const StatIcon = stat.icon;
                  return (
                    <div
                      key={idx}
                      className={`group flex flex-col sm:flex-row items-start gap-1.5 sm:gap-2.5 ${idx > 0 ? 'border-l border-[#D9CBC2] pl-2.5 sm:pl-5' : ''}`}
                    >
                      <StatIcon
                        strokeWidth={1.6}
                        className="h-4 w-4 shrink-0 text-[#3C507D] sm:mt-1.5 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:text-[#112250]"
                      />
                      <div>
                        <p className="font-serif text-xl sm:text-3xl leading-none text-[#112250] transition-transform duration-300 group-hover:-translate-y-0.5">
                          <CountUp to={stat.num} suffix={stat.suffix} duration={1100 + idx * 150} />
                        </p>
                        <p className="mt-1 sm:mt-1.5 text-[10.5px] sm:text-xs leading-snug text-[#3C507D]">
                          {stat.label}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Big circular hero photograph + dual rotating orbits + gold halo + rotating stamp badge */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="group/hero relative w-[270px] xs:w-[310px] sm:w-[400px] lg:w-[460px] xl:w-[500px] aspect-square flex items-center justify-center">
                {/* Warm radial ambient glow behind circle */}
                <div className="absolute -inset-6 rounded-full bg-[#E0C58F]/25 blur-2xl pointer-events-none transition-opacity duration-500 group-hover/hero:opacity-90" />

                {/* Outer rotating dotted gold orbital ring */}
                <div className="absolute -inset-5 sm:-inset-9 pointer-events-none opacity-90 transition-transform duration-700 group-hover/hero:scale-[1.03]">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-spin [animation-duration:80s] motion-reduce:animate-none" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="48.5" stroke="#E0C58F" strokeOpacity=".85" strokeWidth=".45" strokeDasharray=".45 1.75" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Inner counter-rotating subtle accent ring */}
                <div className="hidden sm:block absolute -inset-3 pointer-events-none opacity-65">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-spin [animation-duration:55s] [animation-direction:reverse] motion-reduce:animate-none" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="49" stroke="#3C507D" strokeOpacity=".35" strokeWidth=".3" strokeDasharray="8 4 2 4" strokeLinecap="round" />
                  </svg>
                </div>

                {/* Soft Sapphire outer glow backdrop + offset Quicksand gold halo ring */}
                <div className="absolute inset-1 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-full bg-[#3C507D]/18 pointer-events-none transition-transform duration-500 group-hover/hero:translate-x-2 group-hover/hero:translate-y-2" />
                <div className="absolute -inset-2 -translate-x-1.5 -translate-y-1.5 rounded-full border-2 border-[#E0C58F] pointer-events-none transition-all duration-500 group-hover/hero:scale-[1.03]" />

                {/* Big Round Hero Image */}
                <div className={`${SHINE_CLS} animate-ep-arch motion-reduce:animate-none relative w-full h-full overflow-hidden rounded-full bg-[#ECE4D9] border-4 border-[#FDFBF7] ring-2 ring-[#E0C58F]/60 shadow-[0_28px_68px_rgba(17,34,80,0.2)] transition-shadow duration-500 group-hover/hero:shadow-[0_36px_84px_rgba(17,34,80,0.28)]`}>
                  <img
                    src="https://images.pexels.com/photos/40746552/pexels-photo-40746552.jpeg"
                    alt="State and Community STEM Initiatives"
                    fetchPriority="high"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = '/events/training_showcase.jpg';
                    }}
                    className="w-full h-full object-cover object-center brightness-[1.04] saturate-[1.06] transition-transform duration-700 ease-out group-hover/hero:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/30 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Rotating circular stamp badge */}
                <a
                  href="#initiatives-section"
                  aria-label="Explore Key Outreach Initiatives"
                  className="animate-ep-pop motion-reduce:animate-none [animation-delay:.7s] absolute -left-2 sm:-left-4 bottom-1 sm:bottom-5 z-20 w-22 h-22 sm:w-32 sm:h-32 rounded-full bg-[#E0C58F] text-[#112250] shadow-[0_18px_36px_rgba(17,34,80,0.22)] ring-4 ring-[#F5F0E9] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:scale-110 hover:-translate-y-1 transition-all duration-300 group/stamp"
                >
                  <svg viewBox="0 0 120 120" className="animate-spin [animation-duration:50s] motion-reduce:animate-none absolute inset-0 w-full h-full fill-current" aria-hidden="true">
                    <defs>
                      <path id="ini-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
                    </defs>
                    <text fontSize="9.4" fontWeight="600" textLength="280" lengthAdjust="spacing">
                      <textPath href="#ini-circ">Community Impact • State-Wide STEM Outreach •</textPath>
                    </text>
                  </svg>
                  <ArrowRight size={18} className="sm:w-5 sm:h-5 rotate-90 transition-transform duration-300 group-hover/stamp:translate-y-0.5" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Gold Sand Architectural Marquee Ribbon */}
        <div className="relative overflow-hidden bg-[#E0C58F] text-[#112250] border-t border-[#112250]/10 py-3">
          <div className="animate-ep-marq motion-reduce:animate-none flex w-max items-center gap-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em]">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0">
                {marqueeThemes.map((theme) => (
                  <React.Fragment key={`${dup}-${theme}`}>
                    <span>{theme}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#112250]/50" />
                  </React.Fragment>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== 3. KEY OUTREACH INITIATIVES (Paginated + Organic Frames + Watermarks) ===================== */}
      <section id="initiatives-section" className="relative py-20 sm:py-28 bg-[#ECE4D9]/45 scroll-mt-16">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
            <div className="max-w-2xl">
              <Eyebrow>State &amp; National Impact</Eyebrow>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                parts={[
                  { t: 'Key Outreach ' },
                  { t: 'Initiatives.', c: 'italic font-normal text-[#3C507D]' }
                ]}
              />
            </div>

            <Reveal delay={180}>
              <Link
                href="/contact"
                className={`${SHINE_CLS} group self-start md:self-auto inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-[0_14px_30px_rgba(17,34,80,0.16)]`}
              >
                <span>Request School Partnership</span>
                <span className="w-9 h-9 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight size={15} />
                </span>
              </Link>
            </Reveal>
          </div>

          {/* Search, Category Filter & Showing Counter inside Warm Editorial Bar */}
          {initiatives.length > 0 && (
            <Reveal delay={120}>
              <div className="mb-10 p-4 sm:p-5 rounded-[1.75rem] bg-[#ECE4D9]/75 border border-[#D9CBC2] shadow-[0_12px_32px_rgba(17,34,80,0.04)] space-y-4">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="relative flex-1 max-w-md">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      placeholder="Search initiatives by title, partner or district..."
                      className="w-full pl-11 pr-10 py-3 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-sm text-[#112250] placeholder-[#3C507D]/60 focus:outline-none focus:border-[#112250] transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => {
                          setSearchQuery('');
                          setCurrentPage(1);
                        }}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#ECE4D9] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  {totalItems > 0 && (
                    <p className="text-xs sm:text-sm font-medium text-[#3C507D] px-1">
                      Showing <span className="font-semibold text-[#112250]">{rangeStart}–{rangeEnd}</span> of{' '}
                      <span className="font-semibold text-[#112250]">{totalItems}</span> initiatives
                      {totalPages > 1 && <span> · Page {safePage} of {totalPages}</span>}
                    </p>
                  )}
                </div>

                {availableTags.length > 2 && (
                  <div className={`flex items-center gap-2.5 overflow-x-auto pb-1 ${SCROLL_CLS}`}>
                    {availableTags.map((tag) => {
                      const active = activeTag === tag;
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            setActiveTag(tag);
                            setCurrentPage(1);
                          }}
                          className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-300 cursor-pointer ${active
                            ? `${SHINE_CLS} bg-[#112250] border-[#112250] text-[#E0C58F] shadow-[0_8px_20px_rgba(17,34,80,0.18)]`
                            : 'bg-[#F5F0E9] border-[#D9CBC2] text-[#3C507D] hover:border-[#112250] hover:text-[#112250] hover:-translate-y-0.5'
                            }`}
                        >
                          {nice(tag)}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </Reveal>
          )}

          <div className="space-y-6 sm:space-y-8">
            {loading && initiatives.length === 0 ? (
              <div className="bg-[#ECE4D9]/60 rounded-[2rem] border border-[#D9CBC2] p-12 text-center">
                <LoadingSpinner message="Loading outreach initiatives..." />
              </div>
            ) : paginatedInitiatives.length === 0 ? (
              <div className="bg-[#ECE4D9]/50 border border-dashed border-[#3C507D]/40 p-12 text-center rounded-[2rem] space-y-4">
                <Sparkles size={28} className="mx-auto text-[#3C507D]" />
                <p className="font-serif text-3xl text-[#112250]">No matching initiatives found</p>
                <p className="text-sm text-[#3C507D]">Try adjusting your search or filter to explore all LEnSE outreach programs.</p>
                {(activeTag !== 'All' || searchQuery) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTag('All');
                      setSearchQuery('');
                      setCurrentPage(1);
                    }}
                    className={`${SHINE_CLS} inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#112250] text-[#E0C58F] text-xs font-semibold uppercase tracking-wider cursor-pointer`}
                  >
                    Show All Initiatives
                  </button>
                )}
              </div>
            ) : (
              <div key={`${activeTag}-${safePage}-${normalizedQuery}`} className="animate-ep-pop motion-reduce:animate-none space-y-8 sm:space-y-10">
                {paginatedInitiatives.map((item, idx) => {
                  const globalIdx = (safePage - 1) * ITEMS_PER_PAGE + idx;
                  const WatermarkIcon = getCardWatermark(item.tag, globalIdx);
                  return (
                    <Reveal key={item.id || item.slug || globalIdx} delay={Math.min(idx * 90, 270)} variant="up">
                      <div
                        onMouseMove={spot}
                        className={`${SPOT_CLS} group relative overflow-hidden bg-[#FDFBF7] hover:bg-[#112250] rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#D9CBC2] hover:border-[#E0C58F]/70 p-4 sm:p-8 lg:p-10 shadow-[0_12px_36px_rgba(17,34,80,0.05)] hover:shadow-[0_28px_60px_rgba(17,34,80,0.22)] hover:-translate-y-1.5 transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-stretch`}
                      >
                        {/* Subtle Home-inspired corner watermark */}
                        <WatermarkIcon
                          size={190}
                          strokeWidth={0.5}
                          aria-hidden="true"
                          className={`hidden sm:block absolute -bottom-10 ${globalIdx % 2 ? '-left-8' : '-right-8'} text-[#E0C58F]/30 group-hover:text-[#E0C58F]/15 group-hover:scale-110 group-hover:rotate-6 transition-all duration-700 pointer-events-none`}
                        />

                        <div className={`lg:col-span-5 relative lg:self-stretch ${globalIdx % 2 ? 'lg:order-2' : ''}`}>
                          <div className="relative h-56 sm:h-72 lg:h-full lg:min-h-[320px]">
                            <div className="hidden sm:block absolute inset-0 translate-x-2 translate-y-2 rounded-[1.5rem] border border-[#E0C58F]/60 pointer-events-none transition-transform duration-500 group-hover:translate-x-2.5 group-hover:translate-y-2.5" />
                            <div className={`${SHINE_CLS} relative h-full w-full overflow-hidden rounded-[1.35rem] sm:rounded-[1.5rem] bg-[#D9CBC2] border border-[#D9CBC2]/80 group-hover:border-[#E0C58F] shadow-[0_18px_40px_rgba(17,34,80,0.12)] transition-all duration-500`}>
                              <img
                                src={item.img || '/events/workshop.jpg'}
                                alt={item.title}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover group-hover:scale-[1.07] transition-transform duration-700 ease-out absolute inset-0 block"
                                onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/65 via-transparent to-transparent group-hover:from-[#112250]/50 transition-colors duration-500 pointer-events-none" />
                              <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-[#112250]/90 backdrop-blur-md text-[#E0C58F] text-xs font-medium border border-[#E0C58F]/50 shadow-sm transition-transform duration-300 group-hover:scale-105">
                                <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                                  <span className="animate-ep-ping motion-reduce:hidden absolute inline-flex h-full w-full rounded-full bg-[#E0C58F] opacity-75" />
                                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#E0C58F]" />
                                </span>
                                <span>{nice(item.tag || 'Outreach')}</span>
                              </div>
                            </div>
                            <span className="font-serif absolute -bottom-2.5 -right-1 sm:-bottom-3 sm:-right-3 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#112250] group-hover:bg-[#E0C58F] text-[#E0C58F] group-hover:text-[#112250] border-4 border-[#F5F0E9] ring-2 ring-[#E0C58F]/40 flex items-center justify-center text-lg sm:text-xl italic shadow-lg pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:-rotate-6">
                              {String(globalIdx + 1).padStart(2, '0')}
                            </span>
                          </div>
                        </div>

                        <div className="relative lg:col-span-7 flex flex-col justify-center space-y-3.5 sm:space-y-4">
                          <div className="space-y-1.5">
                            {item.partner && (
                              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#3C507D] group-hover:text-[#E0C58F] transition-colors duration-300">
                                <span className="h-px w-5 bg-[#E0C58F] transition-[width] duration-500 group-hover:w-10" />
                                <span>Partner: {item.partner}</span>
                              </div>
                            )}
                            <h3 className="font-serif text-2xl sm:text-4xl font-medium text-[#112250] tracking-tight leading-[1.1] group-hover:text-[#F5F0E9] group-hover:translate-x-1 transition-all duration-300">
                              {item.title}
                            </h3>
                          </div>

                          <p className="line-clamp-4 max-w-xl text-[#3C507D] group-hover:text-[#F5F0E9]/80 text-sm sm:text-base leading-[1.7] sm:leading-[1.75] transition-colors duration-300">{tidy(item.desc)}</p>

                          {item.outcomes && (
                            <div className="p-3 sm:p-4 rounded-2xl bg-[#F5F0E9] group-hover:bg-[#F5F0E9]/10 border border-[#D9CBC2] group-hover:border-[#E0C58F]/40 group-hover:shadow-md text-xs sm:text-sm text-[#112250] group-hover:text-[#F5F0E9] flex items-start gap-2.5 transition-all duration-300 shadow-sm">
                              <CheckCircle2 size={17} className="text-[#112250] shrink-0 mt-0.5 transition-all duration-300 group-hover:scale-110 group-hover:text-[#E0C58F]" />
                              <span>{item.outcomes}</span>
                            </div>
                          )}

                          {item.stats && item.stats.length > 0 && (
                            <div className="grid grid-cols-3 gap-2.5 sm:gap-6 pt-2">
                              {item.stats.map((s, i) => (
                                <div key={i} className="border-t-2 border-[#E0C58F] pt-2.5 sm:pt-3 transition-transform duration-300 group-hover:-translate-y-1">
                                  <span className="font-serif block text-lg sm:text-2xl font-medium leading-none text-[#112250] group-hover:text-[#E0C58F] transition-colors duration-300">{s.val}</span>
                                  <span className="block text-[11px] sm:text-xs text-[#3C507D] group-hover:text-[#F5F0E9]/75 mt-1 sm:mt-1.5 leading-snug transition-colors duration-300">{s.label}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="pt-2 space-y-3">
                            <DrawLine className="bg-[#D9CBC2] group-hover:bg-[#F5F0E9]/20 transition-colors duration-300" />
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                              <span className="text-xs sm:text-sm text-[#3C507D] group-hover:text-[#F5F0E9]/80 flex items-center gap-1.5 font-medium transition-colors duration-300">
                                <MapPin size={14} className="text-[#112250] group-hover:text-[#E0C58F] shrink-0 transition-all duration-300 group-hover:scale-110" />
                                {item.locations || 'Across Kerala'}
                              </span>

                              <Link
                                href="/contact"
                                className={`${SHINE_CLS} inline-flex items-center justify-center gap-2 w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-full bg-[#ECE4D9] group-hover:bg-[#E0C58F] border border-[#D9CBC2] group-hover:border-[#E0C58F] text-xs sm:text-sm font-semibold text-[#112250] hover:-translate-y-0.5 transition-all duration-300 group/link`}
                              >
                                <span>Request Camp at Your School</span>
                                <ArrowUpRight size={15} className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            )}
          </div>

          {/* Pagination Controls (Circular Royal Blue / Quicksand editorial controls) */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-2 pt-12" aria-label="Initiatives pagination">
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:border-[#112250] hover:-translate-y-0.5 transition-all disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
              </button>

              {getPageNumbers().map((page, idx) => {
                if (page === '...') {
                  return <span key={`e-${idx}`} className="w-6 text-center text-sm text-[#3C507D]/70 select-none">…</span>;
                }
                const isCurrent = safePage === page;
                return (
                  <button
                    key={page}
                    type="button"
                    onClick={() => handlePageChange(page)}
                    className={`w-10 h-10 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${isCurrent
                      ? 'bg-[#112250] text-[#E0C58F] scale-110 shadow-[0_8px_20px_rgba(17,34,80,0.25)]'
                      : 'border border-[#D9CBC2] text-[#3C507D] hover:text-[#112250] hover:border-[#112250] hover:-translate-y-0.5'
                      }`}
                    aria-label={`Page ${page}`}
                    aria-current={isCurrent ? 'page' : undefined}
                  >
                    {page}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                className="w-10 h-10 rounded-full border border-[#D9CBC2] text-[#112250] flex items-center justify-center hover:bg-[#112250] hover:text-[#E0C58F] hover:border-[#112250] hover:-translate-y-0.5 transition-all disabled:opacity-35 disabled:pointer-events-none cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight size={16} />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* ===================== 4. INTERACTIVE OUTREACH MODEL (About Dark Band + Egg Dotted Orbit Showcase) ===================== */}
      <section ref={pillarSectionRef} className="relative bg-[#112250] text-[#F5F0E9] py-20 sm:py-28 overflow-hidden">
        <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
        <div className="animate-ep-drift motion-reduce:animate-none absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full bg-[#3C507D]/40 blur-3xl pointer-events-none" />
        <div className="animate-ep-drift motion-reduce:animate-none [animation-delay:-7s] absolute -bottom-32 -left-24 w-[420px] h-[420px] rounded-full bg-[#E0C58F]/10 blur-3xl pointer-events-none" />

        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">

            <div className="lg:col-span-6">
              <Eyebrow light>How We Reach Schools</Eyebrow>
              <RevealText
                as="h2"
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-none tracking-tight"
                parts={[
                  { t: 'Our Outreach ' },
                  { t: 'Pillars.', c: 'italic font-normal text-[#E0C58F]' }
                ]}
              />
              <Reveal delay={200}>
                <p className="mt-5 text-[#D9CBC2] text-base leading-relaxed max-w-md">
                  Every camp, kit, and mentor dialogue is structured around four socially responsible pillars across Kerala.
                </p>
              </Reveal>

              <ul className="mt-9 border-t border-[#F5F0E9]/15">
                {outreachPillars.map((pillar, idx) => {
                  const isActive = activePillar === idx;
                  return (
                    <Reveal as="li" key={pillar.id} delay={idx * 80} variant="left">
                      <div
                        ref={(el) => {
                          pillarRowRefs.current[idx] = el;
                        }}
                        className="relative border-b border-[#F5F0E9]/15"
                      >
                        <span
                          aria-hidden="true"
                          className={`absolute left-0 bottom-[-1px] h-px bg-[#E0C58F] transition-[width] duration-700 ease-out ${isActive ? 'w-full' : 'w-0'
                            }`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            manualPillarUntilRef.current = Date.now() + 4500;
                            setActivePillar(idx);
                          }}
                          aria-expanded={isActive}
                          className={`w-full text-left py-5 px-2 -mx-2 rounded-xl flex items-start gap-4 group cursor-pointer transition-colors duration-300 ${isActive ? 'bg-[#F5F0E9]/[0.06]' : 'hover:bg-[#F5F0E9]/[0.04]'
                            }`}
                        >
                          <span
                            className={`font-serif text-xl w-8 shrink-0 pt-0.5 transition-colors ${isActive ? 'text-[#E0C58F]' : 'text-[#F5F0E9]/40 group-hover:text-[#E0C58F]'
                              }`}
                          >
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="flex-1 min-w-0">
                            <span
                              className={`font-serif block text-2xl sm:text-[1.7rem] leading-tight font-medium transition-all duration-300 ${isActive
                                ? 'text-[#F5F0E9] translate-x-1'
                                : 'text-[#F5F0E9]/70 group-hover:text-[#F5F0E9] group-hover:translate-x-1'
                                }`}
                            >
                              {pillar.title}
                            </span>
                            <span
                              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                                }`}
                              aria-hidden={!isActive}
                            >
                              <span className="overflow-hidden block">
                                <span className="block pt-2.5 text-sm text-[#D9CBC2] leading-relaxed max-w-md">
                                  {pillar.desc}
                                </span>
                              </span>
                            </span>
                          </span>
                          <span
                            className={`mt-1 w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isActive
                              ? 'bg-[#E0C58F] text-[#112250]'
                              : 'border border-[#F5F0E9]/25 text-[#F5F0E9]/60 group-hover:border-[#E0C58F] group-hover:text-[#E0C58F]'
                              }`}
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

            {/* Normal rounded rectangular showcase photo */}
            <Reveal variant="fade" className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="group/showcase relative w-full max-w-[380px] sm:max-w-[460px] lg:max-w-[490px]">
                <div className="absolute -top-8 -right-8 w-36 h-36 pointer-events-none opacity-60 hidden sm:block">
                  <svg viewBox="0 0 100 100" className="w-full h-full animate-spin [animation-duration:65s] motion-reduce:animate-none" fill="none" aria-hidden="true">
                    <circle cx="50" cy="50" r="46" stroke="#E0C58F" strokeOpacity=".5" strokeWidth=".6" strokeDasharray="2 4" />
                  </svg>
                </div>
                <div className="absolute inset-0 translate-x-2.5 translate-y-2.5 sm:translate-x-3.5 sm:translate-y-3.5 rounded-[1.75rem] sm:rounded-[2rem] border border-[#E0C58F]/40 bg-[#3C507D]/35 pointer-events-none transition-transform duration-500 group-hover/showcase:translate-x-2 group-hover/showcase:translate-y-2" />

                <div className={`${SHINE_CLS} relative aspect-[4/3.4] sm:aspect-[4/3.8] rounded-[1.75rem] sm:rounded-[2rem] overflow-hidden bg-[#3C507D]/40 border border-[#E0C58F]/40 group-hover/showcase:border-[#E0C58F] shadow-[0_30px_60px_rgba(0,0,0,0.3)] transition-all duration-500 group-hover/showcase:-translate-y-1`}>
                  <img
                    src="/events/training_showcase.jpg"
                    alt="Educators and students in hands-on STEM outreach sessions at LEnSE"
                    onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover/showcase:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250]/85 via-[#112250]/20 to-transparent pointer-events-none" />
                  <div key={activePillar} className="animate-ep-pop motion-reduce:animate-none absolute bottom-5 inset-x-5 sm:bottom-8 sm:inset-x-8 text-center text-[#F5F0E9]">
                    <span className="font-serif block text-5xl sm:text-7xl font-medium leading-none text-[#E0C58F]">
                      {String(activePillar + 1).padStart(2, '0')}
                    </span>
                    <p className="font-serif mt-2 text-lg sm:text-2xl leading-tight">
                      {outreachPillars[activePillar].title}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ===================== 5. BOTTOM PARTNERSHIP CTA (Matching Home & About Dark Rounded Card) ===================== */}
      <section className="py-12 sm:py-24 bg-[#ECE4D9]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12">
          <Reveal variant="scale">
            <div className="group/cta relative rounded-[1.75rem] sm:rounded-[3rem] bg-[#112250] text-[#F5F0E9] border border-[#E0C58F]/20 hover:border-[#E0C58F]/55 overflow-hidden p-6 sm:p-14 lg:p-16 shadow-[0_28px_60px_rgba(17,34,80,0.2)] transition-colors duration-500">
              <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 pointer-events-none overflow-hidden">
                <img
                  src="/events/training_showcase.jpg"
                  alt=""
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                  className="w-full h-full object-cover object-left transition-transform duration-1000 group-hover/cta:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#112250] via-[#112250]/65 to-transparent" />
              </div>
              <div className={`${GRAIN_CLS} absolute inset-0 pointer-events-none`} />
              <div className="animate-ep-drift motion-reduce:animate-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#E0C58F]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
                <div className="lg:col-span-8">
                  <Eyebrow light pulse>School Collaboration</Eyebrow>
                  <RevealText
                    as="h2"
                    className="font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.03] font-medium tracking-tight"
                    parts={[
                      { t: 'Partner with LEnSE for ' },
                      { t: 'School STEM Camps.', c: 'italic font-normal text-[#E0C58F]' }
                    ]}
                  />
                  <Reveal delay={220}>
                    <p className="mt-4 sm:mt-5 text-[#D9CBC2] text-sm sm:text-base leading-relaxed max-w-xl">
                      Are you an educator, district administrator, or school principal? Invite LEnSE to conduct hands-on STEM workshops and activity bootcamps for your students.
                    </p>
                  </Reveal>
                  <Reveal delay={340}>
                    <div className="mt-7 sm:mt-8 flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 sm:gap-3.5">
                      <Link
                        href="/contact"
                        className={`${SHINE_CLS} group inline-flex items-center justify-center gap-3 pl-6 sm:pl-7 pr-2.5 py-2.5 rounded-full bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 shadow-[0_14px_30px_rgba(224,197,143,0.18)]`}
                      >
                        <span>Request Camp Partnership</span>
                        <span className="w-9 h-9 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                          <ArrowRight size={15} />
                        </span>
                      </Link>
                      <Link
                        href="/about"
                        className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-[#F5F0E9]/30 hover:border-[#E0C58F] hover:text-[#E0C58F] text-[#F5F0E9] text-sm font-medium transition-colors"
                      >
                        <span>About the Centre</span>
                        <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </Reveal>
                </div>

                <div className="lg:col-span-4 flex justify-center lg:justify-end">
                  <div className="relative flex items-center justify-center">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-36 h-36 sm:w-48 sm:h-48 animate-spin [animation-duration:45s] motion-reduce:animate-none pointer-events-none"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="50" cy="50" r="47" stroke="#E0C58F" strokeOpacity=".45" strokeWidth=".6" strokeDasharray=".4 2.2" strokeLinecap="round" />
                    </svg>
                    <div className="group absolute w-24 h-24 sm:w-32 sm:h-32 rounded-[1.5rem] sm:rounded-[2rem] bg-[#F5F0E9]/10 backdrop-blur-md border border-[#E0C58F]/40 shadow-2xl flex items-center justify-center text-[#E0C58F] transition-transform duration-500 hover:scale-105 hover:-rotate-3">
                      <HeartHandshake size={44} strokeWidth={1.5} className="sm:w-[52px] sm:h-[52px] transition-transform duration-500 group-hover:scale-110" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
