'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  AlertCircle, 
  Loader2, 
  KeyRound,
  CheckCircle2
} from 'lucide-react';

const SERIF = { fontFamily: "'Newsreader', 'Playfair Display', Georgia, serif" };

export default function AdminLoginPage() {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Auto check if already logged in quietly
  useEffect(() => {
    let alive = true;
    async function checkAuth() {
      try {
        const res = await fetch('/api/admin/check', { cache: 'no-store' });
        if (!alive) return;
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            router.replace('/admin');
          }
        }
      } catch (err) {
        // Not logged in
      }
    }
    checkAuth();
    return () => { alive = false; };
  }, [router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!identifier.trim() || !password.trim()) {
      setErrorMsg('Please enter both your username/email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password: password.trim(),
          rememberMe
        })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid credentials');
      }

      setSuccessMsg('Authentication verified. Entering Command Centre...');

      if (typeof window !== 'undefined' && data.user) {
        localStorage.setItem('lense_admin_user', JSON.stringify(data.user));
      }

      setTimeout(() => {
        router.replace('/admin');
        router.refresh();
      }, 350);
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please verify your credentials.');
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#F5F0E9] overflow-hidden flex flex-col justify-between selection:bg-[#E0C58F]/40 selection:text-[#112250] font-sans">

      {/* ========================================================================= */}
      {/* 1. BACKGROUND CAMPUS PHOTO & FLUID ORGANIC WAVES (Matching Design Mockup) */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        
        {/* Kerala University Campus Photo */}
        <div 
          className="absolute right-0 top-0 h-full w-full lg:w-[62%] bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url('/campus-bg.jpg'), url('/image.png'), url('/assets/image.png')` }}
        />

        {/* Mobile & Tablet Soft Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F5F0E9] via-[#F5F0E9]/95 to-[#F5F0E9]/45 lg:hidden" />

        {/* Desktop Organic Layered Liquid Wave Mask */}
        <div className="hidden lg:block absolute inset-0 w-full h-full">
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="w-full h-full"
            fill="none"
          >
            {/* Outer Shell Stone Swirl Accent */}
            <path
              d="M -50 0 L 830 0 C 760 170 890 330 790 490 C 690 650 850 790 730 900 L -50 900 Z"
              fill="rgba(217, 203, 194, 0.72)"
            />
            {/* Middle Soft Swan Wing Curve */}
            <path
              d="M -50 0 L 760 0 C 700 190 820 350 720 510 C 630 670 770 810 670 900 L -50 900 Z"
              fill="rgba(245, 240, 233, 0.90)"
            />
            {/* Front Pure Swan Wing Organic Body */}
            <path
              d="M -50 0 L 690 0 C 630 200 750 370 650 530 C 570 690 690 820 600 900 L -50 900 Z"
              fill="#F5F0E9"
            />
          </svg>
        </div>

        {/* Ambient Top & Bottom Glows */}
        <div className="hidden lg:block absolute -top-24 left-1/4 w-[450px] h-[450px] bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
        <div className="hidden lg:block absolute -bottom-24 left-10 w-[400px] h-[400px] bg-[#D9CBC2]/45 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* ========================================================================= */}
      {/* 2. FOREGROUND SPLIT-SCREEN CONTENT CONTAINER */}
      {/* ========================================================================= */}
      <main className="relative z-10 w-full min-h-screen flex items-center px-6 sm:px-12 lg:px-20 py-8 lg:py-12">
        <div className="w-full max-w-[440px] sm:max-w-[460px]">

          {/* ==================== Brand Header ==================== */}
          <div className="mb-6">
            <Link href="/" className="inline-block group">
              <div className="flex items-baseline select-none">
                <span style={SERIF} className="text-[38px] sm:text-[44px] font-bold text-[#112250] tracking-tight leading-none group-hover:text-[#3C507D] transition-colors">
                  LEn
                </span>
                <span style={SERIF} className="text-[38px] sm:text-[44px] font-bold italic text-[#3C507D] tracking-tight ml-0.5 leading-none">
                  SE
                </span>
              </div>
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.22em] text-[#112250]/80 mt-1.5 leading-tight">
                Centre for Learning Engineering
              </p>
              <p className="text-[9.5px] font-extrabold uppercase tracking-[0.22em] text-[#112250]/80 leading-tight">
                &amp; Sustainability Education
              </p>
            </Link>
          </div>

          {/* ==================== Access Badge ==================== */}
          <div className="flex items-center gap-3 mb-3.5">
            <div className="w-10 h-10 rounded-2xl bg-[#D9CBC2]/35 border border-[#D9CBC2] flex items-center justify-center text-[#112250] shadow-[0_4px_14px_rgba(17,34,80,0.12)] shrink-0">
              <Lock size={18} strokeWidth={2.2} />
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-[1.5px] bg-[#E0C58F]" />
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#3C507D]">
                Administrative Access
              </span>
            </div>
          </div>

          {/* ==================== Title & Subtitle ==================== */}
          <div className="mb-5">
            <h1 style={SERIF} className="text-3xl sm:text-[34px] font-normal text-[#112250] leading-tight tracking-tight">
              Sign In to <em style={SERIF} className="italic text-[#3C507D] font-normal">LEnSE</em>
            </h1>
            <p className="text-xs sm:text-[13px] text-[#3C507D] mt-1 font-normal leading-relaxed">
              Centre for Learning Engineering &amp; Sustainability Education
            </p>
          </div>

          {/* ==================== Error / Success Notifications ==================== */}
          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-[#112250] border border-[#E0C58F] text-[#F5F0E9] text-xs font-semibold flex items-center gap-2.5 animate-in fade-in duration-200">
              <AlertCircle size={16} className="text-[#E0C58F] shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-4 p-3 rounded-xl bg-[#E0C58F]/35 border border-[#E0C58F] text-[#112250] text-xs font-semibold flex items-center gap-2.5 animate-in fade-in duration-200">
              <CheckCircle2 size={16} className="text-[#112250] shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* ==================== Login Form ==================== */}
          <form onSubmit={handleLogin} className="space-y-4">

            {/* Username or Email */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#112250] mb-1.5">
                Username or Registered Email
              </label>
              <div className="relative rounded-xl border border-[#D9CBC2] focus-within:border-[#3C507D] focus-within:ring-4 focus-within:ring-[#3C507D]/15 transition-all bg-[#F5F0E9] shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3C507D]">
                  <User size={17} />
                </div>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="admin or name@keralauniversity.ac.in"
                  autoComplete="username"
                  className="w-full pl-10 pr-4 py-3 bg-transparent rounded-xl text-xs sm:text-sm font-semibold text-[#112250] placeholder-[#3C507D]/55 outline-none"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#112250] mb-1.5">
                Password
              </label>
              <div className="relative rounded-xl border border-[#D9CBC2] focus-within:border-[#3C507D] focus-within:ring-4 focus-within:ring-[#3C507D]/15 transition-all bg-[#F5F0E9] shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#3C507D]">
                  <KeyRound size={17} />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full pl-10 pr-11 py-3 bg-transparent rounded-xl text-xs sm:text-sm font-semibold text-[#112250] placeholder-[#3C507D]/55 outline-none font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#3C507D]/70 hover:text-[#112250] transition-colors cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Session */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#D9CBC2] text-[#112250] focus:ring-0 focus:ring-offset-0 cursor-pointer accent-[#112250]"
                />
                <span className="text-xs text-[#3C507D] font-medium">Remember me on this device</span>
              </label>

              <span className="text-xs text-[#3C507D]/80 font-medium">Session: 30 Days</span>
            </div>

            {/* Submit Button */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#112250] to-[#3C507D] hover:from-[#3C507D] hover:to-[#112250] text-[#F5F0E9] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(17,34,80,0.28)] transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={18} />
                    <span>Verifying Credentials...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Admin Console</span>
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Bottom Security Note */}
          <div className="mt-5 text-center">
            <p className="text-[11px] text-[#3C507D] font-medium flex items-center justify-center gap-1.5">
              <ShieldCheck size={13} className="text-[#112250]" />
              <span>Protected environment with BetterAuth encryption</span>
            </p>
          </div>

        </div>
      </main>

    </div>
  );
}
