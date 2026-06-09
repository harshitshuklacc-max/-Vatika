import React, { useState } from "react";
import { 
  Building, GraduationCap, Phone, ShieldCheck, LayoutDashboard, FileText, 
  HelpCircle, BookOpen, Image, Map, Sparkles, Settings, LogOut, Bell, Check, Trash
} from "lucide-react";
import { AdminNotification } from "../types";

interface DashboardLayoutProps {
  currentTab: string;
  setTab: (tab: string) => void;
  adminUser: string | null;
  logout: () => void;
  notifications: AdminNotification[];
  onMarkRead: (id: string) => void;
  onClearAllNotifs: () => void;
  children: React.ReactNode;
}

export default function DashboardLayout({ 
  currentTab, setTab, adminUser, logout, notifications, onMarkRead, onClearAllNotifs, children 
}: DashboardLayoutProps) {
  const [showNotifBox, setShowNotifBox] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  const menuItems = [
    { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "admin-applications", label: "Applications", icon: FileText, countAttr: "apps" },
    { id: "admin-inquiries", label: "Inquiries", icon: HelpCircle, countAttr: "inqs" },
    { id: "admin-courses", label: "Courses Management", icon: BookOpen },
    { id: "admin-gallery", label: "Gallery Management", icon: Image },
    { id: "admin-branches", label: "Branch Management", icon: Map },
    { id: "admin-ai", label: "AI Advertisement Tool", icon: Sparkles },
    { id: "admin-settings", label: "Website Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#070D19] flex flex-col md:flex-row text-slate-100" id="admin-dashboard-layout">
      
      {/* LEFT SIDEBAR BAR - Highly corporate, styled in deep off-black midnight */}
      <aside className="w-full md:w-64 bg-[#03060C] border-r border-blue-900/30 flex flex-col shrink-0" id="admin-sidebar-navigation">
        {/* Sidebar Header */}
        <div className="p-6 border-b border-blue-900/20 flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white shadow-lg">
            <ShieldCheck className="w-5.5 h-5.5 text-white" />
          </div>
          <div>
            <span className="text-sm font-black text-white leading-none block">EDUHUB CENTRAL</span>
            <span className="text-[9px] text-[#25D366] font-mono leading-none tracking-wider mt-1 block font-bold">ONLINE CONTROL</span>
          </div>
        </div>

        {/* Dynamic Nav Menu */}
        <div className="p-4 flex-1 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidebar-tab-${item.id}`}
                onClick={() => setTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold tracking-wide uppercase font-mono transition-all duration-200 ${
                  isActive
                    ? "bg-blue-950/60 text-cyan-400 border border-cyan-500/20 shadow-md shadow-cyan-500/5"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Logout bottom trigger */}
        <div className="p-4 border-t border-blue-900/20 bg-[#03060C]">
          <div className="p-3.5 mb-3 bg-[#070D19] rounded-xl border border-blue-950/80 flex items-center justify-between">
            <div className="truncate pr-2">
              <span className="text-[9px] font-mono text-slate-500 block leading-none">SIGNED ACCOUNT</span>
              <strong className="text-xs text-white truncate block mt-1 leading-none">{adminUser || "Administrator"}</strong>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] shrink-0"></span>
          </div>
          
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-950/20 text-xs font-bold tracking-wider font-mono uppercase transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Kill Session
          </button>
        </div>
      </aside>

      {/* RIGHT MAIN MAIN PANEL */}
      <main className="flex-1 flex flex-col min-w-0" id="admin-main-panel-view">
        
        {/* TOP BAR BAR */}
        <header className="h-20 bg-[#03060C] border-b border-blue-900/20 px-6 sm:px-8 flex items-center justify-between shrink-0 relative z-30">
          <div>
            <h1 className="text-lg font-black text-white tracking-tight flex items-center gap-1.5 uppercase font-mono text-sm">
              <GraduationCap className="w-5.5 h-5.5 text-blue-500" />
              बालVatika Administration Platform
            </h1>
            <p className="text-xs text-slate-400 font-medium">Control courses, media folders, students databases, locate coordinates, & AI copy generator.</p>
          </div>

          {/* Notifications drop controller */}
          <div className="relative">
            <button
              onClick={() => setShowNotifBox(!showNotifBox)}
              className="relative p-2.5 rounded-xl bg-blue-950/30 border border-blue-900/30 hover:border-cyan-500/30 text-slate-300 hover:text-white transition-colors"
              id="topbar-notifications-bell"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-cyan-500 text-black text-[9px] font-mono font-black w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification drop panel */}
            {showNotifBox && (
              <div 
                className="absolute right-0 mt-3 w-80 bg-[#070D19] border border-blue-900/60 rounded-xl shadow-2xl overflow-hidden py-1 z-50 animate-scale-up"
                id="topbar-notifications-dropdown"
              >
                <div className="px-4 py-3 bg-[#03060C] border-b border-blue-900/20 flex items-center justify-between text-xs font-bold font-mono">
                  <span className="text-white">NOTIFICATIONS ({unreadCount})</span>
                  {notifications.length > 0 && (
                    <button 
                      onClick={() => {
                        onClearAllNotifs();
                        setShowNotifBox(false);
                      }}
                      className="text-red-400 hover:text-red-300 flex items-center gap-0.5"
                    >
                      CLEAR ALL
                    </button>
                  )}
                </div>

                <div className="max-h-72 overflow-y-auto divide-y divide-blue-950">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      No active notifications.
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div 
                        key={notif.id} 
                        className={`p-3 text-xs flex items-start gap-2.5 transition-colors ${notif.read ? 'bg-[#070D19]' : 'bg-[#0B1528] border-l-2 border-cyan-400'}`}
                      >
                        <div className="flex-1 space-y-1">
                          <p className="text-slate-200 leading-normal">{notif.message}</p>
                          <span className="text-[9px] text-slate-500 font-mono font-semibold block">{new Date(notif.date).toLocaleTimeString()}</span>
                        </div>
                        {!notif.read && (
                          <button
                            onClick={() => onMarkRead(notif.id)}
                            className="p-1 rounded bg-[#03060C] border border-blue-900/40 text-[#25D366] hover:bg-emerald-950 transition-colors shrink-0"
                            title="Acknowledge Alert"
                          >
                            <Check className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto bg-[#070D19]/40 relative z-10">
          {children}
        </div>
      </main>
    </div>
  );
}
