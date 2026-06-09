import React from "react";
import { Sparkles, Trophy, Award, Landmark, BookOpen, GraduationCap, MapPin, Phone } from "lucide-react";
import { WebsiteSettings, Branch } from "../types";

interface AboutProps {
  settings: WebsiteSettings;
  branches: Branch[];
}

export default function About({ settings, branches }: AboutProps) {
  return (
    <div className="bg-[#0B1528] pt-12 pb-24 text-slate-100" id="about-us-story-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Page Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-950 border border-blue-800/40 px-3 py-1 rounded-full uppercase font-mono text-[10px] tracking-wider text-cyan-400">
            <GraduationCap className="w-3.5 h-3.5" /> Established Academic Excellence
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Our Story & Mission</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Discover the values and dynamic educational blueprints that guide the pedagogical efforts across both our branches in Chhattisgarh. We nurture brilliance with absolute focus.
          </p>
        </div>

        {/* Story Intro / Overview Card */}
        <div className="bg-[#070D19] border border-blue-900/40 rounded-2xl p-8 md:p-12 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white tracking-tight">The Origin of बालVatika</h2>
            <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
              {settings.aboutOverview}
            </p>
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              We specialize in hand-holding children through their formative years, and training secondary school students to achieve state-ranking positions in the standard CBSE and Chhattisgarh board exams.
            </p>
          </div>
          <div className="h-72 sm:h-96 rounded-xl overflow-hidden border border-blue-900/30 shadow-2xl relative bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800" 
              alt="Active learning classrooms" 
              className="w-full h-full object-cover brightness-90 animate-pulse-slow" 
            />
            <div className="absolute top-4 right-4 bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-cyan-500/20 text-xs font-mono font-bold text-white">
              Sarkanda Campus View
            </div>
          </div>
        </div>

        {/* Mission + Vision values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="bg-[#070D19] border border-blue-900/30 p-8 rounded-xl relative overflow-hidden group hover:border-cyan-500/20 transition-colors">
            <div className="absolute top-0 left-0 w-2 h-full bg-blue-600"></div>
            <div className="w-12 h-12 rounded-xl bg-blue-950 flex items-center justify-center text-cyan-400 mb-6 font-bold shadow-lg">
              <Trophy className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Core Mission</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings.mission}
            </p>
          </div>

          {/* Vision */}
          <div className="bg-[#070D19] border border-blue-900/30 p-8 rounded-xl relative overflow-hidden group hover:border-cyan-500/20 transition-colors">
            <div className="absolute top-0 left-0 w-2 h-full bg-cyan-500"></div>
            <div className="w-12 h-12 rounded-xl bg-cyan-950 flex items-center justify-center text-cyan-300 mb-6 font-bold shadow-lg">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Our Vision Aspiration</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              {settings.vision}
            </p>
          </div>
        </div>

        {/* Faculty Highlights / Elite Mentoring */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-xs font-bold font-mono uppercase text-cyan-400 tracking-wider">Expert Team</h2>
            <h3 className="text-2xl font-bold text-white">Eminent Faculty Highlights & Achievement Records</h3>
            <p className="text-xs text-slate-400">Our courses are lead by specialized lecturers, competitive training stars, and board success experts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                role: "Senior Science Lecturer",
                name: "Dr. R. K. Chandrakar",
                details: "Ph.D. in Physics, 15+ years board coaching, mastermind behind regional board ranks.",
                img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300"
              },
              {
                role: "Senior Mathematics Coordinator",
                name: "Prof. S. Dewangan",
                details: "M.Sc. Mathematics, renowned test evaluator, holds flawless records in simplifying complex integration.",
                img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300"
              },
              {
                role: "Foundational Child Counsellor",
                name: "Mrs. Sneha Shukla",
                details: "B.Ed. Child Psychology and cognitive trainer, specializing in basic developmental logic.",
                img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300"
              }
            ].map((fac, idx) => (
              <div key={idx} className="bg-[#070D19] border border-blue-900/30 rounded-xl p-6 hover:-translate-y-1 transition-transform relative group flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full overflow-hidden border border-cyan-500/30 mb-4 bg-slate-900">
                  <img src={fac.img} alt={fac.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase bg-[#0B1528] px-2.5 py-1 rounded-md border border-blue-950 mb-1">{fac.role}</span>
                <h4 className="text-base font-bold text-white mt-1.5">{fac.name}</h4>
                <p className="text-xs text-slate-400 mt-2.5 leading-relaxed">{fac.details}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Infrastructure Highlights */}
        <div className="bg-gradient-to-r from-blue-950/40 via-[#070D19] to-blue-950/40 border border-blue-900/30 rounded-2xl p-8 md:p-12 relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="space-y-4 lg:col-span-1">
              <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
                <Landmark className="w-5.5 h-5.5 text-blue-400" />
                Chhattisgarh Wide Excellence
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Our institution operates state-of-the-art coaching facilities, computer labs, logical learning grids, and rich digital libraries to maximize progress outcomes for students.
              </p>
              <div className="pt-2 font-mono text-xs space-y-2">
                <div className="flex items-center gap-2 text-cyan-300">
                  <Award className="w-4 h-4 text-cyan-400" /> State-Evaluated Syllabus
                </div>
                <div className="flex items-center gap-2 text-cyan-300">
                  <Award className="w-4 h-4 text-cyan-400" /> Smart AV Technology
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {branches.map(b => (
                <div key={b.id} className="p-5 rounded-xl bg-[#0B1528] border border-blue-900/40 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-white text-sm flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-red-400" /> {b.name}
                    </h4>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{b.address}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-blue-950 flex items-center justify-between text-xs font-mono font-bold text-cyan-400">
                    <a href={`tel:${b.phone}`} className="hover:underline flex items-center gap-1">
                      <Phone className="w-3 h-3 text-cyan-400" /> Call Campus
                    </a>
                    <a href={b.directionsUrl} target="_blank" rel="noopener" className="hover:underline text-slate-300">
                      View Coordinates
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
