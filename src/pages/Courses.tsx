import React from "react";
import { GraduationCap, ArrowRight, BookOpen, Clock, Layers, Award, Sparkles } from "lucide-react";
import { Course } from "../types";

interface CoursesProps {
  courses: Course[];
}

export default function Courses({ courses }: CoursesProps) {
  // Category counting helper
  const categories = Array.from(new Set(courses.map(c => c.category)));

  return (
    <div className="bg-[#0B1528] pt-12 pb-24 text-slate-100" id="courses-catalog-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-950 border border-blue-800/40 px-3 py-1 rounded-full uppercase font-mono text-[10px] tracking-wider text-cyan-400">
            <BookOpen className="w-3.5 h-3.5" /> High-Performance Curriculum Packs
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Explore Academic Programs</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            From foundational childhood logic, basic cognitive acceleration, to board preparation specialist models and rigorous IIT-JEE/NEET foundation pathways.
          </p>
        </div>

        {/* Dynamic Category Quick-Pills Filter Overview */}
        <div className="flex flex-wrap items-center justify-center gap-3" id="catalog-category-overview">
          <span className="text-xs font-mono font-bold uppercase text-slate-400 tracking-wider">Active Divisions:</span>
          {categories.map((cat, idx) => (
            <span 
              key={idx} 
              className="px-3.5 py-1.5 rounded-full bg-blue-950/40 border border-blue-900/40 text-xs font-bold text-cyan-300 uppercase tracking-wide font-mono shadow-md"
            >
              • {cat}
            </span>
          ))}
        </div>

        {/* Courses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div 
              key={course.id} 
              className="bg-[#070D19] border border-blue-900/30 rounded-2xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all shadow-xl shadow-black/30"
              id={`courses-page-card-${course.id}`}
            >
              <div>
                {/* Course Image Preview */}
                <div className="h-52 relative overflow-hidden bg-slate-900">
                  <img 
                    src={course.image.startsWith("/") ? `https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=800` : course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=500";
                    }}
                  />
                  <div className="absolute top-4 left-4 bg-[#070D19] border border-cyan-500/20 px-3 py-1 rounded-lg text-xs font-mono font-bold text-cyan-300 uppercase shadow-md">
                    {course.category}
                  </div>
                </div>

                {/* Course Details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{course.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed leading-relaxed">{course.description}</p>
                  
                  {/* Stats Pill */}
                  <div className="grid grid-cols-2 gap-3 pt-2 text-xs font-mono">
                    <div className="p-2.5 rounded-lg bg-[#0B1528] border border-blue-950/80 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-blue-400" />
                      <div>
                        <span className="text-[10px] text-slate-500 block leading-none">DURATION</span>
                        <strong className="text-slate-200 block mt-1 leading-none">{course.duration}</strong>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#0B1528] border border-blue-950/80 flex items-center gap-2">
                      <Layers className="w-3.5 h-3.5 text-blue-400" />
                      <div>
                        <span className="text-[10px] text-slate-500 block leading-none">TARGET</span>
                        <strong className="text-slate-200 block mt-1 leading-none">{course.level}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Core Syllabus Snippet */}
                  {course.syllabus && (
                    <div className="p-3.5 rounded-lg bg-blue-950/15 border border-blue-900/25 space-y-1">
                      <div className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-400 font-mono tracking-wider uppercase">
                        <Award className="w-3.5 h-3.5 text-cyan-400" /> Key Syllabus blueprint
                      </div>
                      <p className="text-[11px] text-slate-300 italic">
                        {course.syllabus}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer action button */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => {
                    const event = new CustomEvent("open-admission-modal");
                    window.dispatchEvent(event);
                  }}
                  className="w-full flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-cyan-500/10 cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4" /> Enroll In This Course
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
