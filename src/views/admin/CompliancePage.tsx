import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, AlertTriangle, Scale, Clock, MessageSquare, Send, CheckCircle2, 
  HelpCircle, UserCheck, ShieldAlert, Cpu, Layers, Bookmark
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, Employee, LegalCase } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

export default function AdminCompliancePage() {
  const { 
    employees, 
    legalCases, 
    startLegalCase, 
    addLegalMessage, 
    addAuditLog, 
    addToast 
  } = useStore();

  const t = useT();
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [typedMessage, setTypedMessage] = useState('');
  const [selectedEmpId, setSelectedEmpId] = useState('');

  // Local state for Interactive regulatory checklist
  const [checklist, setChecklist] = useState([
    { id: 'chk-1', standard: 'Directive 89/391/EEC framework', desc: 'Verify health parameters for safety and prevention protocols.', verified: true },
    { id: 'chk-2', standard: 'HIPAA cloud shield validation', desc: 'Secure encryption parameters mapped for all clinical databases.', verified: true },
    { id: 'chk-3', standard: 'Biomonitoring threshold constraints', desc: 'Maximum lead standard thresholds set to 10 µg/dL per worker.', verified: false },
    { id: 'chk-4', standard: 'Spirometry equipment calibration audit', desc: 'Verify calibration certs from Apex Health Diagnostics.', verified: true },
  ]);

  const activeCaseObj = useMemo(() => {
    return legalCases.find(lc => lc.id === activeCaseId) || null;
  }, [legalCases, activeCaseId]);

  const activeEmployeeForCase = useMemo(() => {
    if (!activeCaseObj) return null;
    return employees.find(e => e.id === activeCaseObj.employeeId) || null;
  }, [employees, activeCaseObj]);

  const nonCompliantEmployees = useMemo(() => {
    return employees.filter(e => e.status === 'Unfit' || e.riskLevel === 'High');
  }, [employees]);

  const calculatedStats = useMemo(() => {
    const total = employees.length;
    const compliant = employees.filter(e => e.status === 'Fit').length;
    const rate = total > 0 ? ((compliant / total) * 100).toFixed(1) : '98.6';
    return {
      rate,
      activeHolds: legalCases.filter(lc => lc.status === 'Open').length,
      pendingChecks: employees.filter(e => e.status.includes('Pending')).length
    };
  }, [employees, legalCases]);

  const toggleCheck = (id: string) => {
    setChecklist(prev => prev.map(item => {
      if (item.id === id) {
        const nextState = !item.verified;
        addAuditLog(
          'OSHA Checklist Updated',
          `Modified compliance checklist parameter: "${item.standard}". Value marked: ${nextState ? 'VERIFIED' : 'UNVERIFIED'}.`,
          'COMPLIANCE'
        );
        addToast(`Checklist synced: ${item.standard}`, 'success');
        return { ...item, verified: nextState };
      }
      return item;
    }));
  };

  const handleStartReview = () => {
    if (!selectedEmpId) return;
    const emp = employees.find(e => e.id === selectedEmpId);
    if (!emp) return;

    // Is there already an open legal case?
    const exists = legalCases.find(lc => lc.employeeId === selectedEmpId && lc.status === 'Open');
    if (exists) {
      setActiveCaseId(exists.id);
      addToast('Review case already exists.', 'info');
      return;
    }

    startLegalCase(selectedEmpId);
    
    // Auto add default prompt log message
    setTimeout(() => {
      const refreshedCases = useStore.getState().legalCases;
      const newestCase = refreshedCases[0]; 
      if (newestCase) {
        addLegalMessage(newestCase.id, 'OSHA Review Team', `Initialized automatic risk review protocol for ${emp.name}. Patient hazard clearance index restricted. Awaiting clinical safety responses.`);
        setActiveCaseId(newestCase.id);
      }
    }, 100);

    setSelectedEmpId('');
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCaseId || !typedMessage.trim()) return;

    addLegalMessage(activeCaseId, 'Admin Console', typedMessage);
    setTypedMessage('');

    // Simulate Automated legal representative feedback
    setTimeout(() => {
      addLegalMessage(activeCaseId, 'Legal Auditor Bot', 'Directives acknowledged. This case file has been tagged in compliance archives. Ensure matching certified doctor certificates are available before removing restrictions.');
    }, 800);
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Neon Backdrops */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-emerald-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="border-b border-white/5 pb-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_2px_#10B981]" />
            <span className="text-[10px] font-mono tracking-widest text-emerald-400 font-black uppercase">
              AURA STATUTORY CLEARANCE LEDGER
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
            <ShieldCheck className="text-emerald-500" size={36} /> {t.complianceNav}
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl">
            Audit national OSHA safety checklists, log statutory legal disputes, and trigger employee diagnostic overrides.
          </p>
        </div>

        {/* High-level Scorecard Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 relative overflow-hidden">
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">Active OSHA Compliance Ratio</p>
            <h3 className="text-3xl font-black mt-3 text-emerald-400 tracking-tight">{calculatedStats.rate}%</h3>
            <p className="text-[10px] text-slate-400 mt-2">Active compliant physical files vs total headcount.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 relative overflow-hidden">
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">Open Regulatory Disputes / Disputes Hold</p>
            <h3 className="text-3xl font-black mt-3 text-white tracking-tight">{calculatedStats.activeHolds} Cases</h3>
            <p className="text-[10px] text-slate-400 mt-2">Under active arbitration lockouts.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/40 border border-white/5 relative overflow-hidden">
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">Checks Pending Cycle Completion</p>
            <h3 className="text-3xl font-black mt-3 text-yellow-400 tracking-tight">{calculatedStats.pendingChecks} Nodes</h3>
            <p className="text-[10px] text-slate-400 mt-2">Biomarker diagnostics in progress queue.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Interactive Compliance Audit Checklist */}
          <div className="space-y-6">
            <div className="bg-slate-900/40 border border-white/5 backdrop-blur-xl p-6 rounded-2xl">
              <h3 className="font-extrabold text-[#FFFFFF] text-base flex items-center gap-2 mb-2">
                <Cpu size={18} className="text-emerald-400 animate-pulse" /> National OSHA Checklist Audit
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-mono leading-normal">COMPLIANCE CRITERIA CONTROLS</p>

              <div className="space-y-4 text-left">
                {checklist.map(item => (
                  <div 
                    key={item.id} 
                    onClick={() => toggleCheck(item.id)}
                    className="p-3 bg-slate-950/60 rounded-xl border border-white/5 flex gap-3 cursor-pointer hover:border-emerald-400/30 transition-all"
                  >
                    <div className="mt-0.5">
                      {item.verified ? (
                        <div className="w-4.5 h-4.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-[10px]">✓</div>
                      ) : (
                        <div className="w-4.5 h-4.5 rounded-md bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 text-[10px]">✕</div>
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{item.standard}</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Start regulatory dispute */}
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
              <h4 className="font-extrabold text-white text-xs uppercase mb-3 block text-slate-300">File Regulatory Safety Lockout</h4>
              <div className="space-y-3">
                <select 
                  value={selectedEmpId} 
                  onChange={e => setSelectedEmpId(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-2.5 outline-none font-bold text-xs"
                >
                  <option value="">-- CHOOSE UNFIT OPERATIVE --</option>
                  {nonCompliantEmployees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.company}) - Status: {emp.status}
                    </option>
                  ))}
                </select>
                <button 
                  disabled={!selectedEmpId}
                  onClick={handleStartReview}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-black text-xs font-extrabold rounded-xl transition flex items-center justify-center gap-1.5"
                >
                  <Scale size={14} /> Start Arbitration Review
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Dispute Hold - Legal Case chat manager */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/40 border border-white/5 backdrop-blur-xl p-6 rounded-2xl flex flex-col justify-between min-h-[500px]">
              
              <div>
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div>
                    <h3 className="font-extrabold text-base text-white flex items-center gap-2">
                      <Scale className="text-emerald-400" size={18} /> Active Judicial Arbitration Boards
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">Review active legal briefs and HIPAA dispute filings linked to operatives.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  {/* Left Column list of active audits */}
                  <div className="bg-slate-950/80 rounded-xl p-2.5 border border-white/5 space-y-2 h-[340px] overflow-y-auto">
                    <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider block px-1.5 mb-1">Open Dispute Cases</span>
                    {legalCases.length === 0 ? (
                      <p className="text-[10px] text-slate-500 italic p-2 text-center border border-dashed border-white/5 rounded-lg">No active legal cases holds active.</p>
                    ) : legalCases.map(caseNode => {
                      const casePatient = employees.find(e => e.id === caseNode.employeeId);
                      return (
                        <div 
                          key={caseNode.id} 
                          onClick={() => setActiveCaseId(caseNode.id)}
                          className={`p-2.5 rounded-lg border cursor-pointer text-left transition ${
                            activeCaseId === caseNode.id 
                              ? 'bg-emerald-500/10 border-emerald-500/40 text-white' 
                              : 'bg-slate-900 border-transparent text-slate-400 hover:border-white/5'
                          }`}
                        >
                          <span className="font-extrabold text-xs block truncate text-slate-200">{casePatient?.name || 'Unknown Patient'}</span>
                          <span className="text-[9px] font-mono block text-emerald-400 mt-1">{caseNode.id}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Right Column message content */}
                  <div className="md:col-span-2 flex flex-col justify-between bg-slate-950 rounded-xl border border-white/5 p-4 h-[340px] relative">
                    {activeCaseObj ? (
                      <>
                        {/* Messages board */}
                        <div className="space-y-3 overflow-y-auto max-h-[240px] pr-2 text-xs text-left">
                          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-2 border-b border-white/5 pb-1">
                            Disputed Case File: {activeCaseObj.id} ({activeEmployeeForCase?.name || 'Operative'})
                          </span>
                          
                          {activeCaseObj.messages.length === 0 && (
                            <p className="text-slate-500 italic p-4 text-center">Biomarker review session opened. Send initial compliance brief to sync.</p>
                          )}

                          {activeCaseObj.messages.map((m, mIdx) => (
                            <div key={mIdx} className={`p-2 py-1.5 rounded-xl max-w-[85%] leading-normal ${
                              m.sender === 'Admin Console' 
                                ? 'bg-emerald-600 text-black font-extrabold ml-auto rounded-tr-none' 
                                : 'bg-slate-900 text-slate-200 border border-white/5 rounded-tl-none'
                            }`}>
                              <span className="text-[8px] font-mono uppercase block text-slate-500 mb-0.5">{m.sender}</span>
                              <p>{m.text}</p>
                            </div>
                          ))}
                        </div>

                        {/* Text form message input */}
                        <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-white/5 pt-3 mt-3">
                          <input 
                            type="text" 
                            required
                            placeholder="Draft formal compliance command..."
                            value={typedMessage}
                            onChange={e => setTypedMessage(e.target.value)}
                            className="bg-slate-900 text-white p-2 text-xs rounded-lg border border-white/10 outline-none flex-1 focus:border-emerald-500"
                          />
                          <button type="submit" className="p-2 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded-lg transition-colors">
                            <Send size={14} />
                          </button>
                        </form>
                      </>
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-slate-500 italic text-xs">
                        <Scale size={32} className="text-slate-600 mb-3" />
                        <p>No validation hold file currently chosen.</p>
                        <p className="not-italic mt-1 text-[10px] text-slate-600">Choose custom case from arbitration column to coordinate overrides.</p>
                      </div>
                    )}
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}
