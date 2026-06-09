import React, { useState, useEffect } from "react";
import { X, Send, GraduationCap, CheckCircle2 } from "lucide-react";
import { Course, Branch } from "../types";

interface AdmissionModalProps {
  courses: Course[];
  branches: Branch[];
}

export default function AdmissionModal({ courses, branches }: AdmissionModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    studentName: "",
    parentName: "",
    mobileNumber: "",
    whatsappNumber: "",
    email: "",
    branch: "",
    course: "",
    address: "",
    studentClass: "",
    message: "",
  });

  useEffect(() => {
    // Listen for custom trigger to open modal from anywhere in the applet
    const handleOpen = () => {
      setIsOpen(true);
      setSuccess(false);
    };
    
    window.addEventListener("open-admission-modal", handleOpen);
    return () => window.removeEventListener("open-admission-modal", handleOpen);
  }, []);

  // Set initial selections when courses/branches are loaded
  useEffect(() => {
    if (branches.length > 0 && !formData.branch) {
      setFormData(prev => ({ ...prev, branch: branches[0].name }));
    }
    if (courses.length > 0 && !formData.course) {
      setFormData(prev => ({ ...prev, course: courses[0].title }));
    }
  }, [courses, branches]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Submission failed");
      }

      setSuccess(true);
      
      // Notify parent app of new entry to refresh active dashboard if open
      window.dispatchEvent(new CustomEvent("refresh-data"));
      
      // Reset
      setFormData({
        studentName: "",
        parentName: "",
        mobileNumber: "",
        whatsappNumber: "",
        email: "",
        branch: branches[0]?.name || "",
        course: courses[0]?.title || "",
        address: "",
        studentClass: "",
        message: "",
      });
    } catch (err: any) {
      alert("Submission Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in" id="admission-portal-wrapper">
      <div 
        className="relative w-full max-w-2xl bg-[#070D19] border border-blue-900/60 rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4.5 border-b border-blue-900/40 bg-[#070D19]">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8.5 h-8.5 rounded-lg bg-blue-600 text-white">
              <GraduationCap className="w-5.5 h-5.5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Admission Registry</h2>
              <p className="text-xs text-slate-400 font-medium">Apply Now • बालVatika Academic Enrollment</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            id="close-admission-modal-trigger"
          >
            <X className="w-5.5 h-5.5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6 overflow-y-auto">
          {success ? (
            <div className="flex flex-col items-center text-center py-10 px-4 space-y-4" id="admission-success-celebration">
              <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-10 h-10 animate-scale-up" />
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">Application Submitted Successfully!</h3>
              <p className="text-sm text-slate-400 max-w-md leading-relaxed">
                Thank you for applying to **बालVatika**. Our admissions registrar will review the student details and get in touch via email/phone in 24 hours.
              </p>
              <div className="pt-4 flex gap-4">
                <button
                  onClick={() => setIsOpen(false)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all"
                >
                  Close Window
                </button>
                <button
                  onClick={() => setSuccess(false)}
                  className="border border-slate-700 hover:bg-slate-800 text-slate-300 font-bold px-6 py-2.5 rounded-xl text-sm transition-all"
                >
                  Submit Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4.5" id="admission-registration-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
                {/* Student Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Student Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="studentName"
                    required
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>

                {/* Parent Name */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Parent / Guardian Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={formData.parentName}
                    onChange={handleChange}
                    placeholder="Enter parent's full name"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5">
                {/* Mobile */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Mobile Number <span className="text-red-400">*</span></label>
                  <input
                    type="tel"
                    name="mobileNumber"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    placeholder="10-digit number"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>

                {/* WhatsApp */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">WhatsApp Number</label>
                  <input
                    type="tel"
                    name="whatsappNumber"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    placeholder="WhatsApp number"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>

                {/* Student Class */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Class/Grade <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="studentClass"
                    required
                    value={formData.studentClass}
                    onChange={handleChange}
                    placeholder="e.g. Class 10th, 12th"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5">
                {/* Email */}
                <div className="flex flex-col gap-1.5 sm:col-span-1">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@domain.com"
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  />
                </div>

                {/* Branch selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Select Branch <span className="text-red-400">*</span></label>
                  <select
                    name="branch"
                    required
                    value={formData.branch}
                    onChange={handleChange}
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  >
                    {branches.map(b => (
                      <option key={b.id} value={b.name}>{b.name}</option>
                    ))}
                  </select>
                </div>

                {/* Course selection */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Select Course <span className="text-red-400">*</span></label>
                  <select
                    name="course"
                    required
                    value={formData.course}
                    onChange={handleChange}
                    className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                  >
                    {courses.map(c => (
                      <option key={c.id} value={c.title}>{c.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Residential Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter current address"
                  className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wide">Additional message or goals</label>
                <textarea
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about the student's career aspirations or current score goals"
                  className="bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-3.5 py-2.5 rounded-xl outline-none transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-3 border-t border-blue-900/20 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-sm font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all cursor-pointer shadow-md shadow-blue-550/10 disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      Registering...
                    </span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Application
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
