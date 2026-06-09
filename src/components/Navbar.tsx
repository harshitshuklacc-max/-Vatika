import React, { useState } from "react";
import { Menu, X, ShieldAlert, GraduationCap, Phone, MapPin, Image as ImageIcon, BookOpen, Sparkles, Building } from "lucide-react";
import { WebsiteSettings } from "../types";

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  settings: WebsiteSettings;
  isAdmin: boolean;
  logout: () => void;
}

export default function Navbar({ currentTab, setTab, settings, isAdmin, logout }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Logo render helper representing BALVatika beautifully
  const renderLogo = () => {
    return (
      <div 
        onClick={() => setTab("home")} 
        className="flex items-center gap-2.5 cursor-pointer group"
        id="navbar-logo-trigger"
      >
        <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-all duration-300">
          <GraduationCap className="w-6 h-6" />
          <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-cyan-400 border-2 border-[#0B1528] flex items-center justify-center">
            <span className="text-[8px] font-bold text-black">V</span>
          </div>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-extrabold tracking-tight text-white font-sans group-hover:text-cyan-300 transition-colors">
            बाल<span className="text-cyan-400 font-medium">Vatika</span>
          </span>
          <span className="text-[9px] text-slate-400 tracking-wider uppercase font-mono font-bold leading-none">
            Learning Hub
          </span>
        </div>
      </div>
    );
  };

  const navItems = [
    { id: "home", label: "Home", icon: Building },
    { id: "about", label: "Our Story", icon: Sparkles },
    { id: "courses", label: "Courses", icon: BookOpen },
    { id: "gallery", label: "Gallery", icon: ImageIcon },
    { id: "locate-us", label: "Locate Us", icon: MapPin },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#070D19]/95 backdrop-blur-md border-b border-blue-900/40 shadow-lg shadow-[#03060C]/50" id="main-navigation-menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Section */}
          <div className="flex-shrink-0">
            {renderLogo()}
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => setTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-cyan-400 bg-blue-950/40 border border-cyan-500/20"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/30"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400" : "text-slate-400"}`} />
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Desktop Call To Action & Admin Controls */}
          <div className="hidden md:flex items-center gap-3">
            {isAdmin ? (
              <div className="flex items-center gap-3 bg-blue-950/60 border border-blue-800/40 px-3.5 py-1.5 rounded-lg">
                <span className="text-xs text-cyan-400 font-mono font-semibold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  ADMIN PORTAL
                </span>
                <button
                  onClick={() => setTab("admin-dashboard")}
                  className="text-xs bg-cyan-500 hover:bg-cyan-400 text-black px-2.5 py-1 rounded-md font-semibold transition-colors"
                >
                  Dashboard
                </button>
                <button
                  onClick={logout}
                  className="text-xs border border-red-500/40 text-red-400 hover:bg-red-950/40 px-2.5 py-1 rounded-md font-medium transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                id="header-admin-login-link"
                onClick={() => setTab("admin-login")}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-slate-700 hover:border-cyan-500/40 hover:text-cyan-400 text-slate-400 text-xs font-semibold tracking-wide transition-all uppercase font-mono"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Admin Portal
              </button>
            )}

            <button
              id="header-apply-admission-trigger"
              onClick={() => {
                const event = new CustomEvent("open-admission-modal");
                window.dispatchEvent(event);
              }}
              className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-md shadow-blue-500/10 hover:shadow-cyan-500/20 px-5.5 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all group"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Apply Now <span className="group-hover:translate-x-1 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-white/10 translate-y-full hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => {
                const event = new CustomEvent("open-admission-modal");
                window.dispatchEvent(event);
              }}
              className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-extrabold"
            >
              Apply Now
            </button>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              id="mobile-navigation-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="md:hidden bg-[#070D19] border-b border-blue-900/60 py-4 px-2 space-y-1" id="mobile-navigation-drawer">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-${item.id}`}
                onClick={() => {
                  setTab(item.id);
                  setIsOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-[15px] font-semibold transition-all ${
                  isActive
                    ? "text-cyan-400 bg-blue-950/60 border border-cyan-500/20"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                <Icon className="w-5 h-5 text-slate-400" />
                {item.label}
              </button>
            );
          })}

          <div className="pt-4 pb-2 border-t border-blue-950/80 px-4 space-y-3">
            {isAdmin ? (
              <div className="space-y-2">
                <div className="text-xs text-cyan-400 font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                  ADMIN PORTAL SESSION
                </div>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setTab("admin-dashboard");
                      setIsOpen(false);
                    }}
                    className="w-full text-center bg-cyan-500 text-black py-2.5 rounded-xl font-bold text-sm"
                  >
                    Admin Dashboard
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    className="w-full text-center border border-red-500/50 text-red-400 py-2.5 rounded-xl font-bold text-sm"
                  >
                    Logout Admin
                  </button>
                </div>
              </div>
            ) : (
              <button
                id="mobile-admin-login-link"
                onClick={() => {
                  setTab("admin-login");
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 border border-slate-800 rounded-xl text-slate-400 text-sm font-semibold tracking-wider font-mono uppercase"
              >
                <ShieldAlert className="w-4 h-4 text-orange-400" />
                Admin Portal
              </button>
            )}
            
            <div className="flex items-center gap-2 text-slate-400 font-mono text-xs justify-center pt-2">
              <Phone className="w-3.5 h-3.5 text-cyan-400" />
              <span>Contact Support: <span className="text-white font-bold">{settings.contactNumber}</span></span>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
