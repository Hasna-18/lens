'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { prefetchEndpoint } from '../lib/clientCache';

const NAV_ITEMS = [
  { href: '/', label: 'Home', showChevron: true },
  { href: '/about', label: 'About', showChevron: true },
  { href: '/events', label: 'Events', showChevron: true },
  { href: '/initiatives', label: 'Initiatives', showChevron: true },
  { href: '/resources', label: 'Resources', showChevron: true },
  { href: '/news', label: 'News', showChevron: true },
  { href: '/contact', label: 'Contact', showChevron: false }
];

export default function MobileDrawer({ isOpen, onClose }) {
  const pathname = usePathname();
  const prevPathnameRef = useRef(pathname);

  // Close drawer smoothly if route changes externally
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

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-nav-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 lg:hidden bg-[#F5F0E9] text-[#112250] flex flex-col select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          {/* Minimal Top Bar with Close Button */}
          <div className="flex items-center justify-end px-6 pt-5 pb-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-[#112250] hover:bg-[#112250]/5 active:scale-95 transition-all cursor-pointer"
              aria-label="Close navigation"
            >
              <X size={22} strokeWidth={1.75} />
            </button>
          </div>

          {/* Clean Full-Width Vertical Link List */}
          <nav
            aria-label="Mobile navigation links"
            className="flex-1 overflow-y-auto px-6 pt-3 pb-10"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item, idx) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname?.startsWith(item.href));

                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.22,
                      delay: idx * 0.03,
                      ease: [0.22, 1, 0.36, 1]
                    }}
                  >
                    <Link
                      href={item.href}
                      prefetch={true}
                      onTouchStart={() => handlePrefetch(item.href)}
                      onMouseEnter={() => handlePrefetch(item.href)}
                      onFocus={() => handlePrefetch(item.href)}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className="group flex items-center justify-between py-3.5 text-[1.6rem] sm:text-[1.75rem] font-bold tracking-[-0.02em] leading-tight text-[#112250] active:opacity-60 transition-opacity"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className={isActive ? 'text-[#3C507D]' : 'text-[#112250] group-hover:text-[#3C507D] transition-colors'}>
                          {item.label}
                        </span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-[#E0C58F]" aria-hidden="true" />
                        )}
                      </span>

                      {item.showChevron && (
                        <ChevronRight
                          size={18}
                          strokeWidth={1.8}
                          className="text-[#112250]/70 group-hover:translate-x-0.5 transition-transform shrink-0"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
