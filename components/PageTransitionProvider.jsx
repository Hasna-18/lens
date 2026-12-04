'use client';
import React, { createContext, useContext, useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';

const PageTransitionContext = createContext({
  isNavigating: false,
  startTransition: () => {},
});

export const usePageTransition = () => useContext(PageTransitionContext);

function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Isolated route-change observer kept inside its own <Suspense> leaf
 * so reading useSearchParams() never suspends the layout children during SSR.
 */
function RouteChangeWatcher({ onRouteChange }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchKey = searchParams?.toString() || '';
  const routeKey = `${pathname}?${searchKey}`;
  const prevRouteRef = useRef(routeKey);

  useEffect(() => {
    if (prevRouteRef.current !== routeKey) {
      prevRouteRef.current = routeKey;
      onRouteChange(pathname);
    }
  }, [routeKey, pathname, onRouteChange]);

  return null;
}

export default function PageTransitionProvider({ children }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'entering' | 'finishing'

  const activeNavigationRef = useRef(false);
  const finishTimerRef = useRef(null);
  const safetyTimerRef = useRef(null);

  const clearTimers = useCallback(() => {
    if (finishTimerRef.current) {
      clearTimeout(finishTimerRef.current);
      finishTimerRef.current = null;
    }
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  }, []);

  const completeTransition = useCallback(() => {
    clearTimers();
    if (!activeNavigationRef.current) return;

    setPhase('finishing');
    finishTimerRef.current = setTimeout(() => {
      setPhase('idle');
      activeNavigationRef.current = false;
    }, 180);
  }, [clearTimers]);

  const startTransition = useCallback(() => {
    clearTimers();
    activeNavigationRef.current = true;
    setPhase('entering');

    // Safety fallback if navigation is cancelled or resolves silently
    safetyTimerRef.current = setTimeout(() => {
      if (activeNavigationRef.current) {
        completeTransition();
      }
    }, 900);
  }, [clearTimers, completeTransition]);

  const isNavigating = phase !== 'idle';

  const handleRouteChange = useCallback(() => {
    completeTransition();

    // Smoothly scroll to hash target if the destination URL contains one
    if (typeof window !== 'undefined' && window.location.hash) {
      const targetId = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
    }
  }, [completeTransition]);

  // Global click & popstate listener for internal route transitions and smooth in-page anchors
  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }

      const anchor = e.target.closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      if (
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:') ||
        anchor.target === '_blank' ||
        anchor.hasAttribute('download')
      ) {
        return;
      }

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        const currentUrl = new URL(window.location.href);

        if (targetUrl.origin !== currentUrl.origin) return;

        const samePath = targetUrl.pathname === currentUrl.pathname;
        const sameSearch = targetUrl.search === currentUrl.search;

        // 1. In-page hash navigation (e.g. #events-section or /about#centre-intro while on /about)
        if (samePath && targetUrl.hash) {
          const targetId = decodeURIComponent(targetUrl.hash.slice(1));
          const el = targetId ? document.getElementById(targetId) : null;
          if (el) {
            e.preventDefault();
            if (window.location.hash !== targetUrl.hash) {
              window.history.pushState(null, '', targetUrl.hash);
            }
            el.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'start',
            });
            return;
          }
        }

        // 2. Clicking the link for the current page smoothly scrolls back to top
        if (samePath && sameSearch && !targetUrl.hash) {
          if (window.scrollY > 4) {
            e.preventDefault();
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            });
          }
          return;
        }

        // 3. Cross-route or query-parameter navigation
        if (!samePath || !sameSearch) {
          startTransition();
        }
      } catch {
        // Safe ignore malformed hrefs
      }
    };

    const handlePopState = () => {
      startTransition();
    };

    window.addEventListener('click', handleClick, { capture: true });
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('click', handleClick, { capture: true });
      window.removeEventListener('popstate', handlePopState);
      clearTimers();
    };
  }, [startTransition, clearTimers]);

  return (
    <MotionConfig reducedMotion="user">
      <PageTransitionContext.Provider value={{ isNavigating, startTransition }}>
        <Suspense fallback={null}>
          <RouteChangeWatcher onRouteChange={handleRouteChange} />
        </Suspense>

        {/* Silky GPU-accelerated top progress bar on route transitions */}
        <AnimatePresence>
          {isNavigating && (
            <motion.div
              key="route-progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="fixed top-0 left-0 right-0 z-[9999] h-[2.5px] bg-transparent pointer-events-none"
            >
              <motion.div
                className="h-full w-full origin-left bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F] shadow-[0_0_10px_rgba(224,197,143,0.65)]"
                style={{ willChange: 'transform' }}
                initial={{ scaleX: 0.08 }}
                animate={{ scaleX: phase === 'finishing' ? 1 : 0.86 }}
                transition={{
                  duration: phase === 'finishing' ? 0.16 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {children}
      </PageTransitionContext.Provider>
    </MotionConfig>
  );
}
