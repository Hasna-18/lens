'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  FileText,
  Plus,
  Edit3,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Search,
  Download,
  BookOpen,
  Layers,
  Sparkles,
  Calendar,
  HardDrive,
  SlidersHorizontal,
  Eye,
  RotateCcw
} from 'lucide-react';
import PublicationCover, { THEME_PRESETS } from '../../../components/PublicationCover';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { normalizeResourceRecord, clearClientResourceCache } from '../../../lib/resourceFormConfig';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

function SectionTag({ label, light = false }) {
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
}

function Em({ children }) {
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
}

function Dots({ className = '' }) {
  return (
    <svg className={`pointer-events-none opacity-25 ${className}`} width="120" height="120" viewBox="0 0 120 120" fill="none">
      <pattern id="dot-pattern-resources" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#3C507D" />
      </pattern>
      <rect width="120" height="120" fill="url(#dot-pattern-resources)" />
    </svg>
  );
}

function Swirl({ className = '' }) {
  return (
    <svg className={`pointer-events-none ${className}`} viewBox="0 0 200 60" fill="none">
      <path d="M10 40 C 60 10, 140 70, 190 20" stroke="#3C507D" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 6" opacity="0.35" />
    </svg>
  );
}

export default function AdminResourcesPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [loading, setLoading] = useState(true);
  const [resourcesList, setResourcesList] = useState([]);

  // Search, filter, and sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortOrder, setSortOrder] = useState('default'); // 'default', 'az', 'za'

  // Direct delete confirmation & 10s undo state
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [pendingDeletes, setPendingDeletes] = useState([]);
  const pendingTimersRef = useRef(new Map());
  const [toast, setToast] = useState({ show: false, type: '', message: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const categories = ['All', 'Brochures', 'Submissions', 'Courseware', 'Toolkits', 'Guides', 'Reports'];

  const showToast = useCallback((type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 3500);
  }, []);

  const fetchResources = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/resources?fresh=1', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const pendingIds = new Set(Array.from(pendingTimersRef.current.keys()));
          setResourcesList(
            data
              .map(normalizeResourceRecord)
              .filter((item) => !pendingIds.has(String(item.id)))
          );
        }
      } else {
        showToast('error', 'Failed to retrieve academic resources');
      }
    } catch (err) {
      console.error('Fetch error:', err);
      showToast('error', 'Network error while contacting database');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const commitDelete = useCallback(async (id, itemFallback, indexFallback) => {
    const key = String(id);
    const entry = pendingTimersRef.current.get(key);
    if (entry) {
      clearTimeout(entry.timeoutId);
      pendingTimersRef.current.delete(key);
    }
    setPendingDeletes((prev) => prev.filter((p) => String(p.id) !== key));

    try {
      const res = await fetch(`/api/resources?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        cache: 'no-store',
        keepalive: true
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || 'Delete failed');
      }
      clearClientResourceCache();
      showToast('success', 'Resource permanently removed');
    } catch (err) {
      console.error('Delete error:', err);
      if (itemFallback) {
        setResourcesList((prev) => {
          if (prev.some((r) => String(r.id) === key)) return prev;
          const next = [...prev];
          next.splice(Math.min(indexFallback ?? 0, next.length), 0, itemFallback);
          return next;
        });
      }
      showToast('error', err.message || 'Failed to delete resource');
    }
  }, [showToast]);

  useEffect(() => {
    async function verifyAuthAndLoad() {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!res.ok) {
          router.replace('/admin/login');
          return;
        }
        await fetchResources();
      } catch (err) {
        router.replace('/admin/login');
      } finally {
        setAuthChecking(false);
      }
    }
    verifyAuthAndLoad();
  }, [router, fetchResources]);

  // Live 1s countdown while pending deletes exist
  useEffect(() => {
    if (pendingDeletes.length === 0) return;
    const ticker = setInterval(() => {
      const now = Date.now();
      setPendingDeletes((prev) =>
        prev.map((p) => ({
          ...p,
          secondsLeft: Math.max(1, Math.ceil((p.expiresAt - now) / 1000))
        }))
      );
    }, 250);
    return () => clearInterval(ticker);
  }, [pendingDeletes.length]);

  // Flush any pending deletions if navigating away or closing tab before 10s expires
  useEffect(() => {
    const flushPending = () => {
      for (const [key, entry] of pendingTimersRef.current.entries()) {
        clearTimeout(entry.timeoutId);
        pendingTimersRef.current.delete(key);
        fetch(`/api/resources?id=${encodeURIComponent(key)}`, {
          method: 'DELETE',
          cache: 'no-store',
          keepalive: true
        }).catch(() => {});
        clearClientResourceCache();
      }
    };
    window.addEventListener('beforeunload', flushPending);
    return () => {
      window.removeEventListener('beforeunload', flushPending);
      flushPending();
    };
  }, []);

  const handleDeleteResource = (id) => {
    if (!id) return;
    const key = String(id);
    const index = resourcesList.findIndex((item) => String(item.id) === key);
    if (index === -1) return;
    const targetItem = resourcesList[index];

    setDeleteConfirmId(null);
    setResourcesList((prev) => prev.filter((item) => String(item.id) !== key));

    const expiresAt = Date.now() + 10000;
    const timeoutId = setTimeout(() => {
      commitDelete(targetItem.id, targetItem, index);
    }, 10000);

    pendingTimersRef.current.set(key, { timeoutId, item: targetItem, index });
    setPendingDeletes((prev) => [
      ...prev.filter((p) => String(p.id) !== key),
      { id: targetItem.id, item: targetItem, index, expiresAt, secondsLeft: 10 }
    ]);
  };

  const handleUndoDelete = (id) => {
    const key = String(id);
    const entry = pendingTimersRef.current.get(key);
    if (!entry) return;
    clearTimeout(entry.timeoutId);
    pendingTimersRef.current.delete(key);
    setPendingDeletes((prev) => prev.filter((p) => String(p.id) !== key));

    setResourcesList((prev) => {
      if (prev.some((r) => String(r.id) === key)) return prev;
      const next = [...prev];
      next.splice(Math.min(entry.index, next.length), 0, entry.item);
      return next;
    });
    showToast('success', `Restored "${entry.item.title || 'resource'}"`);
  };

  // Filtered and sorted resources
  const filtered = resourcesList
    .filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (item.title && item.title.toLowerCase().includes(q)) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.category && item.category.toLowerCase().includes(q)) ||
        (item.type && item.type.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === 'az') return (a.title || '').localeCompare(b.title || '');
      if (sortOrder === 'za') return (b.title || '').localeCompare(a.title || '');
      return 0;
    });

  // Calculate quick metrics
  const totalCount = resourcesList.length;
  const brochuresCount = resourcesList.filter((r) => r.category === 'Brochures').length;
  const toolkitsCount = resourcesList.filter((r) => r.category === 'Toolkits' || r.category === 'Courseware').length;
  const guidesCount = resourcesList.filter((r) => r.category === 'Guides' || r.category === 'Reports').length;

  if (authChecking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message="Verifying Authorization..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] font-sans pb-32 pt-20 sm:pt-24 relative overflow-hidden transition-colors duration-300">
      {/* Ambient background glows & patterns */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#3C507D]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#E0C58F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-[#D9CBC2]/30 rounded-full blur-3xl pointer-events-none" />
      <Dots className="absolute top-28 left-8" />
      <Swirl className="absolute top-44 right-12 w-48" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8 animate-in fade-in duration-300">

        {/* ========================================================================= */}
        {/* 1. TOP HEADER & BREADCRUMB */}
        {/* ========================================================================= */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-6 border-b border-[#D9CBC2]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C507D] mb-2">
              <Sparkles size={14} className="text-[#3C507D]" />
              <Link href="/admin" className="hover:text-[#112250] transition-colors">
                Admin Console
              </Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">Academic Resources &amp; Downloads</span>
            </div>
            <SectionTag label="Knowledge Repository" />
            <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#112250] tracking-tight">
              Academic Resources &amp; <Em>Downloads</Em>
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] font-normal mt-2 max-w-2xl leading-relaxed">
              Manage official conference brochures, syllabus courseware, STEM toolkits, research proceedings, and university policy documents. Custom cover typography, image assets, and color themes sync dynamically to the public catalog.
            </p>
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <button
              onClick={fetchResources}
              disabled={loading}
              className="p-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] hover:text-[#3C507D] transition-all cursor-pointer shadow-sm disabled:opacity-50"
              title="Refresh database records"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>

            <Link
              href="/resources"
              target="_blank"
              className="px-4 py-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] hover:text-[#3C507D] text-xs font-bold transition-all shadow-sm flex items-center gap-2"
            >
              <Eye size={15} />
              <span>Public Site View</span>
            </Link>

            <Link
              href="/admin/resources/form"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95"
            >
              <Plus size={16} />
              <span>Upload Resource</span>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 2. STATS OVERVIEW CARDS */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] flex items-center gap-4 hover:shadow-[0_15px_40px_rgba(17,34,80,0.1)] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] flex items-center justify-center text-[#112250] shrink-0">
              <BookOpen size={22} />
            </div>
            <div>
              <span className="text-[10.5px] font-bold text-[#3C507D] uppercase tracking-wider block">
                Total Resources
              </span>
              <span style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight block mt-0.5">
                {totalCount} <span className="text-xs font-sans text-[#3C507D] font-semibold">Files</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] flex items-center gap-4 hover:shadow-[0_15px_40px_rgba(17,34,80,0.1)] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] flex items-center justify-center text-[#112250] shrink-0">
              <FileText size={22} />
            </div>
            <div>
              <span className="text-[10.5px] font-bold text-[#3C507D] uppercase tracking-wider block">
                Brochures
              </span>
              <span style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight block mt-0.5">
                {brochuresCount} <span className="text-xs font-sans text-[#3C507D] font-semibold">Documents</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] flex items-center gap-4 hover:shadow-[0_15px_40px_rgba(17,34,80,0.1)] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] flex items-center justify-center text-[#112250] shrink-0">
              <Layers size={22} />
            </div>
            <div>
              <span className="text-[10.5px] font-bold text-[#3C507D] uppercase tracking-wider block">
                Courseware &amp; Kits
              </span>
              <span style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight block mt-0.5">
                {toolkitsCount} <span className="text-xs font-sans text-[#3C507D] font-semibold">Toolkits</span>
              </span>
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-[2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] flex items-center gap-4 hover:shadow-[0_15px_40px_rgba(17,34,80,0.1)] transition-all">
            <div className="w-12 h-12 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] flex items-center justify-center text-[#112250] shrink-0">
              <HardDrive size={22} />
            </div>
            <div>
              <span className="text-[10.5px] font-bold text-[#3C507D] uppercase tracking-wider block">
                Guides &amp; Reports
              </span>
              <span style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight block mt-0.5">
                {guidesCount} <span className="text-xs font-sans text-[#3C507D] font-semibold">Handbooks</span>
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. SEARCH & CATEGORY FILTER DOCK */}
        {/* ========================================================================= */}
        <div className="p-4 sm:p-5 rounded-[2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_10px_30px_rgba(17,34,80,0.05)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#3C507D]" />
            <input
              type="text"
              placeholder="Search resources by title, format, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#3C507D] focus:ring-2 focus:ring-[#3C507D]/20 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250]"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Category Pills & Sort Toggle */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
            <div className="flex items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] shadow-[0_4px_15px_rgba(17,34,80,0.25)]'
                      : 'bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Sort Toggle */}
            <button
              onClick={() => {
                if (sortOrder === 'default') setSortOrder('az');
                else if (sortOrder === 'az') setSortOrder('za');
                else setSortOrder('default');
              }}
              className={`p-2.5 rounded-xl border border-[#D9CBC2] transition-all shadow-sm cursor-pointer ${
                sortOrder !== 'default'
                  ? 'bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9]'
                  : 'bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250]'
              }`}
              title={`Sort: ${sortOrder === 'az' ? 'A to Z' : sortOrder === 'za' ? 'Z to A' : 'Default'}`}
            >
              <SlidersHorizontal size={15} />
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. RESOURCE ITEMS LIST / CARDS */}
        {/* ========================================================================= */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <LoadingSpinner message="Loading academic repository..." />
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-14 rounded-[2.5rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] text-center space-y-4 shadow-sm">
            <BookOpen size={40} className="mx-auto text-[#D9CBC2]" />
            <h3 style={SERIF} className="text-xl font-normal text-[#112250]">No Academic Resources Found</h3>
            <p className="text-xs text-[#3C507D] max-w-sm mx-auto">
              {searchQuery || selectedCategory !== 'All'
                ? 'No resources match your current search or category filter. Try resetting filters.'
                : 'Your resources repository is currently empty. Click "Upload Resource" above to add the first document.'}
            </p>
            {(searchQuery || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="mt-2 text-xs font-bold text-[#112250] hover:underline cursor-pointer"
              >
                Reset Filters
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const themeConfig = THEME_PRESETS[item.themeColor] || THEME_PRESETS.emerald;
              const hasPdf = Boolean(item.downloadUrl && item.downloadUrl !== '#' && item.downloadUrl.trim() !== '');
              const editHref = `/admin/resources/form?id=${encodeURIComponent(item.id)}`;

              return (
                <div
                  key={item.id}
                  className="rounded-[2rem] bg-[#F5F0E9]/90 backdrop-blur-2xl border border-[#D9CBC2] p-5 sm:p-6 shadow-[0_10px_35px_rgba(17,34,80,0.06)] hover:shadow-[0_20px_50px_rgba(17,34,80,0.12)] hover:-translate-y-1 hover:border-[#3C507D]/50 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                >
                  {/* Subtle glass reflection highlight on top edge */}
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E0C58F]/70 to-transparent pointer-events-none" />

                  {/* Horizontal split inside card */}
                  <div className="grid grid-cols-12 gap-4 items-stretch relative z-10">
                    {/* Left Column: Publication Cover */}
                    <div className="col-span-4 sm:col-span-4 flex items-center justify-center">
                      <div className="w-full max-w-[115px] sm:max-w-[125px] aspect-[1/1.38]">
                        <PublicationCover
                          type={item.coverType}
                          theme={item.themeColor}
                          title={item.title}
                          coverTitle={item.coverTitle}
                          coverSubtitle={item.coverSubtitle}
                          date={item.date}
                          coverDate={item.coverDate}
                          customBadge={item.customBadge}
                          coverImage={item.coverImage}
                        />
                      </div>
                    </div>

                    {/* Right Column: Information & Meta */}
                    <div className="col-span-8 sm:col-span-8 flex flex-col justify-between space-y-2">
                      <div>
                        {/* Category Badge & Size */}
                        <div className="flex items-center justify-between gap-1 flex-wrap mb-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[9.5px] font-bold uppercase tracking-wider ${themeConfig.badgeStyle}`}
                          >
                            {item.category || 'General'}
                          </span>
                          <span className="text-[10px] font-mono text-[#3C507D]">
                            {item.type || 'PDF'} • {item.size || 'N/A'}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 style={SERIF} className="text-[15px] sm:text-[16px] font-bold text-[#112250] leading-[1.3] group-hover:text-[#3C507D] transition-colors line-clamp-2">
                          {item.title}
                        </h3>

                        {/* Description */}
                        <p className="text-[11.5px] text-[#3C507D] leading-relaxed font-normal line-clamp-2 mt-1">
                          {item.desc || 'No detailed description provided.'}
                        </p>
                      </div>

                      {/* PDF Attachment Status Pill */}
                      {hasPdf ? (
                        <div className="flex items-center justify-between p-2 px-3 rounded-xl bg-[#3C507D]/10 border border-[#3C507D]/25 text-[10px] font-bold text-[#112250]">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <CheckCircle2 size={13} className="text-[#3C507D] shrink-0" />
                            <span className="truncate">Attached ({item.size || 'PDF'})</span>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <a
                              href={`/api/resources/download?id=${item.id}&mode=preview`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-[#3C507D] hover:text-[#112250] font-bold flex items-center gap-1 hover:underline"
                              title="Preview document in browser viewer"
                            >
                              <Eye size={11} />
                              <span>Preview</span>
                            </a>
                            <span className="text-[#D9CBC2]">•</span>
                            <a
                              href={`/api/resources/download?id=${item.id}&mode=download`}
                              download
                              className="text-[10px] text-[#3C507D] hover:text-[#112250] font-bold flex items-center gap-1 hover:underline"
                              title="Download document file"
                            >
                              <Download size={11} />
                              <span>Download</span>
                            </a>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between p-2 px-3 rounded-xl bg-[#E0C58F]/35 border border-[#E0C58F] text-[10px] font-bold text-[#112250]">
                          <div className="flex items-center gap-1.5">
                            <AlertCircle size={13} className="text-[#112250] shrink-0" />
                            <span>No PDF Uploaded</span>
                          </div>
                          <Link
                            href={editHref}
                            className="text-[10px] text-[#112250] underline hover:text-[#3C507D] font-bold"
                          >
                            Attach PDF
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Bottom Card Footer: Date & Admin Actions */}
                  <div className="pt-3.5 mt-3.5 border-t border-[#D9CBC2] flex items-center justify-between gap-2 relative z-10">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#3C507D] font-medium shrink-0">
                      <Calendar size={13} className="text-[#3C507D]" />
                      <span>{item.date || 'N/A'}</span>
                    </div>

                    {deleteConfirmId === item.id ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDeleteResource(item.id)}
                          className="px-3 py-1.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-[11px] font-bold transition-all shadow-sm cursor-pointer flex items-center gap-1"
                        >
                          <span>Confirm Delete</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-2.5 py-1.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/40 text-[#3C507D] text-[11px] font-bold border border-[#D9CBC2] transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        <Link
                          href={editHref}
                          className="px-3.5 py-1.5 rounded-full bg-[#F5F0E9] hover:bg-[#3C507D] hover:text-[#F5F0E9] text-[#112250] text-[11px] font-bold transition-all shadow-sm border border-[#D9CBC2] flex items-center gap-1.5"
                          title="Edit resource metadata & design template"
                        >
                          <Edit3 size={11} />
                          <span>Edit</span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(item.id)}
                          className="p-1.5 rounded-full text-[#3C507D] hover:text-[#F5F0E9] hover:bg-[#112250] transition-colors cursor-pointer"
                          title="Delete resource"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Undo Stack & Toast Notification (portaled to document.body so fixed stays pinned to viewport) */}
      {mounted && (pendingDeletes.length > 0 || toast.show) && createPortal(
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col items-center gap-2.5 w-[calc(100%-2rem)] max-w-md pointer-events-none">
          {pendingDeletes.map((p) => (
            <div
              key={p.id}
              className="pointer-events-auto w-full rounded-2xl bg-[#112250] text-[#F5F0E9] border border-[#E0C58F] shadow-[0_18px_45px_rgba(17,34,80,0.38)] overflow-hidden"
            >
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#E0C58F] uppercase tracking-wider">
                    Deleting in {p.secondsLeft}s
                  </p>
                  <p className="text-xs font-medium text-[#F5F0E9] truncate mt-0.5">
                    {p.item?.title || 'Academic Resource'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleUndoDelete(p.id)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E0C58F] hover:bg-[#F5F0E9] text-[#112250] text-xs font-bold transition-colors cursor-pointer shadow-sm"
                >
                  <RotateCcw size={13} />
                  <span>Undo</span>
                </button>
              </div>
              <div className="h-1 bg-[#F5F0E9]/15 w-full">
                <div
                  className="h-full bg-[#E0C58F] transition-all duration-200"
                  style={{ width: `${Math.max(0, Math.min(100, (p.secondsLeft / 10) * 100))}%` }}
                />
              </div>
            </div>
          ))}

          {toast.show && (
            <div
              className={`pointer-events-auto flex items-center gap-2.5 px-5 py-3.5 rounded-2xl shadow-2xl border text-xs font-bold ${
                toast.type === 'error'
                  ? 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F] shadow-xl'
                  : 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F] shadow-[0_15px_40px_rgba(17,34,80,0.18)]'
              }`}
            >
              {toast.type === 'error' ? <AlertCircle size={18} className="text-[#E0C58F]" /> : <CheckCircle2 size={18} className="text-[#3C507D]" />}
              <span>{toast.message}</span>
            </div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
