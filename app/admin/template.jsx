'use client';
import React from 'react';
import { motion } from 'framer-motion';

let hasAdminHydratedOnce = false;

export default function AdminTemplate({ children }) {
  const shouldAnimate = hasAdminHydratedOnce;

  React.useEffect(() => {
    hasAdminHydratedOnce = true;
  }, []);

  return (
    <motion.div
      initial={shouldAnimate ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: 'transform, opacity' }}
    >
      {children}
    </motion.div>
  );
}
