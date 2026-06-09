import React, { useState, useEffect } from "react";
import { 
  Sparkles, Image as ImageIcon, Send, Copy, ArrowRight, Download, History, 
  RefreshCw, ClipboardCheck, AlertCircle, Save, CheckCircle
} from "lucide-react";

interface AIAdHistoryItem {
  id: string;
  prompt: string;
  category: string;
  content: string;
  date: string;
}

interface AIImageHistoryItem {
  id: string;
  prompt: string;
  fileUrl: string;
  date: string;
}

export default function AdminAIPromos() {
  const [activeSubTab, setActiveSubTab] = useState<"ad" | "image">("ad");
  
  // AI AD variables
  const [adPrompt, setAdPrompt] = useState("");
  const [adCategory, setAdCategory] = useState("Social Media");
  const [adOutput, setAdOutput] = useState("");
  const [adGenerating, setAdGenerating] = useState(false);
  const [adCopied, setAdCopied] = useState(false);
  const [adHistory, setAdHistory] = useState<AIAdHistoryItem[]>([]);

  // AI Image variables
  const [imgPrompt, setImgPrompt] = useState("");
  const [imgOutput, setImgOutput] = useState("");
  const [imgGenerating, setImgGenerating] = useState(false);
  const [imgHistory, setImgHistory] = useState<AIImageHistoryItem[]>([]);
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState("Promotional");

  // Load local session history caches
  useEffect(() => {
    const cachedAds = localStorage.getItem("balvatika_ai_ads_history");
    if (cachedAds) setAdHistory(JSON.parse(cachedAds));

    const cachedImages = localStorage.getItem("balvatika_ai_images_history");
    if (cachedImages) setImgHistory(JSON.parse(cachedImages));
  }, []);

  const handleCopyAd = () => {
    navigator.clipboard.writeText(adOutput);
    setAdCopied(true);
    setTimeout(() => setAdCopied(false), 2000);
  };

  const handleGenerateAd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adPrompt) return;
    setAdGenerating(true);
    setAdOutput("");

    try {
      const response = await fetch("/api/ai/ad", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: adPrompt, category: adCategory })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Gemini endpoint failed");
      }

      const data = await response.json();
      setAdOutput(data.content);

      // Save to history
      const newHistoryItem: AIAdHistoryItem = {
        id: Date.now().toString(),
        prompt: adPrompt,
        category: adCategory,
        content: data.content,
        date: new Date().toLocaleString()
      };
      const updatedHistory = [newHistoryItem, ...adHistory];
      setAdHistory(updatedHistory);
      localStorage.setItem("balvatika_ai_ads_history", JSON.stringify(updatedHistory));
    } catch (err: any) {
      alert("AI Generator Error: " + err.message);
    } finally {
      setAdGenerating(false);
    }
  };

  const handleGenerateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imgPrompt) return;
    setImgGenerating(true);
    setImgOutput("");

    try {
      const response = await fetch("/api/ai/image", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          prompt: imgPrompt, 
          category: selectedGalleryCategory 
        })
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Stable Diffusion Flux pipeline failed");
      }

      const data = await response.json();
      setImgOutput(data.fileUrl);

      // Save to history
      const newHistoryItem: AIImageHistoryItem = {
        id: Date.now().toString(),
        prompt: imgPrompt,
        fileUrl: data.fileUrl,
        date: new Date().toLocaleString()
      };
      const updatedHistory = [newHistoryItem, ...imgHistory];
      setImgHistory(updatedHistory);
      localStorage.setItem("balvatika_ai_images_history", JSON.stringify(updatedHistory));
      
      // Trigger a refresh event
      window.dispatchEvent(new CustomEvent("refresh-data"));
      alert("AI Image produced and successfully saved inside your persistent media gallery database!");
    } catch (err: any) {
      alert("AI Image Generator Error: " + err.message);
    } finally {
      setImgGenerating(false);
    }
  };

  return (
    <div className="space-y-6" id="admin-ai-advert-promos-view">
      
      {/* Tab Switcher */}
      <div className="flex items-center justify-between border-b border-blue-950 pb-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Open-Source AI Marketing Studio</h2>
          <p className="text-xs text-slate-400">Generate professional promotional copy using Gemini or FLUX educational banners instantly.</p>
        </div>

        <div className="flex bg-[#03060C] border border-blue-900/40 p-1 rounded-xl">
          <button
            onClick={() => setActiveSubTab("ad")}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide uppercase transition-all whitespace-nowrap cursor-pointer ${
              activeSubTab === "ad" ? "bg-cyan-500 text-black font-extrabold" : "text-slate-400 hover:text-white"
            }`}
          >
            AD COPY WRITER
          </button>
          
          <button
            onClick={() => setActiveSubTab("image")}
            className={`px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wide uppercase transition-all whitespace-nowrap cursor-pointer ${
              activeSubTab === "image" ? "bg-cyan-500 text-black font-extrabold" : "text-slate-400 hover:text-white"
            }`}
          >
            FLUX BANNER GEN
          </button>
        </div>
      </div>

      {activeSubTab === "ad" ? (
        /* AD WRITER SECTION */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Prompt panel */}
          <div className="lg:col-span-1 bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Ad Generation parameters</h3>
              
              <form onSubmit={handleGenerateAd} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Platform Context</label>
                  <select
                    value={adCategory}
                    onChange={(e) => setAdCategory(e.target.value)}
                    className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3   py-2.5 rounded-lg outline-none font-mono"
                  >
                    <option value="Social Media">Social Media (Insta/Meta Caption)</option>
                    <option value="Admission Flyer">Admission Print Flyer / Brochure Copy</option>
                    <option value="WhatsApp Campaign">WhatsApp Blast Message Broadcast</option>
                    <option value="Newspaper Ad">Official Regional Newspaper Slogan Ad</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Describe Your Ad Objective *</label>
                  <textarea
                    required
                    rows={4}
                    value={adPrompt}
                    onChange={(e) => setAdPrompt(e.target.value)}
                    placeholder="e.g. CBSE 10th boards coaching admission opening with 15% discount for early bird Sarkanda registrations before June 2026..."
                    className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3.5 py-3 rounded-lg outline-none resize-none leading-relaxed"
                  />
                  <span className="text-[9px] text-slate-500 font-mono">Include branch details or special discounts for detailed outputs.</span>
                </div>

                <button
                  type="submit"
                  disabled={adGenerating}
                  className="w-full h-11 flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-6 rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-lg"
                >
                  {adGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Processing Gemini request...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4.5 h-4.5" />
                      Generate Ad Copy
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="p-3 bg-[#070D19] border border-blue-950 rounded-xl text-[10px] text-slate-500 font-mono leading-relaxed mt-4">
              ✨ Generated copy will feature localized hashtags and structured bullet parameters automatically.
            </div>
          </div>

          {/* Output + History panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-950 pb-2">
                  <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Generated Ad Copy Results</h3>
                  {adOutput && (
                    <button
                      onClick={handleCopyAd}
                      className="text-xs text-cyan-300 font-bold hover:text-white flex items-center gap-1 bg-blue-950 px-3 py-1.5 rounded-lg border border-blue-900/40 cursor-pointer"
                    >
                      {adCopied ? <ClipboardCheck className="w-4 h-4 text-[#25D366]" /> : <Copy className="w-4 h-4" />}
                      {adCopied ? "COPY SUCCESSFUL!" : "COPY TO CLIPBOARD"}
                    </button>
                  )}
                </div>

                {adOutput ? (
                  <div className="bg-[#070D19] border border-blue-950 p-5 rounded-xl whitespace-pre-wrap text-xs text-slate-300 leading-relaxed font-sans max-h-80 overflow-y-auto">
                    {adOutput}
                  </div>
                ) : (
                  <div className="text-center py-20 text-slate-500 text-xs">AI output copy will stream here upon prompt processing on the left.</div>
                )}
              </div>
            </div>

            {/* History panel */}
            <div className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-slate-200 flex items-center gap-2">
                <History className="w-4 h-4" /> LOCAL ADS COPIES ARCHIVE HISTORY
              </h3>
              
              <div className="space-y-3 max-h-40 overflow-y-auto pr-2 text-xs">
                {adHistory.length === 0 ? (
                  <div className="text-center py-4 text-slate-600">No copy history saved in this session terminal.</div>
                ) : (
                  adHistory.map((item) => (
                    <div key={item.id} className="p-3 bg-[#070D19] border border-blue-950 rounded-xl space-y-2">
                      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                        <span>CONTEXT: **{item.category}**</span>
                        <span>{item.date}</span>
                      </div>
                      <p className="text-slate-300 italic truncate font-sans">"{item.prompt}"</p>
                      <button
                        onClick={() => setAdOutput(item.content)}
                        className="text-[10px] text-cyan-400 hover:underline font-bold"
                      >
                        Restore Copy to Console
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* FLUX BANNER GENERATION */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-scale-up">
          
          {/* Prompt panel */}
          <div className="lg:col-span-1 bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between">
            <div className="space-y-5">
              <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Generate Flux Image Banners</h3>
              
              <form onSubmit={handleGenerateImage} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Target Gallery Division</label>
                  <select
                    value={selectedGalleryCategory}
                    onChange={(e) => setSelectedGalleryCategory(e.target.value)}
                    className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3   py-2.5 rounded-lg outline-none font-mono"
                  >
                    <option value="Promotional">Promotional Banners</option>
                    <option value="Infrastructure">Infrastructure Mock</option>
                    <option value="Campus Events">Campus Life Mock</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Formulate Flux Generative Image Prompt *</label>
                  <textarea
                    required
                    rows={4}
                    value={imgPrompt}
                    onChange={(e) => setImgPrompt(e.target.value)}
                    placeholder="e.g. Modern high tech classroom in India, happy kids studying with tablets, bright warm sunlight streaming in, ultra photorealistic cinematic style, 8k resolution..."
                    className="bg-[#070D19] border border-blue-900/40 text-xs text-white px-3.5 py-3 rounded-lg outline-none resize-none leading-relaxed"
                  />
                  <span className="text-[9px] text-slate-500 font-mono">Our backend channels utilize Stable Diffusion XL/FLUX workflows to safely write physical images.</span>
                </div>

                <button
                  type="submit"
                  disabled={imgGenerating}
                  className="w-full h-11 flex items-center justify-center gap-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-extrabold px-6 rounded-xl text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer shadow-lg"
                >
                  {imgGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> Processing FLUX rendering...
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-4.5 h-4.5" />
                      Synthesize Promo Image
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="p-3 bg-[#070D19] border border-blue-950 rounded-xl text-[10px] text-slate-500 font-mono leading-relaxed mt-4">
              🖼️ Generated images will automatically commit to your **Gallery Management** databases instantly.
            </div>
          </div>

          {/* Results + History pane */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl flex flex-col justify-between min-h-[300px]">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-blue-950 pb-2">
                  <h3 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-200">Generated Banner Output</h3>
                  {imgOutput && (
                    <a
                      href={imgOutput}
                      download={`balvatika_flux_${Date.now()}.png`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-cyan-300 font-bold hover:text-white flex items-center gap-1 bg-blue-950 px-3 py-1.5 rounded-lg border border-blue-900/40 cursor-pointer"
                    >
                      <Download className="w-4 h-4" /> DOWNLOAD FULL PNG
                    </a>
                  )}
                </div>

                {imgOutput ? (
                  <div className="space-y-3 text-center">
                    <img 
                      src={imgOutput} 
                      alt="AI generated banner Output" 
                      className="max-h-72 w-auto mx-auto rounded-xl border border-blue-900/50 shadow-2xl object-contain bg-[#070D19]" 
                    />
                    <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs flex items-center justify-center gap-1.5 font-mono">
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                      AUTO-PERSISTED INSIDE PLATFORM GALLERY DIRECTORIES SUCCESSFULLY
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-24 text-slate-500 text-xs">FLUX promo renders will display here upon generation requests.</div>
                )}
              </div>
            </div>

            {/* Local History */}
            <div className="bg-[#03060C] border border-blue-900/30 p-6 rounded-2xl shadow-xl space-y-4">
              <h3 className="text-xs font-bold uppercase font-mono tracking-widest text-slate-200 flex items-center gap-2">
                <History className="w-4 h-4" /> LOCAL FLUX RENDER HISTORY
              </h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-h-40 overflow-y-auto pr-2 text-xs">
                {imgHistory.length === 0 ? (
                  <div className="col-span-full text-center py-4 text-slate-650">No image history recorded in current session.</div>
                ) : (
                  imgHistory.map((item) => (
                    <div 
                      key={item.id} 
                      className="p-1.5 bg-[#070D19] border border-blue-950 rounded-xl cursor-pointer"
                      onClick={() => setImgOutput(item.fileUrl)}
                    >
                      <div className="h-20 rounded overflow-hidden">
                        <img src={item.fileUrl} alt="Snippet" className="w-full h-full object-cover" />
                      </div>
                      <span className="text-[8px] text-slate-500 block truncate font-mono mt-1" title={item.prompt}>{item.prompt}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
