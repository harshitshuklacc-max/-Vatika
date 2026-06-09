import React from "react";
import { GraduationCap, Phone, Mail, MapPin, Instagram, ShieldAlert, Laptop } from "lucide-react";
import { WebsiteSettings, Branch } from "../types";

interface FooterProps {
  setTab: (tab: string) => void;
  settings: WebsiteSettings;
  branches: Branch[];
}

export default function Footer({ setTab, settings, branches }: FooterProps) {
  return (
    <footer className="bg-[#03060C] border-t border-blue-900/40 text-slate-400 py-16 px-4 md:px-8 mt-auto" id="main-application-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Branch / Branding */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
              <GraduationCap className="w-5.5 h-5.5" />
            </div>
            <span className="text-lg font-extrabold text-white tracking-tight">
              बाल<span className="text-cyan-400">Vatika</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            {settings.tagline}. High-caliber learning foundations and specialized coaching for board preparation and competitive excellence.
          </p>
          
          <div className="flex items-center gap-4 pt-2">
            <a
              href={`https://instagram.com/${settings.instagramLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-9 h-9 rounded-full bg-blue-950 hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-500 hover:text-white text-slate-400 transition-all shadow-md shadow-black/40"
              id="instagram-social-trigger"
            >
              <Instagram className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Navigation links */}
        <div>
          <h3 className="text-sm font-bold tracking-wider uppercase text-slate-200 mb-5">Quick Access</h3>
          <ul className="space-y-3 text-sm">
            {[
              { id: "home", label: "Homepage Overview" },
              { id: "about", label: "Our Story & Vision" },
              { id: "courses", label: "Explore Courses" },
              { id: "gallery", label: "Institute Gallery" },
              { id: "locate-us", label: "Locate Us" },
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => setTab(link.id)}
                  className="hover:text-cyan-400 transition-colors cursor-pointer text-left font-medium"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Both Branches Info */}
        <div className="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-slate-200 mb-5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400" /> 
              Bilaspur Campus
            </h3>
            <p className="text-sm leading-relaxed text-slate-400 font-medium mb-3">
              Vasudev Complex<br />
              Sarkanda<br />
              Bilaspur, Chhattisgarh
            </p>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <a href="tel:9098888246" className="hover:text-cyan-300 transition-colors flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-500" />
                +91 90988 88246
              </a>
              <span className="flex items-center gap-2 text-slate-500">
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                info.bsp@balvatika.edu
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold tracking-wider uppercase text-slate-200 mb-5 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-cyan-400" /> 
              Janjgir Campus
            </h3>
            <p className="text-sm leading-relaxed text-slate-400 font-medium mb-3">
              DD Plaza<br />
              Janjgir<br />
              Chhattisgarh
            </p>
            <div className="flex flex-col gap-2 font-mono text-xs">
              <a href="tel:9098888246" className="hover:text-cyan-300 transition-colors flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-blue-500" />
                +91 90988 88246
              </a>
              <span className="flex items-center gap-2 text-slate-500">
                <Mail className="w-3.5 h-3.5 text-blue-500" />
                info.jjr@balvatika.edu
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-blue-900/20 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-slate-500">
        <div>
          <p>{settings.footerText}</p>
          <p className="mt-1">Designed with professional-grade Dark Blue + Black parameters.</p>
        </div>
        
        {/* Footer Admin Trigger */}
        <div className="flex items-center gap-4">
          <button
            id="footer-admin-login-link"
            onClick={() => setTab("admin-login")}
            className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors uppercase font-mono tracking-wider font-semibold border-b border-dashed border-slate-700 pb-0.5 hover:border-cyan-500/40"
          >
            <ShieldAlert className="w-3.5 h-3.5 text-cyan-400" />
            Institution Access
          </button>
        </div>
      </div>
    </footer>
  );
}
