import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, Employee, MedicalExam } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Stethoscope, Search, Filter, ShieldAlert, Sparkles, AlertTriangle,
  CheckCircle2, ChevronRight, Activity, Plus, FileText, FlaskConical, Clock, Eye, X
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MedicalExaminationsPage() {
  const { employees, medicalExams, requestExam, createLabRequest, labRequests } = useStore();
  const t = useT();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedExamId, setSelectedExamId] = useState<string | null>(medicalExams[0]?.id || null);

  const [isNewExamModalOpen, setIsNewExamModalOpen] = useState(false);
  const [newPatientId, setNewPatientId] = useState('');

  // Form states for adding quick lab from exam
  const [isLabModalOpen, setIsLabModalOpen] = useState(false);
  const [labTestType, setLabTestType] = useState('Heavy Metals Toxicity Panel (Lead, Mercury, Cadmium)');
  const [labFacility, setLabFacility] = useState('');
  const [labPriority, setLabPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('High');

  // Filter examinations
  const filteredExams = medicalExams.filter(ex => {
    const employee = employees.find(emp => emp.id === ex.employeeId);
    if (!employee) return false;
    
    const matchesSearch = employee.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          employee.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          ex.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || ex.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const handleStartExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientId) return;
    requestExam(newPatientId);
    setIsNewExamModalOpen(false);
    
    // Find newly created exam
    const currentExams = useStore.getState().medicalExams;
    const latestExam = currentExams[currentExams.length - 1];
    if (latestExam) {
      setSelectedExamId(latestExam.id);
    }
  };

  const handleCreateLabForExam = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExamId) return;
    createLabRequest(selectedExamId, labTestType, labFacility, labPriority);
    setIsLabModalOpen(false);
  };

  const selectedExam = medicalExams.find(ex => ex.id === selectedExamId);
  const selectedEmployee = selectedExam ? employees.find(emp => emp.id === selectedExam.employeeId) : null;
  const relatedLab = selectedExam ? labRequests.find(lr => lr.examId === selectedExam.id) : null;

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title & Fast Register */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Activity className="text-blue-500" size={36}/> {t.examinations}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Initiate medical files, dispatch biological laboratory assays, and oversee physical evaluation status.
            </p>
          </div>
          <button 
            onClick={() => setIsNewExamModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-5 py-3 rounded-2xl transition shadow-lg shadow-blue-600/25 flex items-center gap-2 text-sm"
          >
            <Plus size={18} /> Initiate Examination
          </button>
        </div>

        {/* Filters */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by Patient name, role or Exam ID..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-950 px-4 py-2.5 rounded-xl text-xs border border-white/5 w-full md:w-auto">
            <span className="text-slate-500">Exam Pipeline Status:</span>
            <select 
              className="bg-transparent text-white font-semibold outline-none cursor-pointer"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
            >
              <option value="All" className="bg-slate-950">All Exams</option>
              <option value="Pending" className="bg-slate-950 text-slate-400">Pending Phys. Assessment</option>
              <option value="In Progress" className="bg-slate-950 text-amber-400">In Progress</option>
              <option value="Lab Required" className="bg-slate-950 text-purple-400">Lab Biomarkers Required</option>
              <option value="Reviewing" className="bg-slate-950 text-sky-400">Awaiting Doc Review</option>
              <option value="Completed" className="bg-slate-950 text-emerald-400">Signed & Completed</option>
            </select>
          </div>
        </div>

        {/* Master-Detail Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left panel: Modern Table List */}
          <div className="lg:col-span-7 bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-white/10 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6">Patient (ID)</th>
                  <th className="py-4 px-6 text-center">Exam Status</th>
                  <th className="py-4 px-6 text-center">Clearance Form</th>
                  <th className="py-4 px-6 text-right">Progress</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredExams.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="text-center py-12 text-slate-500 italic">
                      No medical files located in the selected filter.
                    </td>
                  </tr>
                ) : filteredExams.map(ex => {
                  const emp = employees.find(e => e.id === ex.employeeId);
                  const isSelected = selectedExamId === ex.id;
                  if (!emp) return null;

                  return (
                    <tr 
                      key={ex.id}
                      onClick={() => setSelectedExamId(ex.id)}
                      className={`cursor-pointer transition ${isSelected ? 'bg-slate-950/40 border-l-4 border-l-blue-500' : 'hover:bg-slate-950/20'}`}
                    >
                      <td className="py-4 px-6">
                        <p className="font-semibold text-white">{emp.name}</p>
                        <p className="text-xs text-slate-500 font-mono mt-0.5">{emp.role} | ID: {ex.id}</p>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold ${
                          ex.status === 'Completed' ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400' :
                          ex.status === 'Lab Required' ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400 animate-pulse' :
                          ex.status === 'Reviewing' ? 'bg-sky-500/10 border border-sky-500/20 text-sky-400' :
                          ex.status === 'In Progress' ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400' :
                          'bg-slate-800 text-slate-400 border border-white/5'
                        }`}>
                          {ex.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="text-xs text-slate-300 font-mono font-semibold">
                          {ex.decision || 'Awaiting signoff'}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <ChevronRight size={16} className={`inline-block transition-transform text-slate-500 ${isSelected ? 'translate-x-1 text-blue-400' : ''}`} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Right panel: Evaluation Workspace */}
          <div className="lg:col-span-5">
            {selectedExam && selectedEmployee && (
              <motion.div 
                key={selectedExam.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-900 border border-white/10 rounded-3xl p-6.5 shadow-2xl space-y-6 text-white text-left"
              >
                {/* Header Profile */}
                <div className="border-b border-white/5 pb-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-extrabold">{selectedEmployee.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 font-mono">Exam ID: {selectedExam.id} | Sponsor: {selectedEmployee.company}</p>
                    </div>
                    <span className="text-[10px] bg-blue-500/15 border border-blue-500/20 text-blue-400 px-2 py-0.5 rounded font-bold uppercase">
                      Physician file
                    </span>
                  </div>
                </div>

                {/* Workflow Status Tracker */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinical Integration Stage</h4>
                  <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-400 border-b border-white/5 pb-2">
                      <span>Interactive Pipeline State:</span>
                      <span className="font-extrabold text-blue-500">{selectedExam.status}</span>
                    </div>

                    <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-bold">
                      {['Pending', 'Lab Ordered', 'Reviewing', 'Completed'].map((step, idx) => {
                        let active = false;
                        if (selectedExam.status === 'Pending' && idx === 0) active = true;
                        if (selectedExam.status === 'In Progress' && idx === 0) active = true;
                        if (selectedExam.status === 'Lab Required' && idx === 1) active = true;
                        if (selectedExam.status === 'Reviewing' && idx === 2) active = true;
                        if (selectedExam.status === 'Completed' && idx === 3) active = true;

                        return (
                          <div key={step}>
                            <div className={`h-2 rounded-full mb-1 transition-all ${active ? 'bg-blue-500 shadow-md shadow-blue-500/50' : 'bg-slate-800'}`} />
                            <span className={active ? 'text-blue-400' : 'text-slate-600'}>{step}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Patient Exposure / Clinical parameters */}
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Clinical Vitals</h4>
                  <div className="grid grid-cols-2 gap-2 bg-slate-950 p-4 rounded-2xl border border-white/5 text-sm">
                    <div>
                      <span className="text-slate-500 text-xs block">Spirometry (FVC)</span>
                      <span className="font-semibold text-white">4.2 Liters (Normal)</span>
                    </div>
                    <div>
                      <span className="text-slate-500 text-xs block">Vitals Baseline</span>
                      <span className="font-semibold text-white">120/80 mmHg</span>
                    </div>
                    <div className="mt-2.5">
                      <span className="text-slate-500 text-xs block">Toxicology Check</span>
                      <span className="font-semibold text-amber-400 block mt-0.5 font-sans leading-none">
                        {selectedEmployee.riskLevel === 'High' ? 'Risk Alert: Chemical dust' : 'Standard Baseline'}
                      </span>
                    </div>
                    <div className="mt-2.5">
                      <span className="text-slate-500 text-xs block">Exposure Severity</span>
                      <span className={`font-bold uppercase text-xs ${selectedEmployee.riskLevel === 'High' ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {selectedEmployee.riskLevel} Risk
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions Grid based on status */}
                <div className="space-y-3 pt-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Pipeline Direct Clinical Actions</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {/* Step: Create Lab Request */}
                    {(selectedExam.status === 'Pending' || selectedExam.status === 'In Progress') && (
                      <button
                        onClick={() => setIsLabModalOpen(true)}
                        className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold rounded-xl transition shadow-lg shadow-purple-600/20 text-xs flex items-center justify-center gap-2"
                      >
                        <FlaskConical size={14} /> Order Pathology Lab Panel (Next Step)
                      </button>
                    )}

                    {/* Step: Awaiting Lab */}
                    {selectedExam.status === 'Lab Required' && (
                      <div className="space-y-3">
                        <div className="bg-purple-500/10 text-purple-400 border border-purple-500/20 p-4 rounded-xl text-xs space-y-2">
                          <p className="font-bold flex items-center gap-1">
                            <Clock size={12} className="animate-spin" /> Laboratory Biomarkers Pending Analysis
                          </p>
                          <p className="text-[11px] text-slate-400">
                            Pathology request was sent to {relatedLab?.laboratoryName || 'the assigned laboratory'}. You can check status on the <strong>Lab Requests</strong> page or trigger instant simulation there.
                          </p>
                        </div>
                        <button
                          onClick={() => navigate('/doctor/lab-requests')}
                          className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 text-purple-400 font-bold rounded-xl text-xs transition border border-purple-500/20 flex items-center justify-center gap-1"
                        >
                          Dispatch laboratory queue workspace <ChevronRight size={13} />
                        </button>
                      </div>
                    )}

                    {/* Step: Ready to clear */}
                    {selectedExam.status === 'Reviewing' && (
                      <div className="space-y-3">
                        <div className="bg-sky-500/10 text-sky-400 border border-sky-500/20 p-4 rounded-xl text-xs space-y-1">
                          <p className="font-bold">Biomarkers Verified!</p>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Pathology analysis reports have been uploaded. Select "Sign Medical decision" to issue final administrative clearances.
                          </p>
                        </div>
                        <button
                          onClick={() => navigate('/doctor/medical-decisions')}
                          className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl transition shadow-lg shadow-emerald-600/20 text-xs flex items-center justify-center gap-2"
                        >
                          <FileText size={14} /> Review Lab Results & Sign off (Next Step)
                        </button>
                      </div>
                    )}

                    {/* Step: Completed */}
                    {selectedExam.status === 'Completed' && (
                      <div className="space-y-3">
                        <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 p-4 rounded-xl text-xs space-y-2">
                          <p className="font-bold flex items-center gap-1.5">
                            <CheckCircle2 size={13} /> Clearance Legally Signed
                          </p>
                          <p className="text-[11px] text-slate-400 leading-relaxed">
                            Assessment closed. Clearance decision: <strong>{selectedExam.decision}</strong>. An official certified occupational authorization document has been compiled.
                          </p>
                        </div>
                        <button
                          onClick={() => navigate('/doctor/health-certificates')}
                          className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20"
                        >
                          <FileText size={14} /> View Compiled Health Certificate
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Initiate New Examination Modal */}
        <AnimatePresence>
          {isNewExamModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Stethoscope className="text-blue-500" size={24} />
                    <h3 className="font-bold text-lg">Initiate Examination</h3>
                  </div>
                  <button onClick={() => setIsNewExamModalOpen(false)} className="text-slate-500 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleStartExam} className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Target Employee / Patient</label>
                    <select
                      required
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
                      value={newPatientId}
                      onChange={e => setNewPatientId(e.target.value)}
                    >
                      <option value="">-- Choose Patient --</option>
                      {employees.filter(emp => !medicalExams.some(ex => ex.employeeId === emp.id && ex.status !== 'Completed')).map(emp => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} ({emp.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl text-xs text-slate-400 border border-white/5 flex gap-2">
                    <ShieldAlert size={16} className="text-blue-500 shrink-0" />
                    <p>
                      Initiating this file signals the beginning of the legal fitness checkup procedure. Work history profiles are synced from the Company administrator databases securely.
                    </p>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition text-sm shadow-lg shadow-blue-500/20"
                  >
                    Open Clinical Case File
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Labs Ordering Modal */}
        <AnimatePresence>
          {isLabModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <FlaskConical className="text-purple-500" size={24} />
                    <h3 className="font-bold text-lg">Order Pathology Panels</h3>
                  </div>
                  <button onClick={() => setIsLabModalOpen(false)} className="text-slate-500 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleCreateLabForExam} className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Specialized Laboratory Biomarker Assays</label>
                    <select
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                      value={labTestType}
                      onChange={e => setLabTestType(e.target.value)}
                    >
                      <option value="Heavy Metals Toxicity Panel (Lead, Mercury, Cadmium)">Heavy Metals Toxicity screening</option>
                      <option value="Volatile Organic Compounds (VOC) Chemical Screen">VOC Exposure screening</option>
                      <option value="Pulmonary Function Spirometry Volume Profile">Spirometry Pulmonary Function check</option>
                      <option value="Industrial Acoustic Audiogram Analysis">Acoustic Audiology check</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Facility Partner</label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                      value={labFacility}
                      onChange={e => setLabFacility(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Priority Level</label>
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

                  <button 
                    type="submit"
                    className="w-full py-3.5 bg-purple-600 hover:bg-purple-700 text-white font-extrabold rounded-xl transition shadow-lg text-sm mt-4.5"
                  >
                    Authorize & Dispatch Pathology Order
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
