import React from "react";
import { 
  Building, GraduationCap, Phone, FileText, HelpCircle, Image, Map, Sparkles, 
  Settings, Clock, Bell, ArrowRight, UserCheck, AlertCircle, Compass
} from "lucide-react";
import { Branch, Course, Inquiry, Application, GalleryMedia, AdminNotification } from "../types";

interface AdminDashboardProps {
  branches: Branch[];
  courses: Course[];
  inquiries: Inquiry[];
  applications: Application[];
  gallery: GalleryMedia[];
  notifications: AdminNotification[];
  setTab: (tab: string) => void;
}

export default function AdminDashboard({ 
  branches, courses, inquiries, applications, gallery, notifications, setTab 
}: AdminDashboardProps) {
  
  const stats = [
    { label: "Active Courses", value: courses.length, icon: BookOpenColor, tab: "admin-courses", color: "from-blue-600 to-indigo-600" },
    { label: "Admission Queries", value: applications.length, icon: FileText, tab: "admin-applications", color: "from-emerald-600 to-teal-600" },
    { label: "General Inquiries", value: inquiries.length, icon: HelpCircle, tab: "admin-inquiries", color: "from-violet-600 to-purple-600" },
    { label: "Media Gallery Files", value: gallery.length, icon: Image, tab: "admin-gallery", color: "from-pink-600 to-rose-600" },
    { label: "Dual Branches", value: branches.length, icon: Map, tab: "admin-branches", color: "from-amber-600 to-orange-600" },
  ];

  return (
    <div className="space-y-8" id="admin-dashboard-view">
      {/* Alert Panel showing unread notification ticker count */}
      {notifications.filter(n => !n.read).length > 0 && (
        <div className="bg-[#0B1528] border border-cyan-550/30 p-4.5 rounded-2xl flex items-center justify-between shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950 text-cyan-400 animate-pulse">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Unacknowledged Student Registrations Detected</h4>
              <p className="text-xs text-slate-400 mt-1">
                You have **{notifications.filter(n => !n.read).length}** unconfirmed enrollment alerts awaiting review.
              </p>
            </div>
          </div>
          <button
            onClick={() => setTab("admin-applications")}
            className="flex items-center gap-1.5 text-xs text-cyan-400 font-extrabold hover:text-cyan-300 font-mono uppercase"
          >
            Review applications <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6" id="dashboard-statistics-grid">
        {stats.map((st, idx) => {
          const Icon = st.icon;
          return (
            <div 
              key={idx}
              onClick={() => setTab(st.tab)}
              className="bg-[#03060C] border border-blue-900/30 hover:border-cyan-500/20 rounded-2xl p-5 shadow-xl hover:-translate-y-1 transition-all hover:shadow-[#0B1528]/80 cursor-pointer flex flex-col justify-between"
              id={`dashboard-stat-card-${st.tab}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-wide">{st.label}</span>
                  <span className="text-3xl font-black text-white block mt-1 font-mono tracking-tight">{st.value}</span>
                </div>
                <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${st.color} text-white flex items-center justify-center shadow-lg shadow-black/40`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="pt-4 border-t border-blue-950/60 mt-4 flex items-center justify-between text-[11px] font-mono font-bold text-slate-400 hover:text-cyan-450">
                <span>MANAGE UNIT</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Applications Feed Widget */}
        <div className="lg:col-span-2 bg-[#03060C] border border-blue-900/30 rounded-2xl p-6 shadow-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-blue-950 pb-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200 flex items-center gap-2">
              <UserCheck className="w-4.5 h-4.5 text-cyan-400" /> Recent Admission Records
            </h3>
            <button 
              onClick={() => setTab("admin-applications")}
              className="text-xs text-cyan-400 hover:text-cyan-300 font-bold underline cursor-pointer"
            >
              Export & Filter
            </button>
          </div>

          <div className="space-y-4 overflow-y-auto max-h-96 pr-2">
            {applications.length === 0 ? (
              <div className="text-center py-12 text-xs text-slate-500">No student applicants yet. Click Apply Now on home section to seed.</div>
            ) : (
              applications.slice(0, 5).map((app) => (
                <div 
                  key={app.id} 
                  className="bg-[#070D19] border border-blue-950 p-4 rounded-xl flex items-center justify-between gap-4 hover:-translate-x-0.5 transition-transform"
                >
                  <div className="space-y-1">
                    <h4 className="text-sm font-extrabold text-white">{app.studentName}</h4>
                    <p className="text-xs text-slate-400">{app.studentClass} • {app.course} • <strong className="text-slate-300 font-medium">{app.branch}</strong></p>
                    <span className="text-[10px] font-mono text-slate-500 block">Submitted: {new Date(app.date).toLocaleDateString()}</span>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase font-mono tracking-wide ${
                      app.status === "New" ? "bg-cyan-500/10 text-cyan-400 border border-cyan-550/25" :
                      app.status === "Admitted" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-550/25" :
                      "bg-slate-800 text-slate-400"
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Short-cut Quick actions panel */}
        <div className="bg-[#03060C] border border-blue-900/30 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-blue-950 pb-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200 flex items-center gap-2">
              <Compass className="w-4.5 h-4.5 text-cyan-400" /> Platform Quick Triggers
            </h3>
          </div>

          <div className="space-y-3 font-mono text-xs font-bold">
            <button
              onClick={() => setTab("admin-ai")}
              className="w-full flex items-center justify-between p-3.5 bg-blue-950/20 hover:bg-blue-950/40 text-cyan-300 hover:text-cyan-200 border border-cyan-500/20 rounded-xl transition-all"
            >
              <span>GENERATE INSTAGRAM CAMPAIGNS</span>
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
            </button>
            
            <button
              onClick={() => setTab("admin-ai")}
              className="w-full flex items-center justify-between p-3.5 bg-purple-950/20 hover:bg-purple-950/40 text-purple-300 hover:text-purple-200 border border-purple-500/20 rounded-xl transition-all"
            >
              <span>PRODUCE FLUX PROMO IMAGES</span>
              <Image className="w-4 h-4 text-purple-400" />
            </button>

            <button
              onClick={() => setTab("admin-gallery")}
              className="w-full flex items-center justify-between p-3.5 bg-[#070D19] hover:bg-slate-900 text-slate-300 hover:text-white border border-blue-950 rounded-xl transition-all text-left"
            >
              <span>DRAG & DROP CAMPAIGN PHOTOS</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => setTab("admin-settings")}
              className="w-full flex items-center justify-between p-3.5 bg-[#070D19] hover:bg-slate-900 text-slate-300 hover:text-white border border-blue-950 rounded-xl transition-all text-left"
            >
              <span>UPDATE EMERGENCY LOGO/PHONES</span>
              <Settings className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 rounded-xl bg-[#070D19] border border-blue-950/80 text-[10px] text-slate-500 font-mono space-y-1">
            <strong>SYSTEM COORDINATION:</strong>
            <p>Database synchronization runs automatically. File attachments of base64 format are saved locally and streamed instantly to production endpoints.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Color maps fallback definitions
const BookOpenColor = GraduationCap;
