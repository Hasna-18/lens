'use client';
import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowRight, Menu, X, Search, User } from 'lucide-react';
import { LayoutGroup, motion } from 'framer-motion';
import MobileDrawer from './MobileDrawer';
import SearchModal from './SearchModal';

import { prefetchEndpoint } from '../lib/clientCache';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/events', label: 'Events' },
  { href: '/initiatives', label: 'Initiatives' },
  { href: '/resources', label: 'Resources' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' }
];

const API_ENDPOINTS = {
  events: ['/api/events', 'clese_events_cache'],
  eventSettings: ['/api/event-settings', 'clese_event_settings_cache'],
  initiatives: ['/api/initiatives', 'clese_initiatives_cache'],
  news: ['/api/news', 'clese_news_cache'],
  resources: ['/api/resources', 'clese_resources_cache'],
};

const PREFETCH_MAP = {
  '/academics': [API_ENDPOINTS.initiatives],
  '/initiatives': [API_ENDPOINTS.initiatives],
  '/events': [API_ENDPOINTS.events, API_ENDPOINTS.eventSettings],
  '/news': [API_ENDPOINTS.news],
  '/resources': [API_ENDPOINTS.resources],
};

const ALL_API_ENDPOINTS = Object.values(API_ENDPOINTS);

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMobile = useCallback(() => setMobileOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('nav')) {
      setMobileOpen(true);
    }
    const handleOpen = () => setMobileOpen(true);
    window.addEventListener('open-mobile-nav', handleOpen);

    const handleGlobalKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        const tag = document.activeElement?.tagName?.toLowerCase();
        if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('open-mobile-nav', handleOpen);
      window.removeEventListener('keydown', handleGlobalKey);
    };
  }, []);

  // Warm route bundles and public API caches during browser idle time
  useEffect(() => {
    if (typeof window === 'undefined' || pathname?.startsWith('/admin')) return;

    const warmAll = () => {
      for (const link of NAV_LINKS) {
        if (link.href !== pathname) {
          router.prefetch(link.href);
        }
      }
      for (const [url, cacheKey] of ALL_API_ENDPOINTS) {
        prefetchEndpoint(url, cacheKey);
      }
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(warmAll, { timeout: 2500 });
      return () => {
        if (typeof window.cancelIdleCallback === 'function') {
          window.cancelIdleCallback(idleId);
        }
      };
    }

    const timerId = window.setTimeout(warmAll, 400);
    return () => window.clearTimeout(timerId);
  }, [pathname, router]);

  const navLinks = NAV_LINKS;

  const handlePrefetch = useCallback((href) => {
    const entries = PREFETCH_MAP[href];
    if (!entries) return;
    for (const [url, cacheKey] of entries) {
      prefetchEndpoint(url, cacheKey);
    }
  }, []);

  return (
    <>
      {/* Floating Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-8 pointer-events-none transition-all duration-300 ease-out ${scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-4'}`}>
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">

          {/* Left Brand with Exact Mockup Logo (Square with inner square + LENSE) */}
          <Link href="/" prefetch={true} className="pointer-events-auto flex items-center gap-2.5 shrink-0 group">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-2 border-[#112250] flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 border-2 border-[#112250] rounded-[2px]" />
              </div>
              <span className="font-serif tracking-[0.2em] text-[18px] sm:text-[20px] font-bold text-[#112250] select-none">
                LENSE
              </span>
            </div>
          </Link>

          {/* Center Navigation Capsule - Clean Pill with Sliding Active Indicator */}
          <LayoutGroup id="lense-desktop-nav">
            <nav aria-label="Main navigation" className="pointer-events-auto hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full backdrop-blur-2xl bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_4px_24px_rgba(17,34,80,0.06)] transition-all duration-300">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname?.startsWith(link.href));

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    prefetch={true}
                    onMouseEnter={() => handlePrefetch(link.href)}
                    onFocus={() => handlePrefetch(link.href)}
                    onTouchStart={() => handlePrefetch(link.href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-4 py-1.5 text-[13px] lg:text-[13.5px] font-medium tracking-wide rounded-full transition-colors duration-200 ease-out active:scale-95 select-none whitespace-nowrap ${
                      isActive
                        ? 'text-[#F5F0E9]'
                        : 'text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }}
                        className="absolute inset-0 rounded-full bg-[#112250] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>
          </LayoutGroup>

          {/* Right Action Tools: Search, User / Profile, Enroll Now CTA & Mobile Trigger */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Search Trigger Button */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer bg-[#F5F0E9]/95 border border-[#D9CBC2] text-[#112250] hover:bg-[#D9CBC2]/40"
            >
              <Search size={16} />
            </button>

            {/* User / Profile Button */}
            <Link
              href="/admin"
              prefetch={true}
              aria-label="User Account"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer bg-[#F5F0E9]/95 border border-[#D9CBC2] text-[#112250] hover:bg-[#D9CBC2]/40"
            >
              <User size={16} />
            </Link>

            {/* Enroll Now Button (Matches Mockup: Navy Pill) */}
            <Link
              href="/contact?action=enroll"
              prefetch={true}
              className="hidden sm:flex items-center gap-1.5 px-5 py-2 sm:py-2.5 rounded-full text-[#F5F0E9] text-[13px] font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group bg-[#112250] hover:bg-[#3C507D] shadow-sm"
            >
              <span>Enroll Now</span>
              <ArrowRight size={13} className="text-[#E0C58F] group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl border border-[#D9CBC2] bg-[#F5F0E9]/95 text-[#112250] flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={17} className="text-[#112250]" />
              ) : (
                <Menu size={17} />
              )}
            </button>
          </div>

        </div>
      </header>

      {/* Global Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={closeSearch}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={mobileOpen}
        onClose={closeMobile}
        onOpenSearch={() => {
          setMobileOpen(false);
          setSearchOpen(true);
        }}
      />
    </>
  );
}
