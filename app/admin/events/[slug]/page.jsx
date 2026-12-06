'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Camera,
  Calendar,
  Clock,
  MapPin,
  Users,
  CalendarPlus,
  User,
  Projector,
  FlaskConical,
  Network,
  GraduationCap,
  Briefcase,
  Monitor,
  Building,
  Microscope,
  Sparkles,
  Download,
  Mail,
  ExternalLink,
  Edit3,
  X,
  Star,
  Mic,
  ArrowRight,
  Eye,
  SlidersHorizontal,
  ZoomIn,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  Paperclip,
  FileText
} from 'lucide-react';
import ImageUploader from '../../../../components/admin/ImageUploader';
import PdfUploader from '../../../../components/admin/PdfUploader';
import { slugify } from '../../../../lib/slug';
import LoadingSpinner from '../../../../components/LoadingSpinner';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

const SectionTag = React.memo(function SectionTag({ label, light = false }) {
  return (
    <div
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 ${
        light
          ? 'bg-[#F5F0E9]/10 text-[#F5F0E9]/90 border border-[#F5F0E9]/15'
          : 'bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${light ? 'bg-[#E0C58F]' : 'bg-[#112250]'}`} />
      {label}
    </div>
  );
});

const Em = React.memo(function Em({ children }) {
  return (
    <span
      style={{
        fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif",
        fontStyle: 'italic',
        fontWeight: 400,
      }}
      className="text-[#3C507D] font-normal"
    >
      {children}
    </span>
  );
});

const Dots = React.memo(function Dots({ rows = 5, cols = 8, className = '' }) {
  return (
    <div className={`grid gap-2 pointer-events-none select-none ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 3px)` }}>
      {Array.from({ length: rows * cols }).map((_, i) => (
        <span key={i} className="w-[3px] h-[3px] rounded-full bg-[#3C507D]/45" />
      ))}
    </div>
  );
});

const Swirl = React.memo(function Swirl({ className = '' }) {
  return (
    <div className={`absolute pointer-events-none rounded-full bg-gradient-to-br from-[#3C507D]/20 via-[#E0C58F]/15 to-transparent blur-3xl ${className}`} />
  );
});

/* Precomputed static streaks for zero-overhead background render */
const OCEAN_COLORS = ['#F5F0E9', '#D9CBC2', '#3C507D', '#112250', '#E0C58F', '#3C507D'];
const OCEAN_STREAKS = Array.from({ length: 40 }, (_, i) => ({
  d: `M -150 ${20 + i * 14} C 250 ${-80 + i * 12}, 650 ${240 - i * 3}, 1350 ${60 + i * 16}`,
  c: OCEAN_COLORS[(i * 5) % OCEAN_COLORS.length],
  w: 5 + ((i * 7) % 26),
  o: 0.25 + ((i * 13) % 50) / 100,
}));

/* Silky ocean streaks background for the hero matching Home & About page */
const OceanWaves = React.memo(function OceanWaves() {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full pointer-events-none select-none opacity-90" fill="none">
      <defs>
        <linearGradient id="ocean-base-admin-events" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5F0E9" />
          <stop offset="0.45" stopColor="#D9CBC2" />
          <stop offset="1" stopColor="#3C507D" />
        </linearGradient>
        <filter id="ocean-blur-admin-events"><feGaussianBlur stdDeviation="8" /></filter>
      </defs>
      <rect width="1200" height="600" fill="url(#ocean-base-admin-events)" />
      <g filter="url(#ocean-blur-admin-events)">
        {OCEAN_STREAKS.map((s, i) => (
          <path key={i} d={s.d} stroke={s.c} strokeWidth={s.w} opacity={s.o} strokeLinecap="round" />
        ))}
      </g>
    </svg>
  );
});

/* Auto-resizing textarea that expands naturally as sentences get longer */
const AutoResizeTextarea = React.memo(function AutoResizeTextarea({
  value = '',
  onChange,
  className = '',
  minRows = 1,
  style = {},
  ...props
}) {
  const textareaRef = React.useRef(null);

  const resize = React.useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  React.useLayoutEffect(() => {
    resize();
  }, [value, resize]);

  return (
    <textarea
      ref={textareaRef}
      rows={minRows}
      value={value || ''}
      onChange={(e) => {
        onChange?.(e);
        resize();
      }}
      className={`overflow-hidden resize-none ${className}`}
      style={style}
      {...props}
    />
  );
});

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

// Helper to convert dateDay, dateMonth, dateYear to 'YYYY-MM-DD' for <input type="date" />
const getIsoDate = (day, monthStr, year) => {
  if (!day || !monthStr || !year) return '';
  let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  if (mIdx === -1) {
    const numM = parseInt(monthStr, 10);
    if (!isNaN(numM) && numM >= 1 && numM <= 12) {
      mIdx = numM - 1;
    } else {
      const fullDate = new Date(`${monthStr} 1, 2000`);
      if (!isNaN(fullDate.getTime())) {
        mIdx = fullDate.getMonth();
      }
    }
  }
  if (mIdx === -1) return '';
  const mm = String(mIdx + 1).padStart(2, '0');
  const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const dd = isNaN(dNum) ? '01' : String(dNum).padStart(2, '0');
  const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  const yyyy = isNaN(yNum) ? '2025' : String(yNum);
  return `${yyyy}-${mm}-${dd}`;
};

// Helper to convert time string to 'HH:mm' for <input type="time" />
const getTime24 = (timeStr) => {
  if (!timeStr) return '';
  const match = String(timeStr).match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!match) return '';
  let hours = parseInt(match[1], 10);
  const mins = match[2];
  const ampm = match[3] ? match[3].toUpperCase() : null;
  if (ampm === 'PM' && hours < 12) hours += 12;
  if (ampm === 'AM' && hours === 12) hours = 0;
  return `${String(hours).padStart(2, '0')}:${mins}`;
};

// Helper to convert closing date string into 'YYYY-MM-DD' for date input (handles DD/MM/YYYY, DD-MM-YYYY, etc.)
const getIsoDateFromClosing = (str) => {
  if (!str) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const ddmmyyyyMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (ddmmyyyyMatch) {
    const dd = String(ddmmyyyyMatch[1]).padStart(2, '0');
    const mm = String(ddmmyyyyMatch[2]).padStart(2, '0');
    const yyyy = ddmmyyyyMatch[3];
    return `${yyyy}-${mm}-${dd}`;
  }
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }
  return '';
};

// Helper to format any dateDay, dateMonth, dateYear cleanly into DD/MM/YYYY
const formatDateDDMMYYYY = (day, monthStr, year) => {
  if (!day && !monthStr && !year) return 'DD/MM/YYYY';
  let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  let mm = '';
  if (mIdx !== -1) {
    mm = String(mIdx + 1).padStart(2, '0');
  } else {
    const numM = parseInt(monthStr, 10);
    if (!isNaN(numM) && numM >= 1 && numM <= 12) {
      mm = String(numM).padStart(2, '0');
    } else {
      mm = '01';
    }
  }
  const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
  const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
  return `${dd}/${mm}/${yyyy}`;
};

export default function AdminLiveEventPlatformEditor({ params }) {
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : params;
  const eventSlugOrId = resolvedParams?.slug || resolvedParams?.id || '1';
  const router = useRouter();

  const [authChecking, setAuthChecking] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ show: false, type: '', message: '' });
  const [registrations, setRegistrations] = useState([]);

  // Registration Pagination
  const [registrationPage, setRegistrationPage] = useState(1);
  const regsPerPage = 10;
  const totalRegPages = Math.ceil(registrations.length / regsPerPage) || 1;
  const currentRegistrations = registrations.slice(
    (registrationPage - 1) * regsPerPage,
    registrationPage * regsPerPage
  );

  // Base Event Fields (Loaded live from database)
  const [baseEvent, setBaseEvent] = useState({
    id: null,
    slug: '',
    title: '',
    subtitle: '',
    dateDay: '',
    dateMonth: '',
    dateYear: '',
    category: '',
    imageUrl: '',
    filterType: 'Conferences'
  });

  // Deep Details State (Loaded live from database)
  const [details, setDetails] = useState({
    time: '',
    venue: '',
    mode: '',
    organizedBy: '',
    chiefGuest: '',
    inauguration: '',
    closingDate: '',
    aboutText: '',
    highlights: [],
    speakers: [],
    resources: []
  });

  // Image Modal state for changing Hero Image or Speaker Photo
  const [imageModal, setImageModal] = useState({
    isOpen: false,
    target: null, // 'hero' | { type: 'speaker', index: number }
    currentUrl: '',
    category: 'events',
    title: 'Update Image'
  });

  // PDF Document Modal state for Event Resources
  const [pdfModal, setPdfModal] = useState({
    isOpen: false,
    resourceIndex: null,
    currentUrl: '',
    title: 'Upload / Attach Resource Document (Cloudinary)'
  });

  // Delete Event Confirmation State
  const [deleteModal, setDeleteModal] = useState({ show: false, deleting: false });

  // Highlight Icon Picker State
  const [openIconPickerIdx, setOpenIconPickerIdx] = useState(null);
  const AVAILABLE_ICONS = ['Star', 'User', 'Users', 'MapPin', 'Clock', 'Calendar', 'Building', 'Mic', 'Projector', 'FlaskConical', 'Network', 'GraduationCap', 'Briefcase', 'Monitor', 'Microscope', 'Sparkles'];

  // Drag to adjust image position state with requestAnimationFrame throttling for 60fps smoothness
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = React.useRef({ x: 0, y: 0, pos: { x: 50, y: 50 } });
  const rafRef = React.useRef(null);

  const parsePosition = (posStr) => {
    if (!posStr) return { x: 50, y: 50 };
    if (posStr === 'left center') return { x: 0, y: 50 };
    const parts = posStr.split(' ');
    let x = 50, y = 50;
    if (parts[0]) x = parseFloat(parts[0]) || 50;
    if (parts[1]) y = parseFloat(parts[1]) || 50;
    return { x, y };
  };

  const handlePointerDown = (e) => {
    setIsDragging(true);
    const startPos = parsePosition(heroSettings.objectPosition);
    dragStartRef.current = { x: e.clientX, y: e.clientY, pos: startPos };
    try {
      e.target.setPointerCapture(e.pointerId);
    } catch (_) {}
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const sensitivity = 0.2;
    let newX = dragStartRef.current.pos.x - (dx * sensitivity);
    let newY = dragStartRef.current.pos.y - (dy * sensitivity);
    newX = Math.max(0, Math.min(100, newX));
    newY = Math.max(0, Math.min(100, newY));

    // Throttle React state dispatch to animation frames for zero micro-stutter
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      updateHeroSetting('objectPosition', `${newX.toFixed(2)}% ${newY.toFixed(2)}%`);
    });
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    try {
      e.target.releasePointerCapture(e.pointerId);
    } catch (_) {}
  };

  const [heroDateInput, setHeroDateInput] = useState('');

  useEffect(() => {
    setHeroDateInput(formatDateDDMMYYYY(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear));
  }, [baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear]);

  // Hero Image Adjustments
  const defaultHeroSettings = {
    objectPosition: 'left center',
    scale: 100,
    opacity: 100,
    widthPercent: 55,
    showOnMobile: false
  };

  const heroSettings = {
    ...defaultHeroSettings,
    ...(details.heroSettings || {})
  };

  const updateHeroSetting = (field, value) => {
    setDetails(prev => ({
      ...prev,
      heroSettings: {
        ...defaultHeroSettings,
        ...(prev.heroSettings || {}),
        [field]: value
      }
    }));
  };

  const resetHeroSettings = () => {
    setDetails(prev => ({
      ...prev,
      heroSettings: { ...defaultHeroSettings }
    }));
    showToast('info', 'Hero image adjustments reset to default');
  };

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 4000);
  };

  // High-performance concurrent loading: auth verification + event payload + registrations
  useEffect(() => {
    let isMounted = true;
    async function verifyAuthAndFetch() {
      try {
        if (!eventSlugOrId) return;

        // Fetch auth and data in parallel to eliminate sequential roundtrips
        const [authRes, eventRes, regRes] = await Promise.all([
          fetch('/api/admin/check', { cache: 'no-store' }),
          fetch(`/api/events/${encodeURIComponent(eventSlugOrId)}`, { cache: 'no-store' }),
          fetch(`/api/events/${encodeURIComponent(eventSlugOrId)}/register`, { cache: 'no-store' })
        ]);

        if (!authRes.ok) {
          router.replace('/admin/login');
          return;
        }

        if (!isMounted) return;

        if (eventRes.ok) {
          const data = await eventRes.json();
          setBaseEvent({
            id: data.id,
            slug: data.slug || '',
            dateDay: data.dateDay || '',
            dateMonth: data.dateMonth || '',
            dateYear: data.dateYear || '',
            category: data.category || 'EVENT',
            title: data.title || '',
            subtitle: data.subtitle || '',
            imageUrl: data.imageUrl || '',
            filterType: data.filterType || 'Conferences'
          });

          if (data.details) {
            setDetails({
              time: data.details.time || '',
              venue: data.details.venue || '',
              mode: data.details.mode || '',
              organizedBy: data.details.organizedBy || '',
              chiefGuest: data.details.chiefGuest || '',
              inauguration: data.details.inauguration || '',
              closingDate: data.details.closingDate || '',
              aboutText: data.details.aboutText || '',
              highlights: Array.isArray(data.details.highlights) ? data.details.highlights : [],
              speakers: Array.isArray(data.details.speakers) ? data.details.speakers : [],
              resources: Array.isArray(data.details.resources) ? data.details.resources : [],
              heroSettings: data.details.heroSettings || {}
            });
          }
        } else {
          showToast('error', 'Event not found in database');
        }

        if (regRes.ok) {
          const regData = await regRes.json();
          setRegistrations(Array.isArray(regData) ? regData : []);
        }
      } catch (err) {
        console.error('Fetch error:', err);
      } finally {
        if (isMounted) {
          setAuthChecking(false);
          setLoading(false);
        }
      }
    }
    verifyAuthAndFetch();
    return () => { isMounted = false; };
  }, [router, eventSlugOrId]);

  // Save All Changes to Database & Return to Events List
  const handleSave = async () => {
    setSaving(true);
    try {
      const finalSlug = baseEvent.slug || slugify(baseEvent.title);
      const payload = {
        ...baseEvent,
        slug: finalSlug,
        details: details
      };
      const res = await fetch('/api/events', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to save event updates');
      const updated = await res.json();
      if (updated.slug) {
        setBaseEvent(prev => ({ ...prev, slug: updated.slug }));
      }
      showToast('success', 'Changes saved! Returning to events...');
      router.push('/admin/events');
    } catch (err) {
      showToast('error', err.message);
      setSaving(false);
    }
  };

  // Global Ctrl+S / Cmd+S shortcut for instantaneous desktop-grade saving
  const handleSaveRef = React.useRef(handleSave);
  handleSaveRef.current = handleSave;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        handleSaveRef.current?.();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Delete event permanently from inside the editor
  const handleConfirmDeleteEvent = async () => {
    setDeleteModal(prev => ({ ...prev, deleting: true }));
    try {
      const targetId = baseEvent?.id;
      const targetSlug = baseEvent?.slug || eventSlugOrId;
      const queryParams = new URLSearchParams();
      if (targetId != null) queryParams.set('id', String(targetId));
      if (targetSlug) queryParams.set('slug', String(targetSlug));

      const res = await fetch(`/api/events?${queryParams.toString()}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: targetId, slug: targetSlug })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete event');
      }

      showToast('success', 'Event deleted! Redirecting to events list...');
      router.push('/admin/events');
    } catch (err) {
      setDeleteModal({ show: false, deleting: false });
      showToast('error', err.message || 'Failed to delete event');
    }
  };

  // Live Date & Time Handlers
  const handleDateChange = (isoVal) => {
    if (!isoVal) {
      setBaseEvent(prev => ({ ...prev, dateDay: '', dateMonth: '', dateYear: '' }));
      return;
    }
    const [year, monthNum, dayNum] = isoVal.split('-');
    if (year && monthNum && dayNum) {
      const monthIdx = parseInt(monthNum, 10) - 1;
      const day = String(parseInt(dayNum, 10));
      const month = MONTHS[monthIdx] || 'JAN';
      setBaseEvent(prev => ({
        ...prev,
        dateDay: day,
        dateMonth: month,
        dateYear: year
      }));
    }
  };

  const handleTimeChange = (time24) => {
    if (!time24) {
      setDetails(prev => ({ ...prev, time: '' }));
      return;
    }
    const [hStr, mins] = time24.split(':');
    let hours = parseInt(hStr, 10);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    let h12 = hours % 12;
    if (h12 === 0) h12 = 12;
    const formatted = `${String(h12).padStart(2, '0')}:${mins} ${ampm} Onwards`;
    setDetails(prev => ({ ...prev, time: formatted }));
  };

  const handleClosingDateChange = (isoVal) => {
    if (!isoVal) {
      setDetails(prev => ({ ...prev, closingDate: '' }));
      return;
    }
    const [yyyy, mm, dd] = isoVal.split('-');
    if (yyyy && mm && dd) {
      const day = String(parseInt(dd, 10)).padStart(2, '0');
      const month = String(parseInt(mm, 10)).padStart(2, '0');
      const formatted = `${day}/${month}/${yyyy}`;
      setDetails(prev => ({ ...prev, closingDate: formatted }));
    }
  };

  // Speaker Handlers
  const addSpeaker = () => {
    setDetails(prev => ({
      ...prev,
      speakers: [
        ...(prev.speakers || []),
        {
          name: '',
          role: '',
          organization: '',
          bio: '',
          imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop'
        }
      ]
    }));
  };

  const updateSpeaker = (index, field, value) => {
    const updated = [...(details.speakers || [])];
    updated[index][field] = value;
    setDetails(prev => ({ ...prev, speakers: updated }));
  };

  const removeSpeaker = (index) => {
    const updated = [...(details.speakers || [])];
    updated.splice(index, 1);
    setDetails(prev => ({ ...prev, speakers: updated }));
  };

  const HIGHLIGHT_PRESETS = [
    { title: 'Global Keynotes', desc: 'Addresses by eminent national and international STEM leaders.', icon: 'Mic' },
    { title: 'Hands-on Workshops', desc: 'Interactive lab sessions, robotics, and sustainable toolkits.', icon: 'FlaskConical' },
    { title: 'Research Paper Tracks', desc: 'Peer-reviewed presentations across educational technology.', icon: 'Projector' },
    { title: 'Certificate of Participation', desc: 'Official certification awarded to registered participants.', icon: 'GraduationCap' },
    { title: 'Panel Discussions', desc: 'Interactive dialogues with educators and policymakers.', icon: 'Users' },
    { title: 'Live Expo & Demos', desc: 'Project demonstrations and learning engineering showcases.', icon: 'Monitor' },
    { title: 'STEM Activity Kits', desc: 'Practical science and coding kits provided during sessions.', icon: 'Sparkles' },
    { title: 'Networking & Mentorship', desc: 'Peer collaboration and faculty mentoring opportunities.', icon: 'Network' }
  ];

  const toggleHighlightPreset = (preset) => {
    setDetails(prev => {
      const current = prev.highlights || [];
      const exists = current.some(h => (h.title || '').trim().toLowerCase() === preset.title.toLowerCase());
      if (exists) {
        return {
          ...prev,
          highlights: current.filter(h => (h.title || '').trim().toLowerCase() !== preset.title.toLowerCase())
        };
      }
      return {
        ...prev,
        highlights: [...current, { title: preset.title, desc: preset.desc, icon: preset.icon }]
      };
    });
  };

  // Highlights Handlers
  const addHighlight = () => {
    setDetails(prev => ({
      ...prev,
      highlights: [
        ...(prev.highlights || []),
        { title: 'New Highlight', desc: 'Brief highlight description', icon: 'Star' }
      ]
    }));
  };

  const updateHighlight = (index, field, value) => {
    const updated = [...(details.highlights || [])];
    updated[index][field] = value;
    setDetails(prev => ({ ...prev, highlights: updated }));
  };

  const removeHighlight = (index) => {
    const updated = [...(details.highlights || [])];
    updated.splice(index, 1);
    setDetails(prev => ({ ...prev, highlights: updated }));
  };

  // Resource Handlers
  const addResource = () => {
    setDetails(prev => ({
      ...prev,
      resources: [
        ...(prev.resources || []),
        { title: 'Event Brochure & Agenda', type: 'PDF Document (1.5 MB)', link: '#' }
      ]
    }));
  };

  const updateResource = (index, field, value) => {
    const updated = [...(details.resources || [])];
    updated[index][field] = value;
    setDetails(prev => ({ ...prev, resources: updated }));
  };

  const removeResource = (index) => {
    const updated = [...(details.resources || [])];
    updated.splice(index, 1);
    setDetails(prev => ({ ...prev, resources: updated }));
  };

  // Helper to safely render dynamic icons
  const renderIcon = (iconName, size = 22, className = '') => {
    const IconComponent = {
      'Star': Star, 'User': User, 'Users': Users, 'MapPin': MapPin, 'Clock': Clock,
      'Calendar': Calendar, 'Building': Building, 'Mic': Mic, 'Projector': Projector,
      'FlaskConical': FlaskConical, 'Network': Network, 'GraduationCap': GraduationCap,
      'Briefcase': Briefcase, 'Monitor': Monitor, 'Microscope': Microscope, 'Sparkles': Sparkles
    }[iconName] || Star;
    return <IconComponent size={size} strokeWidth={1.5} className={className} />;
  };

  // Open Image Upload Modal
  const openHeroImageModal = () => {
    setImageModal({
      isOpen: true,
      target: 'hero',
      currentUrl: baseEvent.imageUrl,
      category: 'event',
      title: 'Update Main Event Hero Poster'
    });
  };

  const openSpeakerImageModal = (index) => {
    const current = details.speakers?.[index]?.imageUrl || '';
    setImageModal({
      isOpen: true,
      target: { type: 'speaker', index },
      currentUrl: current,
      category: 'event/users',
      title: `Update Photo for ${details.speakers?.[index]?.name || 'Speaker'}`
    });
  };

  const handleImageModalSave = (newUrl) => {
    if (imageModal.target === 'hero') {
      setBaseEvent(prev => ({ ...prev, imageUrl: newUrl }));
    } else if (imageModal.target?.type === 'speaker') {
      updateSpeaker(imageModal.target.index, 'imageUrl', newUrl);
    }
    setImageModal(prev => ({ ...prev, isOpen: false }));
  };

  const openPdfModal = (index) => {
    const r = details.resources?.[index];
    setPdfModal({
      isOpen: true,
      resourceIndex: index,
      currentUrl: r?.link && r.link !== '#' ? r.link : '',
      title: `Attach PDF Document for ${r?.title || 'Resource'}`
    });
  };

  const handlePdfModalSave = (newUrl) => {
    if (pdfModal.resourceIndex !== null) {
      updateResource(pdfModal.resourceIndex, 'link', newUrl);
    }
    setPdfModal(prev => ({ ...prev, isOpen: false }));
    showToast('success', 'Document linked and saved to Cloudinary!');
  };

  if (authChecking || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message="Loading Live Event Editor..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-32 pt-20 sm:pt-24 relative overflow-hidden">

      {/* Ambient background glows & patterns */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#3C507D]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#E0C58F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-[#D9CBC2]/30 rounded-full blur-3xl pointer-events-none" />
      <Dots className="absolute top-28 left-8" />
      <Swirl className="absolute top-44 right-12 w-48" />

      {/* Toast */}
      {toast.show && (
        <div className={`fixed bottom-6 right-6 z-[80] px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border transition-all duration-300 animate-in fade-in slide-in-from-bottom-3 ${
          toast.type === 'success'
            ? 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F] shadow-[0_15px_40px_rgba(17,34,80,0.18)]'
            : 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F] shadow-xl'
        }`}>
          {toast.type === 'success' ? <CheckCircle2 size={22} className="text-[#3C507D]" /> : <AlertCircle size={22} className="text-[#E0C58F]" />}
          <span className="font-bold text-sm">{toast.message}</span>
        </div>
      )}

      {/* ============================================================ */}
      {/* STICKY ACTION CONTROLLER DOCKED BELOW ADMIN NAVBAR */}
      {/* ============================================================ */}
      <div className="sticky top-18 z-40 bg-[#F5F0E9]/85 backdrop-blur-xl border-b border-[#D9CBC2] shadow-[0_4px_20px_rgba(17,34,80,0.06)]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <Link
              href="/admin/events"
              className="px-3.5 py-2 bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 rounded-xl text-[#112250] hover:text-[#3C507D] transition-all border border-[#D9CBC2] flex items-center gap-1.5 text-xs font-bold shadow-2xs hover:border-[#3C507D]/40"
              title="Return to Events Timeline"
            >
              <ArrowLeft size={16} />
              <span className="hidden md:inline">Back to Events</span>
            </Link>

            <div className="h-5 w-px bg-[#D9CBC2] hidden sm:block" />

            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#E0C58F] animate-pulse" />
              <span className="text-xs font-black uppercase tracking-wider text-[#112250]">
                Live Platform Editor
              </span>
              <span className="hidden lg:inline text-[11px] font-medium text-[#3C507D] bg-[#E0C58F]/35 px-2.5 py-0.5 rounded-full border border-[#E0C58F]">
                Click any element to edit directly
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setDeleteModal({ show: true, deleting: false })}
              className="px-3.5 py-2 bg-[#D9CBC2]/35 hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] font-bold text-xs rounded-xl flex items-center gap-1.5 border border-[#D9CBC2] hover:border-[#112250] shadow-2xs transition-colors cursor-pointer"
              title="Delete this event permanently"
            >
              <Trash2 size={14} />
              <span className="hidden sm:inline">Delete Event</span>
            </button>

            <Link
              href={`/events/${baseEvent.slug || eventSlugOrId}`}
              target="_blank"
              className="px-3.5 py-2 bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] hover:text-[#3C507D] font-bold text-xs rounded-xl flex items-center gap-1.5 border border-[#D9CBC2] shadow-2xs transition-colors"
            >
              <Eye size={14} />
              <span className="hidden sm:inline">View Public Page</span>
            </Link>

            <button
              onClick={handleSave}
              disabled={saving}
              title="Save all changes and return to events list (Shortcut: Ctrl + S or Cmd + S)"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-black text-xs flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.28)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
            >
              {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
              <span>{saving ? 'Saving...' : 'Save & Return to Events'}</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] bg-[#F5F0E9]/20 rounded text-[#F5F0E9] font-mono font-medium ml-0.5">
                Ctrl+S
              </kbd>
            </button>
          </div>

        </div>
      </div>

      {/* ============================================================ */}
      {/* 1. HERO SECTION (Matching About page hero & Home design)     */}
      {/* ============================================================ */}
      <section className="relative overflow-hidden min-h-[580px] sm:min-h-[660px] flex flex-col justify-center pt-8 pb-16">

        {/* Silky Ocean Streaks Backdrop behind hero (matching Home & About) */}
        <div 
          className="absolute inset-y-0 right-0 w-full lg:w-[68%] pointer-events-none z-0 opacity-40"
          style={{
            maskImage: 'linear-gradient(to right, #112250 0%, #112250 20%, transparent 60%)',
            WebkitMaskImage: 'linear-gradient(to right, #112250 0%, #112250 20%, transparent 60%)'
          }}
        >
          <OceanWaves />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] via-[#F5F0E9]/60 to-transparent" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F5F0E9] via-[#F5F0E9]/85 to-transparent pointer-events-none" />

        {/* Natural Environment Blend Container (Full Bleed Right with Ultra-Smooth Feathered Blend) */}
        {baseEvent.imageUrl && (
          <div 
            className="absolute top-0 right-0 h-full min-h-[520px] lg:h-[620px] xl:h-[670px] w-full lg:w-[68%] xl:w-[64%] pointer-events-none z-0 overflow-hidden select-none hidden lg:block transition-all duration-500"
            style={{
              maskImage: 'linear-gradient(to right, transparent 0%, transparent 14%, rgba(17,34,80,0.03) 24%, rgba(17,34,80,0.14) 36%, rgba(17,34,80,0.4) 50%, rgba(17,34,80,0.76) 66%, rgba(17,34,80,0.95) 82%, #112250 100%)',
              WebkitMaskImage: 'linear-gradient(to right, transparent 0%, transparent 14%, rgba(17,34,80,0.03) 24%, rgba(17,34,80,0.14) 36%, rgba(17,34,80,0.4) 50%, rgba(17,34,80,0.76) 66%, rgba(17,34,80,0.95) 82%, #112250 100%)'
            }}
          >
            <img
              src={baseEvent.imageUrl}
              alt={baseEvent.title || "Event Poster"}
              className="w-full h-full object-cover object-left-center transition-all duration-300"
              onError={(e) => { e.currentTarget.src = "/events/e1.png"; }}
            />
            {/* Edge Fading layers to blend smoothly with canvas */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] via-[#F5F0E9]/70 via-[20%] to-transparent to-[70%] w-full h-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 right-0 h-44 bg-gradient-to-t from-[#F5F0E9] via-[#F5F0E9]/85 via-[35%] to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-[#F5F0E9] to-transparent pointer-events-none" />
          </div>
        )}

        {/* Decorative ring + dots on the left edge */}
        <div className="hidden lg:block absolute -left-[270px] top-[22%] w-[320px] h-[320px] rounded-full border border-[#3C507D]/30 pointer-events-none" />
        <div className="hidden lg:block absolute left-[80px] top-[60%] w-2.5 h-2.5 rounded-full bg-[#112250] pointer-events-none" />
        <Dots rows={8} cols={5} className="hidden lg:grid absolute left-3 bottom-16 pointer-events-none" />

        <div className="relative max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 z-10 pt-4 w-full my-auto">

          {/* FLOATING ACTION BUTTONS ON TOP-RIGHT */}
          <div className="hidden lg:flex absolute top-6 right-6 lg:right-10 z-30 items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={openHeroImageModal}
              className="px-4 py-2.5 rounded-2xl bg-[#F5F0E9]/95 hover:bg-[#F5F0E9] text-[#112250] text-xs font-bold shadow-[0_8px_30px_rgba(17,34,80,0.15)] border border-[#D9CBC2] flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer backdrop-blur-md"
              title="Upload new image from device or URL"
            >
              <Camera size={15} className="text-[#3C507D]" />
              <span>Change Poster</span>
            </button>
          </div>

          {/* Mobile View Hero Banner (when showOnMobile is enabled) */}
          {heroSettings.showOnMobile && (
            <div className="lg:hidden w-full h-56 sm:h-64 rounded-[2rem] overflow-hidden mb-5 border border-[#D9CBC2] shadow-md relative">
              <img
                src={baseEvent.imageUrl}
                alt={baseEvent.title}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className={`w-full h-full object-cover ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                style={{
                  objectPosition: heroSettings.objectPosition,
                  transform: `scale(${heroSettings.scale / 100})`,
                  opacity: heroSettings.opacity / 100,
                  transition: isDragging ? 'none' : 'all 0.2s ease-out'
                }}
                onError={(e) => { e.currentTarget.src = "/events/e1.png"; }}
                title="Drag to adjust image position"
              />
            </div>
          )}

          {/* Mobile Action Controls */}
          <div className="lg:hidden mb-4 p-4 bg-[#F5F0E9]/95 backdrop-blur-md rounded-2xl border border-[#D9CBC2] flex items-center justify-between gap-2 shadow-xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#D9CBC2]/30 border border-[#D9CBC2] shrink-0">
                <img src={baseEvent.imageUrl} alt="Poster" className="w-full h-full object-cover" />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-[#112250] block truncate">Hero Poster Image</span>
                <span className="text-[10px] text-[#3C507D] font-mono block">{heroSettings.objectPosition} • {heroSettings.scale}%</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={openHeroImageModal}
                className="px-3 py-1.5 bg-[#E0C58F]/35 hover:bg-[#E0C58F]/50 text-[#112250] text-xs font-bold rounded-lg flex items-center gap-1 border border-[#E0C58F]"
              >
                <Camera size={12} />
                <span>Change</span>
              </button>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 min-h-[500px] lg:min-h-[600px] xl:min-h-[650px] items-center pb-12 lg:pb-0 pointer-events-none">

            <div className="lg:col-span-7 space-y-6 lg:pr-10 pt-4 pointer-events-auto">

              {/* Breadcrumbs */}
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#3C507D]">
                <Sparkles size={14} className="text-[#3C507D]" />
                <Link href="/" className="hover:text-[#112250] transition-colors cursor-pointer">Home</Link>
                <span className="text-[#D9CBC2]">&gt;</span>
                <Link href="/admin/events" className="hover:text-[#112250] transition-colors cursor-pointer">Events</Link>
                <span className="text-[#D9CBC2]">&gt;</span>
                <span className="text-[#112250] font-bold line-clamp-1 max-w-[200px] sm:max-w-xs">{baseEvent.title || 'Event Details'}</span>
              </div>

              {/* Category Tag & Slug (Directly Editable) */}
              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="text"
                  value={baseEvent.category}
                  onChange={(e) => setBaseEvent({ ...baseEvent, category: e.target.value.toUpperCase() })}
                  title="Click to edit category badge"
                  className="inline-flex px-3.5 py-1 rounded-full bg-[#E0C58F]/35 text-[#112250] text-[10.5px] font-bold uppercase tracking-widest border border-[#E0C58F] outline-none focus:outline-none focus:ring-2 focus:ring-[#3C507D]/25 transition-all cursor-text max-w-[170px]"
                />
                <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5F0E9]/95 backdrop-blur-md border border-[#D9CBC2] text-xs font-mono text-[#3C507D] shadow-xs">
                  <span className="text-[#3C507D]/70 select-none text-[11px]">/events/</span>
                  <input
                    type="text"
                    value={baseEvent.slug || ''}
                    onChange={(e) => setBaseEvent({ ...baseEvent, slug: slugify(e.target.value) })}
                    placeholder="event-slug"
                    title="Click to customize event slug"
                    className="bg-transparent border-none outline-none font-bold text-[#112250] placeholder-[#3C507D]/55 text-[11px] w-36 sm:w-48"
                  />
                </div>
              </div>

              {/* Event Title (Directly Editable in-place with auto-expanding height) */}
              <div className="relative group/title">
                <AutoResizeTextarea
                  minRows={1}
                  value={baseEvent.title}
                  onChange={(e) => setBaseEvent({ ...baseEvent, title: e.target.value })}
                  placeholder="Enter event title..."
                  style={SERIF}
                  title="Click to edit event title directly"
                  className="w-full text-4xl sm:text-5xl lg:text-[3.2rem] font-normal text-[#112250] placeholder-[#3C507D]/55 leading-[1.12] tracking-tight max-w-2xl bg-transparent border-none focus:ring-0 outline-none focus:outline-none p-1 -ml-1 transition-all cursor-text"
                />
                <span className="absolute -top-3 right-4 opacity-0 group-hover/title:opacity-100 transition-opacity text-[10px] font-bold text-[#112250] bg-[#E0C58F]/40 px-2.5 py-0.5 rounded-full border border-[#E0C58F] pointer-events-none">
                  Click to edit title
                </span>
              </div>

              {/* Event Subtitle (Directly Editable in-place with auto-expanding box) */}
              <div className="relative group/sub">
                <AutoResizeTextarea
                  minRows={1}
                  value={baseEvent.subtitle}
                  onChange={(e) => setBaseEvent({ ...baseEvent, subtitle: e.target.value })}
                  placeholder="Enter event subtitle sentence..."
                  style={SERIF}
                  title="Click to edit subtitle sentence directly"
                  className="w-full text-xl sm:text-2xl italic text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-none focus:ring-0 outline-none focus:outline-none px-1 -ml-1 transition-all cursor-text font-normal"
                />
                <span className="absolute -top-3 right-4 opacity-0 group-hover/sub:opacity-100 transition-opacity text-[10px] font-bold text-[#112250] bg-[#E0C58F]/40 px-2.5 py-0.5 rounded-full border border-[#E0C58F] pointer-events-none">
                  Click to edit subtitle
                </span>
              </div>

              {/* 4 Quick Info Pills (Directly Editable in-place, clean frosted glass style) */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 sm:gap-4 pt-2 pb-4">

                {/* Date Pill (Hybrid Text Input + Hidden Date Picker) */}
                <div className="flex items-center gap-3 bg-[#F5F0E9]/95 backdrop-blur-xl px-4 py-3 rounded-2xl border border-[#D9CBC2] shadow-[0_8px_25px_rgba(17,34,80,0.06)] hover:border-[#3C507D]/45 hover:shadow-[0_12px_30px_rgba(17,34,80,0.12)] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 relative overflow-hidden">
                    <Calendar size={18} className="pointer-events-none" />
                    <input
                      type="date"
                      value={getIsoDate(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)}
                      onChange={(e) => handleDateChange(e.target.value)}
                      onClick={(e) => { try { e.target.showPicker(); } catch (err) { } }}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      title="Click to pick date from calendar"
                    />
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <input
                      type="text"
                      value={heroDateInput}
                      onChange={(e) => setHeroDateInput(e.target.value)}
                      onBlur={(e) => {
                        const str = e.target.value;
                        const parts = str.split(/[\/\-]/);
                        let d = parts[0] || '';
                        let m = parts[1] || '';
                        let y = parts[2] || '';
                        let mStr = m;
                        if (m && !isNaN(m)) {
                          const mIdx = parseInt(m, 10) - 1;
                          if (mIdx >= 0 && mIdx < 12) mStr = MONTHS[mIdx];
                        }
                        setBaseEvent(prev => ({ ...prev, dateDay: d, dateMonth: mStr, dateYear: y }));
                      }}
                      placeholder="DD/MM/YYYY"
                      title="Enter event date (DD/MM/YYYY)"
                      className="text-xs sm:text-[13px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent outline-none border-none focus:outline-none focus:ring-0 p-0 m-0 w-24 sm:w-28"
                    />
                    <div className="text-[10px] text-[#3C507D] font-bold uppercase tracking-wider">Date</div>
                  </div>
                </div>

                {/* Time Pill (Native Time Input Picker) */}
                <div className="flex items-center gap-3 bg-[#F5F0E9]/95 backdrop-blur-xl px-4 py-3 rounded-2xl border border-[#D9CBC2] shadow-[0_8px_25px_rgba(17,34,80,0.06)] hover:border-[#3C507D]/45 hover:shadow-[0_12px_30px_rgba(17,34,80,0.12)] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0">
                    <Clock size={18} />
                  </div>
                  <div className="min-w-0">
                    <input
                      type="time"
                      value={getTime24(details.time)}
                      onChange={(e) => handleTimeChange(e.target.value)}
                      title="Click to pick session time"
                      className="text-xs sm:text-[13px] font-bold text-[#112250] bg-transparent outline-none border-none focus:outline-none focus:ring-0 p-0 m-0 cursor-pointer block"
                    />
                    <div className="text-[10px] text-[#3C507D] font-bold uppercase tracking-wider truncate max-w-[130px]" title={details.time || 'Session Time'}>
                      {details.time || 'Time'}
                    </div>
                  </div>
                </div>

                {/* Venue Pill */}
                <div className="flex items-center gap-3 bg-[#F5F0E9]/95 backdrop-blur-xl px-4 py-3 rounded-2xl border border-[#D9CBC2] shadow-[0_8px_25px_rgba(17,34,80,0.06)] hover:border-[#3C507D]/45 hover:shadow-[0_12px_30px_rgba(17,34,80,0.12)] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={details.venue}
                      onChange={(e) => setDetails({ ...details, venue: e.target.value })}
                      className="w-32 sm:w-36 text-xs sm:text-[13px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent outline-none border-none focus:outline-none focus:ring-0 p-0 m-0 truncate"
                      placeholder="Thiruvananthapuram"
                      title="Venue"
                    />
                    <div className="text-[10px] text-[#3C507D] font-bold uppercase tracking-wider">Location</div>
                  </div>
                </div>

                {/* Mode Pill */}
                <div className="flex items-center gap-3 bg-[#F5F0E9]/95 backdrop-blur-xl px-4 py-3 rounded-2xl border border-[#D9CBC2] shadow-[0_8px_25px_rgba(17,34,80,0.06)] hover:border-[#3C507D]/45 hover:shadow-[0_12px_30px_rgba(17,34,80,0.12)] transition-all">
                  <div className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0">
                    <Users size={18} />
                  </div>
                  <div>
                    <input
                      type="text"
                      value={details.mode}
                      onChange={(e) => setDetails({ ...details, mode: e.target.value })}
                      className="w-28 sm:w-32 text-xs sm:text-[13px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent outline-none border-none focus:outline-none focus:ring-0 p-0 m-0 truncate"
                      placeholder="Hybrid Mode"
                      title="Mode"
                    />
                    <div className="text-[10px] text-[#3C507D] font-bold uppercase tracking-wider">Format</div>
                  </div>
                </div>

              </div>

              {/* Buttons Row (Preview) */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-3 shadow-[0_12px_26px_rgba(17,34,80,0.28)] pointer-events-none opacity-90"
                >
                  <span>Register Now (Preview)</span>
                  <ArrowRight size={13} />
                </button>

                <button
                  type="button"
                  className="px-7 py-3.5 rounded-full bg-[#F5F0E9]/95 border border-[#D9CBC2] text-[#112250] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.08)] pointer-events-none opacity-90"
                >
                  <Calendar size={14} className="text-[#3C507D]" />
                  <span>Add to Calendar (Preview)</span>
                </button>
              </div>

            </div>

            {/* Right Column: Signature 3D Crystal Glass Card */}
            <div className="lg:col-span-5 relative hidden sm:flex items-center justify-center lg:justify-end pointer-events-auto">
              <div className="relative w-[300px] sm:w-[340px] rounded-[1.8rem] p-6 sm:p-7 bg-gradient-to-br from-[#F5F0E9]/95 via-[#F5F0E9]/85 to-[#D9CBC2]/45 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_25px_60px_rgba(17,34,80,0.16),inset_0_1px_0_rgba(245,240,233,0.95)] hover:-translate-y-1 transition duration-300">
                <span className="absolute -top-3.5 -right-3.5 w-10 h-10 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#112250] flex items-center justify-center shadow-md">
                  <Sparkles size={18} />
                </span>

                {/* Event Poster Photo container inside the card with Change trigger */}
                {baseEvent.imageUrl && (
                  <div className="w-full h-44 rounded-2xl overflow-hidden mb-4 border border-[#D9CBC2] shadow-sm relative group/img">
                    <img
                      src={baseEvent.imageUrl}
                      alt={baseEvent.title || "Poster"}
                      className="w-full h-full object-cover"
                      onError={(e) => { e.currentTarget.src = "/events/e1.png"; }}
                    />
                    <button
                      type="button"
                      onClick={openHeroImageModal}
                      className="absolute inset-0 bg-[#112250]/70 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-[#F5F0E9] text-xs font-bold gap-1 cursor-pointer"
                    >
                      <Camera size={18} />
                      <span>Change Poster</span>
                    </button>
                  </div>
                )}

                <p className="text-[10px] font-bold tracking-[0.22em] text-[#3C507D] uppercase mb-1">
                  {baseEvent.dateMonth ? `${baseEvent.dateMonth} SESSION` : 'CENTRE FOR LEARNING'}
                </p>
                <p style={SERIF} className="text-4xl sm:text-[46px] text-[#112250] leading-none my-1 font-normal">
                  {baseEvent.dateYear || '2025'}
                </p>
                <div className="space-y-1 mt-2.5">
                  <p className="text-[13px] font-semibold text-[#112250] line-clamp-2">
                    {baseEvent.title || 'Event Title'}
                  </p>
                  <p className="text-[11px] text-[#3C507D] leading-relaxed truncate">
                    {details.venue || 'University of Kerala'}
                  </p>
                </div>
                <div className="w-8 h-[2px] bg-[#E0C58F] rounded-full mt-3" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Decorative Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#3C507D]/30 to-transparent" />
      </div>

      {/* ============================================================ */}
      {/* 2. MAIN CONTENT AREA (Two Columns, matching live site) */}
      {/* ============================================================ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">

          {/* Left Main Content (8 cols) */}
          <div className="lg:col-span-8 space-y-12 sm:space-y-16">

            {/* ABOUT THE EVENT (Directly Editable Paragraphs) */}
            <section className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-7 sm:p-9 border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative group/about overflow-hidden">
              <Dots className="absolute -top-8 -right-8 opacity-10" />
              <div className="flex items-center justify-between mb-4">
                <div>
                  <SectionTag label="Overview" />
                  <h2 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal">About the Event</h2>
                </div>
                <span className="text-xs text-[#3C507D] font-semibold flex items-center gap-1.5 bg-[#E0C58F]/30 px-3 py-1.5 rounded-full border border-[#E0C58F]">
                  <Edit3 size={12} className="text-[#112250]" /> In-place editor
                </span>
              </div>
              <AutoResizeTextarea
                minRows={5}
                value={details.aboutText}
                onChange={(e) => setDetails({ ...details, aboutText: e.target.value })}
                placeholder="Enter detailed description of the event..."
                className="w-full p-5 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#3C507D]/50 focus:border-[#3C507D] focus:ring-4 focus:ring-[#3C507D]/15 text-[#112250] placeholder-[#3C507D]/55 text-sm sm:text-[15px] leading-relaxed outline-none transition-all shadow-inner"
              />
            </section>

            {/* HIGHLIGHTS SECTION (Live card grid with in-place editable titles & descriptions) */}
            <section className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-7 sm:p-9 border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative overflow-hidden">
              <Dots className="absolute -bottom-8 -left-8 opacity-10" />
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <SectionTag label="Key Elements" />
                  <h3 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal">Highlights</h3>
                  <p className="text-xs text-[#3C507D] mt-1">Select highlight presets below or customize individual cards</p>
                </div>
                <button
                  type="button"
                  onClick={addHighlight}
                  className="px-4 py-2.5 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 text-[#112250] border border-[#E0C58F] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Plus size={15} />
                  <span>Add Highlight Card</span>
                </button>
              </div>

              {/* Quick Select Highlights Bar */}
              <div className="mb-7 p-4 rounded-2xl bg-[#D9CBC2]/20 border border-[#D9CBC2]/70 space-y-2">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#3C507D]">
                  Quick Select Highlights (click to toggle)
                </p>
                <div className="flex flex-wrap gap-2">
                  {HIGHLIGHT_PRESETS.map((preset) => {
                    const active = (details.highlights || []).some(
                      (h) => (h.title || '').trim().toLowerCase() === preset.title.toLowerCase()
                    );
                    return (
                      <button
                        key={preset.title}
                        type="button"
                        onClick={() => toggleHighlightPreset(preset)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#112250] text-[#F5F0E9] border-[#112250] shadow-xs'
                            : 'bg-[#F5F0E9] hover:bg-[#E0C58F]/35 text-[#112250] border-[#D9CBC2]'
                        }`}
                      >
                        {renderIcon(preset.icon, 13)}
                        <span>{preset.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {openIconPickerIdx !== null && (
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOpenIconPickerIdx(null)}
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-50">
                {(details.highlights || []).map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center p-5 rounded-2xl bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 border border-[#D9CBC2] relative group hover:border-[#3C507D]/50 hover:shadow-[0_10px_30px_rgba(17,34,80,0.08)] transition-all">

                    {/* Delete button on hover */}
                    <button
                      type="button"
                      onClick={() => removeHighlight(idx)}
                      className="absolute top-2.5 right-2.5 p-1.5 text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] rounded-xl transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                      title="Remove highlight"
                    >
                      <Trash2 size={13} />
                    </button>

                    <div className="relative mb-3.5">
                      <div
                        onClick={() => setOpenIconPickerIdx(openIconPickerIdx === idx ? null : idx)}
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-[#112250] shadow-xs cursor-pointer transition-all ${openIconPickerIdx === idx ? 'border-[#112250] bg-[#E0C58F]/45 ring-4 ring-[#3C507D]/15 scale-105' : 'bg-[#E0C58F]/35 border-[#E0C58F] hover:bg-[#E0C58F]/50 hover:border-[#3C507D]'}`}
                        title="Change Icon"
                      >
                        {renderIcon(item.icon, 20)}
                      </div>

                      {openIconPickerIdx === idx && (
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-64 bg-[#F5F0E9]/95 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl border border-[#D9CBC2] z-50 animate-in fade-in zoom-in-95 duration-150">
                          <div className="text-[10px] font-black text-[#112250] mb-2 uppercase tracking-wider text-left pl-1">Choose Icon</div>
                          <div className="grid grid-cols-4 gap-2">
                            {AVAILABLE_ICONS.map(ico => (
                              <button
                                key={ico}
                                type="button"
                                onClick={() => {
                                  updateHighlight(idx, 'icon', ico);
                                  setOpenIconPickerIdx(null);
                                }}
                                className={`p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer ${item.icon === ico ? 'bg-[#112250] text-[#F5F0E9] shadow-md' : 'bg-[#D9CBC2]/35 text-[#3C507D] hover:bg-[#E0C58F]/45 hover:text-[#112250]'}`}
                                title={ico}
                              >
                                {renderIcon(ico, 16)}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateHighlight(idx, 'title', e.target.value)}
                      placeholder="Card Title"
                      className="text-center font-bold text-xs text-[#112250] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none w-full mb-1.5 transition-colors"
                    />

                    <AutoResizeTextarea
                      minRows={2}
                      value={item.desc}
                      onChange={(e) => updateHighlight(idx, 'desc', e.target.value)}
                      placeholder="Short sentence description"
                      className="text-center text-[11.5px] text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none w-full transition-colors"
                    />
                  </div>
                ))}
              </div>

              {(!details.highlights || details.highlights.length === 0) && (
                <div className="text-center py-8 bg-[#D9CBC2]/20 rounded-2xl border border-dashed border-[#D9CBC2]">
                  <p className="text-xs text-[#3C507D]">No highlight cards configured. Click "+ Add Highlight Card" above.</p>
                </div>
              )}
            </section>

            {/* KEY SPEAKERS SECTION (Live Cards with direct photo click & in-place sentence edits) */}
            <section className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-7 sm:p-9 border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <SectionTag label="Distinguished Speakers" />
                  <h2 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal">Key Speakers</h2>
                  <p className="text-xs text-[#3C507D] mt-1">Click on photos or text to edit details in real-time</p>
                </div>
                <button
                  type="button"
                  onClick={addSpeaker}
                  className="px-4 py-2.5 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 text-[#112250] border border-[#E0C58F] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Plus size={15} />
                  <span>Add Key Speaker</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(details.speakers || []).map((spk, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-4 p-5 rounded-[2rem] bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 border border-[#D9CBC2] shadow-[0_4px_20px_rgba(17,34,80,0.04)] hover:border-[#3C507D]/45 hover:shadow-[0_10px_30px_rgba(17,34,80,0.1)] transition-all relative group"
                  >
                    {/* Delete Speaker */}
                    <button
                      type="button"
                      onClick={() => removeSpeaker(idx)}
                      className="absolute top-3.5 right-3.5 p-1.5 text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] rounded-xl transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                      title="Remove speaker"
                    >
                      <Trash2 size={14} />
                    </button>

                    {/* Speaker Avatar with Click to Upload */}
                    <div
                      onClick={() => openSpeakerImageModal(idx)}
                      className="w-20 h-20 rounded-2xl overflow-hidden bg-[#D9CBC2]/30 shrink-0 border-2 border-[#F5F0E9] shadow-md relative group/avatar cursor-pointer"
                      title="Click to upload/change photo"
                    >
                      <img
                        src={spk.imageUrl}
                        alt={spk.name}
                        className="w-full h-full object-cover group-hover/avatar:scale-105 transition-transform"
                        onError={(e) => { e.currentTarget.src = 'https://i.pravatar.cc/150?u=' + idx; }}
                      />
                      <div className="absolute inset-0 bg-[#112250]/70 backdrop-blur-[2px] flex flex-col items-center justify-center text-[#F5F0E9] opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                        <Camera size={18} />
                        <span className="text-[9px] font-bold mt-0.5">Edit Photo</span>
                      </div>
                    </div>

                    {/* Speaker Direct In-Place Editable Content */}
                    <div className="flex-1 space-y-1.5 min-w-0 pr-6">
                      <input
                        type="text"
                        value={spk.name}
                        onChange={(e) => updateSpeaker(idx, 'name', e.target.value)}
                        placeholder="Speaker Full Name"
                        className="w-full text-[15px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                      />

                      <div>
                        <input
                          type="text"
                          value={spk.role}
                          onChange={(e) => updateSpeaker(idx, 'role', e.target.value)}
                          placeholder="e.g. Chief Guest / Keynote"
                          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E0C58F]/35 text-[#112250] placeholder-[#3C507D]/60 border border-[#E0C58F] hover:border-[#3C507D] focus:border-[#112250] outline-none transition-colors"
                        />
                      </div>

                      <input
                        type="text"
                        value={spk.organization}
                        onChange={(e) => updateSpeaker(idx, 'organization', e.target.value)}
                        placeholder="Organization or University"
                        className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 font-medium leading-snug bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                      />

                      <AutoResizeTextarea
                        minRows={2}
                        value={spk.bio}
                        onChange={(e) => updateSpeaker(idx, 'bio', e.target.value)}
                        placeholder="Short bio sentence..."
                        className="w-full text-[11.5px] text-[#3C507D] placeholder-[#3C507D]/55 leading-relaxed bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none pt-1 transition-colors"
                      />
                    </div>

                  </div>
                ))}
              </div>

              {(!details.speakers || details.speakers.length === 0) && (
                <div className="p-8 text-center bg-[#D9CBC2]/20 rounded-2xl border border-dashed border-[#D9CBC2]">
                  <p className="text-xs text-[#3C507D]">No speakers configured. Click "+ Add Key Speaker" to add presenters.</p>
                </div>
              )}
            </section>

          </div>

          {/* Right Sidebar (4 cols, matching live site) */}
          <div className="lg:col-span-4 space-y-8">

            {/* EVENT AT A GLANCE CARD */}
            <div className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] border border-[#D9CBC2] shadow-[0_15px_45px_rgba(17,34,80,0.08)] overflow-hidden">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F]" />
              <div className="px-7 pt-6 pb-4 flex items-center justify-between">
                <div>
                  <SectionTag label="Quick Facts" />
                  <h3 style={SERIF} className="text-2xl text-[#112250] font-normal">Event at a Glance</h3>
                </div>
                <span className="text-[10px] text-[#112250] font-bold bg-[#E0C58F]/35 px-2.5 py-1 rounded-full border border-[#E0C58F]">
                  Live Synced
                </span>
              </div>

              <div className="px-7 pb-7 space-y-5">

                {/* Dates (Auto-synced from top date picker - DD/MM/YYYY) */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <Calendar size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Dates</h4>
                      <span className="text-[9px] text-[#112250] bg-[#E0C58F]/35 px-1.5 py-0.5 rounded font-bold">Synced</span>
                    </div>
                    <p className="text-xs text-[#3C507D] font-semibold">
                      {baseEvent.dateDay && baseEvent.dateMonth && baseEvent.dateYear
                        ? formatDateDDMMYYYY(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)
                        : <span className="text-[#3C507D]/60 italic font-normal">Set date at top</span>}
                    </p>
                  </div>
                </div>

                {/* Time (Auto-synced from top time picker) */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Time</h4>
                      <span className="text-[9px] text-[#112250] bg-[#E0C58F]/35 px-1.5 py-0.5 rounded font-bold">Synced</span>
                    </div>
                    <p className="text-xs text-[#3C507D] font-semibold">
                      {details.time ? details.time : <span className="text-[#3C507D]/60 italic font-normal">Set time at top</span>}
                    </p>
                  </div>
                </div>

                {/* Venue */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Venue</h4>
                    <AutoResizeTextarea
                      minRows={1}
                      value={details.venue}
                      onChange={(e) => setDetails({ ...details, venue: e.target.value })}
                      placeholder="Venue location..."
                      className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Mode */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <Users size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Mode</h4>
                    <AutoResizeTextarea
                      minRows={1}
                      value={details.mode}
                      onChange={(e) => setDetails({ ...details, mode: e.target.value })}
                      placeholder="Event mode..."
                      className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Organized by */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <Building size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Organized By</h4>
                    <AutoResizeTextarea
                      minRows={1}
                      value={details.organizedBy}
                      onChange={(e) => setDetails({ ...details, organizedBy: e.target.value })}
                      placeholder="Organizing team or institution..."
                      className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none leading-snug transition-colors"
                    />
                  </div>
                </div>

                {/* Chief Guest */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <User size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Chief Guest</h4>
                    <AutoResizeTextarea
                      minRows={1}
                      value={details.chiefGuest}
                      onChange={(e) => setDetails({ ...details, chiefGuest: e.target.value })}
                      placeholder="Chief Guest name and designation..."
                      className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Inauguration */}
                <div className="flex gap-3.5 items-start">
                  <div className="w-8 h-8 rounded-xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center shrink-0 mt-0.5">
                    <Sparkles size={17} strokeWidth={1.7} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[11.5px] font-bold text-[#112250] mb-0.5">Inauguration</h4>
                    <AutoResizeTextarea
                      minRows={1}
                      value={details.inauguration}
                      onChange={(e) => setDetails({ ...details, inauguration: e.target.value })}
                      placeholder="Inauguration details..."
                      className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Registration Closing Date */}
                <div className="pt-4 border-t border-[#D9CBC2]">
                  <button
                    type="button"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-[12px] font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_10px_25px_rgba(17,34,80,0.28)] pointer-events-none opacity-90"
                  >
                    <span>Register Now (Preview)</span>
                    <ArrowRight size={14} />
                  </button>

                  <div className="text-[11px] text-center text-[#3C507D] mt-3 font-medium flex items-center justify-center gap-1.5 flex-wrap">
                    <span>Registration closes on:</span>
                    <div className="inline-flex items-center gap-1.5 bg-[#F5F0E9] px-2.5 py-1 rounded-full border border-[#D9CBC2] shadow-2xs hover:border-[#3C507D] transition-colors">
                      <div className="relative w-4 h-4 flex items-center justify-center text-[#3C507D]">
                        <Calendar size={14} className="absolute pointer-events-none" />
                        <input
                          type="date"
                          value={getIsoDateFromClosing(details.closingDate)}
                          onChange={(e) => handleClosingDateChange(e.target.value)}
                          onClick={(e) => { try { e.target.showPicker(); } catch (err) { } }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          title="Click to pick closing date"
                        />
                      </div>
                      <input
                        type="text"
                        value={details.closingDate}
                        onChange={(e) => setDetails(prev => ({ ...prev, closingDate: e.target.value }))}
                        placeholder="DD/MM/YYYY"
                        title="Enter registration closing date (DD/MM/YYYY)"
                        className="text-xs font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent outline-none border-none focus:outline-none focus:ring-0 p-0 m-0 w-20 text-center"
                      />
                    </div>
                  </div>
                  {details.closingDate && (
                    <p className="text-[10.5px] text-center text-[#3C507D] mt-1.5 font-semibold">
                      Date (DD/MM/YYYY): <span className="text-[#112250] font-bold">{details.closingDate}</span>
                    </p>
                  )}
                </div>

              </div>
            </div>

            {/* EVENT RESOURCES BOX */}
            <div className="bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/40 backdrop-blur-xl rounded-[2.2rem] border border-[#D9CBC2] p-7 shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative overflow-hidden">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <SectionTag label="Downloads" />
                  <h3 style={SERIF} className="text-2xl text-[#112250] font-normal">Event Resources</h3>
                </div>
                <button
                  type="button"
                  onClick={addResource}
                  className="text-xs text-[#112250] hover:text-[#3C507D] font-bold hover:underline flex items-center gap-1 cursor-pointer bg-[#E0C58F]/35 px-2.5 py-1 rounded-full border border-[#E0C58F]"
                >
                  <Plus size={13} /> Add
                </button>
              </div>

              <div className="space-y-3">
                {(details.resources || []).map((doc, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F5F0E9] backdrop-blur-sm border border-[#D9CBC2] relative group hover:border-[#3C507D]/50 shadow-xs hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => openPdfModal(idx)}
                        className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 flex items-center justify-center text-[#112250] shrink-0 transition-colors cursor-pointer"
                        title="Upload/Attach PDF to Cloudinary"
                      >
                        <Download size={16} strokeWidth={1.7} />
                      </button>
                      <div className="min-w-0 flex-1 pr-2">
                        <input
                          type="text"
                          value={doc.title}
                          onChange={(e) => updateResource(idx, 'title', e.target.value)}
                          placeholder="Brochure Title"
                          className="text-[12px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent outline-none w-full"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={doc.type}
                            onChange={(e) => updateResource(idx, 'type', e.target.value)}
                            placeholder="PDF Document"
                            className="text-[10px] text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent outline-none flex-1"
                          />
                          {doc.link && doc.link !== '#' && (
                            <span className="text-[9px] text-[#112250] bg-[#E0C58F]/35 px-1.5 py-0.5 rounded-full border border-[#E0C58F] font-mono truncate max-w-[120px]" title={doc.link}>
                              CDN Attached
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => openPdfModal(idx)}
                        className="p-1.5 text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35 rounded-lg transition-colors cursor-pointer"
                        title="Upload / Attach PDF to Cloudinary"
                      >
                        <Paperclip size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeResource(idx)}
                        className="p-1 text-[#3C507D]/70 hover:text-[#112250] hover:bg-[#D9CBC2]/45 rounded cursor-pointer transition-colors"
                        title="Remove resource"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))}
                {(!details.resources || details.resources.length === 0) && (
                  <p className="text-xs text-[#3C507D] text-center py-3 bg-[#D9CBC2]/20 rounded-xl border border-dashed border-[#D9CBC2]">
                    No download resources configured yet.
                  </p>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Save & Return Banner */}
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="p-6 rounded-[2rem] bg-[#F5F0E9]/90 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.08)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-center sm:text-left">
              <div className="w-11 h-11 rounded-2xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center font-bold shrink-0">
                <CheckCircle2 size={22} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#112250]">Finished editing event?</p>
                <p className="text-xs text-[#3C507D]">Save all changes to the database and return to the main events timeline.</p>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <Link
                href="/admin/events"
                className="px-4 py-2.5 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] font-bold text-xs hover:bg-[#D9CBC2]/35 transition-colors shadow-2xs"
              >
                Cancel
              </Link>
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-black text-xs flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.28)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
              >
                {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                <span>{saving ? 'Saving...' : 'Save & Return to Events'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* IMAGE UPLOADER MODAL (FOR HERO & SPEAKER PHOTOS) */}
      {/* ============================================================ */}
      {imageModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#F5F0E9]/95 backdrop-blur-2xl rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-[0_25px_70px_rgba(17,34,80,0.3)] border border-[#D9CBC2] relative my-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9CBC2] mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center font-bold">
                  <Camera size={18} />
                </div>
                <h3 className="text-sm sm:text-base font-black text-[#112250]">{imageModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setImageModal(prev => ({ ...prev, isOpen: false }))}
                className="p-2 rounded-xl hover:bg-[#D9CBC2]/40 text-[#3C507D] hover:text-[#112250] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <ImageUploader
                value={imageModal.currentUrl}
                onChange={(url) => setImageModal(prev => ({ ...prev, currentUrl: url }))}
                category={imageModal.category}
                label="Select image from your device or paste URL"
                helperText="Stored on Cloudinary CDN and optimized for fast global delivery. Supports PNG, JPG, WEBP."
              />

              <div className="pt-3 flex gap-3 border-t border-[#D9CBC2]">
                <button
                  type="button"
                  onClick={() => setImageModal(prev => ({ ...prev, isOpen: false }))}
                  className="flex-1 py-3 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] font-bold text-xs hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleImageModalSave(imageModal.currentUrl)}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_8px_20px_rgba(17,34,80,0.25)] cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>Apply Image</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* PDF DOCUMENT UPLOADER MODAL FOR EVENT RESOURCES */}
      {/* ============================================================ */}
      {pdfModal.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#112250]/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#F5F0E9]/95 backdrop-blur-2xl rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-[0_25px_70px_rgba(17,34,80,0.3)] border border-[#D9CBC2] relative my-8 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9CBC2] mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center font-bold">
                  <Download size={18} />
                </div>
                <h3 className="text-sm sm:text-base font-black text-[#112250]">{pdfModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPdfModal(prev => ({ ...prev, isOpen: false }))}
                className="p-2 rounded-xl hover:bg-[#D9CBC2]/40 text-[#3C507D] hover:text-[#112250] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <PdfUploader
                value={pdfModal.currentUrl}
                onChange={(url) => setPdfModal(prev => ({ ...prev, currentUrl: url }))}
                onFileDetails={(fileInfo) => {
                  if (pdfModal.resourceIndex !== null && fileInfo?.size) {
                    updateResource(pdfModal.resourceIndex, 'type', `PDF Document (${fileInfo.size})`);
                  }
                }}
                category="event"
                label="Select PDF file from device or paste URL"
                helperText="Uploads directly to Cloudinary CDN and links for public visitor download."
              />

              <div className="pt-3 flex gap-3 border-t border-[#D9CBC2]">
                <button
                  type="button"
                  onClick={() => setPdfModal(prev => ({ ...prev, isOpen: false }))}
                  className="flex-1 py-3 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] font-bold text-xs hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handlePdfModalSave(pdfModal.currentUrl)}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_8px_20px_rgba(17,34,80,0.25)] cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>Attach Document</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 3. EVENT REGISTRATIONS ADMIN PANEL */}
      {/* ============================================================ */}
      <div id="registrations" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-24 scroll-mt-32">
        <div className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-8 sm:p-10 border border-[#D9CBC2] shadow-[0_15px_45px_rgba(17,34,80,0.06)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F]" />

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <SectionTag label="Attendees" />
              <h3 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal flex items-center gap-2 mb-1">
                <Users className="text-[#3C507D]" size={26} />
                Registered Participants
              </h3>
              <p className="text-sm text-[#3C507D]">People who have successfully registered for this event.</p>
            </div>
            <div className="px-5 py-2.5 bg-[#E0C58F]/35 text-[#112250] rounded-2xl border border-[#E0C58F] flex items-center gap-3 shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider">Total Registrations</span>
              <span className="text-2xl font-black">{registrations.length}</span>
            </div>
          </div>

          {registrations.length === 0 ? (
            <div className="text-center py-12 bg-[#D9CBC2]/20 rounded-2xl border border-dashed border-[#D9CBC2]">
              <Users size={32} className="mx-auto text-[#D9CBC2] mb-3" />
              <p className="text-[#3C507D] font-medium">No registrations yet.</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-[#D9CBC2] bg-[#F5F0E9]">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#D9CBC2]/30">
                  <tr className="border-b border-[#D9CBC2] text-[10px] font-black text-[#3C507D] uppercase tracking-widest">
                    <th className="py-4 px-5">Name</th>
                    <th className="py-4 px-5">Phone</th>
                    <th className="py-4 px-5">DOB</th>
                    <th className="py-4 px-5">Institution</th>
                    <th className="py-4 px-5 text-right">Registered At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D9CBC2]/70 bg-[#F5F0E9]">
                  {currentRegistrations.map(reg => (
                    <tr key={reg.id} className="hover:bg-[#E0C58F]/20 transition-colors">
                      <td className="py-4 px-5 text-sm font-bold text-[#112250]">{reg.name}</td>
                      <td className="py-4 px-5 text-sm font-medium text-[#3C507D]">{reg.phone}</td>
                      <td className="py-4 px-5 text-sm font-medium text-[#3C507D]">{reg.dob}</td>
                      <td className="py-4 px-5 text-sm font-medium text-[#3C507D]">{reg.institution || '-'}</td>
                      <td className="py-4 px-5 text-xs font-semibold text-[#3C507D]/75 text-right">
                        {new Date(reg.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Pagination Controls */}
              {totalRegPages > 1 && (
                <div className="flex items-center justify-between px-5 py-4 border-t border-[#D9CBC2] bg-[#D9CBC2]/20">
                  <span className="text-xs text-[#3C507D] font-medium">
                    Showing {(registrationPage - 1) * regsPerPage + 1} to {Math.min(registrationPage * regsPerPage, registrations.length)} of {registrations.length} registrations
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setRegistrationPage(prev => Math.max(prev - 1, 1))}
                      disabled={registrationPage === 1}
                      className="p-1.5 rounded-lg border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <span className="text-xs font-bold text-[#112250] px-2">Page {registrationPage} of {totalRegPages}</span>
                    <button
                      onClick={() => setRegistrationPage(prev => Math.min(prev + 1, totalRegPages))}
                      disabled={registrationPage === totalRegPages}
                      className="p-1.5 rounded-lg border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Delete Event Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#112250]/70 backdrop-blur-xs p-4 animate-in fade-in-50 duration-200">
          <div className="bg-[#F5F0E9]/95 backdrop-blur-2xl rounded-[2rem] max-w-sm w-full p-6 shadow-[0_25px_60px_rgba(17,34,80,0.28)] border border-[#D9CBC2] space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#D9CBC2]/45 border border-[#D9CBC2] text-[#112250] flex items-center justify-center shrink-0">
                <Trash2 size={20} />
              </div>
              <div className="flex-1 min-w-0">
                <h4 style={SERIF} className="text-lg font-normal text-[#112250] leading-tight">Do you want to delete this event?</h4>
                <p className="text-xs text-[#3C507D] mt-1 line-clamp-2 leading-relaxed">
                  Are you sure you want to delete <span className="font-semibold text-[#112250]">"{baseEvent.title || 'this event'}"</span>? This will permanently remove the event, its visual page, and student registrations.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[#D9CBC2]">
              <button
                type="button"
                onClick={() => setDeleteModal({ show: false, deleting: false })}
                className="px-4 py-2 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#3C507D] text-xs font-bold transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteEvent}
                disabled={deleteModal.deleting}
                className="px-4 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all shadow-md flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {deleteModal.deleting ? <Loader2 size={13} className="animate-spin" /> : <Trash2 size={13} />}
                <span>{deleteModal.deleting ? 'Deleting...' : 'Yes, Delete'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
