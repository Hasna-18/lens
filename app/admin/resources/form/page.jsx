'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  FileText,
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Download,
  BookOpen,
  Sparkles,
  Calendar,
  Check,
  Palette,
  Eye,
  Image as ImageIcon,
  Type
} from 'lucide-react';
import PdfUploader from '../../../../components/admin/PdfUploader';
import ImageUploader from '../../../../components/admin/ImageUploader';
import PublicationCover, { COVER_TEMPLATES, THEME_PRESETS } from '../../../../components/PublicationCover';
import LoadingSpinner from '../../../../components/LoadingSpinner';
import {
  RESOURCE_CATEGORIES,
  getDefaultTemplateForCategory,
  normalizeResourceRecord,
  createDefaultResourceForm,
  clearClientResourceCache
} from '../../../../lib/resourceFormConfig';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

function ResourceFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get('id');

  const [authChecking, setAuthChecking] = useState(true);
  const [loadingResource, setLoadingResource] = useState(Boolean(editParam));
  const [loadError, setLoadError] = useState('');
  const [resolvedEditId, setResolvedEditId] = useState(null);
  const [designTouched, setDesignTouched] = useState(false);

  const [formData, setFormData] = useState(() => createDefaultResourceForm('Brochures'));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [toast, setToast] = useState({ show: false, type: '', message: '' });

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
          setLoadingResource(true);
          setLoadError('');
          const res = await fetch('/api/resources?fresh=1', { cache: 'no-store' });
          if (!res.ok) throw new Error('Failed to load resources');
          const list = await res.json();
          if (!alive) return;

          const found = Array.isArray(list)
            ? list.find((r) => String(r.id) === String(editParam) || r.slug === editParam)
            : null;

          if (!found) {
            setLoadError('The requested academic resource could not be found.');
          } else {
            setResolvedEditId(found.id);
            setFormData(normalizeResourceRecord(found));
            setDesignTouched(true);
          }
          setLoadingResource(false);
        } else {
          setResolvedEditId(null);
          setFormData(createDefaultResourceForm('Brochures'));
          setDesignTouched(false);
          setLoadingResource(false);
        }
      } catch (err) {
        if (!alive) return;
        console.error('Resource form init error:', err);
        setLoadError(err.message || 'Failed to initialize form');
        setAuthChecking(false);
        setLoadingResource(false);
      }
    }

    init();
    return () => { alive = false; };
  }, [editParam, router]);

  const handleCategoryChange = (newCat) => {
    const defaults = getDefaultTemplateForCategory(newCat);
    setFormData((prev) => ({
      ...prev,
      category: newCat,
      coverType: !resolvedEditId && !designTouched ? defaults.template : prev.coverType,
      themeColor: !resolvedEditId && !designTouched ? defaults.theme : prev.themeColor,
      customBadge: !resolvedEditId && !designTouched ? defaults.badge : prev.customBadge
    }));
  };

  const handleSaveResource = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showToast('error', 'Catalog Document Title is required');
      return;
    }

    setSaving(true);
    try {
      const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
      const res = await fetch('/api/resources', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isEditing ? { id: resolvedEditId, ...formData } : formData)
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || (isEditing ? 'Failed to update resource' : 'Failed to publish resource'));
      }

      clearClientResourceCache();
      showToast('success', isEditing ? 'Academic resource updated successfully' : 'New academic resource published successfully');
      setTimeout(() => {
        router.push('/admin/resources');
        router.refresh();
      }, 450);
    } catch (err) {
      console.error('Save resource error:', err);
      showToast('error', err.message || 'Failed to save resource');
      setSaving(false);
    }
  };

  const handleDeleteResource = async () => {
    if (!resolvedEditId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/resources?id=${encodeURIComponent(resolvedEditId)}`, {
        method: 'DELETE',
        cache: 'no-store'
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || 'Failed to delete resource');
      }
      clearClientResourceCache();
      showToast('success', 'Resource permanently removed');
      setShowDeleteConfirm(false);
      setTimeout(() => {
        router.push('/admin/resources');
        router.refresh();
      }, 400);
    } catch (err) {
      console.error('Delete resource error:', err);
      showToast('error', err.message || 'Failed to delete resource');
      setDeleting(false);
    }
  };

  if (authChecking || loadingResource) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message={authChecking ? 'Verifying Authorization...' : 'Loading Resource Details...'} />
      </div>
    );
  }

  const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-24 pt-10 sm:pt-12 relative">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Toast Notification */}
        {toast.show && (
          <div
            className={`fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-6 py-4 rounded-2xl shadow-2xl border text-xs font-bold animate-in slide-in-from-bottom duration-300 ${
              toast.type === 'error'
                ? 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F]'
                : 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F] shadow-[0_15px_40px_rgba(17,34,80,0.18)]'
            }`}
          >
            {toast.type === 'error' ? <AlertCircle size={18} className="text-[#E0C58F]" /> : <CheckCircle2 size={18} className="text-[#3C507D]" />}
            <span>{toast.message}</span>
          </div>
        )}

        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D9CBC2]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C507D] mb-2">
              <Link href="/admin" className="hover:text-[#112250] transition-colors">Admin Console</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <Link href="/admin/resources" className="hover:text-[#112250] transition-colors">Academic Resources</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">{isEditing ? 'Edit Resource' : 'New Resource'}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
              <BookOpen size={13} />
              <span>{isEditing ? 'Edit Repository Entry' : 'Publish Repository Entry'}</span>
            </div>

            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              {isEditing ? 'Edit Academic Resource' : 'Publish Academic Resource'}
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-1.5 max-w-2xl">
              Configure cover template, color palette, cover typography, cover visual asset, document metadata, and downloadable PDF in one form.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href="/admin/resources"
              className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] text-xs font-bold transition-all flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              <span>Back to Resources</span>
            </Link>

            {isEditing && (
              showDeleteConfirm ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleDeleteResource}
                    disabled={deleting}
                    className="px-4 py-3 rounded-2xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                    <span>{deleting ? 'Deleting...' : 'Confirm Delete'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowDeleteConfirm(false)}
                    disabled={deleting}
                    className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#3C507D] text-xs font-bold transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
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
              href="/admin/resources"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-bold"
            >
              <ArrowLeft size={14} />
              <span>Return to Resources</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSaveResource} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT COLUMN: STICKY LIVE PORTAL PREVIEW */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={15} className="text-[#3C507D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#112250]">
                    Live Portal Preview
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                  {String(formData.coverType || 'report').toUpperCase()} • {String(formData.themeColor || 'emerald').toUpperCase()}
                </span>
              </div>

              <div className="rounded-[2rem] bg-[#F5F0E9]/95 backdrop-blur-2xl border border-[#D9CBC2] p-5 sm:p-6 shadow-[0_15px_40px_rgba(17,34,80,0.08)] space-y-3">
                <div className="grid grid-cols-12 gap-4 items-stretch">
                  <div className="col-span-5 flex items-center justify-center">
                    <div className="w-full max-w-[130px] aspect-[1/1.38]">
                      <PublicationCover
                        type={formData.coverType}
                        theme={formData.themeColor}
                        title={formData.title || 'Untitled Resource'}
                        coverTitle={formData.coverTitle}
                        coverSubtitle={formData.coverSubtitle}
                        date={formData.date}
                        coverDate={formData.coverDate}
                        customBadge={formData.customBadge}
                        coverImage={formData.coverImage}
                      />
                    </div>
                  </div>

                  <div className="col-span-7 flex flex-col justify-between space-y-2 py-0.5">
                    <div>
                      <div className="flex items-center justify-between gap-1 flex-wrap mb-1">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${(THEME_PRESETS[formData.themeColor] || THEME_PRESETS.emerald).badgeStyle}`}
                        >
                          {formData.category}
                        </span>
                        <span className="text-[9.5px] font-mono text-[#3C507D]">
                          {formData.type} • {formData.size}
                        </span>
                      </div>

                      <h4 style={SERIF} className="text-[15px] font-bold text-[#112250] leading-[1.3] line-clamp-2">
                        {formData.title || 'Resource Title Preview...'}
                      </h4>

                      <p className="text-[11px] text-[#3C507D] leading-relaxed line-clamp-3 mt-1 font-normal">
                        {formData.desc || 'Document synopsis or key topics outline will be rendered here.'}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-[10px] text-[#3C507D] pt-2 border-t border-[#D9CBC2]">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar size={11} className="text-[#3C507D]" />
                        {formData.date || 'March 2025'}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-[9.5px] font-bold flex items-center gap-1 shadow-sm">
                        <span>Download</span>
                        <Download size={10} />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#D9CBC2]/25 border border-[#D9CBC2] text-[11px] text-[#3C507D] leading-relaxed">
                <strong className="text-[#112250] block mb-1">Real-time Synchronized:</strong>
                Changes to cover typography, badge, template, palette, and attached PDF sync immediately with both the admin repository and the public `/resources` catalog upon saving.
              </div>
            </div>

            {/* RIGHT COLUMN: ONE FULL LONG FORM */}
            <div className="lg:col-span-7 space-y-6">

              {/* 1. TEMPLATE PICKER */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-3">
                <label className="text-xs font-bold text-[#112250] flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#3C507D]" />
                  <span>1. Publication Cover Template</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {COVER_TEMPLATES.map((tmpl) => {
                    const isSelected = formData.coverType === tmpl.id;
                    return (
                      <button
                        key={tmpl.id}
                        type="button"
                        onClick={() => {
                          setDesignTouched(true);
                          setFormData((prev) => ({
                            ...prev,
                            coverType: tmpl.id,
                            customBadge: prev.customBadge || tmpl.defaultBadge
                          }));
                        }}
                        className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between gap-1.5 ${
                          isSelected
                            ? 'bg-[#E0C58F]/35 border-[#112250] ring-2 ring-[#3C507D]/20 shadow-sm'
                            : 'bg-[#F5F0E9] border-[#D9CBC2] hover:border-[#3C507D]/50 hover:bg-[#D9CBC2]/25'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#112250]">{tmpl.name}</span>
                          {isSelected && <Check size={14} className="text-[#112250]" />}
                        </div>
                        <span className="text-[10px] text-[#3C507D] leading-snug line-clamp-2">{tmpl.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 2. COLOR PALETTE */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-3">
                <label className="text-xs font-bold text-[#112250] flex items-center gap-1.5">
                  <Palette size={14} className="text-[#3C507D]" />
                  <span>2. Color Palette &amp; Accent</span>
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {Object.values(THEME_PRESETS).map((t) => {
                    const isSelected = formData.themeColor === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setDesignTouched(true);
                          setFormData((prev) => ({ ...prev, themeColor: t.id }));
                        }}
                        className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#F5F0E9] border-[#112250] shadow-sm ring-2 ring-[#3C507D]/25 text-[#112250]'
                            : 'bg-[#F5F0E9] border-[#D9CBC2] hover:bg-[#D9CBC2]/30 text-[#3C507D]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full shadow-sm shrink-0 border border-[#D9CBC2]"
                          style={{ backgroundColor: t.hex }}
                        />
                        <span className="text-[11px] font-semibold">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. COVER TYPOGRAPHY */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Type size={14} className="text-[#3C507D]" />
                  <span>3. Cover Typography &amp; Badge</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Cover Main Title (Line 1)</label>
                    <input
                      type="text"
                      placeholder="e.g. Annual, AI, STEM, Learning"
                      value={formData.coverTitle}
                      onChange={(e) => setFormData({ ...formData, coverTitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Cover Subtitle (Line 2)</label>
                    <input
                      type="text"
                      placeholder="e.g. Report, in Education, Activity Toolkit"
                      value={formData.coverSubtitle}
                      onChange={(e) => setFormData({ ...formData, coverSubtitle: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Cover Date / Academic Year</label>
                    <input
                      type="text"
                      placeholder="e.g. 2024 - 2025, Semester II, March 2025"
                      value={formData.coverDate}
                      onChange={(e) => setFormData({ ...formData, coverDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#3C507D] block">Cover Badge Text</label>
                    <input
                      type="text"
                      placeholder="e.g. LEnSE, SIET, FYUGP, BROCHURE"
                      value={formData.customBadge}
                      onChange={(e) => setFormData({ ...formData, customBadge: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>
                </div>
              </section>

              {/* 4. COVER IMAGE */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-[#D9CBC2]">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#112250]">
                    <ImageIcon size={14} className="text-[#3C507D]" />
                    <span>4. Cover Photo &amp; Visual Asset</span>
                  </div>
                  {(formData.coverType === 'brochure' || formData.coverType === 'photo' || formData.coverType === 'image') && (
                    <span className="text-[10px] font-bold text-[#112250] bg-[#E0C58F]/35 px-2.5 py-0.5 rounded-full border border-[#E0C58F]">
                      {formData.coverType === 'brochure' ? 'Active in Brochure Arch Window' : 'Active in Full Photo Cover'}
                    </span>
                  )}
                </div>

                <ImageUploader
                  value={formData.coverImage}
                  onChange={(url) => setFormData((prev) => ({ ...prev, coverImage: url }))}
                  category="resources"
                  label="Upload Cover Architecture or Conference Photo"
                  helperText="Upload official photograph to render inside brochure arch window or visual cover."
                />
              </section>

              {/* 5. DOCUMENT METADATA */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <FileText size={14} className="text-[#3C507D]" />
                  <span>5. Catalog Document Metadata</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-[#112250] block">Catalog Document Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 4th SIET International Conference Official Brochure"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] block">Category *</label>
                    <select
                      value={formData.category}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] focus:outline-none focus:border-[#3C507D]"
                    >
                      {RESOURCE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] block">File Type / Format *</label>
                    <input
                      type="text"
                      placeholder="e.g. PDF, PDF / Interactive, ZIP"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] block">Publication / Term Date</label>
                    <input
                      type="text"
                      placeholder="e.g. March 2025, Semester II 2025"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-semibold text-[#112250] block">Detected File Size</label>
                      <span className="text-[9.5px] text-[#3C507D] font-semibold">Auto from PDF</span>
                    </div>
                    <input
                      type="text"
                      placeholder="e.g. 1.2 MB"
                      value={formData.size}
                      onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-mono text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-[#112250] block">Description / Synopsis</label>
                  <textarea
                    rows={4}
                    placeholder="Outline key topics covered, intended audience, authors or mentors..."
                    value={formData.desc}
                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder-[#3C507D]/55 focus:outline-none focus:border-[#3C507D]"
                  />
                </div>
              </section>

              {/* 6. PDF DOCUMENT ATTACHMENT */}
              <section className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)]">
                <PdfUploader
                  value={formData.downloadUrl}
                  onChange={(url) => setFormData((prev) => ({ ...prev, downloadUrl: url }))}
                  onFileDetails={({ size, type, filename }) => {
                    setFormData((prev) => ({
                      ...prev,
                      size: size || prev.size,
                      type: type || prev.type,
                      title: prev.title.trim()
                        ? prev.title
                        : filename.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
                    }));
                  }}
                  category="resources"
                  label="6. Attach Downloadable PDF Document (25MB Max Limit)"
                  helperText="Upload official PDF file from your device (up to 25MB limit). File size will be automatically detected and saved."
                />
              </section>

              {/* SAVE / CANCEL FOOTER */}
              <div className="p-5 rounded-[2rem] bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/admin/resources"
                  className="px-5 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#3C507D] hover:bg-[#D9CBC2]/35 transition-colors"
                >
                  Cancel
                </Link>

                <div className="flex items-center gap-3 flex-wrap">
                  {isEditing && (
                    showDeleteConfirm ? (
                      <>
                        <button
                          type="button"
                          onClick={handleDeleteResource}
                          disabled={deleting}
                          className="px-5 py-3 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                        >
                          {deleting ? <Loader2 size={14} className="animate-spin" /> : <Trash2 size={14} />}
                          <span>{deleting ? 'Deleting...' : 'Confirm Delete'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowDeleteConfirm(false)}
                          disabled={deleting}
                          className="px-4 py-3 rounded-xl border border-[#D9CBC2] text-xs font-bold text-[#3C507D] hover:bg-[#D9CBC2]/35 transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowDeleteConfirm(true)}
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
                    <span>{saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Publish Resource'}</span>
                  </button>
                </div>
              </div>

            </div>
          </form>
        )}
      </div>
    </div>
  );
}

export default function AdminResourceFormPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
          <LoadingSpinner message="Loading Resource Editor..." />
        </div>
      }
    >
      <ResourceFormContent />
    </Suspense>
  );
}
