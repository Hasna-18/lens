'use client';
import React, { useEffect } from 'react';

/**
 * LenseLoader - GPU-composited dual-ring orbital loader in the 5-color palette
 * (#112250, #3C507D, #E0C58F, #F5F0E9, #D9CBC2) with zero per-frame React re-renders.
 */
export default function LenseLoader({
  progress: externalProgress = null,
  autoProgress = true,
  duration = 400,
  onComplete = null,
  fullScreen = false,
  message = 'Loading...'
}) {
  useEffect(() => {
    if (!onComplete || externalProgress !== null || !autoProgress) return;
    const timer = setTimeout(() => {
      onComplete();
    }, duration + 80);
    return () => clearTimeout(timer);
  }, [externalProgress, autoProgress, duration, onComplete]);

  const hasDeterminateProgress = externalProgress !== null;
  const clampedProgress = hasDeterminateProgress
    ? Math.min(100, Math.max(0, Number(externalProgress) || 0))
    : 0;

  const formattedMessage = message
    ? message.replace(/\s+/g, ' ').trim()
    : 'Loading...';

  const content = (
    <div
      role="status"
      aria-live="polite"
      aria-label={formattedMessage || 'Loading'}
      className="flex flex-col items-center justify-center gap-4 select-none animate-in fade-in duration-300"
    >
      {/* Dual Concentric Orbital Spinner (Pure GPU CSS Transform Rotation) */}
      <div className="relative w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center">
        {/* Ambient breathing halo */}
        <div className="lense-breathe absolute inset-1 rounded-full bg-[#3C507D]/15 blur-md pointer-events-none" />

        {/* Static precision Shell Stone track */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 56 56" fill="none" aria-hidden="true">
          <circle cx="28" cy="28" r="23" stroke="#D9CBC2" strokeWidth="2.5" strokeOpacity="0.65" />
          <circle cx="28" cy="28" r="15.5" stroke="#D9CBC2" strokeWidth="1.5" strokeOpacity="0.45" />
        </svg>

        {/* Outer clockwise Royal Blue tapered orbital arc (rotated on HTML box center) */}
        <div className="lense-orbit absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 56 56" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="lense-outer-arc" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#112250" />
                <stop offset="65%" stopColor="#3C507D" />
                <stop offset="100%" stopColor="#112250" stopOpacity="0.08" />
              </linearGradient>
            </defs>
            <circle
              cx="28"
              cy="28"
              r="23"
              stroke="url(#lense-outer-arc)"
              strokeWidth="2.75"
              strokeLinecap="round"
              strokeDasharray="102 145"
            />
          </svg>
        </div>

        {/* Inner counter-clockwise Quicksand accent orbit */}
        <div className="lense-orbit-reverse absolute inset-0 flex items-center justify-center pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 56 56" fill="none" aria-hidden="true">
            <circle
              cx="28"
              cy="28"
              r="15.5"
              stroke="#E0C58F"
              strokeWidth="2.25"
              strokeLinecap="round"
              strokeDasharray="36 98"
            />
          </svg>
        </div>

        {/* Center optical jewel */}
        <div className="lense-breathe relative w-3.5 h-3.5 rounded-full bg-[#112250] ring-2 ring-[#E0C58F]/70 shadow-[0_0_12px_rgba(224,197,143,0.55)] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
        </div>
      </div>

      {/* Brand, Status & Smooth GPU Progress Capsule */}
      <div className="flex flex-col items-center text-center gap-1.5">
        <span className="text-xs sm:text-[13px] font-bold tracking-[0.24em] text-[#112250] uppercase">
          LEnSE
        </span>

        {formattedMessage && (
          <span className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] uppercase text-[#3C507D]">
            {formattedMessage}
          </span>
        )}

        {(autoProgress || hasDeterminateProgress) && (
          <div className="w-24 sm:w-28 h-1 rounded-full bg-[#D9CBC2]/60 overflow-hidden mt-0.5 relative">
            {hasDeterminateProgress ? (
              <div
                className="h-full w-full origin-left bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F] rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{ transform: `scaleX(${clampedProgress / 100})` }}
              />
            ) : (
              <div className="lense-progress-glide h-full w-1/2 rounded-full bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F]" />
            )}
          </div>
        )}
      </div>
    </div>
  );

  if (!fullScreen) {
    return (
      <div className="w-full py-12 flex items-center justify-center">
        {content}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] bg-[#F5F0E9]/95 backdrop-blur-md flex items-center justify-center transition-opacity duration-200">
      {content}
    </div>
  );
}
