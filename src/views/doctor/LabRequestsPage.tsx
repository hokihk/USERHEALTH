import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, LabRequest, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  FlaskConical, Search, Plus, Filter, Clock, CheckCircle2,
  Send, ShieldAlert, X, Eye, Beaker, AlertTriangle, Play
} from 'lucide-react';

export default function LabRequestsPage() {
  const { labRequests, employees, medicalExams, createLabRequest, uploadLabResult } = useStore();
  const t = useT();
  
  // States
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  const [selectedRequest, setSelectedRequest] = useState<LabRequest | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  
  // New request form inputs
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [testType, setTestType] = useState('Heavy Metals Toxicity Panel (Lead, Mercury, Cadmium)');
  const [laboratoryName, setLaboratoryName] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High' | 'Emergency'>('High');

  // Diagnostic simulator log
  const [mockSimulatorResult, setMockSimulatorResult] = useState('Lead concentration: 15 µg/dL. Normal baseline hemoglobin. Auditory screening recommended.');

  // Filtering requests
  const filteredRequests = labRequests.filter(req => {
    const matchesSearch = req.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          req.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          req.testType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || req.priority === priorityFilter;
    const matchesStatus = statusFilter === 'All' || req.status === statusFilter;
    return matchesSearch && matchesPriority && matchesStatus;
  });

  // Action: Create request
  const handleAddNewRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPatientId) return;

    // Find if patient has an active exam
    let activeExam = medicalExams.find(ex => ex.employeeId === selectedPatientId && ex.status !== 'Completed');
    if (!activeExam) {
      // Auto-initiate dynamic exam
      useStore.getState().requestExam(selectedPatientId);
      const refreshedExams = useStore.getState().medicalExams;
      activeExam = refreshedExams.find(ex => ex.employeeId === selectedPatientId && ex.status !== 'Completed');
    }

    if (activeExam) {
      createLabRequest(activeExam.id, testType, laboratoryName, priority);
    }
    
    // Clear & close
    setIsCreateModalOpen(false);
    setSelectedPatientId('');
  };

  // State trigger to simulate lab finishing the test instantly for demonstrations
  const handleSimulateLabUpload = (requestId: string) => {
    uploadLabResult(requestId, mockSimulatorResult);
    if (selectedRequest && selectedRequest.id === requestId) {
      setSelectedRequest(prev => prev ? { ...prev, status: 'Result Uploaded', result: mockSimulatorResult } : null);
    }
  };

  const getStatusBadge = (status: LabRequest['status']) => {
    switch (status) {
      case 'Pending':
        return 'bg-amber-500/10 border border-amber-500/20 text-amber-400';
      case 'Sent to Laboratory':
        return 'bg-blue-500/10 border border-blue-500/20 text-blue-400';
      case 'In Progress':
        return 'bg-violet-500/10 border border-violet-500/20 text-violet-400';
      case 'Result Uploaded':
        return 'bg-emerald-500/15 border border-emerald-500/30 text-emerald-400';
      case 'Reviewed':
        return 'bg-slate-500/20 border border-white/10 text-slate-300';
      default:
        return 'bg-slate-800 border-white/5 text-slate-400';
    }
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title & Dispatch Trigger */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <FlaskConical className="text-purple-500" size={36}/> {t.labRequests}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Direct pathology panel dispatching, real-time chemical exposure tracking, and clinical feedback diagnostics.
            </p>
          </div>
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="self-start md:self-center bg-purple-600 hover:bg-purple-700 text-white font-extrabold px-5 py-3 rounded-2xl transition shadow-lg shadow-purple-600/25 flex items-center gap-2 text-sm"
          >
            <Plus size={18} /> Create New Lab Request
          </button>
        </div>

        {/* Searching & Filters */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search request ID, patient or assay type..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-purple-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs border border-white/5 w-full md:w-auto">
              <span className="text-slate-500">Filter Priority:</span>
              <select 
                className="bg-transparent text-white font-semibold outline-none cursor-pointer"
                value={priorityFilter}
                onChange={e => setPriorityFilter(e.target.value)}
              >
                <option value="All" className="bg-slate-950">All Priorities</option>
                <option value="Low" className="bg-slate-950 text-slate-400">Low Priority</option>
                <option value="Medium" className="bg-slate-950 text-amber-500">Medium</option>
                <option value="High" className="bg-slate-950 text-rose-500">High</option>
                <option value="Emergency" className="bg-slate-950 text-red-500">Emergency</option>
              </select>
            </div>

            <div className="flex items-center gap-2 bg-slate-950 px-3 py-2 rounded-xl text-xs border border-white/5 w-full md:w-auto">
              <span className="text-slate-500">Filter Status:</span>
              <select 
                className="bg-transparent text-white font-semibold outline-none cursor-pointer"
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
              >
                <option value="All" className="bg-slate-950">All Statuses</option>
                <option value="Pending" className="bg-slate-950 text-amber-400">Pending</option>
                <option value="Sent to Laboratory" className="bg-slate-950 text-blue-400">Sent to Laboratory</option>
                <option value="In Progress" className="bg-slate-950 text-violet-400">In Progress</option>
                <option value="Result Uploaded" className="bg-slate-950 text-emerald-400">Result Uploaded</option>
                <option value="Reviewed" className="bg-slate-950 text-slate-400">Reviewed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Requests Table */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/60 border-b border-white/10 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                  <th className="py-4 px-6">Request ID</th>
                  <th className="py-4 px-6">Patient</th>
                  <th className="py-4 px-6">Assay Test Type</th>
                  <th className="py-4 px-6">Pathology Lab</th>
                  <th className="py-4 px-6 text-center">Priority</th>
                  <th className="py-4 px-6 text-center">Status</th>
                  <th className="py-4 px-6 text-center">Created Date</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-slate-500 italic animate-pulse">
                      No active medical laboratory requests match this query.
                    </td>
                  </tr>
                ) : filteredRequests.map(req => (
                  <tr key={req.id} className="hover:bg-slate-950/35 transition">
                    {/* Request ID */}
                    <td className="py-4 px-6 font-mono font-bold text-sm text-purple-400 select-all">
                      {req.id}
                    </td>

                    {/* Patient */}
                    <td className="py-4 px-6">
                      <p className="font-semibold text-white">{req.patientName}</p>
                      <p className="text-xs text-slate-500 font-mono">ID: {req.patientId}</p>
                    </td>

                    {/* Test Type */}
                    <td className="py-4 px-6 text-sm text-slate-200 font-medium">
                      {req.testType}
                    </td>

                    {/* Laboratory */}
                    <td className="py-4 px-6 text-sm text-slate-400 font-medium">
                      {req.laboratoryName}
                    </td>

                    {/* Priority */}
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase leading-none ${
                        req.priority === 'Emergency' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                        req.priority === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' :
                        req.priority === 'Medium' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                        'bg-slate-500/10 text-slate-400 border border-white/5'
                      }`}>
                        {req.priority}
                      </span>
                    </td>

                    {/* Status badge */}
                    <td className="py-4 px-6 text-center">
                      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(req.status)}`}>
                        {req.status}
                      </span>
                    </td>

                    {/* Created Date */}
                    <td className="py-4 px-6 text-center text-xs font-mono text-slate-500">
                      {req.createdDate}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        <button
                          title="View Request Details"
                          onClick={() => { setSelectedRequest(req); setIsViewModalOpen(true); }}
                          className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition"
                        >
                          <Eye size={16} />
                        </button>

                        {/* Interactive Laboratory Simulation Trigger */}
                        {req.status !== 'Result Uploaded' && req.status !== 'Reviewed' && (
                          <button
                            title="Simulate Laboratory Upload"
                            onClick={() => handleSimulateLabUpload(req.id)}
                            className="p-1.5 bg-purple-600/10 hover:bg-purple-600 text-purple-400 hover:text-white rounded-lg transition border border-purple-500/20 flex items-center gap-1 text-[10px] px-2 font-bold"
                          >
                            <Beaker size={12} /> Simulate Lab
                          </button>
                        )}
                        
                        {req.status === 'Result Uploaded' && (
                          <span className="text-[10px] bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 px-2 py-1 rounded-lg font-bold">
                            Result Ready
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Create Request Modal */}
        <AnimatePresence>
          {isCreateModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <FlaskConical className="text-purple-500" size={24} />
                    <div>
                      <h3 className="font-bold text-lg">Dispatch Pathology Request</h3>
                      <p className="text-xs text-slate-400">Order toxicological and biological diagnostic screens.</p>
                    </div>
                  </div>
                  <button onClick={() => setIsCreateModalOpen(false)} className="text-slate-500 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleAddNewRequest} className="p-6 space-y-4">
                  {/* Select Patient */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Target Patient</label>
                    <select
                      required
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                      value={selectedPatientId}
                      onChange={e => setSelectedPatientId(e.target.value)}
                    >
                      <option value="">-- Choose Patient --</option>
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id} className="bg-slate-950 text-white">
                          {emp.name} ({emp.role}) - sponsor: {emp.company}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Select Test Type */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Analysis Panel</label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                      value={testType}
                      onChange={e => setTestType(e.target.value)}
                    />
                  </div>

                  {/* Laboratory */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Assigned Laboratory Diagnostic Facility</label>
                    <input 
                      type="text"
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-purple-500 text-sm"
                      value={laboratoryName}
                      onChange={e => setLaboratoryName(e.target.value)}
                    />
                  </div>

                  {/* Priority */}
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Clinical Priority</label>
                    <div className="grid grid-cols-4 gap-2">
                      {(['Low', 'Medium', 'High', 'Emergency'] as const).map(p => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setPriority(p)}
                          className={`py-2.5 text-xs font-bold rounded-xl border transition ${
                            priority === p 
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
                    Authorize & Dispatch PDF Request Form
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* View Details Modal */}
        <AnimatePresence>
          {isViewModalOpen && selectedRequest && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2.5">
                    <FlaskConical className="text-purple-400" size={24} />
                    <div>
                      <h3 className="font-bold text-lg">Assay Dispatch Certificate</h3>
                      <p className="text-xs text-slate-500">ID: {selectedRequest.id}</p>
                    </div>
                  </div>
                  <button onClick={() => setIsViewModalOpen(false)} className="text-slate-500 hover:text-white p-1">
                    <X size={20} />
                  </button>
                </div>

                <div className="p-6 space-y-6">
                  {/* Status Progress Step System */}
                  <div>
                    <span className="text-xs uppercase text-slate-500 font-bold block mb-3">Live Pathological Pipeline Status</span>
                    <div className="grid grid-cols-5 gap-1 text-[10px] text-center font-bold">
                      {['Pending', 'Sent to Laboratory', 'In Progress', 'Result Uploaded', 'Reviewed'].map((step, idx, arr) => {
                        const curIdx = arr.indexOf(selectedRequest.status);
                        const isPastOrCurrent = idx <= curIdx;
                        return (
                          <div key={step}>
                            <div className={`h-2.5 rounded-full mb-1 border transition-colors ${
                              isPastOrCurrent 
                                ? 'bg-purple-500 border-purple-400' 
                                : 'bg-slate-950 border-white/5'
                            }`} />
                            <span className={isPastOrCurrent ? 'text-purple-300' : 'text-slate-600'}>{step.split(' ')[0]}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Info list */}
                  <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 space-y-3.5 text-sm">
                    <div className="grid grid-cols-2 gap-y-2.5">
                      <div>
                        <span className="text-slate-500 text-xs block">Patient</span>
                        <span className="font-semibold">{selectedRequest.patientName}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 text-xs block">Assay Profile</span>
                        <span className="font-semibold">{selectedRequest.testType}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 text-xs block">Facility</span>
                        <span className="font-semibold">{selectedRequest.laboratoryName}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-slate-500 text-xs block">Priority</span>
                        <span className="font-extrabold uppercase text-[10px] text-rose-400">{selectedRequest.priority}</span>
                      </div>
                    </div>
                  </div>

                  {/* Lab Result Report if uploaded */}
                  <div>
                    <span className="text-xs uppercase text-slate-500 font-bold block mb-2">Technician Pathology Notes</span>
                    {selectedRequest.result ? (
                      <div className="bg-slate-950 p-4 rounded-2xl border border-emerald-500/20 text-xs text-slate-300 space-y-2 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                        <div className="flex justify-between font-mono text-[10px] text-slate-500 border-b border-white/5 pb-1.5">
                          <span>Verified: {selectedRequest.analyzedDate || '2026-05-25'}</span>
                          <span className="text-emerald-400">STATUS: VERIFIED</span>
                        </div>
                        <p className="font-sans leading-relaxed text-slate-200">
                          {selectedRequest.result}
                        </p>
                        {selectedRequest.referenceRange && (
                          <div className="pt-1.5 border-t border-white/5 text-[10px] text-slate-500 font-mono">
                            Ref Range: {selectedRequest.referenceRange}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="bg-slate-950/50 p-6 rounded-2xl text-center border border-dashed border-white/5 text-slate-500 text-xs">
                        <Clock className="mx-auto text-slate-600 mb-2" size={24} />
                        Diagnostic details are pending. Re-check once lab technicians transition status to "Result Uploaded".
                      </div>
                    )}
                  </div>

                  {/* Simulator action inside viewer */}
                  {!selectedRequest.result && (
                    <div className="flex gap-2 bg-slate-950 p-4 rounded-2xl border border-white/5 text-xs">
                      <input 
                        type="text" 
                        className="flex-1 bg-slate-900 border border-white/10 p-2 rounded-xl focus:outline-none focus:border-purple-500 font-mono"
                        placeholder="Configure simulator outcome notes..."
                        value={mockSimulatorResult}
                        onChange={e => setMockSimulatorResult(e.target.value)}
                      />
                      <button
                        type="button"
                        onClick={() => handleSimulateLabUpload(selectedRequest.id)}
                        className="p-2 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl text-xs transition"
                      >
                        Instantly Complete Test Analysis
                      </button>
                    </div>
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
