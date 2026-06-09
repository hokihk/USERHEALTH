import React from 'react';
import { motion } from 'motion/react';
import { 
  Shield, Activity, Cpu, Sparkles, Server, CheckCircle2, 
  FlaskConical, TrendingUp, Compass, Heart, AlertCircle, RefreshCw
} from 'lucide-react';

export default function AuthLayout({ children, title, subtitle }: { children: React.ReactNode, title: string, subtitle: string }) {
  return (
    <div id="auth-root-container" className="min-h-screen flex bg-[#050816] text-[#FFFFFF] font-sans relative overflow-hidden select-none">
      
      {/* Cinematic Cyber Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:40px_40px] opacity-45 pointer-events-none" />
      
      {/* Deep Cybernetic Volumetric Light sources */}
      <div className="absolute -left-[10%] -top-[10%] w-[50%] h-[50%] bg-[#2563FF]/15 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute -right-[10%] -bottom-[10%] w-[50%] h-[50%] bg-[#00D4FF]/10 blur-[160px] pointer-events-none rounded-full" />
      <div className="absolute left-[30%] top-[40%] w-[350px] h-[350px] bg-[#2563FF]/5 blur-[120px] pointer-events-none rounded-full" />

      {/* Left Column: Sophisticated Healthcare Intelligence Visual System */}
      <div id="auth-intelligence-left" className="hidden lg:flex lg:w-1/2 p-12 flex-col justify-between relative border-r border-white/5 overflow-hidden">
        
        {/* Subtle Ambient Light Core */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-tr from-[#2563FF]/10 to-[#00D4FF]/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563FF] to-[#00D4FF] p-[1.5px] shadow-lg shadow-[#2563FF]/30">
            <div className="w-full h-full rounded-[14px] bg-[#050816] flex items-center justify-center">
              <Activity className="text-[#00D4FF]" size={18} />
            </div>
          </div>
          <div>
            <h1 className="text-sm font-black tracking-[0.2em] text-white uppercase">AURA HEALTH</h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Enterprise Command</p>
          </div>
        </div>

        {/* Dynamic Holographic Visual Center */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto py-12 space-y-8">
          
          {/* Holographic Wireframe Rotating Dials */}
          <div className="relative w-64 h-64 flex items-center justify-center">
            {/* Outer dotted tech dial */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="absolute inset-0 border border-dashed border-[#2563FF]/40 rounded-full"
            />
            {/* Middle cyan tech dial */}
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute inset-4 border border-[#00D4FF]/30 rounded-full"
              style={{ borderTopColor: 'transparent', borderBottomColor: 'transparent' }}
            />
            {/* Inner pulsing diagnostic layer */}
            <motion.div 
              animate={{ scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute inset-10 border border-[#2563FF]/20 rounded-full bg-[#2563FF]/5 flex items-center justify-center backdrop-blur-sm"
            />

            {/* Glowing heartbeat pulse moving inside */}
            <svg className="absolute w-44 h-24 text-[#00D4FF] z-10" viewBox="0 0 200 100">
              <motion.path 
                initial={{ pathLength: 0, opacity: 0.3 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                d="M 0,50 L 50,50 L 60,30 L 70,70 L 80,45 L 85,55 L 90,50 L 140,50 L 150,15 L 160,85 L 170,45 L 175,55 L 180,50 L 200,50"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Inner Core Pulse Indicator */}
            <div className="absolute w-3 h-3 rounded-full bg-white shadow-[0_0_15px_3px_#00D4FF] animate-ping" />
            <div className="absolute w-2 h-2 rounded-full bg-[#00D4FF]" />
          </div>

          {/* Core Corporate Health Matrix */}
          <div className="grid grid-cols-2 gap-4 w-full max-w-lg">
            
            {/* Metric 1 - Examinations */}
            <motion.div 
              whileHover={{ y: -4, borderColor: '#2563FF/40' }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-4.5 text-left relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute -right-3 -top-3 w-12 h-12 bg-[#2563FF]/10 rounded-full blur-xl group-hover:bg-[#2563FF]/20 transition-all duration-300" />
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Verified Screenings</p>
              <h3 className="text-2xl font-black text-white mt-1 tracking-tight">24,560</h3>
              <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1.5 font-semibold">
                <CheckCircle2 size={11} /> 100% Signed Ledger
              </p>
            </motion.div>

            {/* Metric 2 - Compliance */}
            <motion.div 
              whileHover={{ y: -4, borderColor: '#00D4FF/40' }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-4.5 text-left relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute -right-3 -top-3 w-12 h-12 bg-[#00D4FF]/10 rounded-full blur-xl group-hover:bg-[#00D4FF]/20 transition-all duration-300" />
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Reg. Compliance</p>
              <h3 className="text-2xl font-black text-[#00D4FF] mt-1 tracking-tight">98.6%</h3>
              <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1.5">
                <Shield size={11} className="text-[#00D4FF]" /> State OSHA Compliant
              </p>
            </motion.div>

            {/* Metric 3 - AI Risk Score */}
            <motion.div 
              whileHover={{ y: -4, borderColor: '#2563FF/40' }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-4.5 text-left relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute -right-3 -top-3 w-12 h-12 bg-[#2563FF]/10 rounded-full blur-xl group-hover:bg-[#2563FF]/20 transition-all duration-300" />
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">AI Predictive Risk</p>
              <h3 className="text-2xl font-black text-white mt-1 tracking-tight">0.02%</h3>
              <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1.5 font-semibold">
                <TrendingUp size={11} /> Negligible Outliers
              </p>
            </motion.div>

            {/* Metric 4 - Workforce Health */}
            <motion.div 
              whileHover={{ y: -4, borderColor: '#00D4FF/40' }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 rounded-2xl p-4.5 text-left relative overflow-hidden group transition-all duration-300"
            >
              <div className="absolute -right-3 -top-3 w-12 h-12 bg-[#00D4FF]/10 rounded-full blur-xl group-hover:bg-[#00D4FF]/20 transition-all duration-300" />
              <p className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">Workforce Index</p>
              <h3 className="text-2xl font-black text-white mt-1 tracking-tight">99.1%</h3>
              <p className="text-[10px] text-[#00D4FF] mt-2 flex items-center gap-1.5 font-semibold">
                <Cpu size={11} /> Real-Time Analytics
              </p>
            </motion.div>

          </div>
        </div>

        {/* Audit / compliance ticker */}
        <div className="relative z-10 p-5 rounded-2xl bg-slate-900/50 backdrop-blur-xl border border-white/5 flex items-center justify-between text-left">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#2563FF]/10 text-[#00D4FF] rounded-lg border border-[#2563FF]/15 animate-pulse">
              <Server size={14} />
            </div>
            <div>
              <p className="text-xs font-bold text-white uppercase tracking-wider">SECURE LEDGER CHANNEL</p>
              <p className="text-[10px] text-slate-400 mt-0.5 leading-none">Diagnostic updates sync automatically via HIPAA-guided crypto rails</p>
            </div>
          </div>
          <span className="text-[9px] bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 px-2 py-0.5 rounded font-bold">
            LIVE HUB
          </span>
        </div>

      </div>

      {/* Right Column: Premium Interactive Glassmorphic Entry Card workspace */}
      <div id="auth-entry-right" className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 relative overflow-y-auto z-10">
        
        {/* Subtle decorative target overlay on the right */}
        <div className="absolute right-0 top-1/4 w-[300px] h-[300px] border border-[#2563FF]/5 rounded-full pointer-events-none" />
        <div className="absolute right-0 top-1/4 w-[500px] h-[500px] border border-[#2500FF]/5 rounded-full pointer-events-none" />

        <div className="w-full max-w-md relative">
          
          {/* Main Container visual top glow bar */}
          <div className="h-[2px] w-[90%] mx-auto bg-gradient-to-r from-transparent via-[#2563FF] to-transparent opacity-60 rounded-full" />
          
          {/* Glass Card Glassmorphism Frame */}
          <div className="mt-1 p-8 lg:p-10 rounded-3xl bg-slate-900/40 backdrop-blur-3xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden text-left">
            
            {/* Ambient decorative glowing overlay in card */}
            <div className="absolute -left-20 -top-20 w-44 h-44 bg-[#00D4FF]/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="mb-8">
              <span className="text-[10px] bg-[#2563FF]/15 border border-[#2563FF]/30 text-[#00D4FF] px-3 py-1 rounded-full font-bold uppercase tracking-wider inline-block mb-3.5">
                Enterprise Shield Active
              </span>
              <h2 className="text-3xl font-black tracking-tight text-white">{title}</h2>
              <p className="text-slate-400 text-xs. mt-1.5 font-medium leading-relaxed">{subtitle}</p>
            </div>

            {children}
          </div>
        </div>
      </div>

    </div>
  );
}
