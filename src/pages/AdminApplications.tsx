import React, { useState } from "react";
import { Search, Filter, Download, Trash, Check, Clock, UserCheck, Eye, Trash2, Mail, Phone, MapPin } from "lucide-react";
import { Application } from "../types";

interface AdminApplicationsProps {
  applications: Application[];
  onUpdateStatus: (id: string, status: Application["status"]) => void;
  onDelete: (id: string) => void;
}

export default function AdminApplications({ applications, onUpdateStatus, onDelete }: AdminApplicationsProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);

  // Filters candidates list
  const filteredApps = applications.filter((app) => {
    const matchesSearch = 
      app.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.parentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.mobileNumber.includes(searchTerm);
      
    const matchesBranch = branchFilter === "All" || app.branch === branchFilter;
    const matchesStatus = statusFilter === "All" || app.status === statusFilter;
    
    return matchesSearch && matchesBranch && matchesStatus;
  });

  // Client-side instant, robust CSV Download
  const handleExportCSV = () => {
    const headers = ["Student Name", "Parent Name", "Mobile Number", "WhatsApp", "Email", "Branch Selection", "Course", "Target Class", "Address", "Status", "Registry Date"];
    const csvContent = [headers.join(",")];
    
    filteredApps.forEach((app) => {
      const row = [
        `"${app.studentName.replace(/"/g, '""')}"`,
        `"${app.parentName.replace(/"/g, '""')}"`,
        `"${app.mobileNumber}"`,
        `"${app.whatsappNumber}"`,
        `"${app.email}"`,
        `"${app.branch}"`,
        `"${app.course}"`,
        `"${app.studentClass}"`,
        `"${app.address.replace(/"/g, '""') || ''}"`,
        `"${app.status}"`,
        `"${new Date(app.date).toLocaleDateString()}"`
      ];
      csvContent.push(row.join(","));
    });

    const blob = new Blob([csvContent.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `balvatika_applicants_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusOptions: Application["status"][] = ["New", "Contacted", "Pending", "Admitted", "Rejected"];

  return (
    <div className="space-y-6" id="admin-applicants-registry-view">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-mono">Admission Registrations</h2>
          <p className="text-xs text-slate-400">Total registered applicants filters list. Manage candidate statuses & export to spreadsheets.</p>
        </div>
        
        <button
          onClick={handleExportCSV}
          disabled={filteredApps.length === 0}
          className="flex items-center justify-center gap-1.5 bg-[#03060C] border border-blue-900/30 hover:border-cyan-500/30 text-white font-bold px-5 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider cursor-pointer shadow-md disabled:opacity-50"
          id="export-applications-csv-btn"
        >
          <Download className="w-4.5 h-4.5 text-cyan-400" />
          Export CSV ({filteredApps.length})
        </button>
      </div>

      {/* Filters Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#03060C] border border-blue-900/20 p-5 rounded-2xl shadow-xl">
        {/* Search */}
        <div className="flex items-center gap-2 bg-[#070D19] border border-blue-900/40 px-3.5 py-2.5 rounded-xl">
          <Search className="w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search student / parents / phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-transparent border-none text-xs text-white outline-none w-full"
          />
        </div>

        {/* Branch selection filter */}
        <div className="flex items-center gap-2 bg-[#070D19] border border-blue-900/40 px-3.5 py-1.5 rounded-xl">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="bg-transparent border-none text-xs text-slate-200 outline-none w-full font-mono font-bold"
          >
            <option value="All" className="bg-[#070D19]">All Branches</option>
            <option value="Vasudev Complex (Bilaspur)" className="bg-[#070D19]">Bilaspur (Sarkanda)</option>
            <option value="DD Plaza (Janjgir)" className="bg-[#070D19]">Janjgir (DD Plaza)</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-2 bg-[#070D19] border border-blue-900/40 px-3.5 py-1.5 rounded-xl">
          <Filter className="w-3.5 h-3.5 text-slate-500" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border-none text-xs text-slate-200 outline-none w-full font-mono font-bold"
          >
            <option value="All" className="bg-[#070D19]">All Statuses</option>
            {statusOptions.map((opt) => (
              <option key={opt} value={opt} className="bg-[#070D19]">{opt.toUpperCase()}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-end text-xs font-mono font-bold text-slate-500 pr-2">
          Filtered count: <span className="text-white ml-1 font-black">{filteredApps.length}</span>
        </div>
      </div>

      {/* Table block */}
      <div className="bg-[#03060C] border border-blue-900/20 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-blue-950 bg-[#070D19] text-slate-400 font-mono font-bold tracking-wider">
                <th className="p-4.5">Student Details</th>
                <th className="p-4.5">Course Selection</th>
                <th className="p-4.5">Branch Campus</th>
                <th className="p-4.5">Contact Triggers</th>
                <th className="p-4.5">Status Check</th>
                <th className="p-4.5 text-right">Administrative</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-blue-950 text-slate-300">
              {filteredApps.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-slate-500 font-medium">
                    No admission applications match selected filters.
                  </td>
                </tr>
              ) : (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-blue-950/20 transition-colors">
                    <td className="p-4.5 space-y-1">
                      <strong className="text-white text-sm font-extrabold">{app.studentName}</strong>
                      <div className="text-slate-400 text-[11px]">Class: **{app.studentClass}** • Parent: **{app.parentName}**</div>
                      <span className="text-[10px] text-slate-600 block">Date Register: {new Date(app.date).toLocaleString()}</span>
                    </td>
                    <td className="p-4.5 leading-tight font-medium">
                      {app.course}
                    </td>
                    <td className="p-4.5">
                      <span className="text-[11px] font-mono bg-[#0B1528] border border-blue-900/40 px-2 py-1 rounded text-cyan-300 font-bold block w-fit">
                        {app.branch}
                      </span>
                    </td>
                    <td className="p-4.5 space-y-1 font-mono text-[11px]">
                      <a href={`tel:${app.mobileNumber}`} className="text-slate-300 hover:text-cyan-400 flex items-center gap-1 leading-none font-bold">
                        📞 {app.mobileNumber}
                      </a>
                      {app.whatsappNumber && (
                        <a href={`https://wa.me/91${app.whatsappNumber}`} target="_blank" rel="noopener" className="text-emerald-400 hover:underline flex items-center gap-1 leading-none font-bold">
                          💬 WhatsApp
                        </a>
                      )}
                    </td>
                    <td className="p-4.5">
                      <select
                        value={app.status}
                        onChange={(e) => onUpdateStatus(app.id, e.target.value as Application["status"])}
                        className={`text-[10px] uppercase font-mono font-bold border rounded px-2.5 py-1 ${
                          app.status === "New" ? "bg-cyan-950/40 text-cyan-400 border-cyan-500/20" :
                          app.status === "Contacted" ? "bg-blue-950/40 text-sky-400 border-sky-500/20" :
                          app.status === "Admitted" ? "bg-emerald-950/40 text-emerald-400 border-emerald-500/20" :
                          app.status === "Rejected" ? "bg-red-955/40 text-red-400 border-red-550/20" :
                          "bg-[#070D19] text-slate-300 border-slate-750"
                        }`}
                      >
                        {statusOptions.map(opt => (
                          <option key={opt} value={opt} className="bg-[#070D19]">{opt}</option>
                        ))}
                      </select>
                    </td>
                    <td className="p-4.5 text-right space-x-1 shrink-0">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className="p-1.5 rounded-lg border border-blue-900/30 text-blue-400 hover:bg-blue-950/40"
                        title="Display full profile info"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      
                      <button
                        onClick={() => {
                          if (confirm(`Are you sure you want to delete applicant ${app.studentName}? This is permanent.`)) {
                            onDelete(app.id);
                          }
                        }}
                        className="p-1.5 rounded-lg border border-red-500/25 text-red-400 hover:bg-red-950/30"
                        title="Delete admission"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expand Profile Modal detail overlay */}
      {selectedApp && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-[#070D19] border border-blue-900/65 rounded-2xl shadow-2xl overflow-hidden animate-scale-up">
            <div className="p-6 bg-[#03060C] border-b border-blue-900/40 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-blue-600 rounded-lg text-white">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-white text-base">Applicant Enrollment File</h3>
              </div>
              <button onClick={() => setSelectedApp(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <div className="p-6 space-y-4 text-xs font-mono leading-relaxed">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500 font-bold block">STUDENT SPECIAL</span>
                  <strong className="text-sm text-white mt-1 block font-sans">{selectedApp.studentName}</strong>
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">PARENT GUARDIAN</span>
                  <strong className="text-white mt-1 block font-sans">{selectedApp.parentName}</strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-blue-950 pt-3">
                <div>
                  <span className="text-slate-500 font-bold block">CONTACT MOBILE</span>
                  <a href={`tel:${selectedApp.mobileNumber}`} className="text-cyan-400 font-bold hover:underline block mt-1">
                    {selectedApp.mobileNumber}
                  </a>
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">WHATSAPP DIRECT</span>
                  <span className="text-slate-200 mt-1 block">{selectedApp.whatsappNumber || "Not provided"}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-blue-950 pt-3">
                <div>
                  <span className="text-slate-500 font-bold block">APPLIED COURSE</span>
                  <span className="text-white font-sans font-semibold block mt-1">{selectedApp.course}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-bold block">TARGET CLASS</span>
                  <span className="text-slate-200 block mt-1">{selectedApp.studentClass}</span>
                </div>
              </div>

              <div className="border-t border-blue-950 pt-3">
                <span className="text-slate-500 font-bold block">CAMPUS CHOICE</span>
                <span className="text-slate-200 font-sans block mt-1">{selectedApp.branch}</span>
              </div>

              {selectedApp.email && (
                <div className="border-t border-[#0B1528] pt-3">
                  <span className="text-slate-500 font-bold block">EMAIL ADDRESS</span>
                  <span className="text-slate-300 block">{selectedApp.email}</span>
                </div>
              )}

              {selectedApp.address && (
                <div className="border-t border-blue-950 pt-3">
                  <span className="text-slate-500 font-bold block">RESIDENTIAL ADDRESS</span>
                  <p className="text-slate-300 font-sans leading-normal mt-1">{selectedApp.address}</p>
                </div>
              )}

              {selectedApp.message && (
                <div className="p-3 bg-[#0B1528] border border-blue-950 rounded-xl mt-3">
                  <span className="text-slate-500 font-bold block text-[10px]">STUDENT ASPIRATIONS MESSAGE</span>
                  <p className="text-slate-300 font-sans mt-1.5 leading-normal italic text-xs">
                    "{selectedApp.message}"
                  </p>
                </div>
              )}
            </div>

            <div className="p-4 bg-[#03060C] border-t border-blue-900/30 flex justify-end">
              <button
                onClick={() => setSelectedApp(null)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-5 py-2 rounded-xl transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
