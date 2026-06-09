import React, { useState } from "react";
import { Image as ImageIcon, Film, ZoomIn, Eye, Layers, Calendar } from "lucide-react";
import { GalleryMedia } from "../types";

interface GalleryProps {
  gallery: GalleryMedia[];
}

export default function Gallery({ gallery }: GalleryProps) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Categories helper
  const categories = ["All", ...Array.from(new Set(gallery.map(g => g.category)))];

  // Filtering list
  const filteredMedia = activeCategory === "All"
    ? gallery
    : gallery.filter(item => item.category === activeCategory);

  return (
    <div className="bg-[#0B1528] pt-12 pb-24 text-slate-100" id="gallery-central-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Title Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-blue-950 border border-blue-800/40 px-3 py-1 rounded-full uppercase font-mono text-[10px] tracking-wider text-cyan-400">
            <ImageIcon className="w-3.5 h-3.5" /> High-Contrast Visual Media Gallery
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Vatika Campus Life</h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Real photos and videos tracking our academic campuses, logic lab sessions, success events, and award archives, updated in real-time by administrators.
          </p>
        </div>

        {/* Dynamic Category Pill Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5" id="gallery-category-filter-bar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              id={`gallery-filter-${cat}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2 rounded-full text-xs font-bold tracking-wider uppercase font-mono transition-all border duration-200 cursor-pointer ${
                activeCategory === cat
                  ? "bg-cyan-500 text-black border-cyan-400 font-extrabold shadow-lg shadow-cyan-500/20"
                  : "bg-[#070D19] text-slate-400 border-blue-950 hover:border-slate-800 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Empty state safeguard */}
        {filteredMedia.length === 0 ? (
          <div className="text-center py-20 bg-[#070D19] rounded-2xl border border-blue-900/10 space-y-3">
            <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
            <h3 className="text-lg font-bold text-slate-300">No Media Files Available</h3>
            <p className="text-xs text-slate-500">Check back later or upload photos in administration portal.</p>
          </div>
        ) : (
          /* Media Responsive Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6" id="gallery-media-grid">
            {filteredMedia.map((media) => {
              const isVideo = media.mediaType === "video" || media.fileName.endsWith(".mp4");
              return (
                <div
                  key={media.id}
                  id={`gallery-card-item-${media.id}`}
                  onClick={() => !isVideo && setLightboxUrl(media.fileUrl)}
                  className="bg-[#070D19] border border-blue-900/30 rounded-2xl overflow-hidden group hover:border-cyan-500/30 transition-all duration-300 shadow-xl relative cursor-pointer"
                >
                  {/* Media Frame wrapper */}
                  <div className="h-64 overflow-hidden relative bg-slate-900 flex items-center justify-center">
                    {isVideo ? (
                      <video 
                        src={media.fileUrl} 
                        className="w-full h-full object-cover" 
                        controls
                        muted
                        playsInline
                      />
                    ) : (
                      <img 
                        src={media.fileUrl} 
                        alt={media.fileName} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 group-hover:brightness-95" 
                      />
                    )}

                    {/* Quick Lightbox Action (Images only) */}
                    {!isVideo && (
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white pointer-events-none">
                        <ZoomIn className="w-8 h-8 text-cyan-400 animate-pulse" />
                      </div>
                    )}

                    {/* Media category tag */}
                    <span className="absolute top-3 left-3 bg-black/75 backdrop-blur-md border border-cyan-500/20 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold text-cyan-300 uppercase shadow-md pointer-events-none">
                      {media.category}
                    </span>

                    {/* Label icon for media type */}
                    <span className="absolute top-3 right-3 bg-black/75 backdrop-blur-md p-1.5 rounded-full border border-blue-900/30 text-white pointer-events-none">
                      {isVideo ? <Film className="w-3.5 h-3.5" /> : <ImageIcon className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                  {/* Details Overlay bar */}
                  <div className="p-4 flex items-center justify-between border-t border-blue-950/60 bg-[#070D19]">
                    <div className="truncate pr-4">
                      <span className="text-[9px] font-mono text-slate-500 block leading-none uppercase">MEDIA FILE</span>
                      <strong className="text-xs text-white block mt-1 truncate leading-none">{media.fileName}</strong>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1 shrink-0 bg-[#0B1528] px-2 py-1 rounded border border-blue-950">
                      <Calendar className="w-3 h-3 text-cyan-400" />
                      {new Date(media.uploadDate).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox pop-up rendering */}
      {lightboxUrl && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in"
          onClick={() => setLightboxUrl(null)}
          id="gallery-fullscreen-lightbox-modal"
        >
          <div className="relative max-w-5xl max-h-[85vh] w-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <img 
              src={lightboxUrl} 
              alt="Fullscreen Zoom View" 
              className="max-w-full max-h-[80vh] object-contain rounded-2xl border border-blue-900/40 shadow-full bg-[#03060C]" 
            />
            <button 
              onClick={() => setLightboxUrl(null)}
              className="absolute -top-12 right-0 bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-full font-bold text-xs uppercase tracking-wide cursor-pointer transition-colors"
            >
              ✕ Close Zoom
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
