import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  BarChart3, TrendingUp, Users, AlertTriangle, ShieldCheck,
  Search, ArrowDownToLine, Calendar, Download, Sparkles, PieChart, FlaskConical
} from 'lucide-react';
import { PieChart as ReChartsPie, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';

export default function ReportsPage() {
  const { employees, medicalExams, labRequests } = useStore();
  const t = useT();

  // Metrics calculating
  const fitCount = employees.filter(e => e.status === 'Fit').length;
  const unfitCount = employees.filter(e => e.status === 'Unfit').length;
  const pendingCount = employees.filter(e => e.status === 'Pending Medical Check' || e.status === 'Waiting for Doctor Review').length;

  const fitnessDistribution = [
    { name: 'Fit to Work', value: fitCount, color: '#10b981' },
    { name: 'Unfit/Administrative Reassigned', value: unfitCount, color: '#f43f5e' },
    { name: 'Pending Assessment', value: pendingCount, color: '#f59e0b' },
  ];

  const hazardAnalysis = [...new Set(employees.map(e => e.company).filter(Boolean))].map(name => ({
    name: name as string,
    fit: employees.filter(e => e.company === name && e.status === 'Fit').length,
    unfit: employees.filter(e => e.company === name && e.status === 'Unfit').length,
    exposure: employees.filter(e => e.company === name).some(e => e.riskLevel === 'High') ? 'High'
      : employees.filter(e => e.company === name).some(e => e.riskLevel === 'Medium') ? 'Medium' : 'Low',
  }));

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <BarChart3 className="text-blue-500" size={36}/> {t.reportsAnalytics}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Real-time statistical reports of laboratory toxicity indicators, employee fitness distributions, and hazard levels.
            </p>
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-slate-900 border border-blue-500/20 rounded-3xl p-6 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl">
          <div className="flex items-start gap-4 text-left">
            <div className="p-3 bg-blue-600/20 text-blue-400 rounded-2xl shrink-0">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Occupational Biomarker Intelligence Core</h3>
              <p className="text-slate-400 text-xs leading-relaxed mt-1 max-w-xl">
                Analytics show a 12% rise in chemical dust exposure trends across offshore worker sponsor groups. Consider ordering preemptive audiogram checks.
              </p>
            </div>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs px-5 py-3 rounded-xl transition shadow-lg shrink-0 flex items-center gap-1.5 leading-none">
            <Download size={14} /> Download Executive OHS Summary
          </button>
        </div>

        {/* Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Fitness clearances distribution (Pie) */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <PieChart size={18} className="text-blue-500" /> Administrative Fitness Clearances
            </h3>
            <div className="h-64 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="w-full md:w-1/2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ReChartsPie>
                    <Pie
                      data={fitnessDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {fitnessDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #1e293b', backgroundColor: '#020617', color: '#fff' }} />
                  </ReChartsPie>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3 w-full md:w-1/2 text-left">
                {fitnessDistribution.map(entry => (
                  <div key={entry.name} className="flex items-center gap-3 p-2 bg-slate-950 rounded-xl border border-white/5">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                    <div className="space-y-0.5">
                      <span className="text-xs text-slate-400 font-bold block">{entry.name}</span>
                      <span className="text-sm font-black text-white">{entry.value} Patients</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Company breakdown fit vs unfit */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-blue-500" /> Company Risk Exposure Index
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hazardAnalysis}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #1e293b', backgroundColor: '#020617', color: '#fff' }} />
                  <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '11px' }} />
                  <Bar dataKey="fit" name="Fully Fit" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="unfit" name="Restricted/Unfit" fill="#f43f5e" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Details List */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4 text-left">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <FlaskConical size={18} className="text-purple-400" /> Specific Pathological Indicators Risk Assessment
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-950 p-5 rounded-2xl border border-white/5 space-y-2">
              <p className="text-xs text-slate-500 font-bold uppercase">Lead Poisoning Screen (Heavy Metals)</p>
              <p className="text-2xl font-black text-white">42 µg/dL (Peak)</p>
              <p className="text-[11px] text-rose-400 leading-normal">
                1 instance of critical lead elevation registered. Preemptive warning sent to sponsor admin.
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-white/5 space-y-2">
              <p className="text-xs text-slate-500 font-bold uppercase">Pulmonary Obstruction Index</p>
              <p className="text-2xl font-black text-white">FVC: 4.2 L (Avg)</p>
              <p className="text-[11px] text-emerald-400 leading-normal">
                Baseline average pulmonic check-ups reside within 95% threshold values. Fit limits maintained.
              </p>
            </div>

            <div className="bg-slate-950 p-5 rounded-2xl border border-white/5 space-y-2">
              <p className="text-xs text-slate-500 font-bold uppercase">Acoustic Audiology Damage</p>
              <p className="text-2xl font-black text-white">Mild Loss (Low)</p>
              <p className="text-[11px] text-slate-400 leading-normal">
                Noise levels within heavy machining locations are shielded effectively. No critical hearing loss triggers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
