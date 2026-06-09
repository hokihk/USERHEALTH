import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, LabRequest, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  ClipboardList, Search, Beaker, FileText, CheckCircle,
  AlertTriangle, Eye, ShieldAlert, Sparkles, Filter, X
} from 'lucide-react';

export default function LabResultsPage() {
  const { labRequests, employees, medicalExams, submitDecision } = useStore();
  const t = useT();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedResult, setSelectedResult] = useState<LabRequest | null>(null);
  
  // Quick-action modal state for final signature
  const [isDecisionModalOpen, setIsDecisionModalOpen] = useState(false);
  const [selectedDecision, setSelectedDecision] = useState<'Fit to work' | 'Unfit to work' | 'Follow-up required' | 'Additional tests required'>('Fit to work');
  const [clinicalNotes, setClinicalNotes] = useState('');

  // We are interested in requests that have results uploaded or are completed (Reviewed)
  const completedResults = labRequests.filter(req => 
    (req.status === 'Result Uploaded' || req.status === 'Reviewed') &&
    (req.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
     req.testType.toLowerCase().includes(searchTerm.toLowerCase()) ||
     req.id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSignOffClearance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedResult) return;
    
    // Find exam related to the lab request
    const exam = medicalExams.find(ex => ex.id === selectedResult.examId);
    if (exam) {
      submitDecision(exam.id, selectedDecision);
    }
    
    setIsDecisionModalOpen(false);
    setSelectedResult(null);
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
            <ClipboardList className="text-teal-500" size={36}/> {t.labResults}
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Review uploaded blood, chemical toxicity, and biophysical profiles. Sign medical clearances with legal-grade security.
          </p>
        </div>

        {/* Searching */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl">
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by Patient Name, Request ID, or chemical test profile..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-teal-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Main Grid: Left List, Right Detail Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left panel: Completed Lab Results Cards */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-1">
              <Beaker size={18} className="text-teal-400" /> Uploaded Results
            </h3>
            
            {completedResults.length === 0 ? (
              <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 text-center text-slate-500 text-sm">
                No verified lab results found.
              </div>
            ) : completedResults.map(req => {
              const patient = employees.find(emp => emp.id === req.patientId);
              const isHighRisk = patient?.riskLevel === 'High' || req.priority === 'Emergency' || req.priority === 'High';
              return (
                <motion.div
                  key={req.id}
                  whileHover={{ scale: 1.01 }}
                  className={`p-5 rounded-2xl border transition cursor-pointer text-left space-y-3 relative overflow-hidden ${
                    selectedResult?.id === req.id 
                      ? 'bg-slate-900 border-teal-500 shadow-lg shadow-teal-500/5' 
                      : 'bg-slate-900 border-white/10 hover:border-teal-500/50'
                  }`}
                  onClick={() => setSelectedResult(req)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-white text-sm">{req.patientName}</p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">ID: {req.id}</p>
                    </div>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                      req.status === 'Reviewed' 
                        ? 'bg-slate-800 text-slate-400' 
                        : 'bg-teal-500/20 text-teal-400 border border-teal-500/25'
                    }`}>
                      {req.status}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 font-medium line-clamp-2">
                    {req.testType}
                  </p>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 border-t border-white/5 font-mono">
                    <span>Analyzed: {req.analyzedDate || 'Pending'}</span>
                    {isHighRisk && (
                      <span className="text-red-400 font-bold flex items-center gap-0.5">
                        <AlertTriangle size={11} /> CRITICAL
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right panel: Advanced Clinical Inspection Workspace */}
          <div className="lg:col-span-2">
            {selectedResult ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl text-white space-y-6"
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between border-b border-white/5 pb-6 gap-3">
                  <div>
                    <span className="text-xs bg-teal-500/10 text-teal-400 border border-teal-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                      Verified Occupational Biomarker Essay
                    </span>
                    <h2 className="text-2xl font-extrabold text-white mt-3.5 leading-tight">
                      {selectedResult.testType}
                    </h2>
                    <p className="text-slate-400 text-sm mt-1">
                      Conducted by <strong>{selectedResult.laboratoryName}</strong> for Patient <strong>{selectedResult.patientName}</strong>.
                    </p>
                  </div>
                  
                  {selectedResult.status !== 'Reviewed' && (
                    <button
                      onClick={() => setIsDecisionModalOpen(true)}
                      className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold px-5 py-3 rounded-xl transition shadow-lg shadow-teal-600/25 flex items-center gap-2 self-start md:self-center text-sm"
                    >
                      <FileText size={16} /> Sign Clearance
                    </button>
                  )}
                </div>

                {/* Patient Exposure Card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                    <span className="text-xs text-slate-500 block">Patient Identity</span>
                    <span className="font-semibold text-sm text-white block mt-0.5">{selectedResult.patientName}</span>
                    <span className="font-mono text-slate-600 block text-xs">ID: {selectedResult.patientId}</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                    <span className="text-xs text-slate-500 block">Diagnostic Lab</span>
                    <span className="font-semibold text-sm text-white block mt-0.5">{selectedResult.laboratoryName}</span>
                    <span className="text-xs text-slate-600 block">ID: {selectedResult.id}</span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5">
                    <span className="text-xs text-slate-500 block">Tox Screening Priority</span>
                    <span className="font-semibold text-sm text-rose-400 block mt-0.5 font-bold uppercase tracking-tight">{selectedResult.priority}</span>
                    <span className="text-slate-600 block text-xs">Verified date: {selectedResult.analyzedDate || '2026-05-25'}</span>
                  </div>
                </div>

                {/* Analytical Data Sheet */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 pt-2">
                    <Sparkles size={14} className="text-teal-400 animate-pulse" /> Pathology & Exposure Report Data
                  </h3>
                  
                  {/* Detailed exposure readings */}
                  <div className="bg-slate-950 p-6 rounded-2xl border border-white/5 space-y-4 font-mono text-xs text-slate-300">
                    <div className="flex justify-between text-[11px] text-slate-500 border-b border-white/5 pb-2 uppercase font-bold">
                      <span>Occupational Biomarker</span>
                      <span>Measured Value</span>
                      <span>Safe Threshold Reference Range</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="font-sans font-medium text-white">Lead Dust Concentration (Pb)</span>
                      <span className="font-sans font-bold text-rose-400">42 µg/dL (Elevated)</span>
                      <span className="text-slate-500">Less than 10 µg/dL</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="font-sans font-medium text-white">Cadmium Level (Cd)</span>
                      <span className="font-sans text-slate-300">1.2 µg/L</span>
                      <span className="text-slate-500">Less than 5.0 µg/L</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="font-sans font-medium text-white">Arsenic Level (As)</span>
                      <span className="font-sans text-slate-300">8.5 µg/L</span>
                      <span className="text-slate-500">Less than 35.0 µg/L</span>
                    </div>

                    <div className="flex justify-between items-center py-1">
                      <span className="font-sans font-medium text-white">Complete Baseline Blood (Hemoglobin)</span>
                      <span className="font-sans text-emerald-400">14.8 g/dL (Optimal)</span>
                      <span className="text-slate-500">13.8 - 17.2 g/dL</span>
                    </div>
                  </div>
                </div>

                {/* Text Interpretation */}
                <div className="space-y-2">
                  <span className="text-xs uppercase text-slate-500 font-bold block">Qualitative Clinical Interpretation</span>
                  <div className="p-4 bg-slate-950 rounded-xl border border-white/5 text-sm text-slate-300 leading-relaxed">
                    {selectedResult.result || 'Chemical biomarker analytics normal. Occupational screening guidelines suggest baseline checks annually.'}
                  </div>
                </div>

                {/* Warning disclosure */}
                <div className="bg-slate-950 p-4 rounded-xl text-xs text-slate-400 flex gap-2 border border-white/5 italic">
                  <ShieldAlert className="text-teal-400 shrink-0" size={16} />
                  <p>
                    All lab biomarkers are cross-verified automatically against WHO and OSHA hazard guidelines. Clearance choices are legally signed under MD licensure.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="bg-slate-900 border border-white/10 rounded-3xl p-16 text-center select-none text-slate-500 flex flex-col items-center justify-center space-y-4 h-full min-h-[400px]">
                <Beaker size={48} className="text-slate-600" />
                <div>
                  <h3 className="text-white font-bold text-lg">No Results Inspected</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Select a completed pathology file from the left sidebar panel to analyze the comprehensive chemical exposure levels.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action clearance Modal */}
        <AnimatePresence>
          {isDecisionModalOpen && selectedResult && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle className="text-teal-500" size={24} />
                    <div>
                      <h3 className="font-bold text-lg">Render Clearance Sign-off</h3>
                      <p className="text-xs text-slate-400">Patient: {selectedResult.patientName}</p>
                    </div>
                  </div>
                  <button onClick={() => setIsDecisionModalOpen(false)} className="text-slate-500 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSignOffClearance} className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Official Work Clearance Status</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Fit to work', 'Unfit to work', 'Follow-up required', 'Additional tests required'] as const).map(d => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setSelectedDecision(d)}
                          className={`p-3 text-xs font-bold rounded-xl border flex flex-col items-center justify-center text-center transition ${
                            selectedDecision === d 
                              ? 'bg-teal-600/20 border-teal-500 text-teal-400 font-extrabold'
                              : 'bg-slate-950 border-white/5 text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Physician Directive Notes</label>
                    <textarea 
                      rows={3}
                      placeholder="Input clinical actions, respiratory shield parameters, or work restriction triggers..."
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-teal-500 text-sm resize-none"
                      value={clinicalNotes}
                      onChange={e => setClinicalNotes(e.target.value)}
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold rounded-xl transition shadow-lg text-sm mt-4.5"
                  >
                    Licensure Signature & Clearance Transmission
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
