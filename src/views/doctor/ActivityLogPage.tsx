import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Activity, Clock, Search, ShieldCheck, Database,
  CheckCircle2, AlertTriangle, PlusCircle, FlaskConical, CalendarDays
} from 'lucide-react';

interface ActivityItem {
  id: string;
  type: 'evaluation' | 'lab' | 'decision' | 'appointment';
  timestamp: string;
  patient: string;
  title: string;
  detail: string;
  badge: string;
  status: 'info' | 'critical' | 'success';
}

export default function ActivityLogPage() {
  const t = useT();
  const { auditLogs } = useStore();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredActs = auditLogs
    .filter(log =>
      log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .map(log => ({
      id: log.id,
      type: (log.category === 'LAB' ? 'lab' : log.category === 'MEDICAL' ? 'decision' : 'evaluation') as ActivityItem['type'],
      timestamp: log.timestamp,
      patient: log.user,
      title: log.action,
      detail: log.details,
      badge: log.category,
      status: (log.category === 'COMPLIANCE' || log.category === 'SECURITY' ? 'critical' : log.category === 'MEDICAL' ? 'success' : 'info') as ActivityItem['status'],
    }));

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4 text-left">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Activity className="text-blue-500" size={36}/> {t.activityLog}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Auditable timestamp ledger tracking physical examinations, laboratory assays, and clearance certifications.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by Patient name, title action, or key diagnostic details..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-4 py-3 rounded-xl border border-white/5 font-mono">
            <Database size={14} className="text-blue-500 animate-pulse" />
            <span className="text-slate-300 font-bold">Encrypted Ledger Audit Stream</span>
          </div>
        </div>

        {/* Vertical Timeline Card */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-8 max-w-3xl mx-auto">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock size={18} className="text-blue-400" /> Complete Audit Trail
            </h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded font-extrabold border border-emerald-500/20 uppercase tracking-widest">
              Live Connection
            </span>
          </div>

          <div className="relative pl-6 lg:pl-10 space-y-10 border-l border-white/10 ml-3 lg:ml-6 py-2">
            {filteredActs.length === 0 ? (
              <p className="text-slate-500 italic text-center py-6">No clinical actions match search terms.</p>
            ) : filteredActs.map((act) => (
              <div key={act.id} className="relative">
                {/* Visual Circle Indicator on the left border */}
                <div className={`absolute -left-[35px] lg:-left-[51px] top-1.5 w-6 h-6 rounded-full border-4 border-slate-905 flex items-center justify-center ${
                  act.status === 'success' ? 'bg-emerald-500 shadow-md shadow-emerald-500/50' :
                  act.status === 'critical' ? 'bg-rose-500 shadow-md shadow-rose-500/50' :
                  'bg-blue-500 shadow-md shadow-blue-500/50'
                }`}>
                  {act.type === 'evaluation' && <PlusCircle size={10} className="text-white" />}
                  {act.type === 'lab' && <FlaskConical size={10} className="text-white" />}
                  {act.type === 'decision' && <ShieldCheck size={10} className="text-white" />}
                  {act.type === 'appointment' && <CalendarDays size={10} className="text-white" />}
                </div>

                <div className="bg-slate-950 p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors space-y-2">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-1.5">
                    <span className="text-xs text-slate-500 font-mono font-bold">
                      {new Date(act.timestamp).toLocaleDateString()} at {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                      act.status === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      act.status === 'critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                      'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    }`}>
                      {act.badge}
                    </span>
                  </div>

                  <h4 className="font-extrabold text-sm text-white">{act.title}</h4>
                  <p className="text-xs text-slate-400 leading-normal">{act.detail}</p>

                  <div className="pt-2 text-[10px] text-slate-500 font-mono uppercase tracking-widest font-bold">
                    Target Patient: {act.patient}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
