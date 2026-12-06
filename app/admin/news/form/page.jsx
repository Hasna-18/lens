'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import { createPortal } from 'react-dom';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  FileText,
  ArrowLeft,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Check,
  Calendar,
  User,
  Clock,
  Layers,
  Sparkles
} from 'lucide-react';
import ImageUploader from '../../../../components/admin/ImageUploader';
import LoadingSpinner from '../../../../components/LoadingSpinner';
import { slugify } from '../../../../lib/slug';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };
const NEWS_CATEGORIES = ['Achievements', 'Partnerships', 'Research', 'Initiatives', 'Community', 'Media', 'Announcements'];

function AutoGrowTextarea({ value, onChange, minRows = 2, className = '', ...props }) {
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

const getTodayDateStr = () => new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

const INITIAL_NEWS_FORM = {
  slug: '',
  tag: 'ANNOUNCEMENT',
  category: 'Achievements',
  title: '',
  desc: '',
  date: '',
  author: 'LEnSE Admin',
  readTime: '3 min read',
  imageUrl: '/events/conference.jpg',
  content: '',
  details: {}
};

function clearClientNewsCache() {
  if (typeof window === 'undefined') return;
  try { localStorage.removeItem('clese_news_cache'); } catch {}
  try { sessionStorage.removeItem('clese_news_cache'); } catch {}
}

function NewsFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editParam = searchParams.get('id');

  const [authChecking, setAuthChecking] = useState(true);
  const [loadingItem, setLoadingItem] = useState(Boolean(editParam));
  const [loadError, setLoadError] = useState('');
  const [resolvedEditId, setResolvedEditId] = useState(null);
  const [slugTouched, setSlugTouched] = useState(Boolean(editParam));

  const [form, setForm] = useState(() => ({ ...INITIAL_NEWS_FORM, date: getTodayDateStr() }));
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
        const authData = await authRes.json().catch(() => ({}));
        const adminUsername = authData?.user?.username || 'LEnSE Admin';
        setAuthChecking(false);

        if (editParam) {
          setLoadingItem(true);
          setLoadError('');

          let found = null;
          const singleRes = await fetch(`/api/news/${encodeURIComponent(editParam)}`, { cache: 'no-store' });
          if (singleRes.ok) {
            found = await singleRes.json();
          } else {
            const listRes = await fetch('/api/news?fresh=1', { cache: 'no-store' });
            if (listRes.ok) {
              const list = await listRes.json();
              if (Array.isArray(list)) {
                found = list.find((n) => String(n.id) === String(editParam) || n.slug === editParam) || null;
              }
            }
          }

          if (!alive) return;

          if (!found) {
            setLoadError('The requested news story could not be found.');
          } else {
            setResolvedEditId(found.id ?? found.slug);
            setSlugTouched(true);
            setForm({
              slug: found.slug || slugify(found.title) || '',
              tag: found.tag || 'ANNOUNCEMENT',
              category: found.category || 'Achievements',
              title: found.title || '',
              desc: found.desc || '',
              date: found.date || getTodayDateStr(),
              author: found.author || adminUsername,
              readTime: found.readTime || '3 min read',
              imageUrl: found.imageUrl || '/events/conference.jpg',
              content: found.details?.aboutText || found.details?.content || found.desc || '',
              details: found.details || {}
            });
          }
          setLoadingItem(false);
        } else {
          setResolvedEditId(null);
          setSlugTouched(false);
          setForm({
            ...INITIAL_NEWS_FORM,
            date: getTodayDateStr(),
            author: adminUsername
          });
          setLoadingItem(false);
        }
      } catch (err) {
        if (!alive) return;
        console.error('News form init error:', err);
        setLoadError(err.message || 'Failed to load news form');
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
      showToast('error', 'News Title is required');
      return;
    }
    if (typeof form.imageUrl === 'string' && form.imageUrl.startsWith('blob:')) {
      showToast('error', 'Image is still uploading to Cloudinary, please wait a moment.');
      return;
    }

    setSaving(true);
    const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
    const finalSlug = (form.slug || slugify(form.title)).trim() || `news-${Date.now()}`;
    const fullContent = form.content?.trim() || form.desc?.trim() || '';

    const payload = {
      ...(isEditing ? { id: resolvedEditId } : {}),
      slug: finalSlug,
      tag: (form.tag || 'NEWS').trim().toUpperCase(),
      category: form.category || 'Announcements',
      title: form.title.trim(),
      desc: form.desc,
      date: form.date.trim() || getTodayDateStr(),
      author: form.author.trim() || 'LEnSE Admin',
      readTime: form.readTime.trim() || '3 min read',
      imageUrl: form.imageUrl || '/events/conference.jpg',
      details: {
        ...(form.details || {}),
        aboutText: fullContent,
        content: fullContent
      }
    };

    try {
      const url = isEditing ? `/api/news/${encodeURIComponent(resolvedEditId)}` : '/api/news';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save news article');
      }

      clearClientNewsCache();
      showToast('success', isEditing ? 'News story updated!' : 'News story published!');
      setTimeout(() => {
        router.push('/admin/news');
        router.refresh();
      }, 450);
    } catch (err) {
      console.error('Save news error:', err);
      showToast('error', err.message || 'Operation failed');
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!resolvedEditId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/news/${encodeURIComponent(resolvedEditId)}`, {
        method: 'DELETE',
        cache: 'no-store'
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete news article');
      }
      clearClientNewsCache();
      showToast('success', 'News article permanently removed');
      setTimeout(() => {
        router.push('/admin/news');
        router.refresh();
      }, 400);
    } catch (err) {
      console.error('Delete news error:', err);
      showToast('error', err.message || 'Delete failed');
      setDeleting(false);
    }
  };

  if (authChecking || loadingItem) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message={authChecking ? 'Verifying Admin Session...' : 'Loading Story Details...'} />
      </div>
    );
  }

  const isEditing = resolvedEditId !== null && resolvedEditId !== undefined;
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
              <Link href="/admin/news" className="hover:text-[#112250] transition-colors">News &amp; Updates</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">{isEditing ? 'Edit Story' : 'Publish Story'}</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase mb-2 bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
              <Sparkles size={13} />
              <span>{isEditing ? 'Edit Press Story' : 'New Press Story'}</span>
            </div>

            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              {isEditing ? 'Edit News Article' : 'Publish News Story'}
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-1.5 max-w-2xl">
              Title, summary description, and full story fields automatically expand with your text so you can review every word without scrolling.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <Link
              href="/admin/news"
              className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] text-xs font-bold transition-all flex items-center gap-2"
            >
              <ArrowLeft size={15} />
              <span>Back to News</span>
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
              href="/admin/news"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-bold"
            >
              <ArrowLeft size={14} />
              <span>Return to News</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

            {/* LEFT COLUMN: STICKY LIVE NEWS PREVIEW */}
            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Eye size={15} className="text-[#3C507D]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-[#112250]">
                    Live Story Preview
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] border border-[#E0C58F]">
                  {form.category || 'Announcements'}
                </span>
              </div>

              <div className="rounded-[2.2rem] bg-[#F5F0E9]/95 backdrop-blur-2xl border border-[#D9CBC2] p-5 sm:p-6 shadow-[0_15px_40px_rgba(17,34,80,0.08)] space-y-4">
                <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#D9CBC2] bg-[#D9CBC2]/30">
                  <img
                    src={form.imageUrl || '/events/conference.jpg'}
                    alt={form.title || 'News preview'}
                    onError={(e) => { e.currentTarget.src = '/events/e1.png'; }}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-3 py-0.5 rounded-full bg-[#E0C58F]/35 border border-[#E0C58F] text-[#112250] text-[10px] font-bold uppercase tracking-wider">
                      {form.tag || 'NEWS'}
                    </span>
                    <span className="text-[11px] font-semibold text-[#3C507D]">
                      • {form.category || 'Announcements'}
                    </span>
                  </div>

                  <h3 style={SERIF} className="text-2xl font-bold text-[#112250] leading-snug">
                    {form.title || 'News Headline Preview...'}
                  </h3>

                  <p className="text-xs text-[#3C507D] leading-relaxed whitespace-pre-line">
                    {form.desc || 'Short summary snippet will appear on news cards.'}
                  </p>

                  {form.content && (
                    <div className="pt-2 border-t border-[#D9CBC2]/60">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#3C507D] mb-1">Full Story Body Preview</p>
                      <p className="text-xs text-[#112250]/85 leading-relaxed whitespace-pre-line line-clamp-5">
                        {form.content}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#D9CBC2]/60 text-[11px] text-[#3C507D] font-medium">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} />
                      <span>{form.date || getTodayDateStr()}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={12} />
                      <span>{form.author || 'LEnSE Admin'}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={12} />
                      <span>{form.readTime || '3 min read'}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: AUTO-EXPANDING LONG FORM */}
            <div className="lg:col-span-7 space-y-6">

              {/* 1. Headline & Metadata */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <FileText size={14} className="text-[#3C507D]" />
                  <span>1. Story Headline &amp; Classification</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Tag Badge *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.tag}
                      onChange={(e) => setForm((prev) => ({ ...prev, tag: e.target.value.toUpperCase() }))}
                      className={`${fieldCls} uppercase font-bold`}
                      placeholder="ANNOUNCEMENT"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) => setForm((prev) => ({ ...prev, category: e.target.value }))}
                      className={`${fieldCls} font-bold`}
                    >
                      {NEWS_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    News Title *
                  </label>
                  <AutoGrowTextarea
                    required
                    minRows={1}
                    value={form.title}
                    onChange={(e) => {
                      const val = e.target.value;
                      setForm((prev) => ({
                        ...prev,
                        title: val,
                        slug: !slugTouched ? slugify(val) : prev.slug
                      }));
                    }}
                    className={`${fieldCls} font-semibold`}
                    placeholder="e.g. LEnSE – Clarkson University International STEM Partnership Announced"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider flex items-center justify-between">
                    <span>URL Slug *</span>
                    <span className="text-[10px] font-mono lowercase text-[#3C507D]">auto-generated from title</span>
                  </label>
                  <div className="flex items-center rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] px-4 py-3 text-sm font-mono text-[#3C507D] focus-within:border-[#3C507D] focus-within:ring-2 focus-within:ring-[#3C507D]/20 transition-all">
                    <span className="text-[#3C507D]/70 select-none shrink-0 font-medium">/news/</span>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => {
                        setSlugTouched(true);
                        setForm((prev) => ({ ...prev, slug: slugify(e.target.value) }));
                      }}
                      placeholder="news-article-slug"
                      className="bg-transparent border-none outline-none flex-1 text-[#112250] placeholder-[#3C507D]/55 font-bold ml-1"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Date String *</label>
                    <input
                      type="text"
                      required
                      value={form.date}
                      onChange={(e) => setForm((prev) => ({ ...prev, date: e.target.value }))}
                      className={fieldCls}
                      placeholder="15 May 2025"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Author</label>
                    <input
                      type="text"
                      value={form.author}
                      onChange={(e) => setForm((prev) => ({ ...prev, author: e.target.value }))}
                      className={fieldCls}
                      placeholder="LEnSE Media Desk"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">Read Time</label>
                    <input
                      type="text"
                      value={form.readTime}
                      onChange={(e) => setForm((prev) => ({ ...prev, readTime: e.target.value }))}
                      className={fieldCls}
                      placeholder="4 min read"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Description & Full Article Details (Auto-Expanding) */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#112250] pb-2 border-b border-[#D9CBC2]">
                  <Layers size={14} className="text-[#3C507D]" />
                  <span>2. Description &amp; Full Article Details</span>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Summary Description / Snippet *
                  </label>
                  <AutoGrowTextarea
                    required
                    minRows={3}
                    value={form.desc}
                    onChange={(e) => setForm((prev) => ({ ...prev, desc: e.target.value }))}
                    className={fieldCls}
                    placeholder="Write a clear summary shown on the news listing cards..."
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#112250] uppercase tracking-wider block">
                    Full Article Description / Details
                  </label>
                  <AutoGrowTextarea
                    minRows={6}
                    value={form.content}
                    onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                    className={fieldCls}
                    placeholder="Write the full article details displayed on the dedicated /news/[slug] page..."
                  />
                </div>
              </section>

              {/* 3. Cloudinary News Cover Image */}
              <section className="p-5 sm:p-7 rounded-[2rem] bg-[#F5F0E9]/90 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] space-y-3">
                <ImageUploader
                  value={form.imageUrl}
                  onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
                  category="news"
                  label="3. News Cover Image (Cloudinary news folder)"
                />
              </section>

              {/* SAVE / CANCEL FOOTER */}
              <div className="p-5 rounded-[2rem] bg-[#F5F0E9]/95 border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.06)] flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/admin/news"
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
                    <span>{saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Publish News'}</span>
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

export default function AdminNewsFormPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
          <LoadingSpinner message="Loading News Form..." />
        </div>
      }
    >
      <NewsFormContent />
    </Suspense>
  );
}
