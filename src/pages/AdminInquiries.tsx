import React, { useState } from "react";
import { Search, Download, Trash2, Mail, Phone, Calendar, ArrowRight } from "lucide-react";
import { Inquiry } from "../types";

interface AdminInquiriesProps {
  inquiries: Inquiry[];
  onDelete: (id: string) => void;
}

export default function AdminInquiries({ inquiries, onDelete }: AdminInquiriesProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredInquiries = inquiries.filter((inq) => 
    inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    inq.phone.includes(searchTerm) ||
    inq.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Instant client-side CSV Export helper
  const handleExportCSV = () => {
    const headers = ["Inquirer Name", "Email Address", "Phone Number", "Query Message", "Inquiry Date"];
    const csvContent = [headers.join(",")];
    
    filteredInquiries.forEach((item) => {
      const row = [
        `"${item.name.replace(/"/g, '""')}"`,
        `"${item.email || ''}"`,
        `"${item.phone}"`,
        `"${item.message.replace(/"/g, '""')}"`,
        `"${new Date(item.date).toLocaleString()}"`
      ];
      csvContent.push(row.join(","));
    });

    const blob = new Blob([csvContent.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `balvatika_general_queries_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="admin-inquiries-control-view">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">General Queries & Counselor Requests</h2>
          <p className="text-xs text-slate-400">Total counselor queries received. Monitor submissions and follow-up via phone.</p>
        </div>
        
        <button
          onClick={handleExportCSV}
          disabled={filteredInquiries.length === 0}
          className="flex items-center justify-center gap-1.5 bg-[#03060C] border border-blue-900/30 hover:border-cyan-500/30 text-white font-bold px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer shadow-md disabled:opacity-50"
          id="export-inquiries-csv-btn"
        >
          <Download className="w-4.5 h-4.5 text-cyan-400" />
          Export queries ({filteredInquiries.length})
        </button>
      </div>

      {/* Query Search */}
      <div className="max-w-md bg-[#03060C] border border-blue-900/20 p-3 rounded-xl shadow-lg flex items-center gap-3">
        <Search className="w-4.5 h-4.5 text-slate-500 shrink-0 ml-1" />
        <input
          type="text"
          placeholder="Search name / phone / message content..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="bg-transparent border-none text-xs text-white outline-none w-full font-sans"
        />
        <span className="text-[10px] text-slate-500 font-mono font-bold shrink-0">Match: {filteredInquiries.length}</span>
      </div>

      {/* Inquiries List View */}
      <div className="space-y-4" id="inquiries-listing-wrapper">
        {filteredInquiries.length === 0 ? (
          <div className="text-center py-16 bg-[#03060C] rounded-2xl border border-blue-900/10 space-y-2">
            <Mail className="w-10 h-10 text-slate-650 mx-auto opacity-40" />
            <h3 className="text-sm font-bold text-slate-300">No Counseling Queries Found</h3>
            <p className="text-xs text-slate-500">Seed user inquiries on home sections to sync.</p>
          </div>
        ) : (
          filteredInquiries.map((inq) => (
            <div 
              key={inq.id}
              className="bg-[#03060C] border border-blue-900/30 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-start justify-between gap-6 hover:border-cyan-500/10 transition-colors"
              id={`inquiry-panel-item-${inq.id}`}
            >
              {/* Left Column Profile info */}
              <div className="space-y-4 flex-1">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-base font-extrabold text-white">{inq.name}</h3>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 bg-blue-950 px-2.5 py-1 rounded border border-blue-900/40">
                    GENERAL INQUIRY LOG
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    {new Date(inq.date).toLocaleString()}
                  </span>
                </div>

                {/* Submited Message */}
                <p className="text-xs text-slate-350 leading-relaxed font-sans whitespace-pre-line bg-[#070D19] border border-blue-950 p-4 rounded-xl italic">
                  "{inq.message}"
                </p>

                {/* Quick actions buttons or contact buttons */}
                <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
                  <a 
                    href={`tel:${inq.phone}`} 
                    className="flex items-center gap-1 hover:text-cyan-400 text-slate-300 font-bold transition-colors bg-[#070D19] px-3.5 py-2 border border-blue-950 rounded-lg"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-400" />
                    Call counseling line: {inq.phone}
                  </a>

                  {inq.email && (
                    <a 
                      href={`mailto:${inq.email}`} 
                      className="flex items-center gap-1.5 hover:text-cyan-400 text-slate-400 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email: {inq.email}
                    </a>
                  )}
                </div>
              </div>

              {/* Right Column Deletes trigger */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-start">
                <a
                  href={`https://wa.me/91${inq.phone.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(inq.name)}%2C%20thank%20you%20for%20your%20coaching%20query%20at%20%E0%A4%AC%E0%A4%BE%E0%A4%B2Vatika%21` }
                  target="_blank"
                  rel="noopener"
                  className="bg-emerald-950 text-emerald-400 border border-emerald-500/20 px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono hover:bg-emerald-900 transition-colors"
                >
                  Direct WhatsApp Follow
                </a>

                <button
                  onClick={() => {
                    if (confirm(`Delete counselor inquiry log from ${inq.name}? This cannot be restored.`)) {
                      onDelete(inq.id);
                    }
                  }}
                  className="p-2 border border-red-500/20 text-red-400 hover:bg-red-950/30 rounded-xl transition-colors"
                  title="Purge inquiry log"
                  id={`delete-inquiry-btn-${inq.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
