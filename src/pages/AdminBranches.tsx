import React, { useState } from "react";
import { Map, MapPin, Phone, Mail, Compass, Save, Edit, X, Link, Eye } from "lucide-react";
import { Branch } from "../types";

interface AdminBranchesProps {
  branches: Branch[];
  onUpdateBranch: (id: string, branch: Partial<Branch>) => void;
}

export default function AdminBranches({ branches, onUpdateBranch }: AdminBranchesProps) {
  const [activeEditId, setActiveEditId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    mapIframeUrl: "",
    directionsUrl: "",
  });

  const handleStartEdit = (b: Branch) => {
    setFormData({
      name: b.name,
      address: b.address,
      phone: b.phone,
      email: b.email,
      mapIframeUrl: b.mapIframeUrl,
      directionsUrl: b.directionsUrl,
    });
    setActiveEditId(b.id);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateBranch(activeEditId!, formData);
    setActiveEditId(null);
    alert("Branch details successfully updated. Live changes reflected across landing pages.");
  };

  return (
    <div className="space-y-6" id="admin-branches-coordination-panel">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Location & Dual Branch Coordinators</h2>
        <p className="text-xs text-slate-400">Instantly update embedded Google Maps iframe scripts, coordinates links, and phone nodes for Bilaspur and Janjgir.</p>
      </div>

      {/* Editing dialog */}
      {activeEditId && (
        <form onSubmit={handleSave} className="bg-[#03060C] border border-blue-900/60 p-6 rounded-2xl shadow-2xl space-y-4 animate-scale-up" id="branch-mutation-coordinator">
          <div className="flex items-center justify-between border-b border-blue-950 pb-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-cyan-400">Update parameters for {formData.name}</h3>
            <button type="button" onClick={() => setActiveEditId(null)} className="text-slate-500 hover:text-white">✕</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Phone */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Primary Contact Phone *</label>
              <input
                type="text"
                required
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. 9098888246"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3  py-2.5 rounded-lg outline-none font-mono"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Campus Email *</label>
              <input
                type="email"
                required
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. bilaspur@edu.com"
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none font-mono"
              />
            </div>
          </div>

          {/* Address text */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Physical Postal Address *</label>
            <textarea
              required
              rows={2}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Full complex details, landmarks..."
              className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Google map iframe URL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Embedded Google maps iframe (SRC URL only) *</label>
              <input
                type="text"
                required
                name="mapIframeUrl"
                value={formData.mapIframeUrl}
                onChange={handleChange}
                placeholder="https://www.google.com/maps/embed?..."
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none font-mono"
              />
            </div>

            {/* Directions URL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Direct Directions navigation link *</label>
              <input
                type="text"
                required
                name="directionsUrl"
                value={formData.directionsUrl}
                onChange={handleChange}
                placeholder="https://maps.google.com/?q=..."
                className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none font-mono"
              />
            </div>
          </div>

          {/* Buttons controls */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setActiveEditId(null)}
              className="px-5 py-2.5 rounded-xl border border-slate-700 hover:bg-slate-800 text-slate-300 text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-1 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold px-6 py-2.5 rounded-xl text-xs uppercase cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Branch Coordinates
            </button>
          </div>
        </form>
      )}

      {/* Grid listing branches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="branches-admin-visual-grid">
        {branches.map((b) => (
          <div 
            key={b.id} 
            className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl hover:border-cyan-500/20 transition-colors flex flex-col justify-between shadow-xl"
            id={`admin-branch-card-${b.id}`}
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-950 text-cyan-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-white leading-none">{b.name}</h3>
                    <span className="text-[8px] font-mono font-bold text-slate-500 block mt-1 uppercase">LOCATIVE ID: {b.id}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleStartEdit(b)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-blue-900/40 hover:border-cyan-550/20 text-blue-400 hover:bg-blue-950/20 font-bold font-mono text-[11px]"
                  title="Configure physical details/maps"
                >
                  <Edit className="w-3.5 h-3.5" />
                  CONFIG
                </button>
              </div>

              {/* Informative summaries details */}
              <p className="text-xs text-slate-300 font-medium leading-relaxed">{b.address}</p>

              <div className="p-3 bg-[#070D19] border border-blue-950 rounded-xl space-y-2 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-500 font-semibold text-[10px]">
                  <span>VARIABLE</span>
                  <span>PARAMETER METRIC</span>
                </div>
                <div className="flex items-center justify-between border-t border-blue-950 pt-1.5 leading-none">
                  <span className="text-slate-450">CAMPUS PHONE:</span>
                  <strong className="text-slate-200">{b.phone}</strong>
                </div>
                <div className="flex items-center justify-between border-t border-blue-950 pt-1.5 leading-none">
                  <span className="text-slate-450">CAMPUS MAIL:</span>
                  <strong className="text-slate-200">{b.email}</strong>
                </div>
              </div>

              {/* Map Preview check */}
              <div className="h-44 w-full rounded-xl overflow-hidden border border-blue-950/80 relative">
                <iframe src={b.mapIframeUrl} className="w-full h-full border-0 absolute inset-0" title={b.name} loading="lazy" />
              </div>
            </div>

            <div className="pt-4 border-t border-blue-950 mt-4 flex items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="text-[9px] text-slate-500">DIRECTIONS URL CORRELATE:</span>
              <a href={b.directionsUrl} target="_blank" rel="noopener" className="text-cyan-400 hover:underline">
                EXTERNAL MAPS ↗
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
