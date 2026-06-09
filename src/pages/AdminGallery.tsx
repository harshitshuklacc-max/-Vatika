import React, { useState, useRef } from "react";
import { Upload, X, Trash2, Image as ImageIcon, Film, Plus, Send, AlertCircle, RefreshCw } from "lucide-react";
import { GalleryMedia } from "../types";

interface AdminGalleryProps {
  gallery: GalleryMedia[];
  onUploadMedia: (media: Omit<GalleryMedia, "id" | "uploadDate">) => void;
  onDeleteMedia: (id: string) => void;
}

export default function AdminGallery({ gallery, onUploadMedia, onDeleteMedia }: AdminGalleryProps) {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<{ name: string; type: string; base64: string }[]>([]);
  const [uploadCategory, setUploadCategory] = useState("Infrastructure");
  const [customCategory, setCustomCategory] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ["Infrastructure", "Classrooms", "Campus Events", "Achievers Spot", "Promotional"];

  // Base64 helper converter
  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleFiles = async (filesList: FileList) => {
    const loadedFiles = [];
    for (let i = 0; i < filesList.length; i++) {
      const file = filesList[i];
      if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
        alert("Only image or video files can be deposited.");
        continue;
      }
      try {
        const base64 = await convertToBase64(file);
        loadedFiles.push({
          name: file.name,
          type: file.type.startsWith("video/") ? "video" : "image",
          base64
        });
      } catch (err) {
        console.error("Base64 reading error: ", err);
      }
    }
    setSelectedFiles(prev => [...prev, ...loadedFiles]);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await handleFiles(e.target.files);
    }
  };

  const handleRemoveSelectedFile = (idx: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== idx));
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedFiles.length === 0) return;
    setUploading(true);

    const activeCategory = uploadCategory === "Custom" ? customCategory : uploadCategory;
    if (!activeCategory) {
      alert("Please specify a valid media category.");
      setUploading(false);
      return;
    }

    try {
      // Stream each file sequentially or post them to bulk upload
      for (const item of selectedFiles) {
        // Post base64 payload to backend upload handler
        const response = await fetch("/api/gallery/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: item.name,
            mediaType: item.type,
            category: activeCategory,
            fileData: item.base64
          })
        });

        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.error || "Failed to save file binary to uploads folder");
        }

        const data = await response.json();
        // Trigger parent state update callback
        onUploadMedia({
          fileName: data.fileName,
          mediaType: data.mediaType as "image" | "video",
          category: data.category,
          fileUrl: data.fileUrl
        });
      }

      // Success resetting
      setSelectedFiles([]);
      setCustomCategory("");
      window.dispatchEvent(new CustomEvent("refresh-data")); // refresh view details
      alert(`Success: ${selectedFiles.length} files successfully written & persistent inside public/uploads`);
    } catch (err: any) {
      alert("Media deposit error: " + err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-8" id="admin-media-manager-portal">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Durable Gallery Files Vault</h2>
        <p className="text-xs text-slate-400">Upload campus slides, achievers logs, classroom photos, and promotional banners. Media files persist indefinitely.</p>
      </div>

      {/* Grid: Upload Pane + Existing Items Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Bulk upload form panel */}
        <div className="lg:col-span-1 bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl space-y-5" id="upload-deposit-card">
          <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Bulk Media Deposit Form</h3>
          
          <form onSubmit={handleUploadSubmit} className="space-y-4">
            
            {/* Drag and Drop Box */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`h-40 rounded-xl border-2 border-dashed flex flex-col items-center justify-center p-4 text-center cursor-pointer transition-all ${
                dragActive 
                  ? "border-cyan-400 bg-cyan-950/15" 
                  : "border-blue-900/40 hover:border-blue-800 bg-[#070D19]/40"
              }`}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                multiple
                accept="image/*,video/*"
                onChange={handleFileChange}
                className="hidden" 
              />
              <Upload className="w-8 h-8 text-cyan-400 animate-bounce" />
              <span className="text-xs text-white font-bold block mt-3 select-none">Drag files here or click to select</span>
              <span className="text-[10px] text-slate-500 block mt-1 font-mono">JPG, PNG, GIF, MP4 (Max file limits)</span>
            </div>

            {/* Selected files preview block */}
            {selectedFiles.length > 0 && (
              <div className="bg-[#070D19] border border-blue-950 p-4 rounded-xl space-y-2 max-h-36 overflow-y-auto">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-bold border-b border-blue-950 pb-1.5">
                  <span>DEPOT QUEUE ({selectedFiles.length})</span>
                  <button type="button" onClick={() => setSelectedFiles([])} className="text-red-400">CLEAR</button>
                </div>
                {selectedFiles.map((f, i) => (
                  <div key={i} className="flex items-center justify-between text-[11px] gap-2">
                    <span className="text-slate-300 truncate flex items-center gap-1">
                      {f.type === "video" ? <Film className="w-3.5 h-3.5 text-blue-400" /> : <ImageIcon className="w-3.5 h-3.5 text-cyan-400" />}
                      {f.name}
                    </span>
                    <button type="button" onClick={() => handleRemoveSelectedFile(i)} className="text-slate-500 hover:text-white">✕</button>
                  </div>
                ))}
              </div>
            )}

            {/* Category selection */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Media Collection Category</label>
              <select
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value)}
                className="bg-[#070D19] border border-blue-900/40 text-xs text-slate-200 px-3 py-2.5 rounded-lg outline-none font-mono font-bold"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
                <option value="Custom">Custom Group Name</option>
              </select>
            </div>

            {/* Custom Category text */}
            {uploadCategory === "Custom" && (
              <div className="flex flex-col gap-1.5 animate-scale-up">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Group Designation Name *</label>
                <input
                  type="text"
                  required
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="e.g. Science Labs"
                  className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3 py-2.5 rounded-lg outline-none"
                />
              </div>
            )}

            {/* Run submit */}
            <button
              type="submit"
              disabled={selectedFiles.length === 0 || uploading}
              className="w-full h-11 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-6 rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-md"
            >
              {uploading ? (
                <span className="flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4 animate-spin" /> Stream-depositing binary...
                </span>
              ) : (
                <>
                  <Send className="w-4.5 h-4.5" />
                  Deposit {selectedFiles.length} files to server
                </>
              )}
            </button>
          </form>
        </div>

        {/* Dynamic Media catalog viewer & delete manager */}
        <div className="lg:col-span-2 bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl flex flex-col space-y-4">
          <div className="flex items-center justify-between border-b border-blue-950 pb-3">
            <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Deposited Files Library ({gallery.length})</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 max-h-[500px] overflow-y-auto pr-2">
            {gallery.length === 0 ? (
              <div className="col-span-full py-20 text-center text-xs text-slate-500">No media uploaded yet. Use the left upload deposit pane.</div>
            ) : (
              gallery.map((media) => {
                const isVideo = media.mediaType === "video" || media.fileName.endsWith(".mp4");
                return (
                  <div 
                    key={media.id} 
                    className="p-2.5 bg-[#070D19] border border-blue-950 rounded-xl relative group flex flex-col justify-between"
                  >
                    <div className="h-32 rounded-lg overflow-hidden relative bg-slate-950 flex items-center justify-center">
                      {isVideo ? (
                        <video src={media.fileUrl} className="w-full h-full object-cover" controls muted />
                      ) : (
                        <img src={media.fileUrl} alt={media.fileName} className="w-full h-full object-cover" />
                      )}
                      
                      {/* Trash action */}
                      <button
                        onClick={() => {
                          if (confirm(`Purge media ${media.fileName}? Real files inside public/uploads are purged too.`)) {
                            onDeleteMedia(media.id);
                          }
                        }}
                        className="absolute top-2 right-2 bg-black/80 hover:bg-red-950 text-red-400 p-1.5 rounded-lg border border-red-500/20 shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete file permanently"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      
                      <span className="absolute bottom-2 left-2 bg-black/75 px-1.5 py-0.5 rounded text-[8px] font-mono font-bold text-cyan-300 uppercase">
                        {media.category}
                      </span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[10px] text-white font-mono font-bold block truncate" title={media.fileName}>
                        {media.fileName}
                      </span>
                      <span className="text-[8px] text-slate-500 font-mono block mt-1">Uploaded: {new Date(media.uploadDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
