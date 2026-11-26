'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X, Search, User } from 'lucide-react';
import MobileDrawer from './MobileDrawer';
import SearchModal from './SearchModal';

import { prefetchEndpoint } from '../lib/clientCache';

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('nav')) {
      setMobileOpen(true);
    }
    const handleOpen = () => setMobileOpen(true);
    window.addEventListener('open-mobile-nav', handleOpen);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('open-mobile-nav', handleOpen);
    };
  }, []);

  // Nav items matching the mockup header: Home, About, Events, Initiatives, Resources, News, Contact
  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/events', label: 'Events' },
    { href: '/initiatives', label: 'Initiatives' },
    { href: '/resources', label: 'Resources' },
    { href: '/news', label: 'News' },
    { href: '/contact', label: 'Contact' }
  ];

  const handlePrefetch = (href) => {
    if (href === '/academics' || href === '/initiatives') {
      prefetchEndpoint('/api/initiatives', 'clese_initiatives_cache');
    } else if (href === '/events') {
      prefetchEndpoint('/api/events', 'clese_events_cache');
    } else if (href === '/news') {
      prefetchEndpoint('/api/news', 'clese_news_cache');
    } else if (href === '/resources') {
      prefetchEndpoint('/api/resources', 'clese_resources_cache');
    }
  };

  return (
    <>
      {/* Floating Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-4 sm:px-8 pointer-events-none transition-all duration-300 ${scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-4.5'}`}>
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">

          {/* Left Brand with Exact Mockup Logo (Square with inner square + LENSE) */}
          <Link href="/" className="pointer-events-auto flex items-center gap-2.5 shrink-0 group">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg border-2 border-[#0F1E36] flex items-center justify-center group-hover:scale-105 transition-transform">
                <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 border-2 border-[#0F1E36] rounded-[2px]" />
              </div>
              <span className="font-serif tracking-[0.2em] text-[18px] sm:text-[20px] font-bold text-[#0F1E36] select-none">
                LENSE
              </span>
            </div>
          </Link>

          {/* Center Navigation Capsule - Clean Pill with Home active */}
          <nav className="pointer-events-auto hidden lg:flex items-center gap-1 xl:gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-1.5 rounded-full backdrop-blur-2xl bg-white/95 border border-[#EAE5DC] shadow-[0_4px_24px_rgba(15,30,54,0.06)] transition-all duration-300">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  prefetch={true}
                  onMouseEnter={() => handlePrefetch(link.href)}
                  onTouchStart={() => handlePrefetch(link.href)}
                  className={`relative px-4 py-1.5 text-[13px] lg:text-[13.5px] font-medium tracking-wide rounded-full transition-all duration-200 ease-out active:scale-95 select-none whitespace-nowrap ${
                    isActive
                      ? 'text-white font-semibold bg-[#0F1E36] shadow-sm'
                      : 'text-[#4A5568] hover:text-[#0F1E36] hover:bg-[#0F1E36]/5'
                  }`}
                >
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action Tools: Search, User / Profile, Enroll Now CTA & Mobile Trigger */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* Search Trigger Button */}
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search website"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer bg-white/95 border border-[#EAE5DC] text-[#0F1E36] hover:bg-white"
            >
              <Search size={16} />
            </button>

            {/* User / Profile Button */}
            <Link
              href="/admin"
              aria-label="User Account"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer bg-white/95 border border-[#EAE5DC] text-[#0F1E36] hover:bg-white"
            >
              <User size={16} />
            </Link>

            {/* Enroll Now Button (Matches Mockup: Navy Pill) */}
            <Link
              href="/contact?action=enroll"
              className="hidden sm:flex items-center gap-1.5 px-5 py-2 sm:py-2.5 rounded-full text-white text-[13px] font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 group bg-[#0F1E36] hover:bg-[#1A2E4C] shadow-sm"
            >
              <span>Enroll Now</span>
              <ArrowRight size={13} className="text-white group-hover:translate-x-0.5 transition-transform" />
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full backdrop-blur-xl border border-[#EAE5DC] bg-white/95 text-[#0F1E36] flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X size={17} className="text-[#0F1E36]" />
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
        onClose={() => setSearchOpen(false)}
      />

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => {
          setMobileOpen(false);
          setSearchOpen(true);
        }}
      />
    </>
  );
}
