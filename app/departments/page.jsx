'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Target,
  Users,
  MonitorPlay,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Globe,
  X,
  Sparkles,
  CheckCircle2,
  Layers,
  Leaf
} from 'lucide-react';

export default function DepartmentsPage() {
  const [activeModal, setActiveModal] = useState(null);

  const departments = [
    {
      id: "edu",
      name: "Department of Education",
      code: "EDU-UOK",
      stats: "Established Department",
      statsSub: "18+ Years Leadership",
      head: "Dr. Divya C. Senan",
      headRole: "(Associate Professor & Honorary Director)",
      desc: "Central department under University of Kerala conducting M.Ed, Ph.D coursework, and research in educational technology, curriculum modeling, and learning sciences.",
      badgeClass: "bg-[#E0C58F]/30 text-[#112250] border-[#E0C58F] dark:bg-[#112250]/70 dark:text-[#E0C58F] dark:border-[#E0C58F]/40",
      statsClass: "text-[#112250] dark:text-[#E0C58F]",
      btnClass: "border-[#3C507D]/30 text-[#112250] hover:bg-[#E0C58F]/25 dark:border-[#E0C58F]/40 dark:text-[#E0C58F] dark:hover:bg-[#112250]/70",
      headColor: "text-[#3C507D] dark:text-[#E0C58F]",
      iconImg: "/departments/e1.png",
      cornerImg: "/departments/e5.png",
      glowColor: "bg-[#E0C58F]/35",
      highlights: [
        "M.Ed & Ph.D in Educational Technology & Pedagogy",
        "Curriculum Design & Quantitative Learning Analytics",
        "National Assessment & Accreditation Leadership",
        "Over 120+ Published Doctoral Dissertations"
      ],
      facilities: ["EdTech Sandbox Lab", "Instructional Design Studio", "Pedagogical Archive"],
      collaborations: "UGC, ICSSR, SIET Kerala, Kerala State Higher Education Council"
    },
    {
      id: "ai",
      name: "Learning Engineering & AI Pedagogy Division",
      code: "CLESE-AI",
      stats: "Collaborations with",
      statsSub: "IIT Mumbai & EdTech Society",
      head: "CLESE Research Core",
      headRole: "",
      desc: "Focuses on prompt engineering for educators, mathematical modeling in education, computing capabilities for career guidance, and AI-driven adaptive learning.",
      badgeClass: "bg-[#3C507D]/15 text-[#112250] border-[#3C507D]/35 dark:bg-[#3C507D]/50 dark:text-[#F5F0E9] dark:border-[#D9CBC2]/30",
      statsClass: "text-[#3C507D] dark:text-[#E0C58F]",
      btnClass: "border-[#3C507D]/35 text-[#3C507D] hover:bg-[#3C507D]/10 dark:border-[#D9CBC2]/30 dark:text-[#F5F0E9] dark:hover:bg-[#112250]/70",
      headColor: "text-[#3C507D] dark:text-[#E0C58F]",
      iconImg: "/departments/e2.png",
      cornerImg: "/departments/e6.png",
      glowColor: "bg-[#3C507D]/25",
      highlights: [
        "GenAI & Prompt Engineering frameworks for teachers",
        "Adaptive testing algorithms & cognitive state modeling",
        "AI Ethics in K-12 and Higher Education pipelines",
        "Natural Language Processing for multilingual Kerala classrooms"
      ],
      facilities: ["AI Neural Pedagogics Cluster", "Adaptive Analytics Sandbox", "Virtual Tutor Studio"],
      collaborations: "IIT Bombay, EdTech Society of India, IEEE Education Chapter"
    },
    {
      id: "stem",
      name: "STEM Education & Experiential Labs Division",
      code: "CLESE-STEM",
      stats: "State Level SIET &",
      statsSub: "ICSSR Funded Programmes",
      head: "STEM Learning Lab Director",
      headRole: "",
      desc: "Operates dedicated STEM learning labs, robotics workbench kits, and mobile STEM experiential vans for 44+ rural schools and 41 educational districts across Kerala.",
      badgeClass: "bg-[#D9CBC2]/50 text-[#112250] border-[#D9CBC2] dark:bg-[#D9CBC2]/15 dark:text-[#D9CBC2] dark:border-[#D9CBC2]/35",
      statsClass: "text-[#112250] dark:text-[#E0C58F]",
      btnClass: "border-[#D9CBC2] text-[#112250] hover:bg-[#D9CBC2]/35 dark:border-[#D9CBC2]/35 dark:text-[#D9CBC2] dark:hover:bg-[#112250]/70",
      headColor: "text-[#3C507D] dark:text-[#E0C58F]",
      iconImg: "/departments/e3.png",
      cornerImg: "/departments/e7.png",
      glowColor: "bg-[#D9CBC2]/45",
      highlights: [
        "Mobile Experiential STEM Labs covering 41 Educational Sub-Districts",
        "Low-Cost Robotics & Sensor Kits for Rural Schools",
        "State Institute of Educational Technology (SIET) Training Modules",
        "Design Thinking Workshops for high school educators"
      ],
      facilities: ["Maker & FabLab Prototyping Space", "Sensory Science Station", "Mobile STEM Van Fleet"],
      collaborations: "State SIET, Samagra Shiksha Kerala, Vigyan Prasar"
    },
    {
      id: "sust",
      name: "Energy & Sustainability Education Division",
      code: "CLESE-SUST",
      stats: "International",
      statsSub: "MoU Partnership",
      head: "Clarkson US Bilateral Taskforce",
      headRole: "",
      desc: "Curriculum integration of zero-carbon literacy, solar energy simulation, and global interdependence in collaboration with Clarkson University, USA.",
      badgeClass: "bg-[#112250]/10 text-[#112250] border-[#112250]/25 dark:bg-[#112250]/70 dark:text-[#E0C58F] dark:border-[#E0C58F]/40",
      statsClass: "text-[#112250] dark:text-[#E0C58F]",
      btnClass: "border-[#112250]/25 text-[#112250] hover:bg-[#112250]/10 dark:border-[#E0C58F]/40 dark:text-[#E0C58F] dark:hover:bg-[#112250]/70",
      headColor: "text-[#3C507D] dark:text-[#E0C58F]",
      iconImg: "/departments/e4.png",
      cornerImg: "/departments/e8.png",
      glowColor: "bg-[#E0C58F]/35",
      highlights: [
        "US-India Bilateral Climate Education Initiative",
        "Solar & Wind Micro-Grid educational simulators for schools",
        "Zero-Waste campus pedagogical framework",
        "Cross-continental student symposiums on ecological equity"
      ],
      facilities: ["Renewable Energy Simulation Suite", "Bioclimatic Classroom Lab", "Campus Eco-Station"],
      collaborations: "Clarkson University (USA), UNEP Youth Forum, Kerala Energy Management Centre"
    }
  ];

  const objectives = [
    { id: 1, icon: Users, desc: "Create educational environments to address career guidance and employability for all, irrespective of barriers." },
    { id: 2, icon: MonitorPlay, desc: "Build innovative digital tools that catalyse improvements in students learning." },
    { id: 3, icon: TrendingUp, desc: "Integrate AI, psychological principles, and computational methods to enhance aptitude development and employability skills." },
    { id: 4, icon: Globe, desc: "Create and support opportunities for learning about sustainability through coursework, research & engagement." },
    { id: 5, icon: Target, desc: "Improve opportunities to connect sustainability, equity, and global action with academic and co-curricular life." }
  ];

  return (
    <div className="relative min-h-screen bg-[#F5F0E9] dark:bg-[#112250] text-[#112250] dark:text-[#F5F0E9] overflow-hidden font-sans pb-28 pt-28 sm:pt-36 transition-colors duration-300 selection:bg-[#E0C58F]/30">

      {/* Liquid Glass Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-15%] left-[-10%] w-[60%] h-[60%] bg-[#E0C58F]/25 dark:bg-[#3C507D]/25 rounded-full blur-[120px]" />
        <div className="absolute top-[10%] right-[-10%] w-[50%] h-[50%] bg-[#D9CBC2]/35 dark:bg-[#3C507D]/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] bg-[#3C507D]/10 dark:bg-[#E0C58F]/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* 1. Hero Section */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">

            {/* Left Content Column */}
            <div className="lg:col-span-5 space-y-7 lg:pr-8 relative z-10">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5F0E9]/90 dark:bg-[#3C507D]/45 border border-[#E0C58F] dark:border-[#E0C58F]/35 shadow-sm mb-6 backdrop-blur-sm">
                  <BookOpen size={14} className="text-[#3C507D] dark:text-[#E0C58F]" />
                  <span className="text-[11px] font-black tracking-widest text-[#112250] dark:text-[#E0C58F] uppercase">
                    OUR ACADEMIC STRENGTH
                  </span>
                </div>

                <h1 className="font-serif text-5xl sm:text-6xl lg:text-[72px] font-normal text-[#112250] dark:text-[#F5F0E9] tracking-tight leading-[1.05]">
                  Academic <br />
                  <span className="italic text-[#3C507D] dark:text-[#E0C58F]">
                    Departments
                  </span>
                </h1>
              </div>

              <p className="text-[#3C507D] dark:text-[#D9CBC2] text-[15px] sm:text-[16px] leading-relaxed max-w-[420px] font-normal">
                Academic departments and specialized research divisions under the Centre for Learning Engineering and Sustainability Education (CLESE).
              </p>

              <div className="pt-2">
                <div className="inline-flex items-center justify-between gap-6 p-2.5 pr-3 rounded-full bg-[#F5F0E9]/85 dark:bg-[#3C507D]/40 backdrop-blur-xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 shadow-[0_8px_30px_rgba(17,34,80,0.06)] dark:shadow-[0_8px_30px_rgba(17,34,80,0.3)] group cursor-pointer hover:shadow-[0_8px_30px_rgba(17,34,80,0.1)] transition-all">
                  <div className="flex items-center gap-3 pl-2">
                    <div className="text-[#3C507D] dark:text-[#E0C58F]">
                      <BookOpen size={24} strokeWidth={1.5} />
                    </div>
                    <span className="text-[13px] font-bold text-[#112250] dark:text-[#F5F0E9] leading-snug pr-4">
                      Knowledge that drives <br />learning and impact.
                    </span>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#F5F0E9] dark:bg-[#112250]/70 flex items-center justify-center shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/30 text-[#112250] dark:text-[#E0C58F] group-hover:translate-x-1 transition-transform">
                    <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Column */}
            <div className="lg:col-span-7 relative h-[400px] sm:h-[500px] lg:h-[650px] flex items-center justify-end">
              <div className="absolute inset-0 right-[-5%] flex items-center justify-end pointer-events-none">
                <Image
                  src="/departments/hero.png"
                  alt="CLESE Eco-Campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-contain object-right"
                  priority
                />
              </div>
            </div>

          </div>
        </section>

        {/* 2. Section 2 Banner */}
        <section className="mb-14">
          <div className="flex flex-col items-center justify-center text-center space-y-4">
            <div className="inline-flex items-center px-6 py-2 rounded-full bg-[#E0C58F]/30 dark:bg-[#3C507D]/45 border border-[#E0C58F] dark:border-[#E0C58F]/35 backdrop-blur-sm shadow-sm">
              <span className="text-[11px] font-black tracking-[0.2em] text-[#112250] dark:text-[#E0C58F] uppercase">
                SECTION 2 • INSTITUTIONAL DIVISIONS
              </span>
            </div>
            <p className="text-[14px] text-[#3C507D] dark:text-[#D9CBC2] font-medium max-w-2xl px-4 leading-relaxed">
              Our departments and research divisions work collaboratively to advance innovation, educator practice, and sustainability for a better future.
            </p>
          </div>
        </section>

        {/* 3. Grid of Cards */}
        <section className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {departments.map((dept) => (
              <div
                key={dept.id}
                className="group relative rounded-[36px] p-8 sm:p-10 bg-[#F5F0E9]/85 dark:bg-[#3C507D]/35 backdrop-blur-2xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 shadow-[0_12px_40px_rgba(17,34,80,0.06)] dark:shadow-[0_12px_40px_rgba(17,34,80,0.35)] overflow-hidden hover:-translate-y-1 transition-transform duration-300 flex flex-col"
              >
                {/* Specular highlight */}
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#F5F0E9] dark:via-[#E0C58F]/25 to-transparent opacity-90" />

                {/* Faint watermark image */}
                <div className="absolute -bottom-2 -right-2 w-48 h-48 sm:w-64 sm:h-64 opacity-80 dark:opacity-40 pointer-events-none transition-transform duration-700 group-hover:scale-110 z-0 flex items-end justify-end">
                  <img src={dept.cornerImg} alt="" className="w-full h-full object-contain object-bottom object-right" />
                </div>

                {/* Top: Code and Stats */}
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <span className={`px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border shadow-sm ${dept.badgeClass}`}>
                    {dept.code}
                  </span>
                  <div className="text-right">
                    <p className="text-[11px] font-semibold text-[#3C507D]/80 dark:text-[#D9CBC2] mb-0.5">{dept.stats}</p>
                    <p className={`text-[12px] font-bold ${dept.statsClass}`}>{dept.statsSub}</p>
                  </div>
                </div>

                {/* Middle: Icon & Title */}
                <div className="flex items-center gap-6 mb-6 relative z-10">
                  <div className="relative shrink-0">
                    <div className={`absolute inset-0 ${dept.glowColor} blur-2xl rounded-full scale-125`} />
                    <div className="w-24 h-24 rounded-full bg-[#F5F0E9]/95 dark:bg-[#112250]/80 backdrop-blur-xl border border-[#D9CBC2] dark:border-[#E0C58F]/30 shadow-sm flex items-center justify-center relative p-3 group-hover:scale-105 transition-transform">
                      <img src={dept.iconImg} alt={dept.name} className="w-full h-full object-contain" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-serif text-2xl lg:text-[26px] font-bold text-[#112250] dark:text-[#F5F0E9] leading-[1.1]">
                      {dept.name}
                    </h2>
                    <p className={`text-[11.5px] font-bold ${dept.headColor}`}>
                      Head/Lead: {dept.head} <br className="hidden sm:block mt-1" /> <span className="font-medium text-[#3C507D]/80 dark:text-[#D9CBC2]">{dept.headRole}</span>
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-[13.5px] text-[#3C507D] dark:text-[#D9CBC2] leading-relaxed max-w-[85%] relative z-10 mb-8 flex-1 font-normal">
                  {dept.desc}
                </p>

                {/* Bottom Action */}
                <div className="relative z-10 mt-auto">
                  <button
                    onClick={() => setActiveModal(dept)}
                    className={`inline-flex items-center gap-2 px-4.5 py-2 rounded-full border bg-[#F5F0E9]/90 dark:bg-[#112250]/65 backdrop-blur-sm text-[12px] font-black shadow-sm transition-colors cursor-pointer ${dept.btnClass}`}
                  >
                    <span className="px-1">View Details</span> <ArrowRight size={14} strokeWidth={2.5} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Objectives */}
        <section className="mb-12 relative z-10">
          <div className="rounded-[36px] p-8 sm:p-12 bg-[#F5F0E9]/85 dark:bg-[#3C507D]/35 backdrop-blur-3xl border border-[#D9CBC2] dark:border-[#D9CBC2]/20 shadow-[0_12px_40px_rgba(17,34,80,0.06)] dark:shadow-[0_12px_40px_rgba(17,34,80,0.35)] relative overflow-hidden">

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
              <div className="flex items-center gap-3">
                <div className="text-[#112250] dark:text-[#E0C58F]">
                  <Target size={28} strokeWidth={2} />
                </div>
                <h3 className="font-serif font-bold text-[28px] text-[#112250] dark:text-[#F5F0E9]">
                  Our Objectives
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-10 h-10 rounded-full border border-[#D9CBC2] dark:border-[#D9CBC2]/25 bg-[#F5F0E9]/80 dark:bg-[#112250]/70 flex items-center justify-center text-[#3C507D] dark:text-[#D9CBC2] hover:text-[#112250] dark:hover:text-[#F5F0E9] hover:bg-[#D9CBC2]/35 dark:hover:bg-[#3C507D] transition-colors shadow-sm cursor-pointer">
                  <ChevronLeft size={18} />
                </button>
                <button className="w-10 h-10 rounded-full border border-[#D9CBC2] dark:border-[#E0C58F]/35 bg-[#F5F0E9]/80 dark:bg-[#112250]/70 flex items-center justify-center text-[#112250] dark:text-[#E0C58F] hover:text-[#112250] dark:hover:text-[#F5F0E9] hover:bg-[#D9CBC2]/35 dark:hover:bg-[#3C507D] transition-colors shadow-sm cursor-pointer">
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-4">
              {objectives.map((obj, idx) => (
                <React.Fragment key={obj.id}>
                  <div className="flex-1 flex flex-col space-y-4">
                    <div className="flex items-center gap-3.5">
                      <span className="text-3xl font-serif font-bold text-[#112250] dark:text-[#E0C58F]">{obj.id}</span>
                      <div className="w-11 h-11 rounded-full bg-[#F5F0E9] dark:bg-[#112250]/70 border border-[#D9CBC2] dark:border-[#E0C58F]/30 flex items-center justify-center shadow-sm text-[#3C507D] dark:text-[#E0C58F]">
                        <obj.icon size={20} strokeWidth={1.5} />
                      </div>
                    </div>
                    <p className="text-[12px] text-[#3C507D] dark:text-[#D9CBC2] leading-relaxed font-medium">
                      {obj.desc}
                    </p>
                  </div>
                  {idx < objectives.length - 1 && (
                    <div className="hidden md:flex items-center h-12 px-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D9CBC2] dark:bg-[#E0C58F]/40" />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

          </div>
        </section>

      </div>

      {/* 5. Detailed Department Modal (Glassmorphic Popover) */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#112250]/70 backdrop-blur-md animate-fadeIn">
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[36px] bg-[#F5F0E9]/95 dark:bg-[#112250] backdrop-blur-3xl border border-[#D9CBC2] dark:border-[#E0C58F]/30 p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#D9CBC2]/45 dark:bg-[#3C507D]/60 hover:bg-[#112250] hover:text-[#F5F0E9] dark:hover:bg-[#E0C58F] dark:hover:text-[#112250] text-[#3C507D] dark:text-[#D9CBC2] flex items-center justify-center transition-all shadow-sm cursor-pointer"
              aria-label="Close details"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 pr-8">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-[#F5F0E9] dark:bg-[#3C507D]/45 p-2 shadow-sm border border-[#D9CBC2] dark:border-[#E0C58F]/30">
                <img src={activeModal.iconImg} alt={activeModal.name} className="w-12 h-12 object-contain" />
              </div>
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider border mb-1 ${activeModal.badgeClass}`}>
                  {activeModal.code}
                </span>
                <h3 className="font-serif font-bold text-2xl text-[#112250] dark:text-[#F5F0E9]">
                  {activeModal.name}
                </h3>
              </div>
            </div>

            {/* Leadership Box */}
            <div className="p-3.5 rounded-2xl bg-[#E0C58F]/25 dark:bg-[#E0C58F]/15 border border-[#E0C58F]/60 dark:border-[#E0C58F]/35">
              <p className="text-xs font-bold text-[#112250] dark:text-[#E0C58F]">
                Division Leadership: <span className="font-medium text-[#3C507D] dark:text-[#F5F0E9]">{activeModal.head} {activeModal.headRole}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-[#3C507D] dark:text-[#D9CBC2] leading-relaxed">
              {activeModal.desc}
            </p>

            {/* Key Focus & Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#3C507D] dark:text-[#E0C58F] flex items-center gap-1.5">
                <Sparkles size={14} className="text-[#112250] dark:text-[#E0C58F]" />
                Key Focus &amp; Strategic Highlights
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeModal.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-[#D9CBC2]/25 dark:bg-[#3C507D]/45 border border-[#D9CBC2] dark:border-[#D9CBC2]/20 text-xs text-[#112250] dark:text-[#F5F0E9] font-medium">
                    <CheckCircle2 size={15} className="text-[#3C507D] dark:text-[#E0C58F] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Facilities & Infrastructure */}
            <div className="space-y-3">
              <h4 className="text-xs font-black uppercase tracking-wider text-[#3C507D] dark:text-[#E0C58F] flex items-center gap-1.5">
                <Layers size={14} className="text-[#112250] dark:text-[#E0C58F]" />
                Specialized Laboratories &amp; Studios
              </h4>
              <div className="flex flex-wrap gap-2">
                {activeModal.facilities.map((fac, idx) => (
                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-[#E0C58F]/30 dark:bg-[#3C507D]/55 text-[#112250] dark:text-[#E0C58F] text-xs font-semibold border border-[#E0C58F] dark:border-[#E0C58F]/35">
                    {fac}
                  </span>
                ))}
              </div>
            </div>

            {/* Institutional Collaborations */}
            <div className="p-4 rounded-2xl bg-[#D9CBC2]/35 dark:bg-[#3C507D]/40 border border-[#D9CBC2] dark:border-[#D9CBC2]/20 text-xs">
              <p className="font-bold text-[#112250] dark:text-[#F5F0E9] mb-1">
                Institutional Collaborators &amp; Partners:
              </p>
              <p className="text-[#3C507D] dark:text-[#D9CBC2]">
                {activeModal.collaborations}
              </p>
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2.5 rounded-full bg-[#D9CBC2]/60 dark:bg-[#3C507D]/50 hover:bg-[#D9CBC2] dark:hover:bg-[#3C507D] text-[#112250] dark:text-[#F5F0E9] font-bold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
              <Link
                href="/academics"
                className="px-5 py-2.5 rounded-full bg-[#112250] dark:bg-[#E0C58F] hover:bg-[#3C507D] dark:hover:bg-[#F5F0E9] text-[#F5F0E9] dark:text-[#112250] font-bold text-xs shadow-md flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>View Academic Programs</span>
                <ChevronRight size={14} />
              </Link>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
