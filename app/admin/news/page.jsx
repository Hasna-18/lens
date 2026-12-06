'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  FileText,
  Download,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RefreshCw,
  FileBox,
  ChevronLeft,
  ChevronRight,
  RotateCcw
} from 'lucide-react';
import Link from 'next/link';
import LoadingSpinner from '../../../components/LoadingSpinner';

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
      <pattern id="dot-pattern-news" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#3C507D" />
      </pattern>
      <rect width="120" height="120" fill="url(#dot-pattern-news)" />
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

function clearClientCaches(kind) {
  if (typeof window === 'undefined') return;
  const key = kind === 'news' ? 'clese_news_cache' : 'clese_resources_cache';
  try { localStorage.removeItem(key); } catch {}
  try { sessionStorage.removeItem(key); } catch {}
}

export default function AdminNewsResourcesPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [activeTab, setActiveTab] = useState('news'); // 'news' | 'resources'
  const [loading, setLoading] = useState(true);

  const [newsPage, setNewsPage] = useState(1);
  const newsPerPage = 10;

  const [newsList, setNewsList] = useState([]);
  const [resourcesList, setResourcesList] = useState([]);

  // Inline confirmation & 10-second Undo queue
  const [deleteConfirmKey, setDeleteConfirmKey] = useState(null);
  const [pendingDeletes, setPendingDeletes] = useState([]);
  const pendingTimersRef = useRef(new Map());
  const [toast, setToast] = useState({ show: false, type: '', message: '' });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = useCallback((type, message) => {
    setToast({ show: true, type, message });
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 3500);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [newsRes, resRes] = await Promise.all([
        fetch('/api/news?fresh=1', { cache: 'no-store' }),
        fetch('/api/resources?fresh=1', { cache: 'no-store' })
      ]);

      const pendingNewsKeys = new Set();
      const pendingResourceKeys = new Set();
      for (const [, entry] of pendingTimersRef.current.entries()) {
        if (entry.kind === 'news') pendingNewsKeys.add(String(entry.id));
        if (entry.kind === 'resource') pendingResourceKeys.add(String(entry.id));
      }

      if (newsRes.ok) {
        const data = await newsRes.json();
        if (Array.isArray(data)) {
          setNewsList(data.filter((item) => !pendingNewsKeys.has(String(item.id))));
        }
      } else {
        showToast('error', 'Failed to fetch news from database');
      }

      if (resRes.ok) {
        const data = await resRes.json();
        if (Array.isArray(data)) {
          setResourcesList(data.filter((item) => !pendingResourceKeys.has(String(item.id))));
        }
      }
    } catch (error) {
      console.error('Fetch error:', error);
      showToast('error', 'Error syncing with database');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  const commitDelete = useCallback(async (compositeKey) => {
    const entry = pendingTimersRef.current.get(compositeKey);
    if (entry) {
      clearTimeout(entry.timeoutId);
      pendingTimersRef.current.delete(compositeKey);
    }
    setPendingDeletes((prev) => prev.filter((p) => p.compositeKey !== compositeKey));
    if (!entry) return;

    const { kind, id, item, index } = entry;
    const endpoint =
      kind === 'news'
        ? `/api/news?id=${encodeURIComponent(id)}`
        : `/api/resources?id=${encodeURIComponent(id)}`;

    try {
      const res = await fetch(endpoint, {
        method: 'DELETE',
        cache: 'no-store',
        keepalive: true
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || 'Delete failed');
      }
      clearClientCaches(kind);
      showToast('success', kind === 'news' ? 'News article permanently removed' : 'Resource permanently removed');
    } catch (err) {
      console.error('Delete error:', err);
      const restore = (prev) => {
        if (prev.some((r) => String(r.id) === String(id))) return prev;
        const next = [...prev];
        next.splice(Math.min(index ?? 0, next.length), 0, item);
        return next;
      };
      if (kind === 'news') setNewsList(restore);
      else setResourcesList(restore);
      showToast('error', err.message || 'Failed to delete from database');
    }
  }, [showToast]);

  useEffect(() => {
    async function verifyAuthAndFetch() {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!res.ok) {
          router.replace('/admin/login');
          return;
        }
        await fetchData();
      } catch (err) {
        router.replace('/admin/login');
      } finally {
        setAuthChecking(false);
      }
    }
    verifyAuthAndFetch();
  }, [router, fetchData]);

  // Live countdown ticker for Undo stack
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
      for (const [compositeKey, entry] of pendingTimersRef.current.entries()) {
        clearTimeout(entry.timeoutId);
        pendingTimersRef.current.delete(compositeKey);
        const endpoint =
          entry.kind === 'news'
            ? `/api/news?id=${encodeURIComponent(entry.id)}`
            : `/api/resources?id=${encodeURIComponent(entry.id)}`;
        fetch(endpoint, {
          method: 'DELETE',
          cache: 'no-store',
          keepalive: true
        }).catch(() => {});
        clearClientCaches(entry.kind);
      }
    };
    window.addEventListener('beforeunload', flushPending);
    return () => {
      window.removeEventListener('beforeunload', flushPending);
      flushPending();
    };
  }, []);

  const scheduleDelete = (kind, targetItemId) => {
    const list = kind === 'news' ? newsList : resourcesList;
    const index = list.findIndex((item) => String(item.id) === String(targetItemId));
    if (index === -1) return;
    const targetItem = list[index];
    const id = targetItem.id ?? targetItem.slug;
    const compositeKey = `${kind}:${id}`;

    setDeleteConfirmKey(null);
    if (kind === 'news') {
      setNewsList((prev) => prev.filter((item) => String(item.id) !== String(targetItemId)));
    } else {
      setResourcesList((prev) => prev.filter((item) => String(item.id) !== String(targetItemId)));
    }

    const expiresAt = Date.now() + 10000;
    const timeoutId = setTimeout(() => {
      commitDelete(compositeKey);
    }, 10000);

    pendingTimersRef.current.set(compositeKey, {
      compositeKey,
      kind,
      id,
      item: targetItem,
      index,
      timeoutId
    });

    setPendingDeletes((prev) => [
      ...prev.filter((p) => p.compositeKey !== compositeKey),
      { compositeKey, kind, id, item: targetItem, index, expiresAt, secondsLeft: 10 }
    ]);
  };

  const handleUndoDelete = (compositeKey) => {
    const entry = pendingTimersRef.current.get(compositeKey);
    if (!entry) return;
    clearTimeout(entry.timeoutId);
    pendingTimersRef.current.delete(compositeKey);
    setPendingDeletes((prev) => prev.filter((p) => p.compositeKey !== compositeKey));

    const restore = (prev) => {
      if (prev.some((r) => String(r.id) === String(entry.item.id))) return prev;
      const next = [...prev];
      next.splice(Math.min(entry.index, next.length), 0, entry.item);
      return next;
    };

    if (entry.kind === 'news') setNewsList(restore);
    else setResourcesList(restore);

    showToast('success', `Restored "${entry.item?.title || 'entry'}"`);
  };

  const totalPages = Math.max(1, Math.ceil(newsList.length / newsPerPage));
  useEffect(() => {
    if (newsPage > totalPages) {
      setNewsPage(totalPages);
    }
  }, [newsPage, totalPages]);

  if (authChecking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message="Verifying Admin Access..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 text-[#112250] pb-32 font-sans relative overflow-hidden transition-colors duration-300">

      {/* Ambient background glows & patterns */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#3C507D]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#E0C58F]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-[#D9CBC2]/30 rounded-full blur-3xl pointer-events-none" />
      <Dots className="absolute top-28 left-8" />
      <Swirl className="absolute top-44 right-12 w-48" />

      {/* FLOATING TOP CONTROLLER */}
      <div className="bg-[#F5F0E9]/85 backdrop-blur-xl sticky top-0 z-40 border-b border-[#D9CBC2] shadow-[0_4px_20px_rgba(17,34,80,0.06)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E0C58F] animate-pulse" />
            <div className="flex items-center gap-2.5">
              <span className="text-xs sm:text-sm font-black tracking-wider uppercase text-[#112250]">News &amp; Media Admin</span>
              <span className="text-[10px] bg-[#E0C58F]/35 text-[#112250] font-bold px-2.5 py-0.5 rounded-full border border-[#E0C58F]">
                {newsList.length} Articles • {resourcesList.length} Downloads
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={activeTab === 'news' ? '/admin/news/form' : '/admin/resources/form'}
              className="bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-extrabold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95"
            >
              <Plus size={16} strokeWidth={3} />
              <span>Add {activeTab === 'news' ? 'News' : 'Resource'}</span>
            </Link>

            <button
              onClick={fetchData}
              disabled={loading}
              title="Refresh Data from DB"
              className="p-2.5 bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2] rounded-xl transition-colors shadow-2xs cursor-pointer flex items-center gap-1.5 text-xs font-semibold disabled:opacity-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin text-[#112250]' : ''} />
              <span className="hidden sm:inline">Sync DB</span>
            </button>
          </div>
        </div>
      </div>

      {/* HERO / TABS SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="relative rounded-[2.2rem] overflow-hidden bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] p-8 sm:p-12 shadow-[0_12px_40px_rgba(17,34,80,0.06)] mb-8">
          <SectionTag label="Press & Media" />
          <h1 style={SERIF} className="text-3xl sm:text-5xl font-normal text-[#112250] leading-tight tracking-tight mb-2">
            Manage Publications &amp; <Em>Downloads</Em>
          </h1>
          <p className="text-[#3C507D] text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            Update university press announcements, research accomplishments, and provide downloadable academic courseware directly to the public portal.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-3 border-b border-[#D9CBC2] pb-4">
          <button
            onClick={() => {
              setDeleteConfirmKey(null);
              setActiveTab('news');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'news'
                ? 'bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] shadow-[0_4px_15px_rgba(17,34,80,0.25)]'
                : 'bg-[#F5F0E9] text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2] hover:bg-[#D9CBC2]/35'
            }`}
          >
            <FileText size={16} />
            <span>News &amp; Updates ({newsList.length})</span>
          </button>
          <button
            onClick={() => {
              setDeleteConfirmKey(null);
              setActiveTab('resources');
            }}
            className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'resources'
                ? 'bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] shadow-[0_4px_15px_rgba(17,34,80,0.25)]'
                : 'bg-[#F5F0E9] text-[#3C507D] hover:text-[#112250] border border-[#D9CBC2] hover:bg-[#D9CBC2]/35'
            }`}
          >
            <FileBox size={16} />
            <span>Academic Resources ({resourcesList.length})</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">

        {loading ? (
          <div className="text-center py-10 bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2] shadow-sm">
            <LoadingSpinner message={`Syncing ${activeTab} from database...`} />
          </div>
        ) : activeTab === 'news' ? (
          <div className="space-y-4">
            {newsList.slice((newsPage - 1) * newsPerPage, newsPage * newsPerPage).map((item) => {
              const confirmKey = `news:${item.id}`;
              const editHref = `/admin/news/form?id=${encodeURIComponent(item.id || item.slug)}`;
              return (
                <div
                  key={item.id}
                  className="bg-[#F5F0E9]/90 backdrop-blur-2xl rounded-[2rem] p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center shadow-[0_10px_35px_rgba(17,34,80,0.06)] border border-[#D9CBC2] hover:border-[#3C507D]/50 hover:shadow-[0_20px_50px_rgba(17,34,80,0.12)] transition-all relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E0C58F]/70 to-transparent pointer-events-none" />

                  <div className="w-full sm:w-48 h-32 rounded-2xl overflow-hidden bg-[#D9CBC2]/30 border border-[#D9CBC2] shrink-0">
                    <img
                      src={item.imageUrl || '/events/conference.jpg'}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => { e.currentTarget.src = '/events/e1.png'; }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 w-full">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="px-3 py-0.5 rounded-full bg-[#E0C58F]/35 text-[#112250] text-[10px] font-black uppercase tracking-wider border border-[#E0C58F]">
                        {item.tag || 'NEWS'}
                      </span>
                      <span className="text-[11px] text-[#3C507D] font-semibold">
                        {item.category} • {item.date}
                      </span>
                    </div>
                    <h3 style={SERIF} className="text-lg sm:text-xl font-bold text-[#112250] leading-snug mb-1 group-hover:text-[#3C507D] transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#3C507D] line-clamp-2 leading-relaxed">{item.desc}</p>
                  </div>

                  {deleteConfirmKey === confirmKey ? (
                    <div className="flex items-center gap-2 shrink-0 sm:self-center w-full sm:w-auto justify-end border-t sm:border-t-0 border-[#D9CBC2] pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => scheduleDelete('news', item.id)}
                        className="px-3.5 py-2 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all shadow-sm cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmKey(null)}
                        className="px-3 py-2 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 shrink-0 sm:self-center w-full sm:w-auto justify-end border-t sm:border-t-0 border-[#D9CBC2] pt-3 sm:pt-0">
                      <Link
                        href={`/news/${item.slug || item.id}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] hover:text-[#3C507D] border border-[#D9CBC2] text-xs font-bold flex items-center gap-1 transition-colors shadow-2xs"
                        title="View public article"
                      >
                        <ExternalLink size={13} /> View
                      </Link>
                      <Link
                        href={editHref}
                        className="px-3 py-1.5 rounded-xl bg-[#F5F0E9] hover:bg-[#3C507D] hover:text-[#F5F0E9] text-[#112250] border border-[#D9CBC2] text-xs font-bold flex items-center gap-1 transition-all shadow-2xs"
                      >
                        <Edit3 size={13} /> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmKey(confirmKey)}
                        className="px-3 py-1.5 rounded-xl bg-[#D9CBC2]/35 hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {newsList.length === 0 && (
              <div className="text-center py-16 bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2] shadow-sm space-y-4">
                <p className="text-[#3C507D] text-sm font-semibold">No news entries available yet.</p>
                <Link
                  href="/admin/news/form"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-xs font-bold shadow-[0_8px_20px_rgba(17,34,80,0.22)]"
                >
                  <Plus size={15} />
                  <span>Publish First Story</span>
                </Link>
              </div>
            )}

            {/* Admin News Pagination (10 per page) */}
            {newsList.length > newsPerPage && (
              <div className="flex items-center justify-center gap-2 p-4 bg-[#F5F0E9]/85 backdrop-blur-xl rounded-2xl border border-[#D9CBC2] shadow-sm">
                <button
                  onClick={() => setNewsPage((p) => Math.max(1, p - 1))}
                  disabled={newsPage === 1}
                  className="w-9 h-9 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => setNewsPage(p)}
                    className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      newsPage === p
                        ? 'bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] shadow-xs'
                        : 'bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setNewsPage((p) => Math.min(totalPages, p + 1))}
                  disabled={newsPage === totalPages}
                  className="w-9 h-9 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#3C507D] hover:bg-[#D9CBC2]/35 hover:text-[#112250] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {resourcesList.map((item) => {
              const confirmKey = `resource:${item.id}`;
              const editHref = `/admin/resources/form?id=${encodeURIComponent(item.id || item.slug)}`;
              return (
                <div
                  key={item.id}
                  className="bg-[#F5F0E9]/90 backdrop-blur-2xl rounded-[2rem] p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-center justify-between shadow-[0_10px_35px_rgba(17,34,80,0.06)] border border-[#D9CBC2] hover:border-[#3C507D]/50 hover:shadow-[0_20px_50px_rgba(17,34,80,0.12)] transition-all group"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-2xl bg-[#E0C58F]/35 border border-[#E0C58F] text-[#112250] flex items-center justify-center shrink-0">
                      <FileBox size={22} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#D9CBC2]/45 text-[#112250] text-[10px] font-bold uppercase">{item.category}</span>
                        <span className="text-[10px] font-mono text-[#3C507D] bg-[#3C507D]/10 px-2 py-0.5 rounded-full border border-[#3C507D]/25">{item.type} • {item.size}</span>
                      </div>
                      <h3 style={SERIF} className="text-base sm:text-lg font-bold text-[#112250] group-hover:text-[#3C507D] transition-colors">{item.title}</h3>
                      <p className="text-xs text-[#3C507D] line-clamp-1 mt-0.5">{item.desc}</p>
                    </div>
                  </div>

                  {deleteConfirmKey === confirmKey ? (
                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end border-t sm:border-t-0 border-[#D9CBC2] pt-3 sm:pt-0">
                      <button
                        type="button"
                        onClick={() => scheduleDelete('resource', item.id)}
                        className="px-3.5 py-2 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all shadow-sm cursor-pointer"
                      >
                        Confirm Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmKey(null)}
                        className="px-3 py-2 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 text-xs font-bold transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end border-t sm:border-t-0 border-[#D9CBC2] pt-3 sm:pt-0">
                      {item.downloadUrl && item.downloadUrl !== '#' && (
                        <a
                          href={`/api/resources/download?id=${encodeURIComponent(item.id)}&mode=download`}
                          download
                          className="p-2 text-[#3C507D] hover:text-[#112250] hover:bg-[#D9CBC2]/35 rounded-xl transition-colors"
                          title="Download Link"
                        >
                          <Download size={16} />
                        </a>
                      )}
                      <Link
                        href={editHref}
                        className="px-3 py-1.5 rounded-xl bg-[#F5F0E9] hover:bg-[#3C507D] hover:text-[#F5F0E9] text-[#112250] border border-[#D9CBC2] text-xs font-bold flex items-center gap-1 transition-all shadow-2xs"
                      >
                        <Edit3 size={13} /> Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmKey(confirmKey)}
                        className="px-3 py-1.5 rounded-xl bg-[#D9CBC2]/35 hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {resourcesList.length === 0 && (
              <div className="text-center py-16 bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2] shadow-sm space-y-4">
                <p className="text-[#3C507D] text-sm font-semibold">No resources uploaded yet.</p>
                <Link
                  href="/admin/resources/form"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-xs font-bold shadow-[0_8px_20px_rgba(17,34,80,0.22)]"
                >
                  <Plus size={15} />
                  <span>Add First Resource</span>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Viewport-pinned Floating Undo Stack & Toast */}
      {mounted && (pendingDeletes.length > 0 || toast.show) && createPortal(
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col items-center gap-2.5 w-[calc(100%-2rem)] max-w-md pointer-events-none">
          {pendingDeletes.map((p) => (
            <div
              key={p.compositeKey}
              className="pointer-events-auto w-full rounded-2xl bg-[#112250] text-[#F5F0E9] border border-[#E0C58F] shadow-[0_18px_45px_rgba(17,34,80,0.38)] overflow-hidden"
            >
              <div className="px-4 py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#E0C58F] uppercase tracking-wider">
                    Deleting in {p.secondsLeft}s
                  </p>
                  <p className="text-xs font-medium text-[#F5F0E9] truncate mt-0.5">
                    {p.item?.title || (p.kind === 'news' ? 'News Story' : 'Academic Resource')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleUndoDelete(p.compositeKey)}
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
              className={`pointer-events-auto px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 border text-xs font-bold ${
                toast.type === 'success'
                  ? 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F] shadow-[0_15px_40px_rgba(17,34,80,0.18)]'
                  : 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F] shadow-xl'
              }`}
            >
              {toast.type === 'success' ? <CheckCircle2 size={18} className="text-[#3C507D] shrink-0" /> : <AlertCircle size={18} className="text-[#E0C58F] shrink-0" />}
              <span>{toast.message}</span>
            </div>
          )}
        </div>,
        document.body
      )}
    </div>
  );
}
