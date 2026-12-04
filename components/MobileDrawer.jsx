'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Home,
  Info,
  Calendar,
  Megaphone,
  BookOpen,
  FileText,
  Mail,
  X,
  ChevronRight,
  ArrowRight,
  Users,
  MapPin
} from 'lucide-react';
import { prefetchEndpoint } from '../lib/clientCache';

const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };

export default function MobileDrawer({ isOpen, onClose }) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  // Close drawer smoothly if route changes externally (e.g. browser back/forward)
  useEffect(() => {
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      if (isOpen) {
        onClose();
      }
    }
  }, [pathname, isOpen, onClose]);

  // Lock body scroll and handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handlePrefetch = (href) => {
    if (href === '/academics' || href === '/initiatives') {
      prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    } else if (href === '/events') {
      prefetchEndpoint('/api/events', 'clese_events_cache');
      prefetchEndpoint('/api/event-settings', 'clese_event_settings_cache');
    } else if (href === '/news') {
      prefetchEndpoint('/api/news', 'clese_news_cache');
    } else if (href === '/resources') {
      prefetchEndpoint('/api/resources', 'clese_resources_cache');
    }
  };

  const navItems = [
    { href: '/', label: 'Home', icon: Home, desc: 'LEnSE Portal Overview' },
    { href: '/about', label: 'About Us', icon: Info, desc: 'Vision, Objectives & Centre' },
    { href: '/events', label: 'Events & Conferences', icon: Calendar, desc: 'Workshops, Symposia & Talks' },
    { href: '/initiatives', label: 'Initiatives & Outreach', icon: Megaphone, desc: 'State-wide School STEM Camps' },
    { href: '/resources', label: 'Academic Resources', icon: BookOpen, desc: 'Courseware, Toolkits & Downloads' },
    { href: '/news', label: 'News & Announcements', icon: FileText, desc: 'Latest Updates & Press Releases' },
    { href: '/contact', label: 'Contact Us', icon: Mail, desc: "Director's Office & Kariavattom Campus" }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-[#112250]/65 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          {/* Mobile Navigation Drawer - Strict 5-color palette editorial style */}
          <motion.div
            key="mobile-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36, mass: 0.85 }}
            className="w-full sm:w-[400px] max-w-full h-full min-h-[100dvh] bg-gradient-to-b from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/65 text-[#112250] sm:border-l sm:border-[#D9CBC2] shadow-[-12px_0_50px_rgba(17,34,80,0.22)] flex flex-col justify-between p-4 sm:p-6 relative overflow-hidden select-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Ambient warm glow in corner */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#E0C58F]/25 blur-3xl pointer-events-none" />

            {/* Scrollable Main Flow */}
            <div className="relative z-10 flex-1 overflow-y-auto scrollbar-none pr-0.5 space-y-4">

              {/* Header Row: Book Logo, Brand Title, University & Close Button */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#F5F0E9] shadow-sm border border-[#D9CBC2] p-2 flex items-center justify-center text-[#112250] shrink-0">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                    </svg>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span style={SERIF} className="text-2xl font-bold tracking-[0.14em] text-[#112250] leading-none">
                        LENSE
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#E0C58F]/40 text-[9px] font-bold tracking-wider text-[#112250] uppercase leading-none">
                        PORTAL
                      </span>
                    </div>
                    <span className="text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#3C507D] block mt-1">
                      UNIVERSITY OF KERALA
                    </span>
                  </div>
                </div>

                {/* Circular Close Button */}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-[#F5F0E9] shadow-xs border border-[#D9CBC2] text-[#3C507D] hover:bg-[#112250] hover:text-[#F5F0E9] flex items-center justify-center transition-all cursor-pointer group active:scale-95"
                  aria-label="Close navigation"
                >
                  <X size={17} strokeWidth={2.2} className="group-hover:rotate-90 transition-transform duration-200" />
                </button>
              </div>

              {/* Accent Divider */}
              <div className="flex items-center gap-1.5 px-0.5">
                <div className="w-2 h-2 rounded-full bg-[#E0C58F] shrink-0" />
                <div className="h-[1px] flex-1 bg-gradient-to-r from-[#112250]/45 via-[#3C507D]/20 to-transparent" />
              </div>

              {/* Section Indicator */}
              <div className="flex items-center gap-2 px-0.5">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3C507D]">
                  Navigation Menu
                </span>
              </div>

              {/* Navigation Items */}
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href || (item.href !== '/' && pathname?.startsWith(item.href));

                  if (isActive) {
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        prefetch={true}
                        onClick={onClose}
                        aria-current="page"
                        className="w-full bg-[#112250] text-[#F5F0E9] shadow-[0_6px_20px_rgba(17,34,80,0.28)] rounded-[1.3rem] px-3.5 py-2.5 flex items-center justify-between transition-all active:scale-[0.98]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl bg-[#3C507D]/60 backdrop-blur-md flex items-center justify-center shrink-0 text-[#E0C58F]">
                            <Icon size={18} strokeWidth={1.8} />
                          </div>
                          <div className="flex flex-col text-left min-w-0">
                            <span className="text-[13.5px] font-semibold text-[#F5F0E9] tracking-tight leading-snug">
                              {item.label}
                            </span>
                            <span className="text-[10px] font-normal text-[#D9CBC2] leading-tight mt-0.5">
                              {item.desc}
                            </span>
                          </div>
                        </div>

                        <div className="w-7 h-7 rounded-full bg-[#3C507D]/60 flex items-center justify-center text-[#E0C58F] shrink-0 ml-2">
                          <ChevronRight size={14} strokeWidth={2.4} />
                        </div>
                      </Link>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={true}
                      onTouchStart={() => handlePrefetch(item.href)}
                      onMouseEnter={() => handlePrefetch(item.href)}
                      onFocus={() => handlePrefetch(item.href)}
                      onClick={onClose}
                      className="w-full bg-[#F5F0E9]/85 hover:bg-[#F5F0E9] border border-[#D9CBC2] shadow-xs rounded-[1.3rem] px-3.5 py-2.5 flex items-center justify-between transition-all duration-200 active:scale-[0.98] group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-[#D9CBC2]/35 border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0 group-hover:scale-105 transition-transform">
                          <Icon size={18} strokeWidth={1.8} />
                        </div>
                        <div className="flex flex-col text-left min-w-0">
                          <span className="text-[13.5px] font-semibold text-[#112250] tracking-tight leading-snug group-hover:text-[#3C507D] transition-colors">
                            {item.label}
                          </span>
                          <span className="text-[10px] font-normal text-[#3C507D] leading-tight mt-0.5">
                            {item.desc}
                          </span>
                        </div>
                      </div>

                      <ChevronRight size={15} strokeWidth={2} className="text-[#3C507D] group-hover:translate-x-0.5 transition-transform shrink-0 ml-2" />
                    </Link>
                  );
                })}
              </div>

              {/* GET INVOLVED Highlight Button */}
              <div className="pt-1">
                <Link
                  href="/contact"
                  prefetch={true}
                  onClick={onClose}
                  className="w-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] shadow-[0_8px_24px_rgba(17,34,80,0.28)] rounded-[1.3rem] p-3 flex items-center gap-3 transition-all active:scale-[0.98] group cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#3C507D]/60 backdrop-blur-md flex items-center justify-center shrink-0 text-[#E0C58F] group-hover:scale-105 transition-transform">
                    <Users size={19} strokeWidth={1.9} />
                  </div>

                  <div className="flex flex-col text-left min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[12.5px] font-bold tracking-wider uppercase text-[#F5F0E9]">
                        GET INVOLVED
                      </span>
                      <ArrowRight size={13} strokeWidth={2.4} className="text-[#E0C58F] group-hover:translate-x-1 transition-transform" />
                    </div>
                    <span className="text-[10px] text-[#D9CBC2] font-normal tracking-wide block mt-0.5">
                      Collaborate &bull; Participate &bull; Make an Impact
                    </span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Footer Area: Campus Info */}
            <div className="relative z-10 pt-4 pb-1 shrink-0 flex items-center justify-between border-t border-[#D9CBC2]/80 mt-3 px-1">
              <div className="flex items-center gap-1.5 text-[#3C507D] min-w-0">
                <MapPin size={13} className="text-[#112250] shrink-0" strokeWidth={2.2} />
                <span className="text-[10.5px] font-medium tracking-tight truncate">
                  Kariavattom Campus, Thiruvananthapuram
                </span>
              </div>

              <Link
                href="/resources"
                prefetch={true}
                onClick={onClose}
                className="text-[10.5px] font-semibold text-[#112250] hover:text-[#3C507D] hover:underline shrink-0 ml-2"
              >
                Resources &rarr;
              </Link>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
