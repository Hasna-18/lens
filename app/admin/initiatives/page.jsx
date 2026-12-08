'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import {
  Sparkles,
  Plus,
  Edit3,
  Trash2,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Building2,
  RefreshCw,
  Eye,
  RotateCcw,
  Search,
  ChevronUp,
  ChevronDown,
  X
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
      <pattern id="dot-pattern-initiatives" x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.5" fill="#3C507D" />
      </pattern>
      <rect width="120" height="120" fill="url(#dot-pattern-initiatives)" />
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

export default function AdminInitiativesPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [initiatives, setInitiatives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [reorderingId, setReorderingId] = useState(null);

  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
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

  const clearClientInitiativesCache = useCallback(() => {
    try { localStorage.removeItem('clese_initiatives_cache'); } catch {}
    try { sessionStorage.removeItem('clese_initiatives_cache'); } catch {}
  }, []);

  const fetchInitiatives = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/initiatives?fresh=1', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data)) {
          const pendingIds = new Set(Array.from(pendingTimersRef.current.keys()));
          setInitiatives(data.filter((item) => !pendingIds.has(String(item.id))));
        }
      } else {
        showToast('error', 'Failed to fetch initiatives from database');
      }
    } catch (err) {
      console.error('Error fetching initiatives:', err);
      showToast('error', 'Failed to fetch initiatives from database');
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
      const res = await fetch(`/api/initiatives/${encodeURIComponent(key)}`, {
        method: 'DELETE',
        cache: 'no-store',
        keepalive: true
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(payload.error || 'Failed to delete initiative from database');
      }
      clearClientInitiativesCache();
      showToast('success', 'Initiative permanently removed');
    } catch (err) {
      console.error('Delete initiative error:', err);
      if (itemFallback) {
        setInitiatives((prev) => {
          if (prev.some((i) => String(i.id) === key)) return prev;
          const next = [...prev];
          next.splice(Math.min(indexFallback ?? 0, next.length), 0, itemFallback);
          return next;
        });
      }
      showToast('error', err.message || 'Delete failed');
    }
  }, [clearClientInitiativesCache, showToast]);

  useEffect(() => {
    async function verifyAuth() {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!res.ok) {
          router.replace('/admin/login');
          return;
        }
        setAuthChecking(false);
        fetchInitiatives();
      } catch (err) {
        router.replace('/admin/login');
      }
    }
    verifyAuth();
  }, [router, fetchInitiatives]);

  // Live countdown while pending deletes exist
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
        fetch(`/api/initiatives/${encodeURIComponent(key)}`, {
          method: 'DELETE',
          cache: 'no-store',
          keepalive: true
        }).catch(() => {});
        clearClientInitiativesCache();
      }
    };
    window.addEventListener('beforeunload', flushPending);
    return () => {
      window.removeEventListener('beforeunload', flushPending);
      flushPending();
    };
  }, [clearClientInitiativesCache]);

  const handleDeleteInitiative = (id) => {
    if (!id) return;
    const key = String(id);
    const index = initiatives.findIndex((item) => String(item.id) === key);
    if (index === -1) return;
    const targetItem = initiatives[index];

    setDeleteConfirmId(null);
    setInitiatives((prev) => prev.filter((item) => String(item.id) !== key));

    const expiresAt = Date.now() + 5000;
    const timeoutId = setTimeout(() => {
      commitDelete(targetItem.id, targetItem, index);
    }, 5000);

    pendingTimersRef.current.set(key, { timeoutId, item: targetItem, index });
    setPendingDeletes((prev) => [
      ...prev.filter((p) => String(p.id) !== key),
      { id: targetItem.id, item: targetItem, index, expiresAt, secondsLeft: 5 }
    ]);
  };

  const handleMoveInitiative = async (index, direction) => {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= initiatives.length) return;

    const prevList = [...initiatives];
    const nextList = [...initiatives];
    const [moved] = nextList.splice(index, 1);
    nextList.splice(targetIdx, 0, moved);

    const normalized = nextList.map((item, idx) => ({ ...item, displayOrder: idx + 1 }));
    setInitiatives(normalized);
    setReorderingId(moved.id);

    try {
      await Promise.all(
        normalized.map((item) =>
          fetch(`/api/initiatives/${encodeURIComponent(item.id || item.slug)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ displayOrder: item.displayOrder })
          })
        )
      );
      clearClientInitiativesCache();
      showToast('success', 'Display order updated');
    } catch (err) {
      console.error('Reorder failed:', err);
      setInitiatives(prevList);
      showToast('error', 'Failed to update display order');
    } finally {
      setReorderingId(null);
    }
  };

  const availableTags = useMemo(() => {
    const tags = new Set();
    for (const item of initiatives) {
      if (item?.tag) tags.add(String(item.tag).trim());
    }
    return ['All', ...Array.from(tags)];
  }, [initiatives]);

  const filteredInitiatives = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initiatives.filter((item) => {
      if (activeTag !== 'All' && String(item?.tag || '').trim() !== activeTag) return false;
      if (!q) return true;
      return [item.title, item.partner, item.locations, item.lead, item.tag, item.desc]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q));
    });
  }, [initiatives, activeTag, searchQuery]);

  const handleUndoDelete = (id) => {
    const key = String(id);
    const entry = pendingTimersRef.current.get(key);
    if (!entry) return;
    clearTimeout(entry.timeoutId);
    pendingTimersRef.current.delete(key);
    setPendingDeletes((prev) => prev.filter((p) => String(p.id) !== key));

    setInitiatives((prev) => {
      if (prev.some((i) => String(i.id) === key)) return prev;
      const next = [...prev];
      next.splice(Math.min(entry.index, next.length), 0, entry.item);
      return next;
    });
    showToast('success', `Restored "${entry.item?.title || 'initiative'}"`);
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F5F0E9] via-[#F5F0E9] to-[#D9CBC2]/35 flex items-center justify-center font-sans px-6">
        <LoadingSpinner message="Verifying Admin Session..." />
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

      <div className="relative z-10 max-w-7xl mx-auto space-y-8 px-4 sm:px-6 lg:px-8">

        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 p-7 sm:p-8 rounded-[2.2rem] bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] shadow-[0_12px_40px_rgba(17,34,80,0.06)]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#3C507D] mb-2">
              <Sparkles size={14} className="text-[#3C507D]" />
              <Link href="/admin" className="hover:text-[#112250] transition-colors">
                Admin Console
              </Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-bold">Initiatives Management</span>
            </div>
            <SectionTag label="Outreach Programs" />
            <h1 style={SERIF} className="text-3xl sm:text-4xl font-normal text-[#112250] tracking-tight">
              Key Outreach <Em>Initiatives</Em>
            </h1>
            <p className="text-xs sm:text-sm text-[#3C507D] mt-2 max-w-2xl leading-relaxed">
              Manage live state-wide, national, and international outreach initiatives displayed on the public website.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <button
              onClick={fetchInitiatives}
              disabled={loading}
              className="p-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 border border-[#D9CBC2] text-[#112250] hover:text-[#3C507D] transition-all cursor-pointer shadow-sm disabled:opacity-50"
              title="Refresh database records"
            >
              <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
            </button>

            <Link
              href="/initiatives"
              target="_blank"
              className="px-4 py-3 rounded-2xl border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] hover:text-[#3C507D] text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
            >
              <Eye size={15} />
              <span>Preview Live Page</span>
            </Link>

            <Link
              href="/admin/initiatives/form"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)] transition-all active:scale-95"
            >
              <Plus size={16} />
              <span>Add Initiative</span>
            </Link>
          </div>
        </div>

        {/* Search & Tag Filter Bar */}
        {!loading && initiatives.length > 0 && (
          <div className="p-4 sm:p-5 rounded-3xl bg-[#F5F0E9]/85 backdrop-blur-xl border border-[#D9CBC2] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search initiatives by title, partner, or location..."
                className="w-full pl-10 pr-9 py-2.5 rounded-2xl bg-[#F5F0E9] border border-[#D9CBC2] text-xs sm:text-sm text-[#112250] placeholder-[#3C507D]/60 focus:outline-none focus:border-[#112250]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250] cursor-pointer"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {availableTags.map((tag) => {
                const selected = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setActiveTag(tag)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-[#112250] border-[#112250] text-[#E0C58F]'
                        : 'bg-[#F5F0E9] border-[#D9CBC2] text-[#3C507D] hover:border-[#112250] hover:text-[#112250]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
              <span className="ml-1 text-xs font-semibold text-[#3C507D]">
                {filteredInitiatives.length} of {initiatives.length}
              </span>
            </div>
          </div>
        )}

        {/* Initiatives List */}
        <div className="space-y-4">
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2]">
              <LoadingSpinner message="Loading initiatives from database..." />
            </div>
          ) : initiatives.length === 0 ? (
            <div className="py-20 text-center bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2] space-y-4 shadow-sm p-8">
              <Sparkles size={36} className="mx-auto text-[#D9CBC2]" />
              <h3 style={SERIF} className="text-xl font-normal text-[#112250]">No initiatives in database yet.</h3>
              <Link
                href="/admin/initiatives/form"
                className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#112250] to-[#3C507D] text-[#F5F0E9] text-xs font-bold inline-flex items-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.25)]"
              >
                <Plus size={15} />
                <span>Create First Initiative</span>
              </Link>
            </div>
          ) : filteredInitiatives.length === 0 ? (
            <div className="py-14 text-center bg-[#F5F0E9]/85 backdrop-blur-xl rounded-[2.5rem] border border-[#D9CBC2] space-y-3 p-8">
              <p style={SERIF} className="text-2xl text-[#112250]">No matching initiatives found</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setActiveTag('All'); }}
                className="px-4 py-2 rounded-full bg-[#112250] text-[#E0C58F] text-xs font-bold cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            filteredInitiatives.map((item) => {
              const actualIndex = initiatives.findIndex((x) => String(x.id) === String(item.id));
              const canReorder = !searchQuery.trim() && activeTag === 'All';
              return (
              <div
                key={item.id}
                className="p-6 sm:p-7 rounded-[2.2rem] bg-[#F5F0E9]/90 backdrop-blur-2xl border border-[#D9CBC2] shadow-[0_10px_35px_rgba(17,34,80,0.06)] hover:shadow-[0_20px_50px_rgba(17,34,80,0.12)] hover:-translate-y-0.5 hover:border-[#3C507D]/50 transition-all duration-300 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 group relative overflow-hidden"
              >
                {/* Top subtle highlight */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#E0C58F]/70 to-transparent pointer-events-none" />

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 w-full lg:w-auto">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-[#D9CBC2]/30 shrink-0 border border-[#D9CBC2] relative shadow-sm">
                    <img
                      src={item.img || '/events/workshop.jpg'}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => { e.currentTarget.src = '/events/events_book_plant.jpg'; }}
                    />
                  </div>

                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-3 py-0.5 rounded-full bg-[#E0C58F]/35 border border-[#E0C58F] text-[#112250] text-[9.5px] font-bold uppercase tracking-wider">
                        {item.tag}
                      </span>
                      {item.partner && (
                        <span className="text-xs font-semibold text-[#3C507D]">
                          • {item.partner}
                        </span>
                      )}
                    </div>
                    <h3 style={SERIF} className="text-xl font-bold text-[#112250] group-hover:text-[#3C507D] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#3C507D] line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="flex items-center gap-4 pt-1 text-xs text-[#3C507D] font-medium flex-wrap">
                      {item.locations && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-[#3C507D]" />
                          <span>{item.locations}</span>
                        </span>
                      )}
                      {item.lead && (
                        <span className="flex items-center gap-1.5 text-[#3C507D]/80">
                          <Building2 size={13} className="text-[#3C507D]" />
                          <span>{item.lead}</span>
                        </span>
                      )}
                    </div>

                    {/* Impact Metric Chips */}
                    {item.stats && item.stats.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 pt-1.5">
                        {item.stats.map((st, sIdx) => (
                          <div key={sIdx} className="px-2.5 py-0.5 rounded-lg bg-[#D9CBC2]/30 border border-[#D9CBC2] text-[10.5px]">
                            <span className="font-bold text-[#112250]">{st.val}</span>{' '}
                            <span className="text-[#3C507D] font-medium">{st.label}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {deleteConfirmId === item.id ? (
                  <div className="flex items-center gap-2 self-end lg:self-center shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDeleteInitiative(item.id)}
                      className="px-3.5 py-2 rounded-xl bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Confirm Delete</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(null)}
                      className="px-3 py-2 rounded-xl border border-[#D9CBC2] bg-[#F5F0E9] text-[#3C507D] hover:bg-[#D9CBC2]/35 text-xs font-bold transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 self-end lg:self-center shrink-0">
                    {canReorder && (
                      <div className="flex items-center gap-1 mr-1">
                        <button
                          type="button"
                          onClick={() => handleMoveInitiative(actualIndex, -1)}
                          disabled={actualIndex <= 0 || reorderingId !== null}
                          className="p-2.5 rounded-xl bg-[#F5F0E9] hover:bg-[#E0C58F]/40 text-[#112250] border border-[#D9CBC2] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          title="Move Up"
                        >
                          <ChevronUp size={14} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveInitiative(actualIndex, 1)}
                          disabled={actualIndex === initiatives.length - 1 || reorderingId !== null}
                          className="p-2.5 rounded-xl bg-[#F5F0E9] hover:bg-[#E0C58F]/40 text-[#112250] border border-[#D9CBC2] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
                          title="Move Down"
                        >
                          <ChevronDown size={14} />
                        </button>
                      </div>
                    )}
                    <Link
                      href={`/admin/initiatives/form?id=${encodeURIComponent(item.id || item.slug)}`}
                      className="p-3 rounded-2xl bg-[#F5F0E9] hover:bg-[#3C507D] hover:text-[#F5F0E9] text-[#112250] border border-[#D9CBC2] transition-all shadow-sm"
                      title="Edit Initiative"
                    >
                      <Edit3 size={15} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setDeleteConfirmId(item.id)}
                      className="p-3 rounded-2xl bg-[#D9CBC2]/35 hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] transition-all shadow-sm cursor-pointer"
                      title="Delete Initiative"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                )}
              </div>
              );
            })
          )}
        </div>
      </div>

      {/* Viewport-pinned Floating Undo Stack & Toast */}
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
                    {p.item?.title || 'Outreach Initiative'}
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
                  style={{ width: `${Math.max(0, Math.min(100, (p.secondsLeft / 5) * 100))}%` }}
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
