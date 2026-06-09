import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FlaskConical, Search, Plus, Filter, CheckCircle2, 
  AlertTriangle, ArrowUpRight, Compass, Settings2, Clock, Upload, Eye, Check, ExternalLink
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, LabRequest, MedicalExam } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

export default function AdminLaboratoriesPage() {
  const { 
    labRequests, 
    medicalExams, 
    employees,
    createLabRequest, 
    uploadLabResult, 
    addAuditLog, 
    addToast 
  } = useStore();

  const t = useT();
  const [activeModal, setActiveModal] = useState<'create' | 'upload' | 'viewResult' | null>(null);
  const [selectedReqId, setSelectedReqId] = useState<string | null>(null);

  // Form states for Laboratory dispatch
  const [examId, setExamId] = useState('');
  const [testType, setTestType] = useState('Heavy Metals Toxicity Panel');
  const [laboratoryName, setLaboratoryName] = useState('');
  const [labPriority, setLabPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('Medium');

  // Result Upload State
  const [analysisResult, setAnalysisResult] = useState('');

  // Filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const resetForm = () => {
    setSelectedReqId(null);
    setExamId('');
    setTestType('Heavy Metals Toxicity Panel');
    setLaboratoryName('');
    setLabPriority('Medium');
    setAnalysisResult('');
    setActiveModal(null);
  };

  // Exams eligible for lab requests (Drafts, In Progress, or Pending)
  const availableExams = useMemo(() => {
    return medicalExams.filter(e => e.status !== 'Completed');
  }, [medicalExams]);

  const filteredRequests = useMemo(() => {
    return labRequests.filter(lr => {
      const matchesSearch = lr.patientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            lr.testType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            lr.laboratoryName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = priorityFilter === 'All' || lr.priority === priorityFilter;
      const matchesStatus = statusFilter === 'All' || lr.status === statusFilter;
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [labRequests, searchTerm, priorityFilter, statusFilter]);

  const activeRequestObj = useMemo(() => {
    return labRequests.find(lr => lr.id === selectedReqId) || null;
  }, [labRequests, selectedReqId]);

  const handleCreateLabSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!examId) return;
    createLabRequest(examId, testType, laboratoryName, labPriority);
    
    // Clear & resets
    setExamId('');
    setActiveModal(null);
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedReqId || !analysisResult) return;
    uploadLabResult(selectedReqId, analysisResult);
    
    setAnalysisResult('');
    setSelectedReqId(null);
    setActiveModal(null);
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Neon Backdrops */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-pink-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-pink-500 animate-pulse shadow-[0_0_10px_2px_#EC4899]" />
              <span className="text-[10px] font-mono tracking-widest text-pink-400 font-black uppercase">
                AURA MOLECULAR ASSAY TELEMETRY
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <FlaskConical className="text-pink-500" size={36} /> {t.laboratories}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Track molecular heavy metal panels, audit spirometry waves, and upload certified clinical biometric test files.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal('create')}
            className="px-4 py-2.5 bg-pink-600 hover:bg-pink-500 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-pink-500/20"
          >
            <Plus size={16} /> Request Lab Panel
          </button>
        </div>

        {/* Filter Controls Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-2xl border border-white/5 text-xs">
          
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
            <input 
              type="text" 
              placeholder="Search tests by patient name, lab, or type..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white outline-none focus:border-pink-500 transition"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-2 rounded-xl border border-white/10">
              <span className="text-slate-500 font-mono text-[9px] uppercase font-bold">Priority:</span>
              <select 
                value={priorityFilter} 
                onChange={e => setPriorityFilter(e.target.value)}
                className="bg-transparent text-white font-bold outline-none cursor-pointer"
              >
                <option value="All">ALL PRIORITY</option>
                <option value="Low">LOW</option>
                <option value="Medium">MEDIUM</option>
                <option value="High">HIGH</option>
                <option value="Emergency">EMERGENCY</option>
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-950 px-3 py-2 rounded-xl border border-white/10">
              <span className="text-slate-500 font-mono text-[9px] uppercase font-bold">Status:</span>
              <select 
                value={statusFilter} 
                onChange={e => setStatusFilter(e.target.value)}
                className="bg-transparent text-white font-bold outline-none cursor-pointer"
              >
                <option value="All">ALL STATUS</option>
                <option value="Pending">PENDING</option>
                <option value="In Progress">IN PROGRESS</option>
                <option value="Result Uploaded">UPLOADED</option>
                <option value="Reviewed">REVIEWED</option>
              </select>
            </div>
          </div>

        </div>

        {/* Lab Requests List Container */}
        <div className="bg-slate-900/40 border border-white/5 backdrop-blur-xl rounded-2xl p-6 shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 uppercase tracking-wider text-[9px] font-mono">
                  <th className="pb-4 px-4">Panel Code ID</th>
                  <th className="pb-4 px-4">Patient Target</th>
                  <th className="pb-4 px-4">Molecular Assay Type</th>
                  <th className="pb-4 px-4">Assigned Laboratory Whitelist</th>
                  <th className="pb-4 px-4">Priority Factor</th>
                  <th className="pb-4 px-4">Status Node</th>
                  <th className="pb-4 px-4">Monitored Date</th>
                  <th className="pb-4 px-4 text-right">Biometric Operation</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-16 text-slate-500 italic bg-slate-950/20 border border-dashed border-white/5 rounded-xl">
                      No matching molecular reports indexed in live buffers.
                    </td>
                  </tr>
                ) : filteredRequests.map(lr => {
                  const priorityColors = {
                    Low: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
                    Medium: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
                    High: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
                    Emergency: 'bg-rose-500/10 text-rose-400 border-rose-500/30 text-rose-400'
                  }[lr.priority];

                  return (
                    <tr key={lr.id} className="hover:bg-white/[0.01] transition-colors">
                      <td className="py-4 px-4 font-mono font-bold text-pink-400">{lr.id}</td>
                      <td className="py-4 px-4">
                        <span className="font-extrabold text-white block">{lr.patientName}</span>
                        <span className="text-[10px] text-slate-500 block">ID: {lr.patientId}</span>
                      </td>
                      <td className="py-4 px-4 font-semibold text-slate-200">{lr.testType}</td>
                      <td className="py-4 px-4 text-slate-300">{lr.laboratoryName}</td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] border font-black uppercase tracking-wider ${priorityColors}`}>
                          {lr.priority}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-black border ${
                          lr.status === 'Pending' ? 'bg-slate-500/10 text-slate-400 border-slate-500/20' :
                          lr.status === 'In Progress' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                          lr.status === 'Result Uploaded' ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' :
                          'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        }`}>
                          {lr.status === 'Reviewed' && <Check size={11} />}
                          {lr.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 font-mono text-slate-400">{lr.createdDate}</td>
                      <td className="py-4 px-4 text-right">
                        {lr.status === 'Pending' || lr.status === 'In Progress' ? (
                          <button 
                            onClick={() => { setSelectedReqId(lr.id); setAnalysisResult(''); setActiveModal('upload'); }}
                            className="px-2.5 py-1 bg-pink-500/15 hover:bg-pink-500/25 border border-pink-500/30 text-[10px] text-pink-400 font-extrabold rounded-lg transition-colors flex items-center gap-1 ml-auto"
                          >
                            <Upload size={12} /> Sync Results
                          </button>
                        ) : lr.status === 'Result Uploaded' || lr.status === 'Reviewed' ? (
                          <button 
                            onClick={() => { setSelectedReqId(lr.id); setActiveModal('viewResult'); }}
                            className="p-1 px-2.5 bg-slate-950 hover:bg-slate-900 text-[10px] text-slate-300 rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1.5"
                          >
                            <Eye size={12} /> View Findings
                          </button>
                        ) : null}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* MODAL WORKSTATION BOX */}
        <AnimatePresence>
          {activeModal && (
            <div className="fixed inset-0 bg-[#000000]/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 text-left relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-pink-500" />
                
                <h3 className="text-lg font-bold text-white mb-2">
                  {activeModal === 'create' ? 'Dispatch Molecular Lab Panel' : activeModal === 'upload' ? 'Sync Bio-assay Test Findings' : 'Molecular Assay Findings View'}
                </h3>
                <p className="text-xs text-slate-400 mb-6 font-mono uppercase tracking-[0.05em]">LIMS Laboratory Network Ingestion Gateway</p>

                {activeModal === 'viewResult' && activeRequestObj ? (
                  <div className="space-y-4">
                    <div className="p-3 bg-slate-950 rounded-lg border border-white/5 space-y-2 text-xs">
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">REQUEST ID:</span>
                        <strong className="text-pink-400">{activeRequestObj.id}</strong>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">TEST NAME:</span>
                        <strong className="text-white">{activeRequestObj.testType}</strong>
                      </div>
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">ANALYST:</span>
                        <strong className="text-white">{activeRequestObj.laboratoryName}</strong>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase tracking-wider mb-1.5">Biometric Findings Dossier</span>
                      <p className="p-4 bg-slate-950 text-xs font-mono border border-white/10 rounded-xl text-slate-200 whitespace-pre-wrap leading-relaxed">
                        {activeRequestObj.result || 'No outcomes returned.'}
                      </p>
                    </div>

                    <div className="flex justify-end gap-2 pt-4 border-t border-white/5">
                      <button onClick={resetForm} className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white rounded-lg text-xs font-bold transition">Conclude View</button>
                    </div>
                  </div>
                ) : activeModal === 'upload' && activeRequestObj ? (
                  <form onSubmit={handleUploadSubmit} className="space-y-4">
                    <div className="p-3 bg-slate-950 rounded-lg border border-white/5 text-xs text-slate-300">
                      Uploading biological findings for patient <strong className="text-white">{activeRequestObj.patientName}</strong> inside exam parameters.
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Configure Findings File text</label>
                      <textarea 
                        required
                        rows={4}
                        placeholder="Analytical indices. Write lead levels (e.g., 'Lead level parameter normal at 4 µg/dL. Normal complete blood counts with healthy hematocrit.')"
                        value={analysisResult}
                        onChange={e => setAnalysisResult(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-3 rounded-xl text-xs font-mono text-white outline-none focus:border-pink-500"
                      />
                    </div>

                    <div className="flex justify-between gap-2.5 pt-4">
                      <div className="flex items-center gap-1 text-[10px] font-mono text-slate-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-yellow-400 animate-pulse" /> PREVIEWS READY
                      </div>
                      <div className="flex gap-2">
                        <button type="button" onClick={resetForm} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-lg text-xs transition">Ingest Assay File</button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleCreateLabSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Connect to Active Clinical Assessment</label>
                      <select 
                        required
                        value={examId}
                        onChange={e => setExamId(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-2.5 outline-none font-bold text-xs"
                      >
                        <option value="">-- CHOOSE CLINICAL CASE REFERENCE --</option>
                        {availableExams.map(ex => {
                          const empObj = employees.find(ep => ep.id === ex.employeeId);
                          return (
                            <option key={ex.id} value={ex.id}>
                              Case: {ex.id} - Operative: {empObj?.name || 'unknown'} - Status: {ex.status}
                            </option>
                          );
                        })}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Assay Panel Category</label>
                      <select 
                        value={testType}
                        onChange={e => setTestType(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value="Heavy Metals Toxicity Panel">Heavy Metals Toxicity Panel (Lead/Cadmium/Mercury)</option>
                        <option value="Pulmonary Function Spirometry FEV1">Pulmonary Function Spirometry FEV1</option>
                        <option value="Complete Blood Count & Liver Assays">Complete Blood Count & Liver Assays</option>
                        <option value="Acoustic Noise Degradation Mapping">Acoustic Noise Degradation Mapping</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Whitelisted Laboratory Network Node</label>
                      <input
                        type="text"
                        value={laboratoryName}
                        onChange={e => setLaboratoryName(e.target.value)}
                        placeholder="Enter laboratory name"
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none placeholder:text-slate-600"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Dispatcher Regulatory Priority</label>
                      <select 
                        value={labPriority}
                        onChange={e => setLabPriority(e.target.value as any)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value="Low font-bold">LOW</option>
                        <option value="Medium font-bold">MEDIUM</option>
                        <option value="High font-bold">HIGH (Priority Response)</option>
                        <option value="Emergency font-bold">EMERGENCY (Immediate LOCKOUT Trigger)</option>
                      </select>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-4">
                      <button type="button" onClick={resetForm} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                      <button type="submit" className="px-4 py-2 bg-pink-600 hover:bg-pink-500 text-white font-bold rounded-lg text-xs transition">Dispatch Ingestion Route</button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
