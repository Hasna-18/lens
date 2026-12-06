'use client';

import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Mail,
  MailOpen,
  CheckCircle2,
  Trash2,
  RefreshCw,
  Clock,
  Building2,
  Search,
  ArrowLeft,
  Send,
  Inbox,
  AlertCircle,
  Copy,
  Check,
  X,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import LoadingSpinner from '../../../components/LoadingSpinner';

const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

export default function AdminEnquiriesPage() {
  const router = useRouter();
  const [authChecking, setAuthChecking] = useState(true);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'unread' | 'read'
  const [selectedId, setSelectedId] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Inline delete confirmation & 10s Undo stack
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
    setTimeout(() => setToast({ show: false, type: '', message: '' }), 3200);
  }, []);

  const fetchEnquiries = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/enquiries?fresh=1', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];
        const pendingIds = new Set(Array.from(pendingTimersRef.current.keys()));
        const cleanList = list.filter((e) => !pendingIds.has(String(e.id)));
        setEnquiries(cleanList);
        setSelectedId((prev) => {
          if (prev && cleanList.some((e) => String(e.id) === String(prev))) return prev;
          return cleanList.length > 0 ? cleanList[0].id : null;
        });
      } else {
        showToast('error', 'Failed to fetch enquiries');
      }
    } catch (error) {
      console.error('Failed to fetch enquiries', error);
      showToast('error', 'Network error while fetching enquiries');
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
      const res = await fetch(`/api/enquiries?id=${encodeURIComponent(key)}`, {
        method: 'DELETE',
        cache: 'no-store',
        keepalive: true
      });
      if (!res.ok) {
        throw new Error('Failed to delete enquiry from database');
      }
      showToast('success', 'Enquiry permanently deleted');
    } catch (error) {
      if (itemFallback) {
        setEnquiries((prev) => {
          if (prev.some((e) => String(e.id) === key)) return prev;
          const next = [...prev];
          next.splice(Math.min(indexFallback ?? 0, next.length), 0, itemFallback);
          return next;
        });
      }
      showToast('error', error.message || 'Failed to delete enquiry');
    }
  }, [showToast]);

  useEffect(() => {
    let alive = true;
    async function verifyAuthAndLoad() {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!alive) return;
        if (!res.ok) {
          router.replace('/admin/login');
          return;
        }
        setAuthChecking(false);
        fetchEnquiries();
      } catch {
        if (alive) router.replace('/admin/login');
      }
    }
    verifyAuthAndLoad();
    return () => { alive = false; };
  }, [router, fetchEnquiries]);

  // Live 1s countdown ticker for Undo stack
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

  // Flush pending deletes on page unload / navigation
  useEffect(() => {
    const flushPending = () => {
      for (const [key, entry] of pendingTimersRef.current.entries()) {
        clearTimeout(entry.timeoutId);
        pendingTimersRef.current.delete(key);
        fetch(`/api/enquiries?id=${encodeURIComponent(key)}`, {
          method: 'DELETE',
          cache: 'no-store',
          keepalive: true
        }).catch(() => {});
      }
    };
    window.addEventListener('beforeunload', flushPending);
    return () => {
      window.removeEventListener('beforeunload', flushPending);
      flushPending();
    };
  }, []);

  const setEnquiryStatus = async (id, nextStatus = 'read') => {
    const prevSnapshot = enquiries;
    setEnquiries((prev) => prev.map((e) => (String(e.id) === String(id) ? { ...e, status: nextStatus } : e)));
    try {
      const res = await fetch('/api/enquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: nextStatus === 'unread' ? 'mark_unread' : 'mark_read', id })
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error || 'Status update failed');
      }
    } catch (error) {
      console.error('Failed to update enquiry status', error);
      setEnquiries(prevSnapshot);
      showToast('error', error.message || 'Could not update message status');
    }
  };

  const markAsRead = (id) => setEnquiryStatus(id, 'read');

  const markAllRead = async () => {
    if (unreadCount === 0) return;
    const prevSnapshot = enquiries;
    setEnquiries((prev) => prev.map((e) => ({ ...e, status: 'read' })));
    try {
      const res = await fetch('/api/enquiries', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'mark_all_read' })
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error || 'Failed to mark all as read');
      }
      showToast('success', 'All enquiries marked as read');
    } catch (error) {
      setEnquiries(prevSnapshot);
      showToast('error', error.message || 'Could not mark all as read');
    }
  };

  const handleScheduleDelete = (id) => {
    if (!id) return;
    const key = String(id);
    const index = enquiries.findIndex((e) => String(e.id) === key);
    if (index === -1) return;
    const targetItem = enquiries[index];

    setDeleteConfirmId(null);
    const remaining = enquiries.filter((e) => String(e.id) !== key);
    setEnquiries(remaining);
    if (String(selectedId) === key) {
      setSelectedId(remaining.length > 0 ? remaining[0].id : null);
    }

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

    setEnquiries((prev) => {
      if (prev.some((e) => String(e.id) === key)) return prev;
      const next = [...prev];
      next.splice(Math.min(entry.index, next.length), 0, entry.item);
      return next;
    });
    setSelectedId(entry.item.id);
    showToast('success', `Restored message from "${entry.item?.name || 'Sender'}"`);
  };

  const handleCopyEmail = async (email) => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      showToast('error', 'Could not copy email address');
    }
  };

  const unreadCount = useMemo(
    () => enquiries.filter((e) => e.status === 'unread').length,
    [enquiries]
  );

  const filteredEnquiries = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    return enquiries.filter((e) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'unread' && e.status === 'unread') ||
        (statusFilter === 'read' && e.status !== 'unread');
      if (!matchesStatus) return false;
      if (!q) return true;
      return (
        (e.name || '').toLowerCase().includes(q) ||
        (e.email || '').toLowerCase().includes(q) ||
        (e.subject || '').toLowerCase().includes(q) ||
        (e.organization || '').toLowerCase().includes(q) ||
        (e.message || '').toLowerCase().includes(q)
      );
    });
  }, [enquiries, searchTerm, statusFilter]);

  const selected = useMemo(
    () => filteredEnquiries.find((e) => e.id === selectedId) || (filteredEnquiries.length > 0 ? filteredEnquiries[0] : null),
    [filteredEnquiries, selectedId]
  );

  const formatRelativeTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return '';
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days <= 0) return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (days === 1) return 'Yesterday';
    if (days < 7) return date.toLocaleDateString([], { weekday: 'short' });
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#F5F0E9] flex items-center justify-center px-6" style={SANS}>
        <LoadingSpinner message="Verifying Admin Session..." />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F0E9] text-[#112250] pb-24 pt-20 sm:pt-24 relative overflow-x-clip" style={SANS}>
      {/* Subtle architectural dot backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.26]"
        style={{
          backgroundImage: 'radial-gradient(#3C507D 0.8px, transparent 0.8px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at 80% 10%, black 15%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 80% 10%, black 15%, transparent 70%)'
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">

        {/* ========================================================= */}
        {/* HEADER BANNER                                             */}
        {/* ========================================================= */}
        <div className="rounded-[2rem] bg-[#ECE4D9]/80 border border-[#D9CBC2] p-6 sm:p-8 shadow-[0_12px_36px_rgba(17,34,80,0.05)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Link
                href="/admin"
                className="w-11 h-11 rounded-2xl bg-[#F5F0E9] hover:bg-[#112250] text-[#112250] hover:text-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center transition-colors shrink-0 mt-1"
                title="Return to Admin Dashboard"
              >
                <ArrowLeft size={17} />
              </Link>

              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="flex items-center">
                    <span className="w-3 h-[3px] bg-[#112250]" />
                    <span className="w-6 h-[3px] bg-[#E0C58F]" />
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#3C507D]">
                    Communications Hub
                  </span>
                </div>

                <h1 style={SERIF} className="text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#112250] leading-tight tracking-tight">
                  Enquiries &amp; <span className="italic text-[#3C507D]">messages</span>
                </h1>

                <div className="flex flex-wrap items-center gap-2.5 mt-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#112250] text-[#F5F0E9] text-xs font-semibold">
                    <Sparkles size={12} className="text-[#E0C58F]" />
                    <span>{unreadCount} Unread</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D] text-xs font-semibold">
                    <Inbox size={12} />
                    <span>{enquiries.length} Total</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Search & Sync Controls */}
            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" size={16} />
                <input
                  type="text"
                  placeholder="Search sender, email, subject..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-9 py-3 bg-[#F5F0E9] border border-[#D9CBC2] rounded-2xl text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/55 focus:outline-none focus:border-[#112250] transition-colors"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => setSearchTerm('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#3C507D] hover:text-[#112250] cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={fetchEnquiries}
                disabled={loading}
                className="px-4 py-3 bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] rounded-2xl transition-colors flex items-center gap-2 text-xs font-semibold cursor-pointer disabled:opacity-60 shrink-0"
                title="Refresh Inbox"
              >
                <RefreshCw size={15} className={loading ? 'animate-spin text-[#E0C58F]' : 'text-[#E0C58F]'} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TWO-PANE INBOX & READER WORKSPACE                         */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[calc(100vh-290px)] lg:min-h-[560px]">

          {/* LEFT PANE: INBOX LIST */}
          <div className="lg:col-span-5 xl:col-span-4 bg-[#F5F0E9] rounded-[2rem] border border-[#D9CBC2] shadow-[0_12px_35px_rgba(17,34,80,0.05)] flex flex-col overflow-hidden max-h-[480px] lg:max-h-none">

            {/* Inbox Tabs Header */}
            <div className="p-4 sm:p-5 border-b border-[#D9CBC2] bg-[#ECE4D9]/55 shrink-0 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 style={SERIF} className="text-2xl font-normal text-[#112250] flex items-center gap-2">
                  <Inbox size={18} className="text-[#3C507D]" />
                  <span>Inbox</span>
                </h2>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={markAllRead}
                      className="text-[11px] font-semibold text-[#3C507D] hover:text-[#112250] underline cursor-pointer"
                    >
                      Mark all read
                    </button>
                  )}
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E0C58F]/50 text-[#112250] text-[11px] font-bold">
                    {filteredEnquiries.length} shown
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2]">
                {[
                  { key: 'all', label: `All (${enquiries.length})` },
                  { key: 'unread', label: `Unread (${unreadCount})` },
                  { key: 'read', label: `Read (${Math.max(0, enquiries.length - unreadCount)})` }
                ].map((tab) => {
                  const active = statusFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setStatusFilter(tab.key)}
                      className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer truncate ${
                        active
                          ? 'bg-[#112250] text-[#F5F0E9]'
                          : 'text-[#3C507D] hover:text-[#112250] hover:bg-[#ECE4D9]/60'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Messages Scroll List */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden p-3 space-y-2 custom-scrollbar">
              {loading ? (
                <div className="py-12 text-center">
                  <LoadingSpinner message="Loading messages..." />
                </div>
              ) : filteredEnquiries.length === 0 ? (
                <div className="py-14 px-6 text-center space-y-2">
                  <MailOpen size={30} className="mx-auto text-[#D9CBC2]" />
                  <p style={SERIF} className="text-xl text-[#112250]">No messages found</p>
                  <p className="text-xs text-[#3C507D]">
                    {searchTerm ? `No enquiries matching "${searchTerm}".` : 'Your inbox is clear.'}
                  </p>
                </div>
              ) : (
                filteredEnquiries.map((enq) => {
                  const isSelected = selected?.id === enq.id;
                  const isUnread = enq.status === 'unread';
                  const initial = (enq.name || 'U').trim().charAt(0).toUpperCase();
                  return (
                    <button
                      type="button"
                      key={enq.id}
                      onClick={() => {
                        setSelectedId(enq.id);
                        setDeleteConfirmId(null);
                        if (isUnread) markAsRead(enq.id);
                      }}
                      className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer border ${
                        isSelected
                          ? 'bg-[#112250] text-[#F5F0E9] border-[#112250] shadow-[0_12px_28px_rgba(17,34,80,0.2)]'
                          : 'bg-[#ECE4D9]/45 hover:bg-[#ECE4D9] text-[#112250] border-transparent hover:border-[#D9CBC2]'
                      }`}
                    >
                      <div className="flex gap-3 items-start">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center font-semibold text-sm shrink-0 ${
                            isSelected
                              ? 'bg-[#E0C58F] text-[#112250]'
                              : isUnread
                                ? 'bg-[#112250] text-[#E0C58F]'
                                : 'bg-[#F5F0E9] border border-[#D9CBC2] text-[#3C507D]'
                          }`}
                        >
                          {initial}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-0.5">
                            <span className={`text-sm truncate ${isUnread ? 'font-bold' : 'font-semibold'}`}>
                              {enq.name || 'Unnamed Sender'}
                            </span>
                            <span
                              className={`text-[10.5px] shrink-0 ${
                                isSelected ? 'text-[#E0C58F]' : 'text-[#3C507D]'
                              }`}
                            >
                              {formatRelativeTime(enq.createdAt)}
                            </span>
                          </div>

                          <p
                            className={`text-xs truncate mb-1 font-medium ${
                              isSelected ? 'text-[#E0C58F]' : 'text-[#3C507D]'
                            }`}
                          >
                            {enq.subject || 'General Enquiry'}
                          </p>

                          <div className="flex items-center justify-between gap-2">
                            <p
                              className={`text-xs truncate ${
                                isSelected ? 'text-[#D9CBC2]' : 'text-[#3C507D]/80'
                              }`}
                            >
                              {enq.message || ''}
                            </p>
                            {isUnread && (
                              <span
                                className="w-2 h-2 rounded-full bg-[#E0C58F] shrink-0"
                                title="Unread"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* RIGHT PANE: MESSAGE READER */}
          <div className="lg:col-span-7 xl:col-span-8 bg-[#F5F0E9] rounded-[2rem] border border-[#D9CBC2] shadow-[0_12px_35px_rgba(17,34,80,0.05)] flex flex-col overflow-hidden">
            {!selected ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-10 min-h-[380px]">
                <div className="w-16 h-16 rounded-2xl bg-[#ECE4D9] border border-[#D9CBC2] flex items-center justify-center text-[#3C507D] mb-4">
                  <Mail size={28} />
                </div>
                <h3 style={SERIF} className="text-3xl font-normal text-[#112250]">Select a message</h3>
                <p className="text-sm text-[#3C507D] mt-1.5 max-w-sm">
                  Choose any enquiry from the inbox panel to read full sender details and reply directly.
                </p>
              </div>
            ) : (
              <>
                {/* Top Accent Bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-[#112250] via-[#3C507D] to-[#E0C58F] shrink-0" />

                {/* Sender Profile Header */}
                <div className="p-6 sm:p-8 border-b border-[#D9CBC2] bg-[#ECE4D9]/35 flex flex-col sm:flex-row justify-between items-start gap-4 shrink-0">
                  <div className="flex gap-4 items-start min-w-0">
                    <div
                      style={SERIF}
                      className="w-14 h-14 rounded-2xl bg-[#112250] text-[#E0C58F] flex items-center justify-center text-3xl shrink-0 shadow-sm"
                    >
                      {(selected.name || 'U').trim().charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h2 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250] leading-tight">
                          {selected.name || 'Unnamed Sender'}
                        </h2>
                        {selected.status === 'unread' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#112250] text-[#E0C58F] text-[10px] font-bold uppercase tracking-wider">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E0C58F]" />
                            Unread
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#ECE4D9] border border-[#D9CBC2] text-[#3C507D] text-[10px] font-semibold uppercase tracking-wider">
                            Read
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <a
                          href={`mailto:${selected.email}`}
                          className="text-xs sm:text-sm font-medium text-[#3C507D] hover:text-[#112250] hover:underline break-all"
                        >
                          {selected.email}
                        </a>
                        {selected.email && (
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(selected.email)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F0E9] hover:bg-[#ECE4D9] border border-[#D9CBC2] text-[10.5px] font-semibold text-[#3C507D] hover:text-[#112250] transition-colors cursor-pointer"
                            title="Copy email address"
                          >
                            {copiedEmail ? <Check size={11} className="text-[#112250]" /> : <Copy size={11} />}
                            <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                          </button>
                        )}
                      </div>

                      {selected.organization && (
                        <div className="inline-flex items-center gap-1.5 mt-2.5 px-3 py-1 rounded-full bg-[#F5F0E9] border border-[#D9CBC2] text-xs font-medium text-[#112250]">
                          <Building2 size={13} className="text-[#3C507D]" />
                          <span>{selected.organization}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-[#3C507D] shrink-0">
                    <span className="inline-flex items-center gap-1.5 bg-[#F5F0E9] px-3.5 py-1.5 rounded-full border border-[#D9CBC2]">
                      <Clock size={13} className="text-[#3C507D]" />
                      {selected.createdAt
                        ? new Date(selected.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
                        : 'Recent'}
                    </span>
                  </div>
                </div>

                {/* Subject & Letter Content */}
                <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-[#ECE4D9]/25 space-y-5 custom-scrollbar">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#3C507D]">Subject:</span>
                    <span className="px-3.5 py-1 rounded-full bg-[#E0C58F]/45 border border-[#E0C58F] text-[#112250] text-xs font-semibold">
                      {selected.subject || 'General Enquiry'}
                    </span>
                  </div>

                  <div className="rounded-3xl bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-8 shadow-2xs">
                    <p className="text-sm sm:text-[15px] text-[#112250] leading-[1.85] whitespace-pre-wrap font-normal">
                      {selected.message}
                    </p>
                  </div>
                </div>

                {/* Reader Action Bar */}
                <div className="p-5 sm:p-6 bg-[#F5F0E9] border-t border-[#D9CBC2] flex flex-wrap items-center justify-between gap-3 shrink-0">
                  <div>
                    {deleteConfirmId === selected.id ? (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleScheduleDelete(selected.id)}
                          className="px-4 py-2.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5"
                        >
                          <Trash2 size={13} />
                          <span>Confirm Delete</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-3.5 py-2.5 rounded-full border border-[#D9CBC2] bg-[#F5F0E9] hover:bg-[#ECE4D9] text-[#3C507D] text-xs font-bold transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setDeleteConfirmId(selected.id)}
                        className="px-4 py-2.5 rounded-full bg-[#ECE4D9]/70 hover:bg-[#112250] border border-[#D9CBC2] hover:border-[#112250] text-[#112250] hover:text-[#F5F0E9] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    {selected.status === 'unread' ? (
                      <button
                        type="button"
                        onClick={() => setEnquiryStatus(selected.id, 'read')}
                        className="px-4 py-2.5 rounded-full bg-[#F5F0E9] hover:bg-[#ECE4D9] border border-[#D9CBC2] text-[#112250] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 size={15} className="text-[#3C507D]" />
                        <span>Mark as read</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setEnquiryStatus(selected.id, 'unread')}
                        className="px-4 py-2.5 rounded-full bg-[#F5F0E9] hover:bg-[#ECE4D9] border border-[#D9CBC2] text-[#3C507D] hover:text-[#112250] text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Mail size={14} />
                        <span>Mark as unread</span>
                      </button>
                    )}

                    <a
                      href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.subject || 'Your Enquiry'}`)}`}
                      className="group inline-flex items-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs font-semibold transition-colors shadow-[0_8px_20px_rgba(17,34,80,0.2)]"
                    >
                      <span>Reply via Email</span>
                      <span className="w-7 h-7 rounded-full bg-[#E0C58F] text-[#112250] flex items-center justify-center">
                        <Send size={13} />
                      </span>
                    </a>
                  </div>
                </div>
              </>
            )}
          </div>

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
                    {p.item?.name || 'Enquiry'} — {p.item?.subject || 'Message'}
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
              className={`pointer-events-auto px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-2.5 border text-xs font-bold ${
                toast.type === 'error'
                  ? 'bg-[#112250] text-[#F5F0E9] border-[#E0C58F]'
                  : 'bg-[#F5F0E9]/95 text-[#112250] border-[#E0C58F]'
              }`}
            >
              {toast.type === 'error' ? <AlertCircle size={18} className="text-[#E0C58F]" /> : <CheckCircle2 size={18} className="text-[#3C507D]" />}
              <span>{toast.message}</span>
            </div>
          )}
        </div>,
        document.body
      )}

      <style dangerouslySetInnerHTML={{
        __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #D9CBC2;
          border-radius: 10px;
        }
      `}} />
    </div>
  );
}
