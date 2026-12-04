'use client';

import React from 'react';
import { Sparkles, BookOpen, Layers } from 'lucide-react';

// ============================================================================
// THEME PRESETS
// ============================================================================
export const THEME_PRESETS = {
  emerald: {
    id: 'emerald',
    name: 'Royal Blue',
    primary: '#112250',
    accent: '#3C507D',
    secondary: '#E0C58F',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(217, 203, 194, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#112250',
    badgeText: '#F5F0E9',
    badgeDarkText: '#E0C58F',
    badgeStyle: 'bg-[#112250] text-[#E0C58F] border border-[#D9CBC2]',
    hex: '#112250'
  },
  cyan: {
    id: 'cyan',
    name: 'Sapphire Wave',
    primary: '#3C507D',
    accent: '#112250',
    secondary: '#E0C58F',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(217, 203, 194, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#3C507D',
    badgeText: '#F5F0E9',
    badgeDarkText: '#E0C58F',
    badgeStyle: 'bg-[#3C507D] text-[#F5F0E9] border border-[#D9CBC2]',
    hex: '#3C507D'
  },
  amber: {
    id: 'amber',
    name: 'Quicksand Gold',
    primary: '#112250',
    accent: '#E0C58F',
    secondary: '#D9CBC2',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(224, 197, 143, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#E0C58F',
    badgeText: '#112250',
    badgeDarkText: '#112250',
    badgeStyle: 'bg-[#E0C58F] text-[#112250] border border-[#112250]/15',
    hex: '#E0C58F'
  },
  indigo: {
    id: 'indigo',
    name: 'Royal Classic',
    primary: '#112250',
    accent: '#3C507D',
    secondary: '#D9CBC2',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(60, 80, 125, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#D9CBC2',
    badgeBg: '#112250',
    badgeText: '#F5F0E9',
    badgeDarkText: '#F5F0E9',
    badgeStyle: 'bg-[#F5F0E9] text-[#112250] border border-[#D9CBC2]',
    hex: '#112250'
  },
  crimson: {
    id: 'crimson',
    name: 'Shell Stone Arch',
    primary: '#3C507D',
    accent: '#D9CBC2',
    secondary: '#E0C58F',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(217, 203, 194, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#112250',
    badgeText: '#E0C58F',
    badgeDarkText: '#E0C58F',
    badgeStyle: 'bg-[#D9CBC2]/60 text-[#112250] border border-[#D9CBC2]',
    hex: '#D9CBC2'
  },
  lime: {
    id: 'lime',
    name: 'Swan Wing Horizon',
    primary: '#3C507D',
    accent: '#E0C58F',
    secondary: '#D9CBC2',
    lightBg: '#F5F0E9',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(224, 197, 143, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#3C507D',
    badgeText: '#F5F0E9',
    badgeDarkText: '#E0C58F',
    badgeStyle: 'bg-[#E0C58F]/40 text-[#112250] border border-[#D9CBC2]',
    hex: '#F5F0E9'
  },
  violet: {
    id: 'violet',
    name: 'Sapphire Twilight',
    primary: '#112250',
    accent: '#3C507D',
    secondary: '#E0C58F',
    lightBg: '#D9CBC2',
    darkBg: '#112250',
    borderLight: '#D9CBC2',
    borderDark: 'rgba(224, 197, 143, 0.35)',
    textColor: '#112250',
    textDark: '#F5F0E9',
    subText: '#3C507D',
    subTextDark: '#E0C58F',
    badgeBg: '#112250',
    badgeText: '#E0C58F',
    badgeDarkText: '#E0C58F',
    badgeStyle: 'bg-[#112250] text-[#F5F0E9] border border-[#3C507D]',
    hex: '#3C507D'
  }
};

// ============================================================================
// TEMPLATE METADATA
// ============================================================================
export const COVER_TEMPLATES = [
  {
    id: 'report',
    name: 'Annual Report',
    desc: 'Layered contour topography with institution year badge',
    defaultBadge: 'LEnSE',
    defaultTheme: 'emerald'
  },
  {
    id: 'guide',
    name: 'Practical Guide',
    desc: 'Concentric acoustic ripple waves & bold serif title',
    defaultBadge: 'LEnSE',
    defaultTheme: 'cyan'
  },
  {
    id: 'toolkit',
    name: 'Activity Toolkit',
    desc: 'Interactive floating triple spheres with STEM icons',
    defaultBadge: 'LEnSE',
    defaultTheme: 'amber'
  },
  {
    id: 'courseware',
    name: 'Learning Module',
    desc: 'Flowing natural landscape hills with curriculum badge',
    defaultBadge: 'FYUGP',
    defaultTheme: 'lime'
  },
  {
    id: 'submission',
    name: 'Call for Papers',
    desc: 'Abstract rising energy wave with academic dividing rule',
    defaultBadge: 'SIET',
    defaultTheme: 'indigo'
  },
  {
    id: 'brochure',
    name: 'Conference Brochure',
    desc: 'Classical arched architectural window with cover photo',
    defaultBadge: 'BROCHURE',
    defaultTheme: 'crimson'
  },
  {
    id: 'photo',
    name: 'Full Photo Cover',
    desc: 'Full-bleed photography cover with modern overlay typography',
    defaultBadge: 'PUBLICATION',
    defaultTheme: 'emerald'
  }
];

// Helper to format title lines
function formatTitleLines(title, defaultLine1, defaultLine2) {
  if (!title || !title.trim()) {
    return { line1: defaultLine1, line2: defaultLine2 };
  }
  const clean = title.trim().replace(/^LEnSE\s*[-:]?\s*/i, '');
  const words = clean.split(' ');
  if (words.length <= 2) {
    return { line1: words[0] || defaultLine1, line2: words[1] || '' };
  }
  const mid = Math.ceil(words.length / 2);
  const l1 = words.slice(0, mid).join(' ');
  const l2 = words.slice(mid).join(' ');
  return { line1: l1, line2: l2 };
}

// ============================================================================
// PUBLICATION COVER COMPONENT
// ============================================================================
export default function PublicationCover({
  type = 'report',
  coverType,
  theme = 'emerald',
  themeColor,
  title = '',
  coverTitle = '',
  coverSubtitle = '',
  date = '',
  coverDate = '',
  badge = '',
  customBadge = '',
  coverImage = '/campus_building.jpg',
  className = ''
}) {
  const activeType = (coverType || type || 'report').toLowerCase();
  const activeThemeKey = (themeColor || theme || 'emerald').toLowerCase();
  const t = THEME_PRESETS[activeThemeKey] || THEME_PRESETS.emerald;

  const displayBadge = customBadge || badge || (
    activeType === 'courseware' ? 'FYUGP' :
    activeType === 'submission' ? 'SIET' :
    activeType === 'brochure' ? 'BROCHURE' : 'LEnSE'
  );

  const displayDate = coverDate || date || '2024 - 2025';

  const getLines = (defaultL1, defaultL2) => {
    if (coverTitle || (coverSubtitle !== undefined && coverSubtitle !== '')) {
      return {
        line1: coverTitle || (title ? formatTitleLines(title, defaultL1, defaultL2).line1 : defaultL1),
        line2: coverSubtitle !== undefined && coverSubtitle !== '' ? coverSubtitle : (title ? formatTitleLines(title, defaultL1, defaultL2).line2 : defaultL2)
      };
    }
    return formatTitleLines(title, defaultL1, defaultL2);
  };

  switch (activeType) {
    case 'report': {
      const { line1, line2 } = getLines('Annual', 'Report');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-3 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          {/* Spine gradient effect */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/20 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span
              className="text-[13px] font-serif font-bold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            {line2 && (
              <span
                className="text-[13px] font-serif font-bold leading-tight block truncate"
                style={{ color: t.textColor }}
              >
                {line2}
              </span>
            )}
            <span
              className="text-[8px] font-sans tracking-wider block pt-0.5 font-medium truncate"
              style={{ color: t.subText }}
            >
              {displayDate}
            </span>
          </div>

          {/* Layered Topo Contours */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none overflow-hidden">
            <svg viewBox="0 0 100 80" preserveAspectRatio="none" className="w-full h-full">
              <path d="M0,32 Q25,12 52,28 T100,18 L100,80 L0,80 Z" fill={t.secondary} opacity="0.45" />
              <path d="M0,44 Q30,24 60,38 T100,28 L100,80 L0,80 Z" fill={t.accent} opacity="0.65" />
              <path d="M0,54 Q35,38 72,50 T100,42 L100,80 L0,80 Z" fill={t.accent} opacity="0.85" />
              <path d="M0,66 Q40,52 75,62 T100,56 L100,80 L0,80 Z" fill={t.primary} />
            </svg>
          </div>

          {/* Bottom Badge */}
          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'guide': {
      const { line1, line2 } = getLines('AI', 'in Education');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-3 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/20 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span
              className="text-xl font-bold font-serif block leading-none truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            <span
              className="text-[10.5px] font-sans font-semibold leading-tight block truncate"
              style={{ color: t.accent }}
            >
              {line2 || 'A Practical Guide'}
            </span>
            <span
              className="text-[7.5px] font-sans block pt-0.5 font-medium truncate"
              style={{ color: t.subText }}
            >
              Instructional Guide
            </span>
          </div>

          {/* Concentric Wave Ripples */}
          <div className="absolute inset-x-0 bottom-0 h-[62%] pointer-events-none overflow-hidden flex items-end justify-center">
            <div
              className="w-[140%] aspect-square rounded-full translate-y-[45%] flex items-center justify-center p-3"
              style={{
                background: `linear-gradient(to top, ${t.primary}, ${t.accent}, ${t.secondary})`
              }}
            >
              <div className="w-[75%] h-[75%] rounded-full border border-[#F5F0E9]/25" />
            </div>
          </div>

          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'toolkit': {
      const { line1, line2 } = getLines('STEM', 'Activity Toolkit');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-3 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/20 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span
              className="text-[13px] font-sans font-extrabold tracking-wide block leading-tight truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            <span
              className="text-[9.5px] font-sans font-semibold block truncate"
              style={{ color: t.subText }}
            >
              {line2 || 'Activity Toolkit'}
            </span>
          </div>

          {/* 3 Intersecting Floating Bubbles */}
          <div className="relative z-10 flex flex-col items-center gap-1.5 my-auto py-1">
            <div className="flex items-center gap-2">
              <div
                className="w-6 h-6 rounded-full backdrop-blur-xs flex items-center justify-center text-[#F5F0E9] shadow-xs border border-[#F5F0E9]/15"
                style={{ backgroundColor: `${t.primary}cc` }}
              >
                <Sparkles size={11} />
              </div>
              <div
                className="w-6 h-6 rounded-full backdrop-blur-xs flex items-center justify-center text-[#F5F0E9] shadow-xs border border-[#F5F0E9]/15"
                style={{ backgroundColor: `${t.accent}cc` }}
              >
                <BookOpen size={11} />
              </div>
            </div>
            <div
              className="w-6 h-6 rounded-full backdrop-blur-xs flex items-center justify-center text-[#F5F0E9] shadow-xs border border-[#F5F0E9]/15"
              style={{ backgroundColor: `${t.primary}cc` }}
            >
              <Layers size={11} />
            </div>
          </div>

          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'courseware': {
      const { line1, line2 } = getLines('Learning', 'Module');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-3 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/20 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span
              className="text-[13px] font-serif font-bold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            <span
              className="text-[13px] font-serif font-bold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line2 || 'Curriculum Module'}
            </span>
            <span
              className="text-[8px] font-sans font-semibold block pt-0.5 truncate"
              style={{ color: t.subText }}
            >
              {displayDate}
            </span>
          </div>

          {/* Flowing Landscape Hills */}
          <div className="absolute inset-0 pointer-events-none flex items-end">
            <svg viewBox="0 0 100 80" className="w-full h-1/2" preserveAspectRatio="none" fill="none">
              <path d="M0,40 Q30,10 65,35 T100,20 L100,80 L0,80 Z" fill={t.secondary} opacity="0.45" />
              <path d="M0,50 Q45,25 75,55 T100,45 L100,80 L0,80 Z" fill={t.accent} opacity="0.65" />
              <path d="M0,62 Q35,45 70,60 T100,52 L100,80 L0,80 Z" fill={t.primary} opacity="0.9" />
            </svg>
          </div>

          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'submission': {
      const { line1, line2 } = getLines('Call', 'for Papers');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-3 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/20 to-transparent pointer-events-none z-20" />

          {/* Top Title with Accent Line */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-1">
            <span
              className="text-[13px] font-serif font-bold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            <span
              className="text-[13px] font-serif font-bold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line2 || 'Conference Track'}
            </span>
            <div
              className="w-7 h-[2px] rounded-full mt-1.5 opacity-80"
              style={{ backgroundColor: t.accent }}
            />
          </div>

          {/* Abstract Rising Wave */}
          <div className="absolute inset-0 pointer-events-none flex items-end">
            <svg viewBox="0 0 100 80" className="w-full h-1/2" preserveAspectRatio="none" fill="none">
              <path d="M0,42 C30,18 65,58 100,32 L100,80 L0,80 Z" fill={t.accent} opacity="0.5" />
              <path d="M0,55 C40,35 75,65 100,48 L100,80 L0,80 Z" fill={t.primary} opacity="0.95" />
            </svg>
          </div>

          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'photo':
    case 'image': {
      const { line1, line2 } = getLines('Featured', 'Publication');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-2.5 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            borderColor: t.borderLight
          }}
        >
          {/* Background Full-Bleed Photograph */}
          <div className="absolute inset-0 z-0">
            <img
              src={coverImage || '/campus_building.jpg'}
              alt={title || 'Cover'}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.src = '/home/bg.png';
              }}
            />
            {/* Scrim Overlay Gradient */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-[#112250]/85 via-[#112250]/45 to-[#112250]/90"
            />
          </div>

          {/* Spine effect */}
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/55 via-[#F5F0E9]/15 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1 pt-0.5">
            <span className="text-[12px] font-serif font-bold leading-tight block truncate text-[#F5F0E9] drop-shadow-md">
              {line1}
            </span>
            <span className="text-[9.5px] font-sans font-medium leading-tight block truncate text-[#F5F0E9]/85 drop-shadow-sm">
              {line2 || ''}
            </span>
            <span
              className="text-[8px] font-mono block tracking-wider mt-1 opacity-90"
              style={{ color: t.secondary }}
            >
              {displayDate}
            </span>
          </div>

          {/* Bottom Badge */}
          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/20 shadow-xs backdrop-blur-xs"
              style={{
                backgroundColor: `${t.badgeBg}ee`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }

    case 'brochure':
    default: {
      const { line1, line2 } = getLines('SIET 2025', 'Conference');
      return (
        <div
          className={`relative w-full h-full rounded-xl overflow-hidden p-2.5 flex flex-col justify-between shadow-sm select-none group-hover:shadow-md transition-all duration-300 border ${className}`}
          style={{
            backgroundColor: t.lightBg,
            borderColor: t.borderLight
          }}
        >
          <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-[#112250]/15 via-[#F5F0E9]/15 to-transparent pointer-events-none z-20" />

          {/* Top Title */}
          <div className="relative z-10 space-y-0.5 pl-1">
            <span
              className="text-[11.5px] font-sans font-extrabold leading-tight block truncate"
              style={{ color: t.textColor }}
            >
              {line1}
            </span>
            <span
              className="text-[9.5px] font-sans font-medium leading-tight block truncate"
              style={{ color: t.subText }}
            >
              {line2 || 'Conference'}
            </span>
          </div>

          {/* Arched Architectural Window */}
          <div
            className="relative w-full h-[85px] rounded-t-full overflow-hidden shadow-xs my-auto border"
            style={{ borderColor: 'rgba(245, 240, 233, 0.8)' }}
          >
            <img
              src={coverImage || '/campus_building.jpg'}
              alt={title || 'Resource Brochure'}
              className="w-full h-full object-cover object-bottom group-hover:scale-110 transition-transform duration-700"
              onError={(e) => {
                e.currentTarget.src = '/home/bg.png';
              }}
            />
            <div
              className="absolute inset-0 bg-gradient-to-t via-transparent to-transparent"
              style={{
                backgroundImage: `linear-gradient(to top, ${t.primary}88, transparent)`
              }}
            />
          </div>

          {/* Bottom Badge */}
          <div className="relative z-10 self-center">
            <span
              className="px-2.5 py-0.5 rounded-full text-[7.5px] font-bold tracking-widest uppercase border border-[#F5F0E9]/15 shadow-xs"
              style={{
                backgroundColor: `${t.badgeBg}dd`,
                color: t.badgeText
              }}
            >
              {displayBadge}
            </span>
          </div>
        </div>
      );
    }
  }
}
