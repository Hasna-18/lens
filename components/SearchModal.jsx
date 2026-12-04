'use client';
import React, { useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search, X, Home, Info, GraduationCap,
  Calendar, Newspaper, BookOpen, Mail, ArrowRight, Sparkles
} from 'lucide-react';
import { usePageTransition } from './PageTransitionProvider';

const SEARCH_ITEMS = [
  { title: 'Home', category: 'Main Portal', href: '/', icon: Home, desc: 'Centre for Learning Engineering & STEM Education overview, vision, and project scope' },
  { title: 'About Us', category: 'Institutional', href: '/about', icon: Info, desc: 'LEnSE establishment, core objectives, research leadership & collaborations' },
  { title: 'Academic Programs', category: 'Academics', href: '/academics', icon: GraduationCap, desc: 'STEM pedagogy, innovation labs, global learning & curriculum programs' },
  { title: 'Events & Conferences', category: 'Programs', href: '/events', icon: Calendar, desc: '4th SIET Conference, Prompt Engineering lectures, STEM camps & workshops' },
  { title: 'Initiatives & Outreach', category: 'Outreach', href: '/initiatives', icon: Sparkles, desc: 'STEM 4 Girls ICSSR launch, SIET 44 schools project & state-wide education camps' },
  { title: 'Academic Resources', category: 'Academics', href: '/resources', icon: BookOpen, desc: 'Curriculum framework, research toolkits, publications & downloadable courseware' },
  { title: 'News & Announcements', category: 'Media', href: '/news', icon: Newspaper, desc: 'Latest updates, campus press releases, faculty highlights & notifications' },
  { title: 'Contact & Location', category: 'Office', href: '/contact', icon: Mail, desc: 'Director’s Office, University of Kerala Kariavattom Campus & lenseedu24@gmail.com' }
];

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const { startTransition } = usePageTransition();

  const filteredItems = SEARCH_ITEMS.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase()) ||
    item.desc.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    SEARCH_ITEMS.forEach((item) => {
      router.prefetch(item.href);
    });
  }, [isOpen, router]);

  const handleSelect = useCallback((href) => {
    onClose();
    setQuery('');
    if (href === pathname) {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      return;
    }
    startTransition();
    router.push(href);
  }, [onClose, pathname, router, startTransition]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        if (filteredItems.length > 0) {
          e.preventDefault();
          setActiveIndex((prev) => (prev + 1) % filteredItems.length);
        }
      } else if (e.key === 'ArrowUp') {
        if (filteredItems.length > 0) {
          e.preventDefault();
          setActiveIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
        }
      } else if (e.key === 'Enter' && filteredItems[activeIndex]) {
        e.preventDefault();
        handleSelect(filteredItems[activeIndex].href);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, filteredItems, activeIndex, handleSelect]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-[#112250]/65 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            key="search-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl bg-[#F5F0E9] border border-[#D9CBC2] rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search Input Bar */}
            <div className="p-4 sm:p-5 border-b border-[#D9CBC2] flex items-center gap-3">
              <Search size={22} className="text-[#112250] shrink-0" />
              <input
                type="text"
                placeholder="Search LEnSE pages, programs, events, resources, news..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="w-full bg-transparent text-[#112250] placeholder-[#3C507D]/65 font-medium text-base outline-none"
              />
              {query && (
                <button onClick={() => setQuery('')} className="p-1 text-[#3C507D] hover:text-[#112250] cursor-pointer">
                  <X size={18} />
                </button>
              )}
              <button
                onClick={onClose}
                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#D9CBC2]/45 text-[#112250] hover:bg-[#D9CBC2]/70 cursor-pointer"
              >
                ESC
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isHighlighted = idx === activeIndex;
                  return (
                    <div
                      key={item.href}
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => handleSelect(item.href)}
                      className={`group flex items-start gap-3.5 p-3 sm:p-3.5 rounded-2xl cursor-pointer transition-all duration-150 border ${
                        isHighlighted
                          ? 'bg-[#D9CBC2]/45 border-[#3C507D]/35'
                          : 'border-transparent hover:bg-[#D9CBC2]/30 hover:border-[#D9CBC2]'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all shadow-2xs ${
                        isHighlighted
                          ? 'bg-[#112250] text-[#E0C58F]'
                          : 'bg-[#D9CBC2]/45 text-[#112250] group-hover:bg-[#112250] group-hover:text-[#E0C58F]'
                      }`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold text-sm transition-colors ${
                            isHighlighted
                              ? 'text-[#112250]'
                              : 'text-[#112250] group-hover:text-[#3C507D]'
                          }`}>
                            {item.title}
                          </span>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-[#E0C58F]/35 text-[#112250]">
                            {item.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#3C507D] truncate mt-0.5">{item.desc}</p>
                      </div>
                      <ArrowRight size={16} className={`text-[#112250] transition-all shrink-0 mt-2 ${
                        isHighlighted ? 'opacity-100 translate-x-1' : 'opacity-0 group-hover:opacity-100 group-hover:translate-x-1'
                      }`} />
                    </div>
                  );
                })
              ) : (
                <div className="py-12 text-center text-[#3C507D]">
                  <Sparkles size={32} className="mx-auto mb-2 text-[#3C507D]/60" />
                  <p className="text-sm font-semibold text-[#112250]">No pages matching &quot;{query}&quot;</p>
                  <p className="text-xs text-[#3C507D] mt-1">Try searching for &quot;Events&quot;, &quot;Initiatives&quot;, &quot;Resources&quot;, or &quot;Contact&quot;</p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-3 bg-[#D9CBC2]/35 border-t border-[#D9CBC2] flex items-center justify-between text-[11px] text-[#3C507D] px-5">
              <span>LEnSE • University of Kerala</span>
              <span className="flex items-center gap-2 font-semibold text-[#112250]">
                <span className="hidden sm:inline text-[#3C507D] font-normal">&uarr;&darr; navigate &bull; Enter open &bull;</span>
                <span>Click to navigate</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
