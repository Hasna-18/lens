'use client';

import React, { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { LayoutGroup, AnimatePresence, motion } from 'framer-motion';
import {
  Calendar, FileText, LayoutDashboard, LogOut, BookOpen, Mail, User, Settings,
  SunMoon, ChevronDown, MapPin, Facebook, Linkedin, Youtube,
  Instagram, Network
} from 'lucide-react';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

/* Global look: glass surfaces, fonts, focus ring, page entrance, reduced motion */
const GLOBAL_CSS = `
.lense-admin { font-family: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif; }

/* ================= ULTRA GLASSMORPHISM SYSTEM ================= */
.glass {
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.85) 0%, rgba(245, 240, 233, 0.58) 45%, rgba(217, 203, 194, 0.48) 100%);
  border: 1px solid rgba(217, 203, 194, 0.88);
  box-shadow: 
    0 20px 48px -10px rgba(17, 34, 80, 0.14),
    0 6px 18px -4px rgba(17, 34, 80, 0.06),
    inset 0 1.5px 1px 0 rgba(245, 240, 233, 0.98),
    inset 0 -1.5px 2px 0 rgba(60, 80, 125, 0.08),
    inset 0 0 25px 0 rgba(245, 240, 233, 0.35);
  -webkit-backdrop-filter: blur(28px) saturate(190%);
  backdrop-filter: blur(28px) saturate(190%);
}

.glass-panel {
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.88) 0%, rgba(245, 240, 233, 0.62) 45%, rgba(217, 203, 194, 0.52) 100%);
  border: 1.5px solid rgba(217, 203, 194, 0.92);
  box-shadow: 
    0 28px 70px -15px rgba(17, 34, 80, 0.18),
    0 10px 28px -6px rgba(17, 34, 80, 0.06),
    inset 0 2px 1.5px 0 rgba(245, 240, 233, 1),
    inset 0 -2px 3px 0 rgba(60, 80, 125, 0.12),
    inset 0 0 35px 0 rgba(245, 240, 233, 0.45);
  -webkit-backdrop-filter: blur(32px) saturate(200%);
  backdrop-filter: blur(32px) saturate(200%);
}

.glass-ultra {
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.85) 0%, rgba(245, 240, 233, 0.55) 40%, rgba(217, 203, 194, 0.46) 100%);
  border: 1px solid rgba(217, 203, 194, 0.88);
  box-shadow: 
    0 22px 50px -10px rgba(17, 34, 80, 0.14),
    0 8px 24px -5px rgba(17, 34, 80, 0.05),
    inset 0 1.5px 1.2px 0 rgba(245, 240, 233, 1),
    inset 0 -1.5px 2px 0 rgba(60, 80, 125, 0.10),
    inset 0 0 28px 0 rgba(245, 240, 233, 0.38);
  -webkit-backdrop-filter: blur(28px) saturate(195%);
  backdrop-filter: blur(28px) saturate(195%);
  position: relative;
}

.glass-ultra-hover {
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.glass-ultra-hover:hover {
  transform: translateY(-5px) scale(1.008);
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.94) 0%, rgba(245, 240, 233, 0.72) 45%, rgba(224, 197, 143, 0.28) 100%);
  -webkit-backdrop-filter: blur(34px) saturate(215%);
  backdrop-filter: blur(34px) saturate(215%);
  border-color: rgba(60, 80, 125, 0.4);
  box-shadow: 
    0 32px 70px -10px rgba(17, 34, 80, 0.22),
    0 14px 30px -4px rgba(17, 34, 80, 0.08),
    inset 0 2px 1.5px 0 rgba(245, 240, 233, 1),
    inset 0 -2px 3px 0 rgba(60, 80, 125, 0.18),
    inset 0 0 40px 0 rgba(245, 240, 233, 0.55);
}

.glass-lift {
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s cubic-bezier(0.16, 1, 0.3, 1), background 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}
.glass-lift:hover {
  transform: translateY(-5px) scale(1.008);
  border-color: rgba(60, 80, 125, 0.4);
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.92) 0%, rgba(245, 240, 233, 0.68) 45%, rgba(217, 203, 194, 0.58) 100%);
  box-shadow: 
    0 30px 65px -10px rgba(17, 34, 80, 0.22),
    inset 0 2px 1.5px 0 rgba(245, 240, 233, 1),
    inset 0 -2px 3px 0 rgba(60, 80, 125, 0.18),
    inset 0 0 35px 0 rgba(245, 240, 233, 0.5);
}

/* Glass specular top sheen on cards */
.glass-shine {
  position: relative;
  overflow: hidden;
}
.glass-shine::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 48%;
  background: linear-gradient(180deg, rgba(245, 240, 233, 0.55) 0%, rgba(245, 240, 233, 0.08) 65%, rgba(245, 240, 233, 0) 100%);
  border-top-left-radius: inherit;
  border-top-right-radius: inherit;
  pointer-events: none;
  z-index: 1;
}

/* Glass diagonal sheen line */
.glass-sheen {
  position: relative;
  overflow: hidden;
}
.glass-sheen::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(
    123deg,
    transparent 42%,
    rgba(245, 240, 233, 0.28) 48%,
    rgba(245, 240, 233, 0.55) 50%,
    rgba(245, 240, 233, 0.28) 52%,
    transparent 58%
  );
  transform: rotate(25deg) translateY(-100%);
  transition: transform 0.85s cubic-bezier(0.16, 1, 0.3, 1);
  pointer-events: none;
  z-index: 2;
  opacity: 0.65;
}
.glass-sheen:hover::after {
  transform: rotate(25deg) translateY(100%);
}

.glass-pill {
  background: linear-gradient(135deg, rgba(245, 240, 233, 0.88) 0%, rgba(217, 203, 194, 0.48) 100%);
  border: 1px solid rgba(217, 203, 194, 0.95);
  box-shadow: 0 4px 14px rgba(17, 34, 80, 0.10), inset 0 1px 0 #F5F0E9;
  -webkit-backdrop-filter: blur(16px);
  backdrop-filter: blur(16px);
}

.btn-royal {
  background: linear-gradient(180deg, #3C507D 0%, #112250 100%);
  box-shadow: 0 10px 24px rgba(17, 34, 80, 0.28), inset 0 1px 0 rgba(245, 240, 233, 0.3);
}
.btn-royal:hover {
  background: linear-gradient(180deg, #112250 0%, #3C507D 100%);
}

.lense-admin :focus-visible { outline: 2px solid #3C507D; outline-offset: 2px; border-radius: 12px; }

@keyframes lense-rise { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.admin-page-transition { animation: lense-rise .45s ease both; }
@keyframes lense-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
.lense-float { animation: lense-float 7s ease-in-out infinite; }

.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { scrollbar-width: none; }

@media (prefers-reduced-motion: reduce) {
  .admin-page-transition, .lense-float { animation: none; }
  .glass-lift { transition: none; }
}
`;

function BrandMark({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <path d="M20 3 C21.5 13 27 18.5 37 20 C27 21.5 21.5 27 20 37 C18.5 27 13 21.5 3 20 C13 18.5 18.5 13 20 3 Z"
        fill="url(#brandGrad)" />
      <defs>
        <linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0" stopColor="#3C507D" />
          <stop offset="1" stopColor="#112250" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const isAuthPage = pathname === '/admin/login';

  const [adminUser, setAdminUser] = useState({ name: 'Primary Administrator', username: 'admin', role: 'superadmin' });
  const [authState, setAuthState] = useState('checking'); // 'checking' | 'authenticated' | 'unauthenticated'
  const [loggingOut, setLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  /* Close menu on outside click / Escape / route change */
  useEffect(() => {
    const onDown = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  /* Cached profile for instant paint */
  useEffect(() => {
    try {
      const stored = localStorage.getItem('lense_admin_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object') setAdminUser(parsed);
      }
    } catch { /* ignore */ }
  }, []);

  /* Verify session (single source of truth for auth redirects) */
  useEffect(() => {
    if (isAuthPage) {
      setAuthState('unauthenticated');
      return;
    }
    let alive = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!alive) return;
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            if (data.user) {
              setAdminUser(data.user);
              try { localStorage.setItem('lense_admin_user', JSON.stringify(data.user)); } catch { }
            }
            setAuthState('authenticated');
            return;
          }
        }
        try { localStorage.removeItem('lense_admin_user'); } catch { }
        setAuthState('unauthenticated');
        router.replace('/admin/login');
      } catch (err) {
        console.error('Session verify failed:', err);
        if (!alive) return;
        try { localStorage.removeItem('lense_admin_user'); } catch { }
        setAuthState('unauthenticated');
        router.replace('/admin/login');
      }
    })();
    return () => { alive = false; };
  }, [isAuthPage, router, pathname]);

  const handleLogout = async () => {
    setMenuOpen(false);
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST', cache: 'no-store' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      try { localStorage.removeItem('lense_admin_user'); } catch { }
      setAuthState('unauthenticated');
      setLoggingOut(false);
      router.replace('/admin/login');
      router.refresh();
    }
  };

  if (isAuthPage) {
    return (
      <div className="lense-admin min-h-screen bg-[#F5F0E9] text-[#112250] selection:bg-[#E0C58F]/40 selection:text-[#112250]">
        <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
        {children}
      </div>
    );
  }

  if (authState !== 'authenticated') {
    return (
      <div className="lense-admin min-h-screen flex flex-col items-center justify-center bg-[#F5F0E9] text-[#112250] gap-3">
        <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />
        <BrandMark size={40} />
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#3C507D]">
          Verifying Session…
        </p>
      </div>
    );
  }

  const navItems = [
    { label: 'Dashboard', href: '/admin', icon: LayoutDashboard, active: pathname === '/admin' },
    { label: 'Events & Conferences', href: '/admin/events', icon: Calendar, active: pathname.startsWith('/admin/events') },
    { label: 'Academic Resources', href: '/admin/resources', icon: BookOpen, active: pathname.startsWith('/admin/resources') },
    { label: 'Key Initiatives', href: '/admin/initiatives', icon: Network, active: pathname.startsWith('/admin/initiatives') },
    { label: 'News & Media', href: '/admin/news', icon: FileText, active: pathname.startsWith('/admin/news') },
    { label: 'Enquiries', href: '/admin/enquiries', icon: Mail, active: pathname.startsWith('/admin/enquiries') }
  ];

  const displayName = adminUser.name || 'Primary Administrator';
  const roleName = (adminUser.role || 'superadmin').toUpperCase();
  const initial = displayName.charAt(0).toUpperCase();

  const menuItems = [
    { label: 'Profile', icon: User, href: '/admin/profile' },
    { label: 'Account Settings', icon: Settings, href: '/admin/settings' },
    { label: 'Appearance', icon: SunMoon, href: '/admin/appearance' }
  ];

  return (
    <div className="lense-admin relative min-h-screen flex flex-col text-[#112250] selection:bg-[#E0C58F]/40 selection:text-[#112250]
      bg-gradient-to-b from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/45">
      <style dangerouslySetInnerHTML={{ __html: GLOBAL_CSS }} />

      {/* Ambient background: soft blobs + sweeping wave */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full bg-[#E0C58F]/20 blur-3xl" />
        <div className="absolute top-1/3 -right-40 w-[620px] h-[620px] rounded-full bg-[#3C507D]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[520px] h-[420px] rounded-full bg-[#D9CBC2]/35 blur-3xl" />
        <svg viewBox="0 0 1600 900" preserveAspectRatio="none" className="absolute inset-0 w-full h-full opacity-40" fill="none">
          <defs>
            <linearGradient id="bgWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#3C507D" stopOpacity=".03" />
              <stop offset=".5" stopColor="#3C507D" stopOpacity=".12" />
              <stop offset="1" stopColor="#E0C58F" stopOpacity=".08" />
            </linearGradient>
          </defs>
          <path d="M-100 520 C300 300 600 720 1000 470 C1300 280 1500 560 1750 400 L1750 900 L-100 900Z" fill="url(#bgWave)" />
        </svg>
      </div>

      {/* ================= HEADER ================= */}
      <header className="sticky top-0 z-50 bg-[#F5F0E9]/85 backdrop-blur-xl border-b border-[#D9CBC2] shadow-[0_6px_30px_rgba(17,34,80,0.08)]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

          <Link href="/admin" className="flex items-center gap-3 shrink-0 group" aria-label="LEnSE admin home">
            <span className="transition-transform duration-300 group-hover:rotate-90"><BrandMark /></span>
            <span style={SERIF} className="text-[28px] font-medium text-[#112250] tracking-tight leading-none">LEnSE</span>
            <span className="hidden sm:flex flex-col border-l border-[#D9CBC2] pl-3 ml-1 leading-tight">
              <span className="text-[11px] font-bold tracking-wider text-[#3C507D]">COMMAND</span>
              <span className="text-[10px] text-[#3C507D]/80 font-medium">Administrative Workspace</span>
            </span>
          </Link>

          {/* User menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="flex items-center gap-2.5 pl-1.5 pr-3 py-1.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] shadow-[0_4px_16px_rgba(17,34,80,0.10)] transition cursor-pointer"
            >
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#3C507D] to-[#112250] text-[#F5F0E9] flex items-center justify-center text-xs font-bold shadow-inner">
                {initial}
              </span>
              <span className="hidden sm:flex flex-col text-left leading-tight">
                <span className="text-xs font-bold text-[#112250] truncate max-w-[150px]">{displayName}</span>
                <span className="text-[9.5px] font-semibold tracking-wider text-[#3C507D]">{roleName}</span>
              </span>
              <ChevronDown size={14} className={`text-[#3C507D] transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  role="menu"
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute right-0 mt-3 w-60 rounded-2xl bg-[#F5F0E9]/95 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_20px_50px_rgba(17,34,80,0.18)] p-2"
                >
                  {menuItems.map(({ label, icon: Icon, href }) => (
                    <Link
                      key={label}
                      href={href}
                      role="menuitem"
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold text-[#112250] hover:bg-[#D9CBC2]/35 hover:text-[#3C507D] transition-colors"
                    >
                      <Icon size={16} className="text-[#3C507D]" />
                      {label}
                    </Link>
                  ))}
                  <div className="h-px bg-[#D9CBC2] my-1.5 mx-2" />
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    disabled={loggingOut}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-bold text-[#112250] hover:bg-[#D9CBC2]/45 transition-colors text-left disabled:opacity-60 cursor-pointer"
                  >
                    <LogOut size={16} className="text-[#3C507D]" />
                    {loggingOut ? 'Signing out…' : 'Logout'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Pill navigation */}
        <LayoutGroup id="lense-admin-nav">
          <nav aria-label="Admin sections" className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 overflow-x-auto no-scrollbar flex items-center gap-1.5 border-t border-[#D9CBC2]/70">
            {navItems.map(({ label, href, icon: Icon, active }) => (
              <Link
                key={href}
                href={href}
                prefetch={true}
                aria-current={active ? 'page' : undefined}
                className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 border ${active
                    ? 'text-[#F5F0E9] border-transparent'
                    : 'text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35 border-transparent'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="admin-nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                    className="absolute inset-0 rounded-full bg-[#112250] border border-[#3C507D]/40 shadow-[0_4px_14px_rgba(17,34,80,0.22)]"
                  />
                )}
                <Icon size={15} className={`relative z-10 ${active ? 'text-[#E0C58F]' : 'text-[#3C507D]'}`} />
                <span className="relative z-10">{label}</span>
              </Link>
            ))}
          </nav>
        </LayoutGroup>
      </header>

      {/* ================= MAIN ================= */}
      <main className="flex-1 w-full relative z-10">{children}</main>

      {/* ================= FOOTER ================= */}
      <footer className="relative z-10 px-4 sm:px-6 lg:px-8 pb-8 mt-10">
        <div className="max-w-[1360px] mx-auto glass rounded-[2rem] px-6 sm:px-10 py-9">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">

            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <BrandMark size={30} />
                <span style={SERIF} className="text-[26px] font-medium text-[#112250] leading-none">LEnSE</span>
                <span className="text-[10px] font-medium text-[#3C507D] pl-1">Administrative Workspace</span>
              </div>
              <p className="text-xs text-[#3C507D] leading-relaxed max-w-xs">
                Centre for Learning Engineering and Sustainability Education, University of Kerala.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                {[
                  { icon: Facebook, label: 'Facebook' },
                  { icon: Linkedin, label: 'LinkedIn' },
                  { icon: Youtube, label: 'YouTube' },
                  { icon: Instagram, label: 'Instagram' }
                ].map(({ icon: Icon, label }) => (
                  <a key={label} href="#" aria-label={label} target="_blank" rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#F5F0E9] hover:bg-[#112250] hover:text-[#F5F0E9] text-[#112250] border border-[#D9CBC2] flex items-center justify-center transition-all shadow-[0_4px_12px_rgba(17,34,80,0.10)] hover:-translate-y-0.5">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <FooterCol className="lg:col-span-2" title="Quick Links" links={[
              ['About Us', '/about'], ['Initiatives', '/initiatives'],
              ['Events & Programmes', '/events'], ['News & Media', '/news']
            ]} />
            <FooterCol className="lg:col-span-2" title="Resources" links={[
              ['Publications', '/resources'], ['Resources Hub', '/resources'],
              ['Academic Team', '/about'], ['Help & Support', '/contact']
            ]} />

            <div className="lg:col-span-4 space-y-3">
              <h4 className="text-[13px] font-bold text-[#112250]">Contact</h4>
              <div className="space-y-3 text-xs text-[#3C507D]">
                <div className="flex items-start gap-2.5">
                  <MapPin size={15} className="text-[#3C507D] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">University of Kerala, Kariavattom Campus,<br />Thiruvananthapuram – 695581, Kerala, India</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail size={15} className="text-[#3C507D] shrink-0" />
                  <a href="mailto:lenseadmin24@gmail.com" className="hover:text-[#112250] transition-colors">lenseadmin24@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-[#D9CBC2] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#3C507D]">
            <p>© 2024 LEnSE – Centre for Learning Engineering and Sustainability Education, University of Kerala. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-[#112250] transition-colors">Privacy Policy</Link>
              <span aria-hidden="true" className="text-[#D9CBC2]">|</span>
              <Link href="/terms" className="hover:text-[#112250] transition-colors">Terms of Use</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      <h4 className="text-[13px] font-bold text-[#112250]">{title}</h4>
      <ul className="space-y-2.5 text-xs text-[#3C507D] list-none p-0 m-0">
        {links.map(([label, href]) => (
          <li key={label}><Link href={href} className="hover:text-[#112250] transition-colors">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}