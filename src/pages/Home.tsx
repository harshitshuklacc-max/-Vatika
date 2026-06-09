import React, { useState } from "react";
import { 
  Building, GraduationCap, Phone, CheckCircle2, ArrowRight, Stars, Send, 
  MessageCircle, MapPin, Sparkles, BookOpen, Clock, Users, ArrowUpRight, ChevronRight, AlertCircle, Volume2, Image as ImageIcon
} from "lucide-react";
import { WebsiteSettings, Branch, Course, GalleryMedia } from "../types";

interface HomeProps {
  setTab: (tab: string) => void;
  settings: WebsiteSettings;
  branches: Branch[];
  courses: Course[];
  gallery: GalleryMedia[];
}

export default function Home({ setTab, settings, branches, courses, gallery }: HomeProps) {
  const [inquiryForm, setInquiryForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquirySuccess, setInquirySuccess] = useState(false);
  const [activeMediaId, setActiveMediaId] = useState<string | null>(null);

  const handleInquiryChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setInquiryForm(prev => ({ ...prev, [name]: value }));
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitting(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryForm),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to submit inquiry");
      }

      setInquirySuccess(true);
      window.dispatchEvent(new CustomEvent("refresh-data")); // triggers reload on admin dashboard
      setInquiryForm({ name: "", email: "", phone: "", message: "" });
    } catch (err: any) {
      alert("Inquiry Error: " + err.message);
    } finally {
      setInquirySubmitting(false);
    }
  };

  // Get first 3 courses for preview
  const coursesPreview = courses.slice(0, 3);
  
  // Get first 4 image gallery items
  const galleryPreview = gallery.filter(item => item.mediaType === "image").slice(0, 4);

  return (
    <div className="bg-[#0B1528] text-slate-100" id="homepage-main-view">
      {/* Dynamic Announcement Ticker */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-blue-900 border-b border-blue-800/40 py-2.5 px-4 overflow-hidden" id="headline-announcement-ticker">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-semibold">
          <div className="flex items-center gap-2">
            <span className="bg-cyan-500 text-black px-2 py-0.5 rounded-md font-extrabold flex items-center gap-1">
              <Volume2 className="w-3 h-3 animate-bounce" />
              LATEST
            </span>
            <div className="animate-pulse text-cyan-300">
              Admission open for academic session 2026-27! Dual campuses fully operational in Bilaspur & Janjgir.
            </div>
          </div>
          <button 
            onClick={() => {
              const event = new CustomEvent("open-admission-modal");
              window.dispatchEvent(event);
            }}
            className="hover:underline text-white flex items-center gap-0.5 text-[11px]"
          >
            Apply Online Now <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Section Container */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-gradient-to-b from-[#070D19] via-[#0B1528] to-[#0B1528]" id="homepage-hero-section">
        {/* Abstract futuristic background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="space-y-7 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-800/40 px-3.5 py-1.5 rounded-full shadow-lg shadow-black/20">
                <Stars className="w-4 h-4 text-cyan-400 animate-spin" />
                <span className="text-xs font-bold tracking-wider text-cyan-300 uppercase font-mono">Premium Coaching Institution</span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Welcome to <br />
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-sky-300 bg-clip-text text-transparent font-black block mt-2">
                  बालVatika
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                {settings.tagline}. Cultivating foundational strength and professional board mentorship to spark absolute academic brilliance.
              </p>

              {/* Four Primary Hero Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => {
                    const event = new CustomEvent("open-admission-modal");
                    window.dispatchEvent(event);
                  }}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/10 hover:shadow-cyan-500/20 transition-all text-base animate-pulse cursor-pointer"
                  id="hero-apply-now-button"
                >
                  Apply Now <ArrowRight className="w-5 h-5" />
                </button>
                
                <button
                  onClick={() => setTab("courses")}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 border border-slate-700 hover:border-cyan-500/40 hover:bg-slate-800/40 text-slate-200 hover:text-cyan-400 font-bold px-8 py-4 rounded-xl transition-all text-base cursor-pointer"
                  id="hero-courses-button"
                >
                  Explore Courses
                </button>
              </div>

              {/* Direct Quick Triggers Call and WhatsApp */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-3 text-sm font-mono text-slate-400">
                <a 
                  href="tel:9098888246" 
                  className="flex items-center gap-2 hover:text-cyan-300 transition-colors bg-[#070D19] border border-blue-900/30 px-4 py-2 rounded-lg"
                  id="hero-phone-direct-link"
                >
                  <Phone className="w-4 h-4 text-blue-400 animate-bounce" />
                  <span>Call Us: <strong className="text-white">9098888246</strong></span>
                </a>
                
                <a 
                  href="https://wa.me/919098888246" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors bg-[#070D19] border border-blue-900/30 px-4 py-2 rounded-lg"
                  id="hero-whatsapp-direct-link"
                >
                  <MessageCircle className="w-4.5 h-4.5 text-emerald-400" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Hero Right: Multi-image / building grid layout */}
            <div className="relative group p-2 rounded-2xl border border-blue-900/20 bg-[#070D19]/40 shadow-2xl">
              <div className="relative overflow-hidden rounded-xl h-[330px] md:h-[420px] bg-[#070D19]">
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=1200" 
                  alt="बालVatika Building Infrastructure" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90"
                  id="hero-building-featured-image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070D19] via-transparent to-transparent"></div>
                
                {/* Dynamic overlay label */}
                <div className="absolute bottom-6 left-6 right-6 p-5 bg-black/75 backdrop-blur-md rounded-xl border border-blue-900/40">
                  <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-bold tracking-wider uppercase font-mono">
                    <Building className="w-3.5 h-3.5" />
                    Bilaspur & Janjgir Infrastructure
                  </div>
                  <h4 className="text-base font-bold text-white mt-1 leading-snug">State-of-the-Art Secure Learning Campuses</h4>
                  <p className="text-xs text-slate-300 mt-1.5">Equipped with premium science labs, modern projection aids, and library archives.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Building / Infrastructure showcase Section */}
      <section className="py-20 bg-[#070D19] border-t border-b border-blue-900/20" id="infrastructure-showcase-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">Campus Tour</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-white">Our Modern Infrastructure</p>
            <p className="text-sm text-slate-400">Step inside our high-tech student-friendly classrooms built to trigger mental creativity. Safe, secure, spacious rooms equipped with digital visualisers.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Advanced Science & Logic Lab",
                desc: "Equipped with physics, chemistry, and sensory kits to ground theories into real experimentations.",
                img: "https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Modern AV Classrooms",
                desc: "Spacious seating integrated with multimedia screens to stream visual syllabus maps.",
                img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600"
              },
              {
                title: "Comprehensive Library",
                desc: "Hundreds of books, board archives, competitive syllabus notes, and logical journals.",
                img: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600"
              }
            ].map((infra, idx) => (
              <div key={idx} className="bg-[#0B1528] rounded-xl overflow-hidden border border-blue-900/30 group hover:-translate-y-1.5 transition-all duration-300 shadow-xl shadow-black/30">
                <div className="relative h-48 overflow-hidden bg-slate-900">
                  <img src={infra.img} alt={infra.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95" />
                  <div className="absolute top-3 left-3 bg-[#070D19]/90 border border-cyan-500/20 px-2.5 py-1 rounded-md text-[10px] font-bold text-cyan-400 uppercase font-mono">Facility {idx + 1}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">{infra.title}</h3>
                  <p className="text-slate-400 mt-2.5 text-xs leading-relaxed">{infra.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-20" id="homepage-about-preview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Graphics */}
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=500" alt="Student study" className="rounded-xl object-cover h-64 w-full shadow-lg" />
              <img src="https://images.unsplash.com/photo-1491308314916-24dbad494ec2?auto=format&fit=crop&q=80&w=500" alt="Success event" className="rounded-xl object-cover h-64 w-full mt-8 shadow-lg" />
            </div>

            {/* Right Information */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-1.5 bg-blue-950/80 border border-blue-800/40 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-[10px] font-bold tracking-wider text-cyan-300 uppercase font-mono">Our Heritage</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-white leading-tight">About बालVatika Institute</h2>
              <p className="text-slate-300 leading-relaxed text-sm">
                {settings.aboutOverview}
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="p-4 rounded-xl bg-[#070D19] border border-blue-900/30">
                  <h4 className="font-bold text-white text-sm">Mission Aim</h4>
                  <p className="text-xs text-slate-400 mt-1">{settings.mission}</p>
                </div>
                <div className="p-4 rounded-xl bg-[#070D19] border border-blue-900/30">
                  <h4 className="font-bold text-white text-sm">Vision Target</h4>
                  <p className="text-xs text-slate-400 mt-1">{settings.vision}</p>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setTab("about")}
                  className="inline-flex items-center gap-1 text-sm font-bold text-cyan-400 hover:text-cyan-300 hover:underline"
                >
                  Read full about story & team <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-[#070D19] border-t border-blue-900/20" id="homepage-why-choose-us">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">Why Choose Us</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-white">Platform Competency Core</p>
            <p className="text-sm text-slate-400">We do not believe in rote learning. We focus on concept clarity, rigorous practice questions, and responsive tracking metrics.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Users,
                title: "Experienced Mentors",
                desc: "Highly professional tutors specializing in CBSE/state boards, IIT coaching, and foundations."
              },
              {
                icon: BookOpen,
                title: "Curated Syllabus Packs",
                desc: "Structured, easily referenceable study blueprints containing step-by-step solved keys."
              },
              {
                icon: Clock,
                title: "24/7 Doubt Resolution",
                desc: "Direct access to WhatsApp feedback portals to instantly clarify challenging queries."
              },
              {
                icon: CheckCircle2,
                title: "Success Statistics Track",
                desc: "Proven trackers charting progress metrics, monthly mock tests, and board simulations."
              }
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div key={idx} className="bg-[#0B1528] rounded-xl p-6 border border-blue-900/30 relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-1 h-full bg-blue-600 group-hover:bg-cyan-400 transition-colors"></div>
                  <div className="w-12 h-12 rounded-lg bg-blue-950 flex items-center justify-center mb-5 text-cyan-400 group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Courses Preview list Section */}
      <section className="py-20" id="homepage-courses-preview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono mb-2">Our Programs</h2>
              <p className="text-3xl md:text-4xl font-extrabold text-white">Academic Curriculum Highlights</p>
            </div>
            <button
              onClick={() => setTab("courses")}
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-400 hover:text-cyan-300 hover:underline cursor-pointer"
            >
              View all programs <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coursesPreview.map((course) => (
              <div 
                key={course.id} 
                className="bg-[#070D19] rounded-xl overflow-hidden border border-blue-900/30 flex flex-col justify-between group hover:-translate-y-1 transition-all shadow-xl shadow-black/20"
                id={`course-preview-card-${course.id}`}
              >
                <div>
                  <div className="h-44 relative overflow-hidden bg-slate-900">
                    <img 
                      src={course.image.startsWith("/") ? `https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800` : course.image} 
                      alt={course.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90" 
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=500";
                      }}
                    />
                    <div className="absolute top-3 left-3 bg-[#0B1528] border border-blue-800/40 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-cyan-400 uppercase">
                      {course.category}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{course.title}</h3>
                    <p className="text-xs text-slate-400 mt-2.5 leading-relaxed line-clamp-2">{course.description}</p>
                    
                    <div className="mt-4 flex flex-wrap gap-2 text-[10px] font-mono text-slate-400">
                      <span className="bg-[#0B1528] px-2 py-1 rounded border border-blue-950">Level: <strong className="text-slate-200">{course.level}</strong></span>
                      <span className="bg-[#0B1528] px-2 py-1 rounded border border-blue-950">Duration: <strong className="text-slate-200">{course.duration}</strong></span>
                    </div>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2">
                  <button
                    onClick={() => {
                      const event = new CustomEvent("open-admission-modal");
                      window.dispatchEvent(event);
                    }}
                    className="w-full text-center bg-blue-950 text-cyan-300 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 hover:text-white border border-blue-800/40 py-2.5 rounded-xl text-xs font-bold font-mono transition-all"
                  >
                    Quick Apply Online
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Success Highlights / Achievements */}
      <section className="py-20 bg-[#070D19] border-t border-b border-blue-900/20" id="homepage-student-success">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* Left Metrics */}
            <div className="space-y-6 lg:col-span-1">
              <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">Our Records</h2>
              <p className="text-3xl font-extrabold text-white leading-tight">Molded for Superior Success</p>
              <p className="text-sm text-slate-400">Year after year, students of बालVatika dominate school boards and competitive selections. We hold a record benchmark for high percentile scoring.</p>
              
              <div className="space-y-4 pt-2">
                {[
                  { value: "98.4%", label: "Average Board Success Percentile" },
                  { value: "5000+", label: "Eminent Alumni Guided" },
                  { value: "24/7", label: "Interactive Student Care Portal" }
                ].map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-4 border-l-2 border-cyan-500 pl-4 py-1">
                    <span className="text-2xl font-black text-white font-mono">{stat.value}</span>
                    <span className="text-xs text-slate-400 tracking-wide">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Success Spotlights Card list */}
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { name: "Rahul Sharma", score: "97.8% CBSE 10th Boards", quote: "The concept notes and continuous chapter mock tests at बालVatika eliminated exam anxiety entirely!" },
                { name: "Priya Chandrakar", score: "NEET Selected (Score 645)", quote: "The personal care and chemistry tips for problem categorization helped me ace the national level entrance easily." },
                { name: "Aman Dewangan", score: "96.4% CG State Boards 12th", quote: "Dedicated revision modules and immediate solution feedback made study incredibly smooth." },
                { name: "Sneha Patel", score: "JEEMains Percentile 98.2", quote: "Experienced logical tutors and custom library tests here provided a strong competitive build." }
              ].map((student, idx) => (
                <div key={idx} className="bg-[#0B1528] rounded-xl p-6 border border-blue-900/30 hover:border-cyan-500/30 transition-all flex flex-col justify-between">
                  <p className="text-xs italic text-slate-300">"{student.quote}"</p>
                  <div className="mt-5 border-t border-blue-950/80 pt-3">
                    <h4 className="font-bold text-white text-sm leading-none">{student.name}</h4>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold block mt-1">{student.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Showcase Preview */}
      <section className="py-20" id="homepage-gallery-preview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono mb-2">Our Campus Life</h2>
              <p className="text-3xl md:text-4xl font-extrabold text-white">Platform Gallery Highlights</p>
            </div>
            <button
              onClick={() => setTab("gallery")}
              className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-400 hover:text-cyan-300 hover:underline"
            >
              Explore Full Media Gallery <ImageIcon className="w-4.5 h-4.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryPreview.map((media) => (
              <div 
                key={media.id} 
                className="group relative rounded-xl overflow-hidden border border-blue-900/30 h-64 bg-slate-900 shadow-lg cursor-pointer"
                onClick={() => setActiveMediaId(media.fileUrl)}
                id={`homepage-gallery-item-${media.id}`}
              >
                <img 
                  src={media.fileUrl} 
                  alt={media.fileName} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5">
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">{media.category}</span>
                  <h4 className="text-sm font-bold text-white mt-1">Capture details</h4>
                  <span className="text-[9px] text-slate-500 mt-1">Uploaded: {new Date(media.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Branches Maps & Contact Sections */}
      <section className="py-20 bg-[#070D19] border-t border-b border-blue-900/30" id="homepage-branches-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">Our Locations</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-white">Visit Our Local Campuses</p>
            <p className="text-sm text-slate-400">Conveniently situated learning centers operating in Sarkanda (Bilaspur) and DD Plaza (Janjgir) under direct expertise oversight.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {branches.map((branch) => (
              <div 
                key={branch.id} 
                className="bg-[#0B1528] rounded-2xl overflow-hidden border border-blue-900/30 shadow-xl flex flex-col justify-between"
                id={`branch-showcase-panel-${branch.id}`}
              >
                <div className="p-6 md:p-8 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-blue-950 text-cyan-300">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{branch.name}</h3>
                      <p className="text-slate-300 text-sm mt-1">{branch.address}</p>
                    </div>
                  </div>

                  {/* Embedded Google Web Map */}
                  <div className="h-52 w-full rounded-xl overflow-hidden border border-blue-900/40 relative bg-[#070D19]">
                    <iframe 
                      src={branch.mapIframeUrl} 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={true}
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title={branch.name}
                      id={`branch-map-iframe-${branch.id}`}
                    ></iframe>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="p-3 bg-[#070D19] rounded-xl font-mono text-center">
                      <span className="text-slate-500 block">CALL NUMBER</span>
                      <a href={`tel:${branch.phone}`} className="text-white font-bold hover:text-cyan-400 mt-1 block">
                        {branch.phone}
                      </a>
                    </div>
                    <div className="p-3 bg-[#070D19] rounded-xl font-mono text-center">
                      <span className="text-slate-500 block">CAMPUS EMAIL</span>
                      <span className="text-slate-200 font-semibold block truncate mt-1">
                        {branch.email}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="bg-[#03060C] px-6 py-4 border-t border-blue-950/60 flex items-center justify-between">
                  <a 
                    href={branch.directionsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-xs text-cyan-400 font-bold hover:text-cyan-300 flex items-center gap-1 uppercase tracking-wider"
                  >
                    Get Directions <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  
                  <button
                    onClick={() => {
                      const event = new CustomEvent("open-admission-modal");
                      window.dispatchEvent(event);
                    }}
                    className="text-xs bg-blue-600 hover:bg-blue-500 text-white font-extrabold px-4.5 py-1.5 rounded-lg"
                  >
                    Enroll at Branch
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form Section */}
      <section className="py-20 relative" id="homepage-inquiry-section">
        {/* Background micro glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="bg-[#070D19] border border-blue-900/50 rounded-2xl p-8 md:p-12 shadow-2xl">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
              <h3 className="text-xs font-bold tracking-widest text-cyan-400 uppercase font-mono">Submit counseling request</h3>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">Have Any Academic Queries?</h2>
              <p className="text-xs text-slate-400 leading-relaxed">
                Fill out this quick form with your phone and message. Our counselors will call you soon to assist with syllabus, pricing, and timing configurations.
              </p>
            </div>

            {inquirySuccess ? (
              <div className="text-center py-8 space-y-4 animate-scale-up" id="inquiry-success-notification">
                <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">Inquiry Received Successfully!</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Our core student help coordinators have been notified. We will call you at your provided number within 2 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setInquirySuccess(false)}
                  className="bg-blue-950 hover:bg-blue-900 text-cyan-300 font-bold text-xs px-5 py-2 rounded-xl transition-all"
                >
                  Send another query
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-5" id="home-direct-inquiry-form">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={inquiryForm.name}
                      onChange={handleInquiryChange}
                      placeholder="e.g. Harshit Shukla"
                      className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">Mobile Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      value={inquiryForm.phone}
                      onChange={handleInquiryChange}
                      placeholder="e.g. 9098888246"
                      className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={inquiryForm.email}
                      onChange={handleInquiryChange}
                      placeholder="name@domain.com"
                      className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold tracking-wider text-slate-400 uppercase font-mono">Query Message *</label>
                  <textarea
                    name="message"
                    rows={3}
                    required
                    value={inquiryForm.message}
                    onChange={handleInquiryChange}
                    placeholder="Describe your query or list the topics you want details about..."
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none resize-none"
                  />
                </div>

                <div className="pt-3 border-t border-blue-900/20 flex justify-end">
                  <button
                    type="submit"
                    disabled={inquirySubmitting}
                    className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-8 py-3 rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-lg shadow-blue-500/10"
                    id="submit-inquiry-btn"
                  >
                    {inquirySubmitting ? (
                      <span className="flex items-center gap-1.5 shadow-md">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                        Transmitting...
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Counseling Request
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox Media Fullscreen Modal */}
      {activeMediaId && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
          onClick={() => setActiveMediaId(null)}
          id="gallery-media-lightbox-wrapper"
        >
          <div className="relative max-w-5xl max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <img src={activeMediaId} alt="Lightbox select" className="max-w-full max-h-[85vh] object-contain rounded-lg border border-slate-800" />
            <button 
              onClick={() => setActiveMediaId(null)}
              className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full text-sm font-bold flex items-center gap-1"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
