'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Sparkles,
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Check,
  FileText,
  ArrowRight
} from 'lucide-react';
import ImageUploader from '../../../../components/admin/ImageUploader';
import LoadingSpinner from '../../../../components/LoadingSpinner';
import { slugify } from '../../../../lib/slug';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const FILTER_CATEGORIES = ['Conferences', 'Workshops', 'Lectures', 'Courses', 'STEM Camps'];
const CATEGORY_BADGES = ['CONFERENCE', 'WORKSHOP', 'LECTURE', 'COURSE', 'STEM CAMP', 'SEMINAR', 'SYMPOSIUM'];
const TIME_PRESETS = ['09:30 AM - 05:00 PM IST', '10:00 AM - 01:00 PM IST', '02:00 PM - 05:00 PM IST', '3-Day Residential'];
const MODE_PRESETS = ['Hybrid (In-person & Virtual)', 'In-person Campus', 'Virtual / Live Online', 'Residential Bootcamp'];
const VENUE_PRESETS = [
  'University Senate Hall, Thiruvananthapuram',
  'Dept. of Education, University of Kerala',
  'LEnSE Activity Lab, Kazhakkoottam',
  'Online / Live Stream'
];
const ORGANIZER_PRESETS = ['LEnSE & University of Kerala', 'LEnSE & SIET Kerala', 'LEnSE & Clarkson University'];

function AutoGrowTextarea({ value, onChange, minRows = 1, className = '', ...props }) {
  const ref = useRef(null);

  const adjustHeight = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  };

  useEffect(() => {
    adjustHeight();
  }, [value]);

  useEffect(() => {
    window.addEventListener('resize', adjustHeight);
    return () => window.removeEventListener('resize', adjustHeight);
  }, []);

  return (
    <textarea
      ref={ref}
      rows={minRows}
      value={value}
      onChange={(e) => {
        if (onChange) onChange(e);
        adjustHeight();
      }}
      className={`overflow-hidden resize-none ${className}`}
      {...props}
    />
  );
}

const getTodayDMY = () => {
  const d = new Date();
  return {
    day: String(d.getDate()).padStart(2, '0'),
    month: d.toLocaleString('en-US', { month: 'short' }).toUpperCase(),
    year: String(d.getFullYear())
  };
};

const getIsoDate = (day, monthStr, year) => {
  if (!day || !monthStr || !year) return '';
  let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  if (mIdx === -1) {
    const numM = parseInt(monthStr, 10);
    if (!isNaN(numM) && numM >= 1 && numM <= 12) mIdx = numM - 1;
  }
  if (mIdx === -1) return '';
  const mm = String(mIdx + 1).padStart(2, '0');
  const dNum = parseInt(String(day).replace(/[^\d]/g, ''), 10);
  const dd = isNaN(dNum) ? '01' : String(dNum).padStart(2, '0');
  const yNum = parseInt(String(year).replace(/[^\d]/g, ''), 10);
  const yyyy = isNaN(yNum) ? '2025' : String(yNum);
  return `${yyyy}-${mm}-${dd}`;
};

const getIsoDateFromClosing = (str) => {
  if (!str) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const ddmmyyyyMatch = String(str).match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (ddmmyyyyMatch) {
    return `${ddmmyyyyMatch[3]}-${String(ddmmyyyyMatch[2]).padStart(2, '0')}-${String(ddmmyyyyMatch[1]).padStart(2, '0')}`;
  }
  const d = new Date(str);
  if (!isNaN(d.getTime())) {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  return '';
};

const formatDateDDMMYYYY = (day, monthStr, year) => {
  if (!day && !monthStr && !year) return 'DD/MM/YYYY';
  let mIdx = MONTHS.indexOf(String(monthStr).toUpperCase().trim());
  let mm = mIdx !== -1 ? String(mIdx + 1).padStart(2, '0') : '01';
  if (mIdx === -1) {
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
  try { localStorage.removeItem('clese_events_cache'); } catch { }
  try { sessionStorage.removeItem('clese_events_cache'); } catch { }
}

function EventFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get('id');
  const defaultCategoryParam = searchParams.get('category');

  const [authChecking, setAuthChecking] = useState(true);
  const [loadingItem, setLoadingItem] = useState(Boolean(editParam));
  const [loadError, setLoadError] = useState('');
  const [resolvedEditId, setResolvedEditId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(editParam));

  const initialDMY = getTodayDMY();
  const [baseEvent, setBaseEvent] = useState({
    slug: '',
    title: '',
    subtitle: '',
    dateDay: initialDMY.day,
    dateMonth: initialDMY.month,
    dateYear: initialDMY.year,
    category: 'CONFERENCE',
    imageUrl: '/events/e1.png',
    filterType: 'Conferences'
  });

  const [details, setDetails] = useState({
    time: '09:30 AM - 05:00 PM IST',
    venue: 'University Senate Hall, Thiruvananthapuram',
    mode: 'Hybrid (In-person & Virtual)',
    organizedBy: 'LEnSE & University of Kerala',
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
  const [toast, setToast] = useState({ show: false, type: '', message: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = (type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 3500);
  };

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
                found = list.find((e) => String(e.id) === String(editParam) || e.slug === editParam) || null;
              }
            }
          }

          if (!alive) return;

          if (!found) {
            setLoadError('The requested event record could not be found.');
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
          const dmy = getTodayDMY();
          const validFilter = FILTER_CATEGORIES.includes(defaultCategoryParam) ? defaultCategoryParam : 'Conferences';
          const badgeFromFilter =
            validFilter === 'Workshops' ? 'WORKSHOP' :
              validFilter === 'Lectures' ? 'LECTURE' :
                validFilter === 'Courses' ? 'COURSE' :
                  validFilter === 'STEM Camps' ? 'STEM CAMP' : 'CONFERENCE';

          setBaseEvent((prev) => ({
            ...prev,
            dateDay: dmy.day,
            dateMonth: dmy.month,
            dateYear: dmy.year,
            filterType: validFilter,
            category: badgeFromFilter
          }));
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
  }, [editParam, defaultCategoryParam, router]);

  // Date helpers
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
        dateDay: String(parseInt(dayNum, 10)).padStart(2, '0'),
        dateMonth: MONTHS[monthIdx] || 'JAN',
        dateYear: year
      }));
    }
  };

  const handleClosingDateChange = (isoVal) => {
    if (!isoVal) {
      setDetails((prev) => ({ ...prev, closingDate: '' }));
      return;
    }
    const [yyyy, mm, dd] = isoVal.split('-');
    if (yyyy && mm && dd) {
      setDetails((prev) => ({ ...prev, closingDate: `${dd}/${mm}/${yyyy}` }));
    }
  };

  const handleSubmit = async (e, goToVisualEditor = false) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!baseEvent.title.trim()) {
      showToast('error', 'Event Title is required');
      return;
    }
    if (typeof baseEvent.imageUrl === 'string' && baseEvent.imageUrl.startsWith('blob:')) {
      showToast('error', 'Event poster image is still uploading to Cloudinary, please wait a moment.');
      return;
    }

    setSaving(true);
    const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
    const finalSlug = (baseEvent.slug || slugify(baseEvent.title)).trim() || `event-${Date.now()}`;

    const payload = {
      ...(isEditing ? { id: resolvedEditId } : {}),
      slug: finalSlug,
      title: baseEvent.title.trim(),
      subtitle: baseEvent.subtitle,
      dateDay: baseEvent.dateDay || '01',
      dateMonth: (baseEvent.dateMonth || 'JAN').toUpperCase(),
      dateYear: baseEvent.dateYear || String(new Date().getFullYear()),
      category: (baseEvent.category || 'CONFERENCE').trim().toUpperCase(),
      imageUrl: baseEvent.imageUrl?.trim() ? baseEvent.imageUrl.trim() : '/events/e1.png',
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

      clearClientEventsCache();
      const targetSlugOrId = data?.slug || finalSlug || resolvedEditId || data?.id;
      showToast('success', goToVisualEditor ? 'Saved! Opening Highlights & Speakers editor...' : isEditing ? 'Event updated cleanly!' : 'Event created and published!');
      setTimeout(() => {
        if (goToVisualEditor && targetSlugOrId) {
          router.push(`/admin/events/${encodeURIComponent(targetSlugOrId)}`);
        } else {
          router.push('/admin/events');
          router.refresh();
        }
      }, 450);
    } catch (err) {
      console.error('Save event error:', err);
      showToast('error', err.message || 'Operation failed');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!resolvedEditId) return;
    setDeleting(true);
    try {
      const queryParams = new URLSearchParams();
      queryParams.set('id', String(resolvedEditId));
      if (baseEvent.slug) queryParams.set('slug', baseEvent.slug);

      const res = await fetch(`/api/events?${queryParams.toString()}`, {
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
      console.error('Delete event error:', err);
      showToast('error', err.message || 'Delete failed');
      setDeleting(false);
    }
  };

  if (authChecking || loadingItem) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message={authChecking ? 'Verifying Admin Session...' : 'Loading Event Form...'} />
      </div>
    );
  }

  const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
  const fieldCls =
    'w-full px-4 py-3 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] text-sm text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all leading-relaxed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-28 pt-10 sm:pt-12 relative">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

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
              <span>{isEditing ? 'Edit Event Record' : 'New Event Record'}</span>
            </div>

            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              {isEditing ? 'Edit Event Details' : 'Create Organized Event'}
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-1.5 max-w-2xl">
              Fill out core event details, schedule, venue, and poster image (saved to Cloudinary <span className="font-mono font-bold text-[#112250]">event</span> folder). Highlights &amp; Speakers can be customized directly on the live visual page afterwards.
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
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT COLUMN: STICKY LIVE EVENT PREVIEW */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={15} className="text-[#3C507D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#112250]">
                    Live Event Preview
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                  {baseEvent.filterType}
                </span>
              </div>

              <div className="rounded-[2.2rem] bg-[#112250] text-[#F5F0E9] overflow-hidden shadow-[0_18px_45px_rgba(17,34,80,0.18)]">
                <div className="relative aspect-[16/10] bg-[#112250]">
                  <img
                    src={baseEvent.imageUrl || '/events/e1.png'}
                    alt={baseEvent.title || 'Event poster preview'}
                    onError={(e) => { e.currentTarget.src = '/events/e1.png'; }}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#112250] via-transparent to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#F5F0E9] text-[#112250] text-[10px] font-bold uppercase tracking-wider">
                    {baseEvent.category || 'EVENT'}
                  </span>
                  <div className="absolute top-3.5 right-3.5 px-3 py-2 rounded-2xl bg-[#E0C58F] text-[#112250] text-center leading-none">
                    <span style={SERIF} className="block text-xl font-bold">{baseEvent.dateDay || '01'}</span>
                    <span className="block text-[10px] font-bold mt-0.5">{baseEvent.dateMonth || 'JAN'} {baseEvent.dateYear || ''}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 style={SERIF} className="text-2xl leading-snug text-[#F5F0E9]">
                    {baseEvent.title || 'Event Title Preview...'}
                  </h3>
                  <p className="text-xs text-[#D9CBC2] leading-relaxed line-clamp-3">
                    {baseEvent.subtitle || 'Brief subtitle or event summary appears here.'}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-[#F5F0E9]/15 text-xs text-[#D9CBC2]">
                    {details.venue && (
                      <div className="flex items-start gap-2">
                        <MapPin size={13} className="text-[#E0C58F] shrink-0 mt-0.5" />
                        <span>{details.venue}</span>
                      </div>
                    )}
                    {details.time && (
                      <div className="flex items-center gap-2">
                        <Clock size={13} className="text-[#E0C58F] shrink-0" />
                        <span>{details.time}</span>
                      </div>
                    )}
                    {details.mode && (
                      <div className="flex items-center gap-2">
                        <Users size={13} className="text-[#E0C58F] shrink-0" />
                        <span>{details.mode}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#F5F0E9]/15 text-[11px]">
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F0E9]/10 text-[#E0C58F] font-semibold">
                      {(details.highlights || []).length} Highlights
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F0E9]/10 text-[#E0C58F] font-semibold">
                      {(details.speakers || []).length} Speakers
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#F5F0E9]/10 text-[#E0C58F] font-semibold">
                      {(details.resources || []).length} Resources
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: ORGANIZED 7-SECTION FORM */}
            <div className="lg:col-span-8 space-y-6">

              {/* 1. CORE IDENTITY & SCHEDULE */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Sparkles size={14} className="text-[#3C507D]" />
                  <span>1. Event Title, Schedule &amp; Category</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Event Title *</label>
                  <AutoGrowTextarea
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
                    <span>URL Slug *</span>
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
                      placeholder="event-slug"
                      className="bg-transparent border-none outline-none flex-1 text-[#112250] placeholder-[#3C507D]/55 font-bold ml-1"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Brief Subtitle</label>
                  <AutoGrowTextarea
                    minRows={2}
                    value={baseEvent.subtitle}
                    onChange={(e) => setBaseEvent((prev) => ({ ...prev, subtitle: e.target.value }))}
                    className={fieldCls}
                    placeholder="Short 1-2 sentence overview of the event..."
                  />
                </div>

                {/* Category badge pills + filter tab */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Badge Category Tag *</label>
                    <input
                      type="text"
                      required
                      value={baseEvent.category}
                      onChange={(e) => setBaseEvent((prev) => ({ ...prev, category: e.target.value.toUpperCase() }))}
                      className={`${fieldCls} uppercase font-bold`}
                      placeholder="CONFERENCE"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORY_BADGES.map((pill) => (
                        <button
                          key={pill}
                          type="button"
                          onClick={() => {
                            const matchedFilter = FILTER_CATEGORIES.find((c) => c.toUpperCase().includes(pill)) || baseEvent.filterType;
                            setBaseEvent((prev) => ({ ...prev, category: pill, filterType: matchedFilter }));
                          }}
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${baseEvent.category === pill
                              ? 'bg-[#112250] text-[#F5F0E9]'
                              : 'bg-[#D9CBC2]/45 hover:bg-[#E0C58F]/45 text-[#112250]'
                            }`}
                        >
                          {pill}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Filter Tab Section *</label>
                    <select
                      value={baseEvent.filterType}
                      onChange={(e) => setBaseEvent((prev) => ({ ...prev, filterType: e.target.value }))}
                      className={`${fieldCls} font-bold`}
                    >
                      {FILTER_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    <p className="text-[11px] text-[#3C507D]">Controls which filter tab displays this event on `/events`.</p>
                  </div>
                </div>

                {/* Event Date, Time, Registration Closing */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[#D9CBC2]/60">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-[#112250] uppercase tracking-wider">Event Date *</label>
                      <button
                        type="button"
                        onClick={() => {
                          const d = getTodayDMY();
                          setBaseEvent((prev) => ({ ...prev, dateDay: d.day, dateMonth: d.month, dateYear: d.year }));
                        }}
                        className="text-[10px] font-bold text-[#3C507D] hover:underline cursor-pointer"
                      >
                        Today
                      </button>
                    </div>
                    <input
                      type="date"
                      required
                      value={getIsoDate(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)}
                      onChange={(e) => handleDateChange(e.target.value)}
                      className={fieldCls}
                    />
                    <p className="text-[10.5px] font-mono text-[#3C507D]">
                      Badge: {formatDateDDMMYYYY(baseEvent.dateDay, baseEvent.dateMonth, baseEvent.dateYear)}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Event Time</label>
                    <input
                      type="text"
                      value={details.time}
                      onChange={(e) => setDetails((prev) => ({ ...prev, time: e.target.value }))}
                      className={fieldCls}
                      placeholder="09:30 AM - 05:00 PM IST"
                    />
                    <div className="flex flex-wrap gap-1">
                      {TIME_PRESETS.map((tp) => (
                        <button
                          key={tp}
                          type="button"
                          onClick={() => setDetails((prev) => ({ ...prev, time: tp }))}
                          className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold cursor-pointer ${details.time === tp ? 'bg-[#112250] text-[#F5F0E9]' : 'bg-[#D9CBC2]/45 text-[#112250] hover:bg-[#E0C58F]/45'
                            }`}
                        >
                          {tp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Registration Closes</label>
                    <input
                      type="date"
                      value={getIsoDateFromClosing(details.closingDate)}
                      onChange={(e) => handleClosingDateChange(e.target.value)}
                      className={fieldCls}
                    />
                    <p className="text-[10.5px] font-mono text-[#3C507D]">
                      {details.closingDate || 'Optional deadline'}
                    </p>
                  </div>
                </div>
              </section>

              {/* 2. VENUE, FORMAT & ORGANIZERS */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <MapPin size={14} className="text-[#3C507D]" />
                  <span>2. Venue, Mode &amp; Organizers</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Venue / Location</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={details.venue}
                      onChange={(e) => setDetails((prev) => ({ ...prev, venue: e.target.value }))}
                      className={fieldCls}
                      placeholder="Enter venue address..."
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {VENUE_PRESETS.map((vp) => (
                        <button
                          key={vp}
                          type="button"
                          onClick={() => setDetails((prev) => ({ ...prev, venue: vp }))}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${details.venue === vp ? 'bg-[#112250] text-[#F5F0E9]' : 'bg-[#D9CBC2]/45 text-[#112250] hover:bg-[#E0C58F]/45'
                            }`}
                        >
                          {vp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Format / Mode</label>
                    <input
                      type="text"
                      value={details.mode}
                      onChange={(e) => setDetails((prev) => ({ ...prev, mode: e.target.value }))}
                      className={fieldCls}
                      placeholder="Hybrid (In-person & Virtual)"
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {MODE_PRESETS.map((mp) => (
                        <button
                          key={mp}
                          type="button"
                          onClick={() => setDetails((prev) => ({ ...prev, mode: mp }))}
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${details.mode === mp ? 'bg-[#112250] text-[#F5F0E9]' : 'bg-[#D9CBC2]/45 text-[#112250] hover:bg-[#E0C58F]/45'
                            }`}
                        >
                          {mp}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Organized By</label>
                  <AutoGrowTextarea
                    minRows={1}
                    value={details.organizedBy}
                    onChange={(e) => setDetails((prev) => ({ ...prev, organizedBy: e.target.value }))}
                    className={fieldCls}
                    placeholder="e.g. LEnSE & University of Kerala"
                  />
                  <div className="flex flex-wrap gap-1.5">
                    {ORGANIZER_PRESETS.map((op) => (
                      <button
                        key={op}
                        type="button"
                        onClick={() => setDetails((prev) => ({ ...prev, organizedBy: op }))}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold cursor-pointer ${details.organizedBy === op ? 'bg-[#112250] text-[#F5F0E9]' : 'bg-[#D9CBC2]/45 text-[#112250] hover:bg-[#E0C58F]/45'
                          }`}
                      >
                        {op}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Chief Guest</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={details.chiefGuest}
                      onChange={(e) => setDetails((prev) => ({ ...prev, chiefGuest: e.target.value }))}
                      className={fieldCls}
                      placeholder="Name & designation (optional)"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Inauguration Note</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={details.inauguration}
                      onChange={(e) => setDetails((prev) => ({ ...prev, inauguration: e.target.value }))}
                      className={fieldCls}
                      placeholder="Inauguration details (optional)"
                    />
                  </div>
                </div>
              </section>

              {/* 3. DETAILED OVERVIEW (AUTO-EXPANDING) */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <FileText size={14} className="text-[#3C507D]" />
                  <span>3. About the Event (Full Description)</span>
                </div>

                <AutoGrowTextarea
                  minRows={5}
                  value={details.aboutText}
                  onChange={(e) => setDetails((prev) => ({ ...prev, aboutText: e.target.value }))}
                  className={fieldCls}
                  placeholder="Write the full overview, goals, agenda, and participant takeaways..."
                />
              </section>

              {/* 4. EVENT POSTER IMAGE (CLOUDINARY `event` FOLDER) */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)]">
                <ImageUploader
                  value={baseEvent.imageUrl}
                  onChange={(url) => setBaseEvent((prev) => ({ ...prev, imageUrl: url }))}
                  category="event"
                  label="4. Event Poster Image (Cloudinary event folder)"
                />
              </section>

              {/* SAVE / CANCEL FOOTER */}
              <div className="p-5 rounded-[2rem] bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/admin/events"
                  className="px-5 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#3C507D] hover:bg-[#D9CBC2]/35 transition-colors"
                >
                  Cancel
                </Link>

                <div className="flex items-center gap-3 flex-wrap">
                  {isEditing && (
                    confirmDelete ? (
                      <>
                        <button
                          type="button"
                          onClick={handleDelete}
                          disabled={deleting}
                          className="px-5 py-3 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                          <span>{deleting ? 'Deleting...' : 'Confirm Delete'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDelete(false)}
                          disabled={deleting}
                          className="px-4 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#3C507D] hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(true)}
                        className="px-5 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#112250] hover:bg-[#112250] hover:text-[#F5F0E9] transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    )
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-3 rounded-xl border border-[#3C507D]/40 bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] text-xs font-bold flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                    <span>{saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Save & Return'}</span>
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={(e) => handleSubmit(e, true)}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    <span>Next: Highlights &amp; Speakers</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>

            </div>
          </form>
        )}
      </div>

      {/* Viewport-pinned Toast */}
      {mounted && toast.show && createPortal(
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
          <div
            className={`pointer-events-auto flex items-center gap-2.5 px-5 py-3.5 rounded-2xl shadow-2xl border text-xs font-bold ${toast.type === 'error'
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
