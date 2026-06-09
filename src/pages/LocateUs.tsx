import React from "react";
import { MapPin, Phone, Mail, Compass, Clock, ShieldAlert, Navigation2 } from "lucide-react";
import { Branch } from "../types";

interface LocateUsProps {
  branches: Branch[];
}

export default function LocateUs({ branches }: LocateUsProps) {
  return (
    <div className="bg-[#0B1528] pt-12 pb-24 text-slate-100" id="locate-us-maps-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-950 border border-blue-800/40 px-3 py-1 rounded-full uppercase font-mono text-[10px] tracking-wider text-cyan-400">
            <Compass className="w-3.5 h-3.5" /> GPS Coordinates & Local Routes
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Our Local Branch Networks</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            बालVatika represents a highly structured counseling atmosphere with major campuses running across **Sarkanda, Bilaspur** and **DD Plaza, Janjgir** in Chhattisgarh.
          </p>
        </div>

        {/* Branches Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12" id="branches-integration-layout">
          {branches.map((branch) => (
            <div 
              key={branch.id} 
              className="bg-[#070D19] rounded-2xl overflow-hidden border border-blue-900/40 shadow-2xl flex flex-col justify-between"
              id={`locate-page-panel-${branch.id}`}
            >
              {/* Branch Content Box */}
              <div className="p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-4 rounded-xl bg-blue-950 text-cyan-300">
                    <MapPin className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white">{branch.name}</h3>
                    <p className="text-slate-300 mt-2 text-sm leading-relaxed font-semibold">{branch.address}</p>
                  </div>
                </div>

                {/* Embedded Map Frame */}
                <div className="h-72 w-full rounded-xl overflow-hidden border border-blue-900/40 shadow-inner bg-[#03060C] relative">
                  <iframe 
                    src={branch.mapIframeUrl} 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title={branch.name}
                    id={`locate-map-iframe-element-${branch.id}`}
                  ></iframe>
                </div>

                {/* General Timing / Contacts Information */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                  <div className="p-4 bg-[#0B1528] rounded-xl border border-blue-950">
                    <span className="text-slate-500 font-bold block">CALL NOW</span>
                    <a href={`tel:${branch.phone}`} className="text-white font-extrabold block truncate mt-1 hover:text-cyan-400">
                      +91 {branch.phone}
                    </a>
                  </div>
                  <div className="p-4 bg-[#0B1528] rounded-xl border border-blue-950">
                    <span className="text-slate-500 font-bold block">TIMINGS</span>
                    <span className="text-slate-300 font-semibold block truncate mt-1">
                      08:00 AM - 07:00 PM
                    </span>
                  </div>
                  <div className="p-4 bg-[#0B1528] rounded-xl border border-blue-950">
                    <span className="text-slate-500 font-bold block">CAMPUS MAIL</span>
                    <span className="text-slate-300 font-bold block truncate mt-1">
                      {branch.email}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons footer */}
              <div className="bg-[#03060C] px-8 py-5 border-t border-blue-950 flex flex-col sm:flex-row items-center justify-between gap-4">
                <a 
                  href={branch.directionsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-bold uppercase tracking-wider font-mono bg-blue-950/40 px-4 py-2.5 rounded-xl border border-blue-900/20"
                >
                  <Navigation2 className="w-4 h-4 fill-cyan-400" />
                  Route in Google Maps
                </a>

                <button
                  onClick={() => {
                    const event = new CustomEvent("open-admission-modal");
                    window.dispatchEvent(event);
                  }}
                  className="w-full sm:w-auto text-xs bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-6 py-2.5 rounded-xl text-center shadow-md transition-all cursor-pointer"
                >
                  Enroll at this Campus
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* General Guidelines Ticker / Alert info */}
        <div className="bg-[#070D19] border border-blue-900/40 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 text-xs">
          <div className="w-10 h-10 rounded-full bg-cyan-950 border border-cyan-500/10 flex items-center justify-center shrink-0 text-cyan-400">
            <Clock className="w-5 h-5 animate-spin" style={{ animationDuration: "12s" }} />
          </div>
          <div>
            <h4 className="font-bold text-white text-sm">Vatika Central Timing Coordinates</h4>
            <p className="text-slate-400 mt-1">
              Both Bilaspur other Janjgir coaching center departments function strictly Monday to Saturday. Admission registries and phone counseling lines (9098888246) are operated on Sundays as well.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
