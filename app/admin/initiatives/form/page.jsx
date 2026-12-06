'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MapPin,
  Building2,
  Eye,
  Check,
  Award,
  Layers,
  Smartphone
} from 'lucide-react';
import ImageUploader from '../../../../components/admin/ImageUploader';
import LoadingSpinner from '../../../../components/LoadingSpinner';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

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

const INITIAL_FORM = {
  title: '',
  mobileTitle: '',
  tag: 'STATE-WIDE FLAGSHIP',
  mobileTag: '',
  partner: '',
  mobilePartner: '',
  lead: '',
  locations: '',
  mobileLocations: '',
  desc: '',
  mobileDesc: '',
  outcomes: '',
  img: '/events/workshop.jpg',
  displayOrder: 0,
  stat1Label: 'Districts Covered',
  stat1Val: '3 Selected',
  stat2Label: 'Participants',
  stat2Val: '500+ Girls',
  stat3Label: 'Support Model',
  stat3Val: '100% Free / Funded'
};

function clearClientInitiativesCache() {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem('clese_initiatives_cache'); } catch {}
  try { sessionStorage.removeItem('clese_initiatives_cache'); } catch {}
}

function InitiativeFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get('id');

  const [authChecking, setAuthChecking] = useState(true);
  const [loadingItem, setLoadingItem] = useState(Boolean(editParam));
  const [loadError, setLoadError] = useState('');
  const [resolvedEditId, setResolvedEditId] = useState(null);

  const [form, setForm] = useState(INITIAL_FORM);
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
          const singleRes = await fetch(`/api/initiatives/${encodeURIComponent(editParam)}`, { cache: 'no-store' });
          if (singleRes.ok) {
            found = await singleRes.json();
          } else {
            const listRes = await fetch('/api/initiatives?fresh=1', { cache: 'no-store' });
            if (listRes.ok) {
              const list = await listRes.json();
              if (Array.isArray(list)) {
                found = list.find((i) => String(i.id) === String(editParam) || i.slug === editParam) || null;
              }
            }
          }

          if (!alive) return;

          if (!found) {
            setLoadError('The requested outreach initiative could not be found.');
          } else {
            const s1 = found.stats?.[0] || {};
            const s2 = found.stats?.[1] || {};
            const s3 = found.stats?.[2] || {};
            setResolvedEditId(found.id);
            setForm({
              title: found.title || '',
              mobileTitle: found.mobileTitle || found.title || '',
              tag: found.tag || 'INITIATIVE',
              mobileTag: found.mobileTag || found.tag || '',
              partner: found.partner || '',
              mobilePartner: found.mobilePartner || found.partner || '',
              lead: found.lead || '',
              locations: found.locations || '',
              mobileLocations: found.mobileLocations || found.locations || '',
              desc: found.desc || '',
              mobileDesc: found.mobileDesc || found.desc || '',
              outcomes: found.outcomes || '',
              img: found.img || '/events/workshop.jpg',
              displayOrder: found.displayOrder ?? 0,
              stat1Label: s1.label || 'Districts Covered',
              stat1Val: s1.val || '',
              stat2Label: s2.label || 'Participants',
              stat2Val: s2.val || '',
              stat3Label: s3.label || 'Support Model',
              stat3Val: s3.val || ''
            });
          }
          setLoadingItem(false);
        } else {
          setResolvedEditId(null);
          setForm(INITIAL_FORM);
          setLoadingItem(false);
        }
      } catch (err) {
        if (!alive) return;
        console.error('Initiative form init error:', err);
        setLoadError(err.message || 'Failed to load initiative form');
        setAuthChecking(false);
        setLoadingItem(false);
      }
    }

    init();
    return () => { alive = false; };
  }, [editParam, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      showToast('error', 'Initiative Title is required');
      return;
    }
    if (typeof form.img === 'string' && form.img.startsWith('blob:')) {
      showToast('error', 'Image is still uploading to Cloudinary, please wait a moment.');
      return;
    }

    setSaving(true);
    const stats = [
      { label: form.stat1Label, val: form.stat1Val },
      { label: form.stat2Label, val: form.stat2Val },
      { label: form.stat3Label, val: form.stat3Val }
    ].filter((s) => s.label && s.val);

    const payload = {
      title: form.title.trim(),
      mobileTitle: (form.mobileTitle || form.title).trim(),
      tag: form.tag.trim() || 'INITIATIVE',
      mobileTag: (form.mobileTag || form.tag).trim(),
      partner: form.partner.trim(),
      mobilePartner: (form.mobilePartner || form.partner).trim(),
      lead: form.lead.trim(),
      locations: form.locations.trim(),
      mobileLocations: (form.mobileLocations || form.locations).trim(),
      desc: form.desc,
      mobileDesc: form.mobileDesc || form.desc,
      outcomes: form.outcomes,
      img: form.img || '/events/workshop.jpg',
      displayOrder: Number(form.displayOrder) || 0,
      stats,
      mobileStats: stats
    };

    try {
      const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
      const url = isEditing ? `/api/initiatives/${encodeURIComponent(resolvedEditId)}` : '/api/initiatives';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save initiative');
      }

      clearClientInitiativesCache();
      showToast('success', isEditing ? 'Initiative updated!' : 'Initiative created!');
      setTimeout(() => {
        router.push('/admin/initiatives');
        router.refresh();
      }, 450);
    } catch (err) {
      console.error(err);
      showToast('error', err.message || 'Operation failed');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!resolvedEditId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/initiatives/${encodeURIComponent(resolvedEditId)}`, {
        method: 'DELETE',
        cache: 'no-store'
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete initiative');
      }
      clearClientInitiativesCache();
      showToast('success', 'Initiative permanently removed');
      setTimeout(() => {
        router.push('/admin/initiatives');
        router.refresh();
      }, 400);
    } catch (err) {
      console.error('Delete initiative error:', err);
      showToast('error', err.message || 'Delete failed');
      setDeleting(false);
    }
  };

  if (authChecking || loadingItem) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message={authChecking ? 'Verifying Admin Session...' : 'Loading Initiative Details...'} />
      </div>
    );
  }

  const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
  const previewStats = [
    { label: form.stat1Label, val: form.stat1Val },
    { label: form.stat2Label, val: form.stat2Val },
    { label: form.stat3Label, val: form.stat3Val }
  ].filter((s) => s.label && s.val);

  const fieldCls =
    'w-full px-4 py-3 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] text-sm text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all leading-relaxed';

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-24 pt-10 sm:pt-12 relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D9CBC2]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C507D] mb-2">
              <Link href="/admin" className="hover:text-[#112250] transition-colors">Admin Console</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <Link href="/admin/initiatives" className="hover:text-[#112250] transition-colors">Key Initiatives</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">{isEditing ? 'Edit Initiative' : 'New Initiative'}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
              <Sparkles size={13} />
              <span>{isEditing ? 'Edit Outreach Initiative' : 'New Outreach Initiative'}</span>
            </div>

            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              {isEditing ? 'Edit Outreach Initiative' : 'Add New Outreach Initiative'}
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-1.5 max-w-2xl">
              All long text fields expand automatically to fit your full content so you can review every detail cleanly before saving.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href="/admin/initiatives"
              className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] text-xs font-bold transition-all flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              <span>Back to Initiatives</span>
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
              href="/admin/initiatives"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-bold"
            >
              <ArrowLeft size={14} />
              <span>Return to Initiatives</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT COLUMN: STICKY LIVE PREVIEW */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={15} className="text-[#3C507D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#112250]">
                    Live Initiative Preview
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                  ORDER #{Number(form.displayOrder) || 0}
                </span>
              </div>

              <div className="rounded-[2.2rem] bg-[#F5F0E9]/95 backdrop-blur-2xl border border-[#D9CBC2] p-5 sm:p-6 shadow-[0_15px_40px_rgba(17,34,80,0.08)] space-y-4">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D9CBC2] bg-[#D9CBC2]/30">
                  <img
                    src={form.img || '/events/workshop.jpg'}
                    alt={form.title || 'Initiative preview'}
                    onError={(e) => { e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-0.5 rounded-full bg-[#E0C58F]/35 border border-[#E0C58F] text-[#112250] text-[10px] font-bold uppercase tracking-wider">
                      {form.tag || 'INITIATIVE'}
                    </span>
                    {form.partner && (
                      <span className="text-[11px] font-semibold text-[#3C507D]">
                        • {form.partner}
                      </span>
                    )}
                  </div>

                  <h3 style={SERIF} className="text-2xl font-bold text-[#112250] leading-snug">
                    {form.title || 'Initiative Title Preview...'}
                  </h3>

                  <p className="text-xs text-[#3C507D] leading-relaxed whitespace-pre-line">
                    {form.desc || 'Comprehensive initiative description will appear here.'}
                  </p>

                  {(form.locations || form.lead) && (
                    <div className="space-y-1.5 pt-2 border-t border-[#D9CBC2]/60 text-xs text-[#3C507D]">
                      {form.locations && (
                        <div className="flex items-start gap-2">
                          <MapPin size={13} className="text-[#3C507D] shrink-0 mt-0.5" />
                          <span>{form.locations}</span>
                        </div>
                      )}
                      {form.lead && (
                        <div className="flex items-start gap-2">
                          <Building2 size={13} className="text-[#3C507D] shrink-0 mt-0.5" />
                          <span>{form.lead}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {previewStats.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {previewStats.map((st, idx) => (
                        <div key={idx} className="px-3 py-1.5 rounded-xl bg-[#D9CBC2]/30 border border-[#D9CBC2] text-[11px]">
                          <span className="font-bold text-[#112250]">{st.val}</span>{' '}
                          <span className="text-[#3C507D]">{st.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: AUTO-EXPANDING LONG FORM */}
            <div className="lg:col-span-7 space-y-6">

              {/* 1. Core Identity */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Sparkles size={14} className="text-[#3C507D]" />
                  <span>1. Initiative Identity &amp; Partners</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Initiative Title *
                  </label>
                  <AutoGrowTextarea
                    required
                    minRows={1}
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className={fieldCls}
                    placeholder="e.g. State-wide 'STEM 4 Girls' Camp Series"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Tag / Badge
                    </label>
                    <input
                      type="text"
                      value={form.tag}
                      onChange={(e) => setForm({ ...form, tag: e.target.value })}
                      className={fieldCls}
                      placeholder="e.g. STATE-WIDE FLAGSHIP"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Display Order
                    </label>
                    <input
                      type="number"
                      value={form.displayOrder}
                      onChange={(e) => setForm({ ...form, displayOrder: e.target.value })}
                      className={fieldCls}
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Partner Organization
                  </label>
                  <AutoGrowTextarea
                    minRows={1}
                    value={form.partner}
                    onChange={(e) => setForm({ ...form, partner: e.target.value })}
                    className={fieldCls}
                    placeholder="e.g. Indian Council for Social Science Research (ICSSR), New Delhi"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Lead Faculty / Dept
                  </label>
                  <AutoGrowTextarea
                    minRows={1}
                    value={form.lead}
                    onChange={(e) => setForm({ ...form, lead: e.target.value })}
                    className={fieldCls}
                    placeholder="e.g. Department of Education, University of Kerala"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Locations / Coverage
                  </label>
                  <AutoGrowTextarea
                    minRows={2}
                    value={form.locations}
                    onChange={(e) => setForm({ ...form, locations: e.target.value })}
                    className={fieldCls}
                    placeholder="e.g. Puthoor (Kollam), Paruthippally (Thiruvananthapuram), Nedumkandam (Idukki)"
                  />
                </div>
              </section>

              {/* 2. Detailed Narrative & Outcomes */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Layers size={14} className="text-[#3C507D]" />
                  <span>2. Description &amp; Outcomes</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Comprehensive Description
                  </label>
                  <AutoGrowTextarea
                    minRows={4}
                    value={form.desc}
                    onChange={(e) => setForm({ ...form, desc: e.target.value })}
                    className={fieldCls}
                    placeholder="Comprehensive description of the initiative..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Outcomes &amp; Highlights
                  </label>
                  <AutoGrowTextarea
                    minRows={3}
                    value={form.outcomes}
                    onChange={(e) => setForm({ ...form, outcomes: e.target.value })}
                    className={fieldCls}
                    placeholder="e.g. Inaugurated by Finance Minister; over 500+ girls empowered."
                  />
                </div>
              </section>

              {/* 3. Thumbnail Image */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-3">
                <ImageUploader
                  value={form.img}
                  onChange={(url) => setForm((prev) => ({ ...prev, img: url }))}
                  category="initiative"
                  label="3. Initiative Thumbnail Image"
                />
              </section>

              {/* 4. Impact Metrics */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Award size={14} className="text-[#3C507D]" />
                  <span>4. Impact Metric Badges (3 Stats)</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={form.stat1Val}
                      onChange={(e) => setForm({ ...form, stat1Val: e.target.value })}
                      placeholder="Val: 3 Selected"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-bold text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                    <input
                      type="text"
                      value={form.stat1Label}
                      onChange={(e) => setForm({ ...form, stat1Label: e.target.value })}
                      placeholder="Label: Districts"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-[11px] text-[#3C507D] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={form.stat2Val}
                      onChange={(e) => setForm({ ...form, stat2Val: e.target.value })}
                      placeholder="Val: 500+ Girls"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-bold text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                    <input
                      type="text"
                      value={form.stat2Label}
                      onChange={(e) => setForm({ ...form, stat2Label: e.target.value })}
                      placeholder="Label: Participants"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-[11px] text-[#3C507D] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <input
                      type="text"
                      value={form.stat3Val}
                      onChange={(e) => setForm({ ...form, stat3Val: e.target.value })}
                      placeholder="Val: 100% Free"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-bold text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                    <input
                      type="text"
                      value={form.stat3Label}
                      onChange={(e) => setForm({ ...form, stat3Label: e.target.value })}
                      placeholder="Label: Support Model"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-[11px] text-[#3C507D] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>
                </div>
              </section>

              {/* 5. Mobile Summary Overrides (Optional) */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-[#D9CBC2]">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#112250]">
                    <Smartphone size={14} className="text-[#3C507D]" />
                    <span>5. Compact Mobile Labels (Optional)</span>
                  </div>
                  <span className="text-[10px] text-[#3C507D]">Auto-fills from main fields if blank</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Mobile Title</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={form.mobileTitle}
                      onChange={(e) => setForm({ ...form, mobileTitle: e.target.value })}
                      className={fieldCls}
                      placeholder="Short mobile title..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Mobile Tag</label>
                    <input
                      type="text"
                      value={form.mobileTag}
                      onChange={(e) => setForm({ ...form, mobileTag: e.target.value })}
                      className={fieldCls}
                      placeholder="Short mobile tag..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Mobile Partner</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={form.mobilePartner}
                      onChange={(e) => setForm({ ...form, mobilePartner: e.target.value })}
                      className={fieldCls}
                      placeholder="e.g. ICSSR, NEW DELHI"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Mobile Locations</label>
                    <AutoGrowTextarea
                      minRows={1}
                      value={form.mobileLocations}
                      onChange={(e) => setForm({ ...form, mobileLocations: e.target.value })}
                      className={fieldCls}
                      placeholder="e.g. All 41 Educational Districts"
                    />
                  </div>

                  <div className="space-y-1.5 sm:col-span-2">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Mobile Description</label>
                    <AutoGrowTextarea
                      minRows={2}
                      value={form.mobileDesc}
                      onChange={(e) => setForm({ ...form, mobileDesc: e.target.value })}
                      className={fieldCls}
                      placeholder="Short mobile summary..."
                    />
                  </div>
                </div>
              </section>

              {/* SAVE / CANCEL FOOTER */}
              <div className="p-5 rounded-[2rem] bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/admin/initiatives"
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
                    className="px-7 py-3 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95 disabled:opacity-50 cursor-pointer"
                  >
                    {saving ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                    <span>{saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Initiative'}</span>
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

export default function AdminInitiativeFormPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
          <LoadingSpinner message="Loading Initiative Editor..." />
        </div>
      }
    >
      <InitiativeFormContent />
    </Suspense>
  );
}
