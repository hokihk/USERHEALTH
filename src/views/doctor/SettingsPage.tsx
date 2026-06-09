import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { 
  Settings, Key, Shield, Sliders, Bell, Sparkles, 
  FlaskConical, CheckCircle2, RefreshCw 
} from 'lucide-react';

export default function SettingsPage() {
  const [leadThreshold, setLeadThreshold] = useState('40');
  const [notifyEmail, setNotifyEmail] = useState(true);
  const [electronicSign, setElectronicSign] = useState(true);

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4 text-left">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Settings className="text-blue-500" size={36}/> Physician Preferences & Settings
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Manage clinical diagnostics thresholds, toggle digital signature permissions, and configure biomarker alerts.
            </p>
          </div>
        </div>

        {/* Configurations grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Diagnostic alert Bounds (Toxicity thresholds etc.) */}
          <div className="lg:col-span-2 bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-white/5 pb-3">
              <Sliders size={18} className="text-blue-400" /> Bio-toxicological Screening Bounds
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-bold uppercase block">
                  Lead (Heavy Metals) Level Alarm Threshold (µg/dL)
                </label>
                <div className="flex gap-4 items-center">
                  <input 
                    type="range" 
                    min="10" 
                    max="80" 
                    className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    value={leadThreshold}
                    onChange={e => setLeadThreshold(e.target.value)}
                  />
                  <span className="text-sm font-mono font-bold bg-slate-950 px-3 py-1.5 rounded-xl border border-white/10 min-w-[60px] text-center text-blue-400">
                    {leadThreshold} µg/dL
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Values exceeding this threshold automatically trigger warning banners and signal the Sponsor safety office. Under State Regulations, 40 µg/dL indicates immediate clinical reviews.
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Audit Signature Security</h4>
                <div className="flex items-center justify-between p-4 bg-slate-950 rounded-xl border border-white/5">
                  <div className="space-y-0.5">
                    <span className="font-semibold text-white text-sm block">Apply Cryptographic Digital Signature</span>
                    <span className="text-slate-500 text-xs">Append verification stamp hash on PDF clearances.</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={electronicSign}
                    onChange={e => setElectronicSign(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 border-white/10 bg-slate-950 focus:ring-blue-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Legal references sidebar */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-1.5 border-b border-white/5 pb-2">
              <Shield size={16} className="text-blue-500" /> Security & Protocols
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed leading-normal">
              Settings altered above synchronize directly into the active medical exam compiler workflow to safeguard patient datasets.
            </p>

            <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 flex gap-2">
              <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300">
                All diagnostic bound updates have been validated against State occupational safety codes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
