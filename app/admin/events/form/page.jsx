'use client';

import React, { useState, useEffect, useRef, useLayoutEffect, useCallback, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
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
  User,
  Projector,
  FlaskConical,
  Network,
  GraduationCap,
  Briefcase,
  Monitor,
  Microscope,
  Sparkles,
  Download,
  X,
  Star,
  Mic,
  Eye,
  FileText,
  Building,
  Layers,
  Paperclip,
  Check
} from 'lucide-react';
import ImageUploader from '../../../../components/admin/ImageUploader';
import PdfUploader from '../../../../components/admin/PdfUploader';
import LoadingSpinner from '../../../../components/LoadingSpinner';
import { slugify } from '../../../../lib/slug';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const FILTER_CATEGORIES = ['Conferences', 'Workshops', 'Lectures', 'Courses', 'STEM Camps'];
const CATEGORY_PILLS = ['CONFERENCE', 'WORKSHOP', 'LECTURE', 'COURSE', 'STEM CAMP'];
const MODE_PILLS = ['Hybrid (In-person & Virtual)', 'In-person', 'Virtual / Online'];
const AVAILABLE_ICONS = [
  'Star', 'User', 'Users', 'MapPin', 'Clock', 'Calendar', 'Building', 'Mic',
  'Projector', 'FlaskConical', 'Network', 'GraduationCap', 'Briefcase', 'Monitor', 'Microscope', 'Sparkles'
];
const PRESET_HIGHLIGHTS = [
  { title: 'Global Keynotes', desc: 'Featured keynote talks from leading STEM researchers and educators.', icon: 'Mic' },
  { title: 'Research Tracks', desc: 'Peer-reviewed presentations and interdisciplinary paper sessions.', icon: 'Microscope' },
  { title: 'Hands-on Workshops', desc: 'Interactive lab toolkits, prototyping, and practical demonstrations.', icon: 'FlaskConical' },
  { title: 'Networking & Panels', desc: 'Collaborative roundtables with faculty, scholars, and practitioners.', icon: 'Network' },
  { title: 'Official Certification', desc: 'Verified certificate of participation for attendees and presenters.', icon: 'GraduationCap' }
];
const SPEAKER_ROLE_PRESETS = ['Chief Guest', 'Keynote Speaker', 'Panelist', 'Workshop Lead', 'Organizer'];

function AutoResizeTextarea({ value = '', onChange, className = '', minRows = 1, style = {}, ...props }) {
  const ref = useRef(null);

  const resize = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, []);

  useLayoutEffect(() => {
    resize();
  }, [value, resize]);

  useEffect(() => {
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [resize]);

  return (
    <textarea
      ref={ref}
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
}

const getTodayDMY = () => {
  const d = new Date();
  return {
    day: String(d.getDate()),
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    year: String(d.getFullYear())
  };
};

const getIsoDate = (day, monthStr, year) => {
  if (!day || !monthStr || !year) return '';
  let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  if (mIdx === -1) {
    const numM = parseInt(monthStr, 10);
    if (!isNaN(numM) && numM >= 1 && numM <= 12) {
      mIdx = numM - 1;
    } else {
      const parsed = new Date(`${monthStr} 1, 2000`);
      if (!isNaN(parsed.getTime())) mIdx = parsed.getMonth();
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

const getIsoDateFromClosing = (str) => {
  if (!str) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const m = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (m) {
    return `${m[3]}-${String(m[2]).padStart(2, '0')}-${String(m[1]).padStart(2, '0')}`;
  }
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  return '';
};

const formatDateDDMMYYYY = (day, monthStr, year) => {
  if (!day && !monthStr && !year) return 'DD/MM/YYYY';
  const mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  let mm = '01';
  if (mIdx !== -1) {
    mm = String(mIdx + 1).padStart(2, '0');
  } else {
    const numM = parseInt(monthStr, 10);
    if (!isNaN(numM) && numM >= 1 && numM <= 12) mm = String(numM).padStart(2, '0');
  }
  const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const dd = isNaN(dNum) ? String(day || '01').padStart(2, '0') : String(dNum).padStart(2, '0');
  const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  const yyyy = isNaN(yNum) ? String(year || '2025') : String(yNum);
  return `${dd}/${mm}/${yyyy}`;
};

function clearClientEventsCache() {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem('clese_events_cache'); } catch {}
  try { sessionStorage.removeItem('clese_events_cache'); } catch {}
}

function EventFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get('id');
  const initialCategoryParam = searchParams.get('category');

  const [authChecking, setAuthChecking] = useState(true);
  const [loadingItem, setLoadingItem] = useState(Boolean(editParam));
  const [loadError, setLoadError] = useState('');
  const [resolvedEditId, setResolvedEditId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(editParam));

  const initialDMY = getTodayDMY();
  const initialFilterType =
    initialCategoryParam && initialCategoryParam !== 'All Events' && FILTER_CATEGORIES.includes(initialCategoryParam)
      ? initialCategoryParam
      : 'Conferences';

  const [baseEvent, setBaseEvent] = useState({
    slug: '',
    title: '',
    subtitle: '',
    dateDay: initialDMY.day,
    dateMonth: initialDMY.month,
    dateYear: initialDMY.year,
    category: initialFilterType === 'STEM Camps' ? 'STEM CAMP' : initialFilterType.replace(/s$/, '').toUpperCase(),
    imageUrl: '/events/e1.png',
    filterType: initialFilterType
  });

  const [details, setDetails] = useState({
    time: '09:30 AM Onwards',
    venue: '',
    mode: 'Hybrid (In-person & Virtual)',
    organizedBy: 'LEnSE & Department of Education, University of Kerala',
    chiefGuest: '',
    inauguration: '',
    closingDate: '',
    aboutText: '',
    highlights: [],
    speakers: [],
    resources: [],
    heroSettings: {}
  });

  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [openIconPickerIdx, setOpenIconPickerIdx] = useState(null);
  const [toast, setToast] = useState({ show: false, type: '', message: '' });
  const [mounted, setMounted] = useState(false);
  const submitLockRef = useRef(false);
  const createRequestIdRef = useRef(`evt_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`);

  // Speaker photo modal state (uploads directly to Cloudinary `events/users` folder)
  const [speakerPhotoModal, setSpeakerPhotoModal] = useState({
    isOpen: false,
    speakerIndex: null,
    currentUrl: '',
    title: 'Upload Speaker / Person Photo'
  });

  // PDF upload modal state (uploads directly to Cloudinary `events` folder)
  const [pdfModal, setPdfModal] = useState({
    isOpen: false,
    resourceIndex: null,
    currentUrl: '',
    title: 'Attach Event Document (PDF)'
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = useCallback((type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 3500);
  }, []);

  useEffect(() => {
    let alive = true;
    async function init() {
      try {
        const authRes = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!alive) return;
        if (!authRes.ok) {
          router.replace('/admin/login');
          return;
        }
        setAuthChecking(false);

        if (editParam) {
          setLoadingItem(true);
          setLoadError('');

          let found = null;
          const singleRes = await fetch(`/api/events/${encodeURIComponent(editParam)}`, { cache: 'no-store' });
          if (singleRes.ok) {
            found = await singleRes.json();
          } else {
            const listRes = await fetch('/api/events', { cache: 'no-store' });
            if (listRes.ok) {
              const list = await listRes.json();
              if (Array.isArray(list)) {
                found = list.find((ev) => String(ev.id) === String(editParam) || ev.slug === editParam) || null;
              }
            }
          }

          if (!alive) return;

          if (!found) {
            setLoadError('The requested event could not be found.');
          } else {
            setResolvedEditId(found.id ?? found.slug);
            setSlugTouched(true);
            setBaseEvent({
              slug: found.slug || slugify(found.title) || '',
              title: found.title || '',
              subtitle: found.subtitle || '',
              dateDay: found.dateDay || initialDMY.day,
              dateMonth: found.dateMonth || initialDMY.month,
              dateYear: found.dateYear || initialDMY.year,
              category: found.category || 'CONFERENCE',
              imageUrl: found.imageUrl || '/events/e1.png',
              filterType: found.filterType || 'Conferences'
            });
            const d = found.details || {};
            setDetails({
              time: d.time || '',
              venue: d.venue || '',
              mode: d.mode || '',
              organizedBy: d.organizedBy || '',
              chiefGuest: d.chiefGuest || '',
              inauguration: d.inauguration || '',
              closingDate: d.closingDate || '',
              aboutText: d.aboutText || '',
              highlights: Array.isArray(d.highlights) ? d.highlights : [],
              speakers: Array.isArray(d.speakers) ? d.speakers : [],
              resources: Array.isArray(d.resources) ? d.resources : [],
              heroSettings: d.heroSettings || {}
            });
          }
          setLoadingItem(false);
        } else {
          setLoadingItem(false);
        }
      } catch (err) {
        if (!alive) return;
        console.error('Event form init error:', err);
        setLoadError(err.message || 'Failed to load event form');
        setAuthChecking(false);
        setLoadingItem(false);
      }
    }
    init();
    return () => { alive = false; };
  }, [editParam, router]);

  const handleDateChange = (isoVal) => {
    if (!isoVal) {
      setBaseEvent((prev) => ({ ...prev, dateDay: '', dateMonth: '', dateYear: '' }));
      return;
    }
    const [year, monthNum, dayNum] = isoVal.split('-');
    if (year && monthNum && dayNum) {
      const monthIdx = parseInt(monthNum, 10) - 1;
      setBaseEvent((prev) => ({
        ...prev,
        dateDay: String(parseInt(dayNum, 10)),
        dateMonth: MONTHS[monthIdx] || 'JAN',
        dateYear: year
      }));
    }
  };

  const handleTimeChange = (time24) => {
    if (!time24) {
      setDetails((prev) => ({ ...prev, time: '' }));
      return;
    }
    const [hStr, mins] = time24.split(':');
    const hours = parseInt(hStr, 10);
    const ampm = hours >= 12 ? 'PM' : 'AM';
    let h12 = hours % 12;
    if (h12 === 0) h12 = 12;
    setDetails((prev) => ({ ...prev, time: `${String(h12).padStart(2, '0')}:${mins} ${ampm} Onwards` }));
  };

  const handleClosingDateChange = (isoVal) => {
    if (!isoVal) {
      setDetails((prev) => ({ ...prev, closingDate: '' }));
      return;
    }
    const [yyyy, mm, dd] = isoVal.split('-');
    if (yyyy && mm && dd) {
      setDetails((prev) => ({
        ...prev,
        closingDate: `${String(parseInt(dd, 10)).padStart(2, '0')}/${String(parseInt(mm, 10)).padStart(2, '0')}/${yyyy}`
      }));
    }
  };

  // Highlight handlers
  const addHighlight = (preset = null) => {
    const newCard = preset
      ? { title: preset.title, desc: preset.desc, icon: preset.icon }
      : { title: 'New Highlight', desc: 'Brief highlight description', icon: 'Star' };
    setDetails((prev) => ({
      ...prev,
      highlights: [...(prev.highlights || []), newCard]
    }));
  };

  const updateHighlight = (index, field, value) => {
    setDetails((prev) => {
      const updated = [...(prev.highlights || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, highlights: updated };
    });
  };

  const removeHighlight = (index) => {
    setDetails((prev) => ({
      ...prev,
      highlights: (prev.highlights || []).filter((_, i) => i !== index)
    }));
  };

  // Speaker / Person handlers
  const addSpeaker = () => {
    setDetails((prev) => ({
      ...prev,
      speakers: [
        ...(prev.speakers || []),
        {
          name: '',
          role: 'Keynote Speaker',
          organization: '',
          bio: '',
          imageUrl: ''
        }
      ]
    }));
  };

  const updateSpeaker = (index, field, value) => {
    setDetails((prev) => {
      const updated = [...(prev.speakers || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, speakers: updated };
    });
  };

  const removeSpeaker = (index) => {
    setDetails((prev) => ({
      ...prev,
      speakers: (prev.speakers || []).filter((_, i) => i !== index)
    }));
  };

  // Event downloadable resources handlers
  const addResource = () => {
    setDetails((prev) => ({
      ...prev,
      resources: [
        ...(prev.resources || []),
        { title: 'Event Brochure & Schedule', type: 'PDF Document', link: '#' }
      ]
    }));
  };

  const updateResource = (index, field, value) => {
    setDetails((prev) => {
      const updated = [...(prev.resources || [])];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, resources: updated };
    });
  };

  const removeResource = (index) => {
    setDetails((prev) => ({
      ...prev,
      resources: (prev.resources || []).filter((_, i) => i !== index)
    }));
  };

  const renderIcon = (iconName, size = 22, className = '') => {
    const IconComponent = {
      Star, User, Users, MapPin, Clock, Calendar, Building, Mic,
      Projector, FlaskConical, Network, GraduationCap, Briefcase, Monitor, Microscope, Sparkles
    }[iconName] || Star;
    return <IconComponent size={size} strokeWidth={1.5} className={className} />;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || saving) {
      return;
    }
    if (!baseEvent.title.trim()) {
      showToast('error', 'Event Title is required');
      return;
    }
    if (typeof baseEvent.imageUrl === 'string' && baseEvent.imageUrl.startsWith('blob:')) {
      showToast('error', 'Event poster is still uploading to Cloudinary, please wait.');
      return;
    }
    if (Array.isArray(details.speakers) && details.speakers.some((s) => typeof s?.imageUrl === 'string' && s.imageUrl.startsWith('blob:'))) {
      showToast('error', 'A speaker image is still uploading to Cloudinary, please wait.');
      return;
    }

    submitLockRef.current = true;
    setSaving(true);
    const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
    const finalSlug = (baseEvent.slug || slugify(baseEvent.title)).trim() || `event-${Date.now()}`;
    const payload = {
      ...(isEditing ? { id: resolvedEditId } : { requestId: createRequestIdRef.current }),
      slug: finalSlug,
      title: baseEvent.title.trim(),
      subtitle: baseEvent.subtitle,
      dateDay: baseEvent.dateDay || initialDMY.day,
      dateMonth: (baseEvent.dateMonth || initialDMY.month).toUpperCase(),
      dateYear: baseEvent.dateYear || initialDMY.year,
      category: (baseEvent.category || 'CONFERENCE').toUpperCase(),
      imageUrl: baseEvent.imageUrl && baseEvent.imageUrl.trim() ? baseEvent.imageUrl.trim() : '/events/e1.png',
      filterType: baseEvent.filterType || 'Conferences',
      details
    };

    try {
      const res = await fetch('/api/events', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save event');
      }

      if (data?.id || data?.slug) {
        setResolvedEditId(data.id ?? data.slug);
      }
      clearClientEventsCache();
      showToast('success', isEditing ? 'Event updated successfully!' : 'Event created and saved!');
      router.replace('/admin/events');
      router.refresh();
    } catch (err) {
      console.error('Save event error:', err);
      showToast('error', err.message || 'Operation failed');
      submitLockRef.current = false;
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!resolvedEditId) return;
    setDeleting(true);
    try {
      const qp = new URLSearchParams();
      qp.set('id', String(resolvedEditId));
      if (baseEvent.slug) qp.set('slug', baseEvent.slug);

      const res = await fetch(`/api/events?${qp.toString()}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: resolvedEditId, slug: baseEvent.slug })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete event');
      }

      clearClientEventsCache();
      showToast('success', 'Event permanently removed');
      setTimeout(() => {
        router.push('/admin/events');
        router.refresh();
      }, 400);
    } catch (err) {
      showToast('error', err.message || 'Delete failed');
      setDeleting(false);
    }
  };

  if (authChecking || loadingItem) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message={authChecking ? 'Verifying Admin Session...' : 'Loading Event Details...'} />
      </div>
    );
  }

  const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
  const fieldCls =
    'w-full px-4 py-3 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] text-sm text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all leading-relaxed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-28 pt-10 sm:pt-12 relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D9CBC2]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C507D] mb-2">
              <Link href="/admin" className="hover:text-[#112250] transition-colors">Admin Console</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <Link href="/admin/events" className="hover:text-[#112250] transition-colors">Events Management</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">{isEditing ? 'Edit Event' : 'Create Event'}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
              <Sparkles size={13} />
              <span>{isEditing ? 'Edit Event Listing' : 'New Event Listing'}</span>
            </div>

            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              {isEditing ? 'Edit Event & Live Details' : 'Create New Event Listing'}
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-1.5 max-w-2xl">
              Organized step-by-step form for scheduling, poster media (Cloudinary <span className="font-mono text-[#112250]">events</span>), and bottom live cards for highlights &amp; speakers (Cloudinary <span className="font-mono text-[#112250]">events/users</span>).
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href="/admin/events"
              className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] text-xs font-bold transition-all flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              <span>Back to Events</span>
            </Link>

            {isEditing && (
              confirmDelete ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={deleting}
                    className="px-4 py-3 rounded-2xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    <span>{deleting ? 'Deleting...' : 'Confirm Delete'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    disabled={deleting}
                    className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#3C507D] text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#112250] border border-[#D9CBC2] text-[#112250] hover:text-[#F5F0E9] text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Trash2 size={15} />
                  <span>Delete</span>
                </button>
              )
            )}
          </div>
        </div>

        {loadError ? (
          <div className="p-10 rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] text-center space-y-4">
            <AlertCircle size={36} className="mx-auto text-[#112250]" />
            <h2 style={SERIF} className="text-2xl text-[#112250]">{loadError}</h2>
            <Link
              href="/admin/events"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-bold"
            >
              <ArrowLeft size={14} />
              <span>Return to Events</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">

            {/* TOP 12-COL ORGANIZED GRID: STICKY PREVIEW LEFT + STRUCTURED FORM PANELS RIGHT */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              {/* LEFT COLUMN: STICKY LIVE EVENT PREVIEW */}
              <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Eye size={15} className="text-[#3C507D]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-[#112250]">
                      Live Event Card Preview
                    </span>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                    {baseEvent.filterType}
                  </span>
                </div>

                <div className="rounded-[2.2rem] bg-[#112250] text-[#F5F0E9] overflow-hidden shadow-[0_18px_45px_rgba(17,34,80,0.2)] border border-[#112250]">
                  <div className="relative aspect-[16/10] bg-[#3C507D]/30 overflow-hidden">
                    <img
                      src={baseEvent.imageUrl || '/events/e1.png'}
                      alt={baseEvent.title || 'Event poster preview'}
                      onError={(e) => { e.currentTarget.src = '/events/e1.png'; }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#112250] via-transparent to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#F5F0E9] text-[#112250] text-[10px] font-bold uppercase tracking-wider">
                      {baseEvent.category || 'EVENT'}
                    </span>
                    <div className="absolute top-4 right-4 px-3.5 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none shadow-md">
                      <span style={SERIF} className="block text-2xl">{baseEvent.dateDay || '01'}</span>
                      <span className="block text-[10px] font-bold mt-1">{baseEvent.dateMonth || 'MAR'} {baseEvent.dateYear || ''}</span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 style={SERIF} className="text-2xl leading-snug text-[#F5F0E9]">
                      {baseEvent.title || 'Event Title Preview...'}
                    </h3>
                    <p className="text-xs text-[#D9CBC2] leading-relaxed line-clamp-3">
                      {baseEvent.subtitle || 'Brief subtitle or summary will appear on event cards.'}
                    </p>
                    <div className="pt-3 border-t border-[#F5F0E9]/15 space-y-1.5 text-[11px] text-[#D9CBC2]">
                      <div className="flex items-center gap-2">
                        <MapPin size={13} className="text-[#E0C58F] shrink-0" />
                        <span className="truncate">{details.venue || 'Venue TBA'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={13} className="text-[#E0C58F] shrink-0" />
                        <span>{details.time || 'Schedule TBA'}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users size={13} className="text-[#E0C58F] shrink-0" />
                        <span>{(details.highlights || []).length} Highlights • {(details.speakers || []).length} Speakers</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: STRUCTURED FORM SECTIONS */}
              <div className="lg:col-span-8 space-y-6">

                {/* SECTION 1: EVENT IDENTITY & CLASSIFICATION */}
                <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                    <Sparkles size={14} className="text-[#3C507D]" />
                    <span>1. Event Identity &amp; Classification</span>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Event Title *
                    </label>
                    <AutoResizeTextarea
                      required
                      minRows={1}
                      value={baseEvent.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setBaseEvent((prev) => ({
                          ...prev,
                          title: val,
                          slug: !slugTouched ? slugify(val) : prev.slug
                        }));
                      }}
                      className={`${fieldCls} font-semibold`}
                      placeholder="e.g. 4th SIET International Conference on Educational Technology"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider flex items-center justify-between">
                      <span>Live Web URL Slug *</span>
                      <span className="text-[10px] font-mono lowercase text-[#3C507D]">auto-generated from title</span>
                    </label>
                    <div className="flex items-center rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] px-4 py-3 text-sm font-mono text-[#3C507D] focus-within:border-[#3C507D] focus-within:ring-2 focus-within:ring-[#3C507D]/20 transition-all">
                      <span className="text-[#3C507D]/70 select-none shrink-0 font-medium">/events/</span>
                      <input
                        type="text"
                        required
                        value={baseEvent.slug}
                        onChange={(e) => {
                          setSlugTouched(true);
                          setBaseEvent((prev) => ({ ...prev, slug: slugify(e.target.value) }));
                        }}
                        placeholder="event-url-slug"
                        className="bg-transparent border-none outline-none flex-1 text-[#112250] placeholder-[#3C507D]/55 font-bold ml-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Subtitle / Brief Summary
                    </label>
                    <AutoResizeTextarea
                      minRows={2}
                      value={baseEvent.subtitle}
                      onChange={(e) => setBaseEvent((prev) => ({ ...prev, subtitle: e.target.value }))}
                      className={fieldCls}
                      placeholder="Short one-line summary shown on cards and hero..."
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Badge Category Tag
                      </label>
                      <input
                        type="text"
                        value={baseEvent.category}
                        onChange={(e) => setBaseEvent((prev) => ({ ...prev, category: e.target.value.toUpperCase() }))}
                        placeholder="e.g. CONFERENCE"
                        className={`${fieldCls} uppercase font-bold`}
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {CATEGORY_PILLS.map((pill) => (
                          <button
                            key={pill}
                            type="button"
                            onClick={() => {
                              const filterMatch =
                                FILTER_CATEGORIES.find((c) => c.toUpperCase() === pill || c.toUpperCase().includes(pill)) ||
                                'Conferences';
                              setBaseEvent((prev) => ({ ...prev, category: pill, filterType: filterMatch }));
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                              baseEvent.category === pill
                                ? 'bg-[#112250] text-[#F5F0E9] shadow-xs'
                                : 'bg-[#D9CBC2]/45 hover:bg-[#E0C58F]/45 text-[#3C507D] hover:text-[#112250]'
                            }`}
                          >
                            {pill}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Filter Tab Section
                      </label>
                      <select
                        value={baseEvent.filterType}
                        onChange={(e) => setBaseEvent((prev) => ({ ...prev, filterType: e.target.value }))}
                        className={`${fieldCls} font-semibold cursor-pointer`}
                      >
                        {FILTER_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <div className="flex flex-wrap gap-1.5">
                        {FILTER_CATEGORIES.map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setBaseEvent((prev) => ({ ...prev, filterType: cat }))}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                              baseEvent.filterType === cat
                                ? 'bg-[#3C507D] text-[#F5F0E9] shadow-xs'
                                : 'bg-[#D9CBC2]/45 hover:bg-[#E0C58F]/45 text-[#3C507D] hover:text-[#112250]'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION 2: DATE, SCHEDULE & VENUE DETAILS */}
                <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                    <Calendar size={14} className="text-[#3C507D]" />
                    <span>2. Date, Schedule &amp; Venue</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#112250] uppercase tracking-wider">Event Date *</label>
                        <button
                          type="button"
                          onClick={() => {
                            const d = getTodayDMY();
                            setBaseEvent((prev) => ({ ...prev, dateDay: d.day, dateMonth: d.month, dateYear: d.year }));
                          }}
                          className="text-[11px] font-bold text-[#3C507D] hover:text-[#112250] hover:underline cursor-pointer"
                        >
                          Set to Today
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-14 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] flex flex-col items-center justify-center shrink-0">
                          <span style={SERIF} className="text-xl leading-none text-[#112250]">{baseEvent.dateDay || '--'}</span>
                          <span className="text-[9px] font-bold text-[#3C507D] uppercase mt-0.5">{baseEvent.dateMonth || 'MON'}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <input
                            type="date"
                            required
                            value={getIsoDate(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)}
                            onChange={(e) => handleDateChange(e.target.value)}
                            className={`${fieldCls} font-bold cursor-pointer`}
                          />
                          <p className="text-[10.5px] text-[#3C507D] mt-1 font-mono">
                            {formatDateDDMMYYYY(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Session Time
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="time"
                          value={getTime24(details.time)}
                          onChange={(e) => handleTimeChange(e.target.value)}
                          className={`${fieldCls} font-bold cursor-pointer`}
                        />
                        <input
                          type="text"
                          value={details.time}
                          onChange={(e) => setDetails((prev) => ({ ...prev, time: e.target.value }))}
                          placeholder="09:30 AM - 05:00 PM"
                          className={fieldCls}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Venue / Location
                      </label>
                      <AutoResizeTextarea
                        minRows={1}
                        value={details.venue}
                        onChange={(e) => setDetails((prev) => ({ ...prev, venue: e.target.value }))}
                        className={fieldCls}
                        placeholder="e.g. University Senate Hall, Thiruvananthapuram"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Format / Mode
                      </label>
                      <input
                        type="text"
                        value={details.mode}
                        onChange={(e) => setDetails((prev) => ({ ...prev, mode: e.target.value }))}
                        className={fieldCls}
                        placeholder="Hybrid (In-person & Virtual)"
                      />
                      <div className="flex flex-wrap gap-1.5">
                        {MODE_PILLS.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setDetails((prev) => ({ ...prev, mode: m }))}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                              details.mode === m
                                ? 'bg-[#112250] text-[#F5F0E9]'
                                : 'bg-[#D9CBC2]/45 hover:bg-[#E0C58F]/45 text-[#3C507D] hover:text-[#112250]'
                            }`}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Organized By
                      </label>
                      <AutoResizeTextarea
                        minRows={1}
                        value={details.organizedBy}
                        onChange={(e) => setDetails((prev) => ({ ...prev, organizedBy: e.target.value }))}
                        className={fieldCls}
                        placeholder="e.g. LEnSE & SIET Kerala"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Chief Guest
                      </label>
                      <AutoResizeTextarea
                        minRows={1}
                        value={details.chiefGuest}
                        onChange={(e) => setDetails((prev) => ({ ...prev, chiefGuest: e.target.value }))}
                        className={fieldCls}
                        placeholder="e.g. Prof. Jan De Waters (Clarkson University, USA)"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Inauguration Details
                      </label>
                      <AutoResizeTextarea
                        minRows={1}
                        value={details.inauguration}
                        onChange={(e) => setDetails((prev) => ({ ...prev, inauguration: e.target.value }))}
                        className={fieldCls}
                        placeholder="Inauguration notes or dignitaries..."
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                        Registration Closing Date
                      </label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <input
                          type="date"
                          value={getIsoDateFromClosing(details.closingDate)}
                          onChange={(e) => handleClosingDateChange(e.target.value)}
                          className={`${fieldCls} font-bold cursor-pointer`}
                        />
                        <input
                          type="text"
                          value={details.closingDate}
                          onChange={(e) => setDetails((prev) => ({ ...prev, closingDate: e.target.value }))}
                          placeholder="DD/MM/YYYY"
                          className={fieldCls}
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* SECTION 3: OVERVIEW / ABOUT THE EVENT */}
                <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                    <FileText size={14} className="text-[#3C507D]" />
                    <span>3. About the Event (Full Description)</span>
                  </div>

                  <AutoResizeTextarea
                    minRows={5}
                    value={details.aboutText}
                    onChange={(e) => setDetails((prev) => ({ ...prev, aboutText: e.target.value }))}
                    className={fieldCls}
                    placeholder="Enter comprehensive event narrative, objectives, and audience details..."
                  />
                </section>

                {/* SECTION 4: POSTER IMAGE (Cloudinary `events`) & EVENT DOCUMENTS */}
                <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-6">
                  <ImageUploader
                    value={baseEvent.imageUrl}
                    onChange={(url) => setBaseEvent((prev) => ({ ...prev, imageUrl: url }))}
                    category="events"
                    label="4. Event Poster Image (Saved to Cloudinary events folder)"
                  />

                  <div className="pt-4 border-t border-[#D9CBC2] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#112250] uppercase tracking-wider flex items-center gap-1.5">
                        <Layers size={13} className="text-[#3C507D]" />
                        Event Brochures &amp; Resources (Optional)
                      </span>
                      <button
                        type="button"
                        onClick={addResource}
                        className="px-3 py-1.5 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 text-[#112250] border border-[#E0C58F] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus size={13} />
                        <span>Add Document</span>
                      </button>
                    </div>

                    {(details.resources || []).map((doc, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2]"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <button
                            type="button"
                            onClick={() => setPdfModal({
                              isOpen: true,
                              resourceIndex: idx,
                              currentUrl: doc.link && doc.link !== '#' ? doc.link : '',
                              title: `Attach PDF for ${doc.title || 'Event Resource'}`
                            })}
                            className="w-9 h-9 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 text-[#112250] flex items-center justify-center shrink-0 cursor-pointer"
                            title="Upload PDF"
                          >
                            <Download size={16} />
                          </button>
                          <div className="flex-1 min-w-0 space-y-1">
                            <input
                              type="text"
                              value={doc.title || ''}
                              onChange={(e) => updateResource(idx, 'title', e.target.value)}
                              placeholder="Brochure Title"
                              className="w-full text-xs font-bold text-[#112250] bg-transparent border-b border-transparent focus:border-[#3C507D] outline-none"
                            />
                            <div className="flex items-center gap-2">
                              <input
                                type="text"
                                value={doc.type || ''}
                                onChange={(e) => updateResource(idx, 'type', e.target.value)}
                                placeholder="PDF Document"
                                className="flex-1 text-[11px] text-[#3C507D] bg-transparent outline-none"
                              />
                              {doc.link && doc.link !== '#' && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F] font-mono">
                                  Attached
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 self-end sm:self-center">
                          <button
                            type="button"
                            onClick={() => setPdfModal({
                              isOpen: true,
                              resourceIndex: idx,
                              currentUrl: doc.link && doc.link !== '#' ? doc.link : '',
                              title: `Attach PDF for ${doc.title || 'Event Resource'}`
                            })}
                            className="px-2.5 py-1.5 rounded-lg bg-[#D9CBC2]/35 hover:bg-[#3C507D] text-[#112250] hover:text-[#F5F0E9] text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
                          >
                            <Paperclip size={12} />
                            <span>Upload PDF</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => removeResource(idx)}
                            className="p-1.5 text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] rounded-lg cursor-pointer transition-colors"
                            title="Remove document"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            {/* ======================================================================== */}
            {/* BOTTOM SECTION 5: HIGHLIGHTS (SAME INTERACTIVE LIVE-CARD DESIGN AS SELF) */}
            {/* ======================================================================== */}
            <section className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-7 sm:p-9 border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative overflow-visible">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#112250] animate-pulse" />
                    Key Elements
                  </div>
                  <h2 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal">Highlights</h2>
                  <p className="text-xs text-[#3C507D] mt-1">
                    Click an icon badge to select icons, click preset chips to add quickly, or edit any highlight card in-place.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => addHighlight()}
                  className="px-4 py-2.5 rounded-xl bg-[#E0C58F]/35 hover:bg-[#E0C58F]/55 text-[#112250] border border-[#E0C58F] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs active:scale-95"
                >
                  <Plus size={15} />
                  <span>Add Highlight Card</span>
                </button>
              </div>

              {/* Selectable Highlight Presets */}
              <div className="flex flex-wrap items-center gap-2 mb-7 pb-5 border-b border-[#D9CBC2]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#3C507D] mr-1">Quick Select:</span>
                {PRESET_HIGHLIGHTS.map((preset) => {
                  const alreadyAdded = (details.highlights || []).some((h) => h.title === preset.title);
                  return (
                    <button
                      key={preset.title}
                      type="button"
                      onClick={() => {
                        if (!alreadyAdded) addHighlight(preset);
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border ${
                        alreadyAdded
                          ? 'bg-[#112250] text-[#F5F0E9] border-[#112250]'
                          : 'bg-[#F5F0E9] hover:bg-[#E0C58F]/35 text-[#112250] border-[#D9CBC2] hover:border-[#E0C58F]'
                      }`}
                    >
                      {renderIcon(preset.icon, 13)}
                      <span>{preset.title}</span>
                      {alreadyAdded && <Check size={12} />}
                    </button>
                  );
                })}
              </div>

              {openIconPickerIdx !== null && (
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOpenIconPickerIdx(null)}
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-50">
                {(details.highlights || []).map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center p-5 rounded-2xl bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 border border-[#D9CBC2] relative group hover:border-[#3C507D]/50 hover:shadow-[0_10px_30px_rgba(17,34,80,0.08)] transition-all"
                  >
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
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-[#112250] shadow-xs cursor-pointer transition-all ${
                          openIconPickerIdx === idx
                            ? 'border-[#112250] bg-[#E0C58F]/45 ring-4 ring-[#3C507D]/15 scale-105'
                            : 'bg-[#E0C58F]/35 border-[#E0C58F] hover:bg-[#E0C58F]/50 hover:border-[#3C507D]'
                        }`}
                        title="Click to select icon"
                      >
                        {renderIcon(item.icon, 20)}
                      </div>

                      {openIconPickerIdx === idx && (
                        <div className="absolute top-14 left-1/2 -translate-x-1/2 w-64 bg-[#F5F0E9]/95 backdrop-blur-xl p-3.5 rounded-2xl shadow-2xl border border-[#D9CBC2] z-50">
                          <div className="text-[10px] font-black text-[#112250] mb-2 uppercase tracking-wider text-left pl-1">Choose Icon</div>
                          <div className="grid grid-cols-4 gap-2">
                            {AVAILABLE_ICONS.map((ico) => (
                              <button
                                key={ico}
                                type="button"
                                onClick={() => {
                                  updateHighlight(idx, 'icon', ico);
                                  setOpenIconPickerIdx(null);
                                }}
                                className={`p-2 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                                  item.icon === ico
                                    ? 'bg-[#112250] text-[#F5F0E9] shadow-md'
                                    : 'bg-[#D9CBC2]/35 text-[#3C507D] hover:bg-[#E0C58F]/45 hover:text-[#112250]'
                                }`}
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
                      value={item.title || ''}
                      onChange={(e) => updateHighlight(idx, 'title', e.target.value)}
                      placeholder="Card Title"
                      className="text-center font-bold text-xs text-[#112250] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none w-full mb-1.5 transition-colors"
                    />

                    <AutoResizeTextarea
                      minRows={2}
                      value={item.desc || ''}
                      onChange={(e) => updateHighlight(idx, 'desc', e.target.value)}
                      placeholder="Short sentence description"
                      className="text-center text-[11.5px] text-[#3C507D] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none w-full transition-colors"
                    />
                  </div>
                ))}
              </div>

              {(!details.highlights || details.highlights.length === 0) && (
                <div className="text-center py-8 bg-[#D9CBC2]/20 rounded-2xl border border-dashed border-[#D9CBC2]">
                  <p className="text-xs text-[#3C507D]">No highlight cards configured yet. Select a preset or click &ldquo;+ Add Highlight Card&rdquo; above.</p>
                </div>
              )}
            </section>

            {/* ============================================================================== */}
            {/* BOTTOM SECTION 6: KEY SPEAKERS / PERSONS (SAME LIVE-CARD DESIGN AS CURRENT)    */}
            {/* ============================================================================== */}
            <section className="bg-[#F5F0E9]/90 backdrop-blur-xl rounded-[2.2rem] p-7 sm:p-9 border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)] relative overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#112250] animate-pulse" />
                    Distinguished Speakers
                  </div>
                  <h2 style={SERIF} className="text-2xl sm:text-3xl text-[#112250] font-normal">Key Speakers &amp; Persons</h2>
                  <p className="text-xs text-[#3C507D] mt-1">
                    Click speaker photos to upload into Cloudinary <span className="font-mono text-[#112250]">events/users</span> folder, and edit details in-place.
                  </p>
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
                    <button
                      type="button"
                      onClick={() => removeSpeaker(idx)}
                      className="absolute top-3.5 right-3.5 p-1.5 text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] rounded-xl transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
                      title="Remove speaker"
                    >
                      <Trash2 size={14} />
                    </button>

                    {/* Speaker Avatar -> Opens Photo Uploader (Cloudinary events/users) */}
                    <div className="flex flex-col items-center gap-1.5 shrink-0">
                      <div
                        onClick={() => setSpeakerPhotoModal({
                          isOpen: true,
                          speakerIndex: idx,
                          currentUrl: spk.imageUrl || '',
                          title: `Upload Photo for ${spk.name || 'Speaker'}`
                        })}
                        className="w-20 h-20 rounded-2xl overflow-hidden bg-[#ECE4D9] border-2 border-[#F5F0E9] shadow-md relative group/avatar cursor-pointer flex items-center justify-center"
                        title="Click to upload/change photo (events/users folder)"
                      >
                        {spk.imageUrl && spk.imageUrl.trim() && spk.imageUrl.trim() !== '/events/e1.png' && !spk.imageUrl.includes('i.pravatar.cc') ? (
                          <img
                            src={spk.imageUrl}
                            alt={spk.name || 'Speaker'}
                            className="w-full h-full object-cover group-hover/avatar:scale-105 transition-transform"
                          />
                        ) : (
                          <span className="w-11 h-11 rounded-full bg-[#112250] text-[#E0C58F] flex items-center justify-center">
                            <User size={22} strokeWidth={1.7} />
                          </span>
                        )}
                        <div className="absolute inset-0 bg-[#112250]/70 backdrop-blur-[2px] flex flex-col items-center justify-center text-[#F5F0E9] opacity-0 group-hover/avatar:opacity-100 transition-opacity">
                          <Camera size={18} />
                          <span className="text-[9px] font-bold mt-0.5">Edit Photo</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSpeakerPhotoModal({
                          isOpen: true,
                          speakerIndex: idx,
                          currentUrl: spk.imageUrl || '',
                          title: `Upload Photo for ${spk.name || 'Speaker'}`
                        })}
                        className="px-2 py-0.5 rounded-md bg-[#F5F0E9] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] text-[10px] font-bold flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Camera size={10} />
                        <span>Upload</span>
                      </button>
                    </div>

                    <div className="flex-1 space-y-1.5 min-w-0 pr-6">
                      <input
                        type="text"
                        value={spk.name || ''}
                        onChange={(e) => updateSpeaker(idx, 'name', e.target.value)}
                        placeholder="Speaker Full Name"
                        className="w-full text-[15px] font-bold text-[#112250] placeholder-[#3C507D]/55 bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                      />

                      <div className="flex flex-wrap items-center gap-1.5">
                        <input
                          type="text"
                          value={spk.role || ''}
                          onChange={(e) => updateSpeaker(idx, 'role', e.target.value)}
                          placeholder="e.g. Chief Guest / Keynote"
                          className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#E0C58F]/35 text-[#112250] placeholder-[#3C507D]/60 border border-[#E0C58F] hover:border-[#3C507D] focus:border-[#112250] outline-none transition-colors"
                        />
                        {SPEAKER_ROLE_PRESETS.slice(0, 3).map((rp) => (
                          <button
                            key={rp}
                            type="button"
                            onClick={() => updateSpeaker(idx, 'role', rp)}
                            className="text-[9px] px-1.5 py-0.5 rounded bg-[#D9CBC2]/35 hover:bg-[#E0C58F]/40 text-[#3C507D] hover:text-[#112250] font-semibold cursor-pointer"
                          >
                            {rp}
                          </button>
                        ))}
                      </div>

                      <input
                        type="text"
                        value={spk.organization || ''}
                        onChange={(e) => updateSpeaker(idx, 'organization', e.target.value)}
                        placeholder="Organization or University"
                        className="w-full text-xs text-[#3C507D] placeholder-[#3C507D]/55 font-medium leading-snug bg-transparent border-b border-transparent hover:border-[#D9CBC2] focus:border-[#3C507D] outline-none transition-colors"
                      />

                      <AutoResizeTextarea
                        minRows={2}
                        value={spk.bio || ''}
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
                  <p className="text-xs text-[#3C507D]">No speakers configured yet. Click &ldquo;+ Add Key Speaker&rdquo; to add presenters.</p>
                </div>
              )}
            </section>

            {/* SAVE / CANCEL FOOTER */}
            <div className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_12px_35px_rgba(17,34,80,0.08)] flex flex-wrap items-center justify-between gap-3">
              <Link
                href="/admin/events"
                className="px-5 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#3C507D] hover:bg-[#D9CBC2]/35 transition-colors"
              >
                Cancel
              </Link>

              <div className="flex items-center gap-3 flex-wrap">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
                  <span>{saving ? 'Saving...' : isEditing ? 'Save Event Changes' : 'Create Event'}</span>
                </button>
              </div>
            </div>

          </form>
        )}
      </div>

      {/* SPEAKER PHOTO MODAL (Portaled to document.body, uploads to Cloudinary events/users) */}
      {mounted && speakerPhotoModal.isOpen && createPortal(
        <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#112250]/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#F5F0E9]/95 backdrop-blur-2xl rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-[0_25px_70px_rgba(17,34,80,0.3)] border border-[#D9CBC2] relative my-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9CBC2] mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center font-bold">
                  <Camera size={18} />
                </div>
                <h3 className="text-sm sm:text-base font-black text-[#112250]">{speakerPhotoModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSpeakerPhotoModal((prev) => ({ ...prev, isOpen: false }))}
                className="p-2 rounded-xl hover:bg-[#D9CBC2]/40 text-[#3C507D] hover:text-[#112250] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <ImageUploader
                value={speakerPhotoModal.currentUrl}
                onChange={(url) => setSpeakerPhotoModal((prev) => ({ ...prev, currentUrl: url }))}
                category="events/users"
                label="Person Photo (Saved to Cloudinary events/users folder)"
              />

              <div className="pt-3 flex gap-3 border-t border-[#D9CBC2]">
                <button
                  type="button"
                  onClick={() => setSpeakerPhotoModal((prev) => ({ ...prev, isOpen: false }))}
                  className="flex-1 py-3 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] font-bold text-xs hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (speakerPhotoModal.speakerIndex !== null) {
                      updateSpeaker(speakerPhotoModal.speakerIndex, 'imageUrl', speakerPhotoModal.currentUrl);
                    }
                    setSpeakerPhotoModal((prev) => ({ ...prev, isOpen: false }));
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_8px_20px_rgba(17,34,80,0.25)] cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>Apply Photo</span>
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* PDF DOCUMENT MODAL (Portaled to document.body, uploads to Cloudinary events) */}
      {mounted && pdfModal.isOpen && createPortal(
        <div className="fixed inset-0 z-[9990] flex items-center justify-center bg-[#112250]/70 backdrop-blur-md p-4 overflow-y-auto">
          <div className="bg-[#F5F0E9]/95 backdrop-blur-2xl rounded-[2.5rem] max-w-lg w-full p-6 sm:p-8 shadow-[0_25px_70px_rgba(17,34,80,0.3)] border border-[#D9CBC2] relative my-8">
            <div className="flex items-center justify-between pb-4 border-b border-[#D9CBC2] mb-5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#E0C58F]/35 text-[#112250] flex items-center justify-center font-bold">
                  <Download size={18} />
                </div>
                <h3 className="text-sm sm:text-base font-black text-[#112250]">{pdfModal.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
                className="p-2 rounded-xl hover:bg-[#D9CBC2]/40 text-[#3C507D] hover:text-[#112250] transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <PdfUploader
                value={pdfModal.currentUrl}
                onChange={(url) => setPdfModal((prev) => ({ ...prev, currentUrl: url }))}
                onFileDetails={(fileInfo) => {
                  if (pdfModal.resourceIndex !== null && fileInfo?.size) {
                    updateResource(pdfModal.resourceIndex, 'type', `PDF Document (${fileInfo.size})`);
                  }
                }}
                category="events"
                label="Select PDF file from device or paste URL"
                helperText="Uploads directly to Cloudinary CDN (events folder)."
              />

              <div className="pt-3 flex gap-3 border-t border-[#D9CBC2]">
                <button
                  type="button"
                  onClick={() => setPdfModal((prev) => ({ ...prev, isOpen: false }))}
                  className="flex-1 py-3 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] font-bold text-xs hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (pdfModal.resourceIndex !== null) {
                      updateResource(pdfModal.resourceIndex, 'link', pdfModal.currentUrl);
                    }
                    setPdfModal((prev) => ({ ...prev, isOpen: false }));
                    showToast('success', 'Document attached!');
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all shadow-[0_8px_20px_rgba(17,34,80,0.25)] cursor-pointer"
                >
                  <CheckCircle2 size={15} />
                  <span>Attach Document</span>
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Viewport-pinned Toast */}
      {mounted && toast.show && createPortal(
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
          <div
            className={`pointer-events-auto flex items-center gap-2.5 px-5 py-3.5 rounded-2xl shadow-2xl border text-xs font-bold ${
              toast.type === 'error'
                ? 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F]'
                : 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F]'
            }`}
          >
            {toast.type === 'error' ? <AlertCircle size={18} className="text-[#E0C58F]" /> : <CheckCircle2 size={18} className="text-[#3C507D]" />}
            <span>{toast.message}</span>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}

export default function AdminEventFormPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
          <LoadingSpinner message="Loading Event Form..." />
        </div>
      }
    >
      <EventFormContent />
    </Suspense>
  );
}
