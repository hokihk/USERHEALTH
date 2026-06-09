import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, Employee, MedicalExam } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Users, Search, Filter, ShieldAlert, Eye, Stethoscope,
  FlaskConical, CheckCircle2, AlertTriangle, FileText, X,
  Plus, Calendar, Building, Sparkles, AlertCircle, RefreshCw
} from 'lucide-react';

export default function PatientsPage() {
  const { employees, medicalExams, doctors, requestExam, createLabRequest, submitDecision, bookAppointment } = useStore();
  const t = useT();
  
  // Local states for filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Local states for interactive modals
  const [selectedPatient, setSelectedPatient] = useState<Employee | null>(null);
  const [activeModal, setActiveModal] = useState<'view' | 'exam' | 'lab' | 'decision' | 'appointment' | null>(null);
  
  // Secondary form states
  const [labTestType, setLabTestType] = useState('Comprehensive Occupational Metal Panel');
  const [labName, setLabName] = useState('');
  const [labPriority, setLabPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('High');
  
  const [examDecision, setExamDecision] = useState<'Fit to work' | 'Unfit to work' | 'Follow-up required' | 'Additional tests required'>('Fit to work');
  const [decisionNotes, setDecisionNotes] = useState('');

  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentDoc, setAppointmentDoc] = useState('');

  // Dynamically list unique companies for filters
  const companies = ['All', ...Array.from(new Set(employees.map(e => e.company || 'General')))];

  // Filter logic
  const filteredPatients = employees.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCompany = companyFilter === 'All' || p.company === companyFilter;
    const matchesRisk = riskFilter === 'All' || p.riskLevel === riskFilter;
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesCompany && matchesRisk && matchesStatus;
  });

  // Action Triggers
  const handleCreateExam = (patientId: string) => {
    requestExam(patientId);
    setSelectedPatient(employees.find(e => e.id === patientId) || null);
    // Auto flow: alert and clear modal
    setActiveModal(null);
  };

  const handleCreateLabRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    // Find or locate patient's pending/active exam
    let activeExam = medicalExams.find(ex => ex.employeeId === selectedPatient.id && ex.status !== 'Completed');
    
    if (!activeExam) {
      // Create examination automatically so we can associate lab
      requestExam(selectedPatient.id);
      // Re-fetch latest examinations state
      const refreshedExams = useStore.getState().medicalExams;
      activeExam = refreshedExams.find(ex => ex.employeeId === selectedPatient.id && ex.status !== 'Completed');
    }
    
    if (activeExam) {
      createLabRequest(activeExam.id, labTestType, labName, labPriority);
    }
    
    setActiveModal(null);
  };

  const handleMakeDecision = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    
    let activeExam = medicalExams.find(ex => ex.employeeId === selectedPatient.id && ex.status !== 'Completed');
    if (!activeExam) {
      // Auto-initiate completed on exam
      requestExam(selectedPatient.id);
      const refreshedExams = useStore.getState().medicalExams;
      activeExam = refreshedExams.find(ex => ex.employeeId === selectedPatient.id && ex.status !== 'Completed');
    }
    
    if (activeExam) {
      const decisionMap: Record<string, 'Fit to work' | 'Unfit to work' | 'Follow-up required' | 'Additional tests required'> = {
        'Fit to work': 'Fit to work',
        'Unfit to work': 'Unfit to work',
        'Follow-up required': 'Follow-up required',
        'Additional tests required': 'Additional tests required'
      };
      submitDecision(activeExam.id, decisionMap[examDecision]);
    }
    
    setActiveModal(null);
  };

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatient) return;
    bookAppointment(selectedPatient.id, appointmentDoc, appointmentDate);
    setActiveModal(null);
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Users className="text-blue-500" size={36}/> {t.patients}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Clinical registry with real-time status tracking, occupational toxicological profiles, and executive decisions.
            </p>
          </div>
        </div>

        {/* Searching & Multi-Filtering System */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
              <input 
                type="text" 
                placeholder="Search patient name, employee ID, job specification..." 
                className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            
            {/* Filter Pill List */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs border border-white/5">
                <Building size={14} className="text-slate-400" />
                <span className="text-slate-500">Company:</span>
                <select 
                  className="bg-transparent text-white font-semibold outline-none cursor-pointer"
                  value={companyFilter}
                  onChange={e => setCompanyFilter(e.target.value)}
                >
                  {companies.map(c => <option key={c} value={c} className="bg-slate-950 text-white">{c}</option>)}
                </select>
              </div>

              <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs border border-white/5">
                <ShieldAlert size={14} className="text-slate-400" />
                <span className="text-slate-500">Risk Profile:</span>
                <select 
                  className="bg-transparent text-white font-semibold outline-none cursor-pointer"
                  value={riskFilter}
                  onChange={e => setRiskFilter(e.target.value)}
                >
                  <option value="All" className="bg-slate-950 text-white">All Risks</option>
                  <option value="Low" className="bg-slate-950 text-emerald-400">Low Risk</option>
                  <option value="Medium" className="bg-slate-950 text-amber-400">Medium Risk</option>
                  <option value="High" className="bg-slate-950 text-rose-400">High Risk</option>
                </select>
              </div>

              <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs border border-white/5">
                <Filter size={14} className="text-slate-400" />
                <span className="text-slate-500">Medical Status:</span>
                <select 
                  className="bg-transparent text-white font-semibold outline-none cursor-pointer"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                >
                  <option value="All" className="bg-slate-950">All Statuses</option>
                  <option value="Fit" className="bg-slate-950 text-emerald-400">Fit to Work</option>
                  <option value="Unfit" className="bg-slate-950 text-rose-400">Unfit to Work</option>
                  <option value="Pending Medical Check" className="bg-slate-950 text-amber-400">Pending Evaluation</option>
                  <option value="Waiting for Doctor Review" className="bg-slate-950 text-sky-400">Awaiting Physician Review</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Patients Table Panel */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-white/10 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6">Patient (Employee)</th>
                  <th className="py-4 px-6">Company & Role</th>
                  <th className="py-4 px-6 text-center">Risk Level</th>
                  <th className="py-4 px-6 text-center">Medical Status</th>
                  <th className="py-4 px-6 text-center">Last Exam / Check-up</th>
                  <th className="py-4 px-6 text-center">Next Scheduled</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-500 italic">
                      No patient profiles matches the selected criteria.
                    </td>
                  </tr>
                ) : filteredPatients.map(p => {
                  const patientExams = medicalExams.filter(e => e.employeeId === p.id);
                  const activeExam = patientExams.find(e => e.status !== 'Completed');
                  
                  return (
                    <motion.tr 
                      key={p.id} 
                      layoutId={p.id}
                      className="hover:bg-slate-950/35 transition"
                    >
                      {/* Name & ID */}
                      <td className="py-4.5 px-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${
                            p.status === 'Fit' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                            p.status === 'Unfit' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 
                            'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                          }`}>
                            {p.name.split(' ').map(n=>n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-white hover:text-blue-400 transition cursor-pointer" onClick={() => { setSelectedPatient(p); setActiveModal('view'); }}>
                              {p.name}
                            </p>
                            <p className="text-xs font-mono text-slate-500 tracking-tight">ID: {p.id}</p>
                          </div>
                        </div>
                      </td>

                      {/* Company & Role */}
                      <td className="py-4.5 px-6">
                        <p className="text-sm font-medium text-slate-200">{p.role}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Building size={11} /> {p.company || 'Enterprise Healthcare'}
                        </p>
                      </td>

                      {/* Risk Level */}
                      <td className="py-4.5 px-6 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold leading-none ${
                          p.riskLevel === 'High' ? 'bg-rose-950/70 border border-rose-500/30 text-rose-400' :
                          p.riskLevel === 'Medium' ? 'bg-amber-950/70 border border-amber-500/30 text-amber-400' :
                          'bg-emerald-950/70 border border-emerald-500/30 text-emerald-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${p.riskLevel === 'High' ? 'bg-rose-500' : p.riskLevel === 'Medium' ? 'bg-amber-500' : 'bg-emerald-500'}`} />
                          {p.riskLevel || 'Low'} Risk
                        </span>
                      </td>

                      {/* Medical Status */}
                      <td className="py-4.5 px-6 text-center">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold ${
                          p.status === 'Fit' ? 'bg-emerald-500/20 border border-emerald-500/30 text-emerald-400' :
                          p.status === 'Unfit' ? 'bg-rose-500/20 border border-rose-500/30 text-rose-400' :
                          p.status === 'Waiting for Doctor Review' ? 'bg-sky-500/20 border border-sky-500/30 text-sky-400' :
                          'bg-amber-500/20 border border-amber-500/30 text-amber-400'
                        }`}>
                          {p.status === 'Fit' && <CheckCircle2 size={12} />}
                          {p.status === 'Unfit' && <AlertTriangle size={12} />}
                          {p.status}
                        </span>
                      </td>

                      {/* Last Examination Date */}
                      <td className="py-4.5 px-6 text-center">
                        <p className="text-sm text-slate-300 font-medium">{p.lastExamDate || '-'}</p>
                      </td>

                      {/* Next Checkup Date */}
                      <td className="py-4.5 px-6 text-center">
                        <div className="inline-flex flex-col items-center">
                          <p className="text-xs font-mono font-medium text-slate-400">{p.nextAppointment || p.nextCheck || '-'}</p>
                          {p.nextAppointment && <span className="text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded mt-1 font-bold">Appt scheduled</span>}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="py-4.5 px-6 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            title="View Patient Record File" 
                            onClick={() => { setSelectedPatient(p); setActiveModal('view'); }}
                            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition"
                          >
                            <Eye size={16} />
                          </button>
                          
                          <button 
                            title="Create New Examination Session"
                            disabled={p.status === 'Waiting for Doctor Review'}
                            onClick={() => handleCreateExam(p.id)}
                            className="p-1.5 hover:bg-slate-800 text-blue-400 hover:text-blue-300 rounded-lg transition disabled:opacity-30"
                          >
                            <Stethoscope size={16} />
                          </button>
                          
                          <button 
                            title="Request Toxicological Lab Test"
                            onClick={() => { setSelectedPatient(p); setActiveModal('lab'); }}
                            className="p-1.5 hover:bg-slate-800 text-purple-400 hover:text-purple-300 rounded-lg transition"
                          >
                            <FlaskConical size={16} />
                          </button>

                          <button 
                            title="Sign Off Clearance Decision"
                            onClick={() => { setSelectedPatient(p); setActiveModal('decision'); }}
                            className="p-1.5 hover:bg-slate-800 text-emerald-400 hover:text-emerald-300 rounded-lg transition"
                          >
                            <FileText size={16} />
                          </button>

                          <button 
                            title="Schedule Next Consultation"
                            onClick={() => { setSelectedPatient(p); setActiveModal('appointment'); }}
                            className="p-1.5 hover:bg-slate-800 text-sky-400 hover:text-sky-300 rounded-lg transition"
                          >
                            <Calendar size={16} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Modals Section */}
        <AnimatePresence>
          {activeModal && selectedPatient && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }} 
                animate={{ opacity: 1, scale: 1, y: 0 }} 
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                {/* Header */}
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 bg-blue-600/20 text-blue-400 rounded-xl">
                      {activeModal === 'view' && <Eye size={20} />}
                      {activeModal === 'lab' && <FlaskConical size={20} />}
                      {activeModal === 'decision' && <FileText size={20} />}
                      {activeModal === 'appointment' && <Calendar size={20} />}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">
                        {activeModal === 'view' && 'Clinical Patient File'}
                        {activeModal === 'lab' && 'Request Laboratory Test'}
                        {activeModal === 'decision' && 'Render Occupational Decision'}
                        {activeModal === 'appointment' && 'Schedule Consultation'}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Patient: {selectedPatient.name}</p>
                    </div>
                  </div>
                  <button onClick={() => { setActiveModal(null); }} className="text-slate-500 hover:text-white transition p-1">
                    <X size={20} />
                  </button>
                </div>

                {/* Body Content */}
                <div className="p-6 max-h-[70vh] overflow-y-auto space-y-4">
                  
                  {/* View File Modal */}
                  {activeModal === 'view' && (
                    <div className="space-y-4">
                      {/* Visual Metadata Card */}
                      <div className="bg-slate-950 p-4 rounded-2xl space-y-3 border border-white/5">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="block text-slate-500 text-xs">Employee ID</span>
                            <span className="font-mono text-slate-300 font-semibold">{selectedPatient.id}</span>
                          </div>
                          <div>
                            <span className="block text-slate-500 text-xs text-right">Company Sponsor</span>
                            <span className="block text-slate-300 font-semibold text-right">{selectedPatient.company || 'Enterprise Healthcare'}</span>
                          </div>
                          <div>
                            <span className="block text-slate-500 text-xs">Vocation Profile</span>
                            <span className="text-slate-300 font-semibold">{selectedPatient.role}</span>
                          </div>
                          <div>
                            <span className="block text-slate-500 text-xs text-right">Risk Assessment</span>
                            <span className="block text-rose-400 font-semibold text-right">{selectedPatient.riskLevel || 'Low'} Risk</span>
                          </div>
                        </div>
                      </div>

                      {/* Clinical Vitals */}
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-4 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-blue-500" /> Bio-Occupational Risk Dossier
                      </h4>
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 block uppercase font-bold">Respiration</span>
                          <span className="text-sm font-semibold text-white">98% SpO2</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 block uppercase font-bold">Pulmonary (FVC)</span>
                          <span className="text-sm font-semibold text-white">4.2 Liters</span>
                        </div>
                        <div className="bg-slate-950 p-3 rounded-xl border border-white/5 text-center">
                          <span className="text-[10px] text-slate-500 block uppercase font-bold">Vitals Base</span>
                          <span className="text-sm font-semibold text-white">120/80 mmHg</span>
                        </div>
                      </div>

                      {/* History logs */}
                      <div className="space-y-2 mt-4">
                        <span className="block text-xs uppercase text-slate-500 font-bold">Diagnostic Records History</span>
                        <div className="p-3 bg-slate-950 rounded-xl border border-white/5 text-sm space-y-2">
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-slate-400 font-semibold">Toxicity Screen</span>
                            <span className="text-slate-500">2026-05-18</span>
                          </div>
                          <p className="text-xs text-slate-400">
                            Occupational toxicology screening completed. Results stored in patient records.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Lab Request Modal */}
                  {activeModal === 'lab' && (
                    <form onSubmit={handleCreateLabRequest} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Specialized Laboratory Assay</label>
                        <select 
                          className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                          value={labTestType}
                          onChange={e => setLabTestType(e.target.value)}
                        >
                          <option value="Heavy Metals Toxicity Panel (Lead, Mercury, Cadmium)">Heavy Metals Toxicity Screening</option>
                          <option value="Volatile Organic Compounds (VOC) Gas Exposure Assay">VOC Chemical Gas Panel</option>
                          <option value="Pulmonary Function Spirometry Volume Profile">Pulmonary Function Assay</option>
                          <option value="Occupational Audiology Audiogram Profile">Industrial Acoustic Audiogram</option>
                          <option value="Complete Baseline Blood Count with Hepatic Profiling">Baseline Hemoglobin & Metabolic Assay</option>
                        </select>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Accredited Laboratory Facility</label>
                        <input
                          type="text"
                          className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm placeholder:text-slate-600"
                          value={labName}
                          onChange={e => setLabName(e.target.value)}
                          placeholder="Enter laboratory name"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Clinical Priority Level</label>
                        <div className="grid grid-cols-4 gap-2">
                          {(['Low', 'Medium', 'High', 'Emergency'] as const).map(p => (
                            <button
                              key={p}
                              type="button"
                              onClick={() => setLabPriority(p)}
                              className={`py-2 text-xs font-bold rounded-xl border transition ${
                                labPriority === p 
                                  ? 'bg-purple-600 border-purple-500 text-white' 
                                  : 'bg-slate-950 border-white/5 text-slate-400 hover:bg-slate-800'
                              }`}
                            >
                              {p}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-slate-950 p-4 rounded-xl text-xs text-slate-400 flex gap-2 border border-white/5">
                        <AlertCircle className="text-purple-400 shrink-0" size={16} />
                        <p>
                          Submitting this test will flag the doctor's exam file to <strong>"Lab Required"</strong> status, signaling laboratory technicians in the Lab staff dashboard to run tests immediately.
                        </p>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-3 bg-purple-600 hover:bg-purple-700 text-white font-extrabold rounded-xl transition shadow-lg shadow-purple-600/20 text-sm mt-4.5"
                      >
                        Authorize & Dispatch Lab Request
                      </button>
                    </form>
                  )}

                  {/* Medical Result clearance decisions */}
                  {activeModal === 'decision' && (
                    <form onSubmit={handleMakeDecision} className="space-y-4">
                      
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Official Administrative Sign-off Decision</label>
                        <div className="grid grid-cols-2 gap-2">
                          {(['Fit to work', 'Unfit to work', 'Follow-up required', 'Additional tests required'] as const).map(d => (
                            <button
                              key={d}
                              type="button"
                              onClick={() => setExamDecision(d)}
                              className={`p-3 text-xs font-bold rounded-xl border flex flex-col items-center justify-center text-center transition ${
                                examDecision === d
                                  ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400'
                                  : 'bg-slate-950 border-white/5 text-slate-400 hover:bg-slate-800'
                              }`}
                            >
                              <span className="font-extrabold">{d}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Clinical Justification & Restrictions</label>
                        <textarea 
                          rows={3} 
                          placeholder="Provide diagnostic justification, vocational restrictions (e.g. administrative reassignment, chemical shielding, micro-break guidelines)..."
                          className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-emerald-500 text-sm resize-none"
                          value={decisionNotes}
                          onChange={e => setDecisionNotes(e.target.value)}
                        />
                      </div>

                      <div className="bg-slate-950 p-4 rounded-xl text-xs text-slate-400 border border-white/5 flex gap-2 leading-relaxed">
                        <ShieldAlert className="text-emerald-400 shrink-0" size={16} />
                        <p>
                          <strong>Access Isolation Notice:</strong> The medical notes, toxicity level details, and diagnostic reasons remain completely isolated within the Doctor clinical team view. The Company Admin Dashboard will only receive the final administrative clearance code (<strong>"Fit"</strong>, <strong>"Unfit"</strong>, or <strong>"Pending Checkups"</strong>) with no diagnostics exposure.
                        </p>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl transition shadow-lg shadow-emerald-600/20 text-sm mt-4.5 font-sans"
                      >
                        Authorize & Transmit Executive Decision
                      </button>
                    </form>
                  )}

                  {/* Schedule appointment modal */}
                  {activeModal === 'appointment' && (
                    <form onSubmit={handleBookAppointment} className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Consultation Appointment Date</label>
                        <input 
                          type="date"
                          className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-sky-500 text-sm"
                          value={appointmentDate}
                          onChange={e => setAppointmentDate(e.target.value)}
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs text-slate-400 font-bold uppercase block">Assigned Physician</label>
                        <select
                          className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-sky-500 text-sm font-semibold"
                          value={appointmentDoc}
                          onChange={e => setAppointmentDoc(e.target.value)}
                        >
                          <option value="">Select Doctor</option>
                          {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                        </select>
                      </div>

                      <button 
                        type="submit" 
                        className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-extrabold rounded-xl transition shadow-lg shadow-sky-600/20 text-sm mt-4.5"
                      >
                        Schedule Occupational Appointment
                      </button>
                    </form>
                  )}

                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
