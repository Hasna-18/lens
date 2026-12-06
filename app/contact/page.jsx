'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Building2,
  Clock,
  ArrowRight,
  BookOpen,
  Users,
  Lightbulb,
  Leaf,
  AlertCircle,
  User,
  ListFilter,
  ChevronDown
} from 'lucide-react';

/* Shared typography matching Home page */
const SERIF = { fontFamily: "'Cormorant Garamond', 'Playfair Display', 'Newsreader', Georgia, serif" };
const SANS = { fontFamily: "'DM Sans', 'Plus Jakarta Sans', system-ui, sans-serif" };

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'General Enquiry',
    organization: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const action = new URLSearchParams(window.location.search).get('action');
    if (action === 'enroll') {
      const timer = setTimeout(() => {
        const el = document.getElementById('contact-form-section');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 180);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setSubmitted(true);
        setTimeout(() => {
          setSubmitted(false);
          setForm({ name: '', email: '', subject: 'General Enquiry', organization: '', message: '' });
        }, 4500);
      } else {
        const errData = await res.json().catch(() => ({}));
        setErrorMessage(errData.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      console.warn('Enquiry submission notice:', error?.message || error);
      setErrorMessage('Failed to send message. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('contact-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToOffice = () => {
    const el = document.getElementById('director-office-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="min-h-screen bg-[#F5F0E9] text-[#112250] pb-20 sm:pb-24 pt-24 xs:pt-28 sm:pt-32 relative overflow-x-clip selection:bg-[#112250]/15 selection:text-[#112250]"
      style={SANS}
    >
      {/* Organic Background Contours & Golden Flowing Waves (Home Theme) */}
      <div className="absolute top-10 right-0 w-[55vw] max-w-[750px] h-[720px] pointer-events-none opacity-35 z-0 overflow-hidden">
        <svg viewBox="0 0 700 700" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M420,80 C560,160 680,280 650,430 C620,580 490,670 350,650 C210,630 110,510 80,370 C50,230 130,110 260,60 C320,35 360,45 420,80 Z" />
        </svg>
      </div>

      <div className="absolute top-[16%] left-0 right-0 w-full h-[520px] pointer-events-none opacity-50 z-0 overflow-hidden">
        <svg viewBox="0 0 1440 400" className="w-full h-full text-[#E0C58F]" fill="none" preserveAspectRatio="none">
          <path
            d="M-50,220 C280,380 480,100 850,250 C1200,380 1350,140 1500,200"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 8"
          />
          <path
            d="M-50,240 C300,390 500,120 860,260 C1220,390 1360,160 1500,220"
            stroke="currentColor"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="absolute top-[65%] -left-32 w-[45vw] max-w-[600px] h-[600px] pointer-events-none opacity-25 z-0 overflow-hidden">
        <svg viewBox="0 0 600 600" className="w-full h-full text-[#D9CBC2]" fill="currentColor">
          <path d="M320,60 C440,80 540,180 530,310 C520,440 430,540 300,550 C170,560 70,470 50,340 C30,210 110,100 210,50 C250,30 285,45 320,60 Z" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 xs:px-6 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">

        {/* ========================================================================= */}
        {/* 1. HERO SECTION (HOME EDITORIAL THEME)                                    */}
        {/* ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          <div className="lg:col-span-6 space-y-4 sm:space-y-6 z-10">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#3C507D]">
              <Link href="/" className="hover:text-[#112250] transition-colors">Home</Link>
              <span className="text-[#D9CBC2]">&gt;</span>
              <span className="text-[#112250] font-semibold">Contact</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#3C507D] uppercase">
                CONNECT &bull; COLLABORATE &bull; ENGAGE
              </span>
              <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
            </div>

            <h1
              style={SERIF}
              className="text-4xl xs:text-5xl sm:text-6xl lg:text-[68px] xl:text-[74px] leading-[1.05] sm:leading-[1.02] font-normal text-[#112250] tracking-tight"
            >
              Get in Touch with<br />
              <span className="italic font-normal text-[#3C507D]">LEnSE.</span>
            </h1>

            <p className="text-[#3C507D]/80 text-sm xs:text-base sm:text-lg leading-relaxed max-w-[490px] font-normal">
              We welcome academic collaborations, research partnerships, institutional inquiries, and invitations for school STEM camps across Kerala and beyond.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={scrollToForm}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] text-xs sm:text-sm font-medium tracking-wide shadow-sm hover:shadow-md transition-all duration-200 group active:scale-[0.98] cursor-pointer"
              >
                <Send size={14} />
                <span>Send a Message</span>
                <ArrowRight size={14} className="text-[#F5F0E9] group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToOffice}
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full bg-[#F5F0E9] hover:bg-[#D9CBC2]/35 text-[#112250] border-2 border-[#E0C58F] text-xs sm:text-sm font-medium tracking-wide shadow-xs transition-all duration-200 active:scale-[0.98] cursor-pointer"
              >
                <Building2 size={15} />
                <span>Director&apos;s Office</span>
              </button>
            </div>
          </div>

          {/* Right Architectural Campus Photo matching Home Hero */}
          <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[600px] aspect-[4/3] sm:aspect-[16/11]">
              <div className="absolute -top-6 -left-6 sm:-top-8 sm:-left-8 w-[106%] h-[106%] bg-[#3C507D]/10 rounded-tl-[80px] rounded-br-[80px] rounded-tr-[40px] rounded-bl-[40px] pointer-events-none -rotate-2" />
              <div className="absolute -inset-2.5 sm:-inset-3 rounded-tl-[74px] rounded-br-[74px] rounded-tr-[32px] rounded-bl-[32px] border-2 border-[#E0C58F]/80 pointer-events-none -rotate-1" />

              <div className="relative w-full h-full rounded-tl-[66px] rounded-br-[66px] rounded-tr-[28px] rounded-bl-[28px] overflow-hidden shadow-[0_20px_45px_rgba(17,34,80,0.08)] border border-[#D9CBC2] bg-[#F5F0E9] group">
                <img
                  src="/campus_building.jpg"
                  alt="LEnSE Campus at University of Kerala"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                  onError={(e) => { e.currentTarget.src = '/home/bg.png'; }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#112250]/10 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>

        </div>

        {/* ========================================================================= */}
        {/* 2. FOUR QUICK CONTACT CAPSULE DOCK (HOME OFFERINGS STYLE)                 */}
        {/* ========================================================================= */}
        <div className="relative z-20 max-w-5xl mx-auto">
          <div className="p-2 sm:p-2.5 rounded-3xl bg-[#F5F0E9]/95 backdrop-blur-md border border-[#D9CBC2] shadow-[0_6px_30px_rgba(17,34,80,0.06)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#D9CBC2]/50">

              {/* 1. Email Us */}
              <div className="flex flex-col items-center text-center py-4 px-3 hover:bg-[#D9CBC2]/30 rounded-2xl transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-2.5 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#F5F0E9] transition-all duration-200">
                  <Mail size={18} strokeWidth={1.8} />
                </div>
                <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
                  Email Us
                </span>
                <a href="mailto:lenseedu24@gmail.com" className="text-xs text-[#3C507D] hover:text-[#112250] font-normal leading-tight">
                  lenseedu24@gmail.com
                </a>
                <span className="text-[10.5px] text-[#3C507D]/80 font-normal mt-1">Official enquiries</span>
              </div>

              {/* 2. Visit Campus */}
              <div className="flex flex-col items-center text-center py-4 px-3 hover:bg-[#D9CBC2]/30 rounded-2xl transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-2.5 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#F5F0E9] transition-all duration-200">
                  <MapPin size={18} strokeWidth={1.8} />
                </div>
                <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
                  Visit Campus
                </span>
                <p className="text-xs text-[#3C507D] font-normal leading-tight">
                  Kariavattom Campus, TVM
                </p>
                <a
                  href="https://maps.google.com/?q=University+of+Kerala+Kariavattom+Campus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3C507D] hover:text-[#112250] mt-1 group/link"
                >
                  <span>View on Maps</span>
                  <ArrowRight size={11} className="group-hover/link:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* 3. Centre Office */}
              <div className="flex flex-col items-center text-center py-4 px-3 hover:bg-[#D9CBC2]/30 rounded-2xl transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-2.5 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#F5F0E9] transition-all duration-200">
                  <Building2 size={18} strokeWidth={1.8} />
                </div>
                <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
                  Centre Office
                </span>
                <p className="text-xs text-[#3C507D] font-normal leading-tight">
                  Dept. of Education, TVM
                </p>
                <a
                  href="#director-office-card"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3C507D] hover:text-[#112250] mt-1 group/link"
                >
                  <span>Get Directions</span>
                  <ArrowRight size={11} className="group-hover/link:translate-x-0.5 transition-transform" />
                </a>
              </div>

              {/* 4. Office Hours */}
              <div className="flex flex-col items-center text-center py-4 px-3 hover:bg-[#D9CBC2]/30 rounded-2xl transition-all duration-200 group">
                <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] mb-2.5 group-hover:bg-[#112250] group-hover:border-[#112250] group-hover:text-[#F5F0E9] transition-all duration-200">
                  <Clock size={18} strokeWidth={1.8} />
                </div>
                <span style={SANS} className="text-xs sm:text-[13px] font-semibold text-[#112250] tracking-wide mb-0.5">
                  Office Hours
                </span>
                <p className="text-xs text-[#3C507D] font-normal leading-tight">
                  09:30 AM – 05:00 PM
                </p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#E0C58F]/30 text-[#112250] border border-[#E0C58F] font-semibold text-[10px]">
                  Mon – Fri
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. MAIN INTERACTIVE FORM & DIRECTOR OFFICE GRID                           */}
        {/* ========================================================================= */}
        <div id="contact-form-section" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start relative z-10">

          {/* Left Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-10 shadow-[0_12px_35px_rgba(17,34,80,0.06)] relative overflow-hidden space-y-6">

            <div className="space-y-2 relative z-10">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.24em] text-[#3C507D] uppercase">
                  DIRECT ENQUIRY
                </span>
                <span className="w-8 sm:w-12 h-[1.5px] bg-[#E0C58F]" />
              </div>
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-[38px] leading-[1.15] font-normal text-[#112250] tracking-tight">
                Send us a <span className="italic font-normal text-[#3C507D]">Message.</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#3C507D] font-normal leading-relaxed max-w-lg">
                Submit your query, institutional collaboration proposal, or camp request. We typically respond within 1–2 working days.
              </p>
            </div>

            {submitted ? (
              <div className="p-10 rounded-3xl bg-[#F5F0E9] border border-[#E0C58F] text-center space-y-4 mt-4 animate-in fade-in zoom-in-95 duration-500">
                <div className="w-16 h-16 bg-[#112250] rounded-full flex items-center justify-center text-[#E0C58F] mx-auto shadow-md">
                  <CheckCircle2 size={32} />
                </div>
                <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal text-[#112250]">Message Received!</h3>
                <p className="text-xs sm:text-sm text-[#3C507D] max-w-sm mx-auto font-normal">
                  Your enquiry has been securely sent to the Director&apos;s Office. We will contact you shortly at <span className="font-semibold text-[#112250]">{form.email}</span>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
                {errorMessage && (
                  <div className="p-4 rounded-2xl bg-[#D9CBC2]/45 border border-[#3C507D] text-[#112250] text-xs font-semibold flex items-center gap-2.5">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
                      Your Name <span className="text-[#112250]">*</span>
                    </label>
                    <div className="relative group/input">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Dr. Ramesh Kumar"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
                      Email Address <span className="text-[#112250]">*</span>
                    </label>
                    <div className="relative group/input">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="e.g. ramesh@university.edu"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
                      Organization / School
                    </label>
                    <div className="relative group/input">
                      <Building2 size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D]" />
                      <input
                        type="text"
                        value={form.organization}
                        onChange={(e) => setForm({ ...form, organization: e.target.value })}
                        placeholder="e.g. Govt. HSS"
                        className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
                      Inquiry Category
                    </label>
                    <div className="relative">
                      <ListFilter size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3C507D] pointer-events-none" />
                      <select
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 transition-all cursor-pointer appearance-none"
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Research Collaboration">Research &amp; Academic Collaboration</option>
                        <option value="School STEM Camp Request">School STEM Camp / Workshop Request</option>
                        <option value="Teacher Development">Teacher Capacity Building Program</option>
                        <option value="Scholar Connect">Scholar Connect Series Participation</option>
                      </select>
                      <ChevronDown size={15} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#3C507D] pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-[#112250] uppercase tracking-wider block">
                    Message Details <span className="text-[#112250]">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    maxLength={500}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your proposal or requirements..."
                    className="w-full p-4 rounded-2xl bg-[#F5F0E9]/55 border border-[#D9CBC2] text-xs sm:text-sm font-medium text-[#112250] placeholder:text-[#3C507D]/60 focus:outline-none focus:bg-[#F5F0E9] focus:border-[#112250] focus:ring-2 focus:ring-[#112250]/15 resize-y transition-all min-h-[140px]"
                  />
                  <div className="text-right">
                    <span className="text-[11px] text-[#3C507D]/80 font-mono">{form.message.length}/500</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3.5 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] font-semibold text-xs tracking-wide inline-flex items-center justify-center gap-2.5 shadow-sm hover:shadow-md transition-all duration-200 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send size={14} />
                    <span>{isSubmitting ? 'Sending...' : 'Submit Message'}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Director Office Card & Academic Partners (5 cols) */}
          <div className="lg:col-span-5 space-y-6">

            {/* DIRECTOR OFFICE CARD */}
            <div
              id="director-office-card"
              className="scroll-mt-28 rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] hover:border-[#E0C58F] p-6 sm:p-8 space-y-6 shadow-[0_12px_35px_rgba(17,34,80,0.06)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-5">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#E0C58F] shadow-sm bg-[#F5F0E9]">
                    <img
                      src="/divya1.png"
                      alt="Dr. Divya C. Senan"
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>

                <div className="space-y-1 flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-[#3C507D] uppercase">
                      DIRECTOR&apos;S OFFICE
                    </span>
                    <span className="w-6 h-[1.5px] bg-[#E0C58F]" />
                  </div>
                  <h3 style={SERIF} className="text-2xl sm:text-3xl font-normal leading-snug text-[#112250] tracking-tight">
                    Dr. Divya C. Senan
                  </h3>
                  <p className="text-xs sm:text-sm text-[#3C507D] font-medium leading-relaxed">
                    Director, CLESE
                  </p>
                  <p className="text-xs text-[#3C507D] font-normal leading-tight">
                    Associate Professor, University of Kerala
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { icon: Building2, label: 'Centre', value: 'Centre for Learning Engineering & Sustainability Education' },
                  { icon: MapPin, label: 'Location', value: 'Dept. of Education, Kariavattom Campus, TVM – 695581' },
                  { icon: Mail, label: 'Email', value: 'lenseedu24@gmail.com', isLink: true }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#F5F0E9]/80 border border-[#D9CBC2]/70 hover:border-[#E0C58F] transition-all duration-200">
                    <div className="w-10 h-10 rounded-xl bg-[#F5F0E9] border border-[#D9CBC2] flex items-center justify-center text-[#112250] shrink-0">
                      <item.icon size={17} strokeWidth={1.8} />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <span className="block text-[10px] font-semibold text-[#3C507D] uppercase tracking-wider">{item.label}</span>
                      {item.isLink ? (
                        <a href={`mailto:${item.value}`} className="text-[#112250] font-medium text-xs block hover:text-[#3C507D] transition-colors truncate">{item.value}</a>
                      ) : (
                        <span className="text-[#3C507D] text-xs font-normal leading-snug block">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-1">
                <a
                  href="mailto:lenseedu24@gmail.com"
                  className="w-full py-3.5 px-6 rounded-full bg-[#112250] hover:bg-[#3C507D] text-[#F5F0E9] font-medium text-xs sm:text-[13px] tracking-wide text-center flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all duration-200 active:scale-[0.98] cursor-pointer"
                >
                  <Mail size={15} />
                  <span>Email Director</span>
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* ACADEMIC PARTNERS CARD */}

            <div className="rounded-[2rem] bg-[#F5F0E9] border border-[#D9CBC2] p-6 sm:p-7 shadow-[0_10px_35px_rgba(17,34,80,0.06)] space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#D9CBC2]/60">
                <h3 style={SERIF} className="text-xl sm:text-2xl font-normal text-[#112250] tracking-tight flex items-center gap-2.5">
                  <Users size={19} className="text-[#3C507D]" />
                  <span>Academic Partners</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { name: 'SIET Kerala', sub: 'Govt. of Kerala', img: '/siet_kerala.png' },
                  { name: 'Clarkson University', sub: 'STEM Curriculum, USA', img: '/cu.png' },
                  { name: 'ICSSR New Delhi', sub: 'Social Science Research', img: '/ICSSR.png' },
                  { name: 'Child Dev Centre', sub: 'Kerala Association', img: '/cdc.png' }
                ].map((partner, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#F5F0E9]/80 border border-[#D9CBC2]/70 hover:border-[#E0C58F] transition-all duration-200 cursor-default">
                    <div className="w-11 h-11 rounded-full bg-[#F5F0E9] border border-[#E0C58F] flex items-center justify-center shrink-0 overflow-hidden p-1.5">
                      <img
                        src={partner.img}
                        alt={partner.name}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-medium text-[#112250] leading-tight truncate">{partner.name}</span>
                      <span className="block text-[10.5px] font-normal text-[#3C507D] truncate">{partner.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* 4. BOTTOM VALUE BANNER (HOME NAVY BANNER THEME)                           */}
        {/* ========================================================================= */}
        <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#112250] text-[#F5F0E9] p-8 sm:p-12 shadow-[0_20px_50px_rgba(17,34,80,0.25)] relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#E0C58F]/25 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-[#3C507D]/40 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">

            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#E0C58F] uppercase">
                  OUR CORE COMMITMENT
                </span>
                <span className="w-8 h-[1.5px] bg-[#E0C58F]/70" />
              </div>
              <h2 style={SERIF} className="text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5F0E9] leading-[1.15] tracking-tight">
                &ldquo;Knowledge shared today<br />
                builds a more equitable and<br />
                <span className="italic font-normal text-[#E0C58F]">sustainable tomorrow.&rdquo;</span>
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full">
              {[
                { icon: BookOpen, title: 'Open Access', sub: 'For all learners' },
                { icon: Users, title: 'Stronger Communities', sub: 'Social empowerment' },
                { icon: Lightbulb, title: 'Innovative Education', sub: 'Hands-on pedagogy' },
                { icon: Leaf, title: 'Sustainable Impact', sub: 'Long-term change' }
              ].map((pill, idx) => (
                <div key={idx} className="flex flex-col items-center text-center p-5 rounded-2xl bg-[#F5F0E9]/10 hover:bg-[#F5F0E9]/15 backdrop-blur-md border border-[#F5F0E9]/15 hover:border-[#E0C58F] hover:-translate-y-0.5 transition-all duration-200 group">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F0E9]/10 border border-[#F5F0E9]/20 group-hover:bg-[#E0C58F] group-hover:border-[#E0C58F] group-hover:text-[#112250] text-[#F5F0E9] flex items-center justify-center mb-3 transition-all duration-200">
                    <pill.icon size={20} strokeWidth={1.8} />
                  </div>
                  <span className="text-xs sm:text-[13px] text-[#F5F0E9] font-medium leading-tight block mb-0.5">
                    {pill.title}
                  </span>
                  <span className="text-[11px] text-[#D9CBC2] font-normal leading-tight block">
                    {pill.sub}
                  </span>
                </div>
              ))}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
