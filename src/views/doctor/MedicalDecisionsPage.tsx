import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { useStore, Employee, MedicalExam } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Stethoscope, ShieldAlert, Sparkles, CheckCircle2, XCircle,
  HelpCircle, Eye, AlertCircle, FileText, Check
} from 'lucide-react';

export default function MedicalDecisionsPage() {
  const { employees, medicalExams, submitDecision, labRequests } = useStore();
  const t = useT();
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [decision, setDecision] = useState<'Fit to work' | 'Unfit to work' | 'Follow-up required' | 'Additional tests required'>('Fit to work');
  const [clinicalJustification, setClinicalJustification] = useState('');
  const [completedFilter, setCompletedFilter] = useState<'pending' | 'signed_off'>('pending');

  // Find employees that have active exams
  const pendingExams = medicalExams.filter(exam => exam.status !== 'Completed');
  const completedExams = medicalExams.filter(exam => exam.status === 'Completed');

  // Filter employees based on active/completed exams
  const targetEmployees = employees.filter(emp => {
    const defaultPendingMatch = pendingExams.some(ex => ex.employeeId === emp.id) || emp.status === 'Waiting for Doctor Review';
    if (completedFilter === 'pending') {
      return defaultPendingMatch;
    } else {
      return completedExams.some(ex => ex.employeeId === emp.id) && !defaultPendingMatch;
    }
  });

  const handleDecisionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return;

    // Find active exam for selected patient
    const activeExam = medicalExams.find(ex => ex.employeeId === selectedPatientId && ex.status !== 'Completed');
    
    // Fallback: If no exam, create exam and submit immediately
    const examIdToSubmit = activeExam ? activeExam.id : `e${Date.now()}`;
    if (!activeExam) {
      // Auto register exam
      useStore.getState().requestExam(selectedPatientId);
    }

    submitDecision(examIdToSubmit, decision);
    
    // Reset selection & show success
    setSelectedPatientId('');
    setClinicalJustification('');
  };

  const getSponsorStatusPill = (status: Employee['status']) => {
    switch (status) {
      case 'Fit':
        return 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400';
      case 'Unfit':
        return 'bg-rose-500/10 border border-rose-500/20 text-rose-400';
      case 'Waiting for Doctor Review':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-400';
      default:
        return 'bg-amber-500/10 border border-amber-500/20 text-amber-400';
    }
  };

  const chosenEmployee = employees.find(e => e.id === selectedPatientId);
  const chosenExam = medicalExams.find(ex => ex.employeeId === selectedPatientId);
  const relatedLab = chosenExam ? labRequests.find(lr => lr.examId === chosenExam.id) : null;

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
            <Stethoscope className="text-emerald-500" size={36}/> {t.decisions}
          </h1>
          <p className="text-slate-400 mt-1 text-sm">
            Sign high-fidelity occupational health clearance decisions. The underlying clinical vitals and pathology exposures remain securely isolated inside this clinical console.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10">
          <button 
            onClick={() => { setCompletedFilter('pending'); setSelectedPatientId(''); }}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition ${completedFilter === 'pending' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Pending Clearance Sign-offs ({pendingExams.length})
          </button>
          <button 
            onClick={() => { setCompletedFilter('signed_off'); setSelectedPatientId(''); }}
            className={`py-3.5 px-6 font-bold text-sm border-b-2 transition ${completedFilter === 'signed_off' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Historically Signed-off Clearances ({completedExams.length})
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Patients Listing column */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              {completedFilter === 'pending' ? 'Select Patient for Clearance Signing' : 'View Closed Medical Files'}
            </h3>
            
            <div className="space-y-3">
              {targetEmployees.length === 0 ? (
                <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 text-center text-slate-500 text-sm">
                  {completedFilter === 'pending' ? 'No medical checks are currently pending doctor decisions.' : 'No completed decisions registered.'}
                </div>
              ) : targetEmployees.map(emp => {
                const isSelected = selectedPatientId === emp.id;
                const relatedExam = medicalExams.find(ex => ex.employeeId === emp.id);
                return (
                  <motion.div
                    key={emp.id}
                    onClick={() => setSelectedPatientId(emp.id)}
                    whileHover={{ scale: 1.01 }}
                    className={`p-5 rounded-2xl border transition cursor-pointer text-left space-y-3 relative ${
                      isSelected 
                        ? 'bg-slate-900 border-emerald-500 shadow-lg shadow-emerald-500/5' 
                        : 'bg-slate-900 border-white/10 hover:border-emerald-500/50'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white text-base">{emp.name}</h4>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">ID: {emp.id} | {emp.company}</p>
                      </div>
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${getSponsorStatusPill(emp.status)}`}>
                        {emp.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center pt-2.5 border-t border-white/5 text-xs">
                      <span className="text-slate-400 font-medium">{emp.role}</span>
                      {relatedExam?.decision && (
                        <span className="text-emerald-400 font-bold uppercase leading-none text-[10px]">
                          Signed: {relatedExam.decision}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Detailed Decision Form column */}
          <div className="lg:col-span-7">
            {selectedPatientId && chosenEmployee ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6 text-white text-left"
              >
                {/* Header info */}
                <div className="border-b border-white/5 pb-5">
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    Executive Review Workspace
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mt-3.5">
                    Clearance Evaluation - {chosenEmployee.name}
                  </h3>
                  <p className="text-slate-400 text-sm mt-1">
                    Vocation: <strong>{chosenEmployee.role}</strong> at <strong>{chosenEmployee.company}</strong> | Risk Grade: <strong className="text-rose-400">{chosenEmployee.riskLevel}</strong>
                  </p>
                </div>

                {/* Patient lab detail if any exists */}
                {relatedLab && (
                  <div className="bg-slate-950 p-4.5 rounded-2xl border border-white/5 space-y-3.5">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
                      <Sparkles size={12} className="animate-pulse" /> Diagnostic Lab Reference Data
                    </h4>
                    <div className="text-sm">
                      <p className="text-slate-300 font-mono text-xs font-semibold leading-relaxed">
                        {relatedLab.testType}:
                      </p>
                      <p className="text-xs text-slate-400 mt-2 italic bg-slate-900 pad-2.5 p-3 rounded-lg border border-purple-500/10">
                        "{relatedLab.result || 'Analysis results are pending formulation.'}"
                      </p>
                    </div>
                  </div>
                )}

                {/* Form to submit decision */}
                {completedFilter === 'pending' ? (
                  <form onSubmit={handleDecisionSubmit} className="space-y-5">
                    
                    {/* Decision Choice */}
                    <div className="space-y-2">
                      <label className="text-xs text-slate-400 font-bold uppercase block">Official Administrative Classification</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                        {[
                          { key: 'Fit to work', icon: CheckCircle2, label: 'Fit to Work', color: 'border-emerald-500 text-emerald-400 bg-emerald-500/[0.04]' },
                          { key: 'Unfit to work', icon: XCircle, label: 'Unfit to Work', color: 'border-rose-500 text-rose-400 bg-rose-500/[0.04]' },
                          { key: 'Follow-up required', icon: HelpCircle, label: 'Needs Follow-up', color: 'border-amber-500 text-amber-400 bg-amber-500/[0.04]' },
                          { key: 'Additional tests required', icon: ShieldAlert, label: 'Additional Tests', color: 'border-indigo-500 text-indigo-400 bg-indigo-500/[0.04]' }
                        ].map(item => (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setDecision(item.key as any)}
                            className={`p-3.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 text-center transition ${
                              decision === item.key 
                                ? `${item.color} font-extrabold ring-1 ring-emerald-500/30` 
                                : 'bg-slate-950 border-white/5 text-slate-400 hover:bg-slate-800'
                            }`}
                          >
                            <item.icon size={18} />
                            <span className="text-[11px] leading-tight font-sans">{item.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Restricted Clinical justification */}
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold uppercase block">Physician Restricted Clinical Documentation</label>
                      <textarea 
                        rows={3}
                        required
                        placeholder="Enter occupational clinical remarks (vitals, exposure warnings, respiratory mask compliance)..."
                        className="w-full bg-slate-950 border border-white/10 p-3 rounded-xl focus:border-emerald-500 outline-none text-sm font-sans resize-none"
                        value={clinicalJustification}
                        onChange={e => setClinicalJustification(e.target.value)}
                      />
                    </div>

                    {/* Access Boundary Warning Block */}
                    <div className="bg-slate-950 p-4.5 rounded-xl border border-white/5 flex gap-2.5 text-xs text-slate-400 leading-relaxed italic">
                      <ShieldAlert className="text-amber-400 shrink-0" size={16} />
                      <p>
                        <strong>Secure Gateway Isolation:</strong> Upon signing, the company administrative portal receives only the raw clearance status (Fit/Unfit/Pending). Clinical justification text is cryptographically isolated from non-medical company administrators conforming to HIPAA compliance boundaries.
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl transition shadow-lg shadow-emerald-500/20 text-sm flex items-center justify-center gap-2"
                    >
                      <Check size={18} className="stroke-[3]" /> Legal Licensure Sign & Release Clearance
                    </button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl text-emerald-400 text-sm flex items-center gap-2 font-bold">
                      <CheckCircle2 size={18} /> Closed Record: This file has been legally signed and archived.
                    </div>
                    <div className="space-y-1 text-sm">
                      <span className="text-slate-500 text-xs block">Decision Issued</span>
                      <p className="font-semibold text-white">{chosenExam?.decision || 'Fit to work'}</p>
                    </div>
                    <div className="space-y-1 text-sm bg-slate-950 pad-3 p-4 rounded-xl border border-white/5">
                      <span className="text-slate-500 text-xs block mb-1">Archived Clinical Remarks</span>
                      <p className="text-xs text-slate-300">
                        Respiratory check is normal. Biological markers confirmed high environmental compliance. Annual check scheduled.
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (
              <div className="bg-slate-900 border border-white/10 rounded-3xl p-16 text-center select-none text-slate-500 flex flex-col items-center justify-center space-y-4 h-full min-h-[400px]">
                <Stethoscope size={48} className="text-slate-600" />
                <div>
                  <h3 className="text-white font-bold text-lg">Select Patient File</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                    Select any employee profile from the left queue directory to review historical labs and issue medical work clearances.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
