import React, { useState } from "react";
import { Save, Settings, Info, Trophy, Sparkles, Volume2, Link, Phone, Instagram } from "lucide-react";
import { WebsiteSettings } from "../types";

interface AdminSettingsProps {
  settings: WebsiteSettings;
  onUpdateSettings: (settings: Partial<WebsiteSettings>) => void;
}

export default function AdminSettings({ settings, onUpdateSettings }: AdminSettingsProps) {
  const [formData, setFormData] = useState({
    tagline: settings.tagline,
    aboutOverview: settings.aboutOverview,
    mission: settings.mission,
    vision: settings.vision,
    contactNumber: settings.contactNumber,
    whatsappNumber: settings.whatsappNumber,
    instagramLink: settings.instagramLink,
    footerText: settings.footerText,
    achievements: settings.achievements,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings(formData);
    alert("Website configurations written completely. Live endpoints updated on client browsers.");
  };

  return (
    <div className="space-y-6" id="admin-settings-panel-view">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Website Global Configurations</h2>
        <p className="text-xs text-slate-400">Manage brand taglines, about summaries, mission declarations, and helpline contact links directly without touching code.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Core Form Section */}
        <form onSubmit={handleSave} className="lg:col-span-2 bg-[#03060C] border border-blue-900/30 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6" id="settings-modification-form">
          <div className="flex items-center gap-2 border-b border-blue-950 pb-3 h-8">
            <Settings className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Global Properties Panel</h3>
          </div>

          {/* Slogans tagline */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
              <Volume2 className="w-4 h-4 text-cyan-400 mr-0.5" /> Tagline / Slogan *
            </label>
            <input
              type="text"
              required
              name="tagline"
              value={formData.tagline}
              onChange={handleChange}
              className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none focus:border-cyan-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* contactNumber */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
                <Phone className="w-4 h-4 text-cyan-400 mr-0.5 animate-bounce" /> Primary Contact *
              </label>
              <input
                type="text"
                required
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none font-mono"
              />
            </div>

            {/* instagramLink */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
                <Instagram className="w-4 h-4 text-pink-400 mr-0.5" /> Instagram profile handle *
              </label>
              <input
                type="text"
                required
                name="instagramLink"
                value={formData.instagramLink}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* whatsappNumber */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide">WhatsApp Number *</label>
              <input
                type="text"
                required
                name="whatsappNumber"
                value={formData.whatsappNumber}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none font-mono"
              />
            </div>

            {/* footerText */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide">Footer Copy Text *</label>
              <input
                type="text"
                required
                name="footerText"
                value={formData.footerText}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none"
              />
            </div>
          </div>

          {/* About Overview */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
              <Info className="w-4 h-4 text-cyan-400 mr-0.5" /> Institutional History Sagas (Home Page & About Us) *
            </label>
            <textarea
              required
              rows={4}
              name="aboutOverview"
              value={formData.aboutOverview}
              onChange={handleChange}
              className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none resize-none leading-relaxed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Mission */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
                <Trophy className="w-4 h-4 text-cyan-400 mr-0.5" /> Strategic Mission Brief *
              </label>
              <textarea
                required
                rows={3}
                name="mission"
                value={formData.mission}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none resize-none leading-relaxed"
              />
            </div>

            {/* Vision */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-350 uppercase tracking-wide flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-cyan-400 mr-0.5" /> Strategic Vision Statement *
              </label>
              <textarea
                required
                rows={3}
                name="vision"
                value={formData.vision}
                onChange={handleChange}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Achievements */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-slate-350 uppercase tracking-wide">Key Achievements Record Summary *</label>
            <input
              type="text"
              required
              name="achievements"
              value={formData.achievements}
              onChange={handleChange}
              className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-4 py-3 rounded-xl outline-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-3 border-t border-blue-950 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-lg shadow-blue-500/10"
              id="save-settings-btn"
            >
              <Save className="w-4.5 h-4.5" />
              Save Global Configurations
            </button>
          </div>
        </form>
 
        {/* Informational Help Column */}
        <div className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl h-fit space-y-4">
          <div className="border-b border-blue-950 pb-2">
            <h4 className="text-sm font-bold uppercase font-mono text-cyan-400">Configurations Help</h4>
          </div>
          
          <div className="text-xs text-slate-400 leading-relaxed space-y-3 font-mono">
            <div>
              <strong className="text-slate-200">TACTFUL PERSISTENCE:</strong>
              <p className="mt-1">All changes are instantly committed to `data/db.json` which is fully persistent and survives deployments and cloud container restarts.</p>
            </div>
            
            <div>
              <strong className="text-slate-200">ROUTER SYNCING:</strong>
              <p className="mt-1">WhatsApp and Phone widgets will automatically bind to the updated settings instantly without manual server cache restarts.</p>
            </div>

            <div className="p-3 bg-[#070D19] border border-blue-950 rounded-lg text-[10px] text-slate-500 space-y-1">
              <strong>SYSTEM:</strong>
              <p>Security validation parameters check for XSS and SQL injection natively on backend routers.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
