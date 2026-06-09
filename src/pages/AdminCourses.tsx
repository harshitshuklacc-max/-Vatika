import React, { useState } from "react";
import { PlusCircle, Edit, Trash2, Save, X, BookOpen, Clock, Tag, HelpCircle, FileText } from "lucide-react";
import { Course } from "../types";

interface AdminCoursesProps {
  courses: Course[];
  onAddCourse: (course: Omit<Course, "id">) => void;
  onUpdateCourse: (id: string, course: Partial<Course>) => void;
  onDeleteCourse: (id: string) => void;
}

export default function AdminCourses({ courses, onAddCourse, onUpdateCourse, onDeleteCourse }: AdminCoursesProps) {
  const [isEditing, setIsEditing] = useState<string | null>(null); // "new" or course.id
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    image: "",
    duration: "",
    syllabus: "",
    level: "",
  });

  const handleStartAdd = () => {
    setFormData({
      title: "",
      description: "",
      category: "Boards Prep",
      image: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=600",
      duration: "1 Year",
      syllabus: "",
      level: "Class 10th",
    });
    setIsEditing("new");
  };

  const handleStartEdit = (course: Course) => {
    setFormData({
      title: course.title,
      description: course.description,
      category: course.category,
      image: course.image,
      duration: course.duration,
      syllabus: course.syllabus || "",
      level: course.level,
    });
    setIsEditing(course.id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing === "new") {
      onAddCourse(formData);
    } else {
      onUpdateCourse(isEditing!, formData);
    }
    setIsEditing(null);
  };

  const categories = ["Boards Prep", "Competitive Prep", "Foundational Enrichment", "Primary Acceleration"];

  return (
    <div className="space-y-6" id="admin-courses-control-view">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Courses & Program Management</h2>
          <p className="text-xs text-slate-400">Add, edit, or purge active curriculum listings instantly reflecting across public sections.</p>
        </div>
        
        {isEditing === null && (
          <button
            onClick={handleStartAdd}
            className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer shadow-lg shadow-blue-500/10"
            id="start-create-course-btn"
          >
            <PlusCircle className="w-4.5 h-4.5" />
            Create Academic Course
          </button>
        )}
      </div>

      {/* Adding / Editing Modal form overlay */}
      {isEditing !== null && (
        <form onSubmit={handleSave} className="bg-[#03060C] border border-blue-900/60 p-6 rounded-2xl shadow-2xl space-y-4 animate-scale-up" id="course-mutation-form">
          <div className="flex items-center justify-between border-b border-blue-950 pb-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-cyan-400">
              {isEditing === "new" ? "New Program Credentials" : "Update Program Parameters"}
            </h3>
            <button 
              type="button" 
              onClick={() => setIsEditing(null)} 
              className="text-slate-500 hover:text-white"
            >
              ✕ Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Title */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Program Title *</label>
              <input
                type="text"
                required
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. CBSE Class 10th Boards Specialist"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none"
              />
            </div>

            {/* Category selection */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Division Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-slate-200 px-3 py-2 rounded-lg outline-none"
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Duration */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Duration *</label>
              <input
                type="text"
                required
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="e.g. 1 Year, 6 Months"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none"
              />
            </div>

            {/* Target class Level */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Target Student Level *</label>
              <input
                type="text"
                required
                name="level"
                value={formData.level}
                onChange={handleChange}
                placeholder="e.g. Class 10th Pupil"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none"
              />
            </div>

            {/* Cover image URL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Visual Image URL / Path</label>
              <input
                type="text"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="/assets/classroom_1.jpg or Unsplash link"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none"
              />
            </div>
          </div>

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Overview Summary *</label>
            <textarea
              required
              rows={2}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Provide a detailed visual explanation detailing topics, timings, support methods..."
              className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none resize-none"
            />
          </div>

          {/* Syllabus brief details */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Key Syllabus Blueprint Highlights</label>
            <textarea
              rows={2}
              name="syllabus"
              value={formData.syllabus}
              onChange={handleChange}
              placeholder="Chapter lectures, practice blueprints, mock trials details..."
              className="bg-[#070D19] border border-[#0B1528] text-xs text-white px-3 py-2.5 rounded-lg outline-none resize-none"
            />
          </div>

          {/* Core Controls */}
          <div className="pt-2 flex justify-end gap-3.5">
            <button
              type="button"
              onClick={() => setIsEditing(null)}
              className="px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase cursor-pointer shadow-md"
            >
              <Save className="w-4 h-4" /> Save Program Changes
            </button>
          </div>
        </form>
      )}

      {/* Course List Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="admin-courses-catalog-list">
        {courses.map((course) => (
          <div 
            key={course.id} 
            className="bg-[#03060C] border border-blue-900/30 rounded-2xl overflow-hidden p-6 hover:border-cyan-500/20 transition-colors flex flex-col justify-between shadow-xl"
            id={`admin-catalog-item-${course.id}`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wide text-cyan-400 bg-blue-950/60 px-2.5 py-1 rounded border border-blue-900/30 w-fit block">
                    {course.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-white mt-2 group-hover:text-cyan-400">{course.title}</h3>
                </div>
                
                {/* Administrative triggers */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleStartEdit(course)}
                    className="p-1.5 rounded-lg border border-blue-900/40 text-blue-400 hover:bg-blue-950/40"
                    title="Edit course metrics"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete curriculum program ${course.title}? All associations are removed.`)) {
                        onDeleteCourse(course.id);
                      }
                    }}
                    className="p-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-950/30"
                    title="Delete course"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed font-sans">{course.description}</p>

              {/* Specifications pills */}
              <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                <div className="p-2.5 bg-[#070D19] rounded-lg border border-blue-950 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-blue-500" />
                  <div>
                    <span className="text-[9px] text-slate-500 block leading-none">BURDEN TIME</span>
                    <strong className="text-slate-200 block mt-1 leading-none">{course.duration}</strong>
                  </div>
                </div>
                <div className="p-2.5 bg-[#070D19] rounded-lg border border-blue-950 flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-blue-500" />
                  <div>
                    <span className="text-[9px] text-slate-500 block leading-none">TARGET CLAN</span>
                    <strong className="text-slate-200 block mt-1 leading-none">{course.level}</strong>
                  </div>
                </div>
              </div>

              {course.syllabus && (
                <div className="p-3 bg-[#070D19] border border-blue-950 rounded-xl leading-relaxed text-[11px] italic text-slate-300">
                  📄 {course.syllabus}
                </div>
              )}
            </div>
            
            <div className="text-[10px] text-slate-500 font-mono pt-4 border-t border-blue-950 mt-4">
              COURSE ID URL: <span className="text-slate-400 font-bold">{course.id}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
