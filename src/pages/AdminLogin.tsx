import React, { useState } from "react";
import { GraduationCap, ShieldCheck, Lock, User, Eye, EyeOff, AlertCircle } from "lucide-react";

interface AdminLoginProps {
  onLoginSuccess: (token: string, username: string) => void;
}

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Credentials authorization failed");
      }

      const data = await response.json();
      onLoginSuccess(data.token, data.username);
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid credentials combination");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#0B1528] pt-16 pb-32 px-4 flex items-center justify-center text-slate-100" id="admin-login-view">
      <div className="w-full max-w-md bg-[#070D19] border border-blue-900/60 rounded-2xl shadow-2xl overflow-hidden relative">
        
        {/* Glow accent */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-500"></div>

        <div className="p-8 space-y-7">
          {/* Brand/Icons head */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-500 text-white rounded-2xl shadow-lg shadow-blue-500/10">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-black text-white leading-tight">बालVatika Admin Portal</h2>
              <p className="text-xs text-slate-400 mt-1 font-mono font-bold uppercase tracking-wider">SECURED INSTITUTION REGISTRY</p>
            </div>
          </div>

          {/* Error panel wrapper */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-red-950/40 border border-red-500/20 text-red-400 text-xs flex items-center gap-3 animate-shake">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4.5" id="secure-admin-login-form">
            {/* Username */}
            <div className="flex flex-col gap-1.5ClassName">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                <User className="w-4.5 h-4.5 text-cyan-400" />
                Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="eduhubcg40"
                className="w-full bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white px-4 py-3 rounded-xl outline-none transition-colors mt-1 font-mono"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
                <Lock className="w-4.5 h-4.5 text-cyan-400" />
                Password
              </label>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0B1528] border border-blue-900/40 focus:border-cyan-500 text-sm text-white pl-4 pr-11 py-3 rounded-xl outline-none transition-colors font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me and helpful credentials clue in dark blue visual */}
            <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-[#0B1528] border-blue-900/50 text-cyan-500 focus:ring-0 w-4 h-4"
                />
                Remember this terminal
              </label>
              
              <span className="text-[10px] text-cyan-500/80 font-mono font-medium">Secured SHA-256 Protocol</span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 flex items-center justify-center bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-400 hover:to-cyan-400 text-white font-extrabold px-6 rounded-xl text-sm transition-all uppercase tracking-wide cursor-pointer disabled:opacity-50 font-mono"
            >
              {loading ? (
                <span className="flex items-center gap-1.5 shadow-md">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Validating Credentials...
                </span>
              ) : (
                <>
                  <ShieldCheck className="w-4.5 h-4.5 mr-1" />
                  Request Access Portal
                </>
              )}
            </button>
          </form>

          {/* Warning sign */}
          <div className="pt-2 border-t border-blue-950 text-center text-[10px] text-slate-500 font-mono leading-relaxed">
            Unauthorized intrusion attempts are logged under regulatory parameters. For administrative help, call +91 90988 88246.
          </div>
        </div>
      </div>
    </div>
  );
}
