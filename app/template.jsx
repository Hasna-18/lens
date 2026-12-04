'use client';
import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

// Track first hydration so initial SSR content paints immediately,
// while every subsequent client-side route navigation enters smoothly.
let hasHydratedOnce = false;

export default function Template({ children }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');
  const shouldAnimate = hasHydratedOnce && !isAdminRoute;

  React.useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 4 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}
