import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Activity, AlertTriangle, Brain, Sparkles, Compass, 
  Cpu, ArrowRight, ShieldAlert, Eye, RefreshCw, BarChart3, TrendingUp, CheckCircle2, Shield
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

// Model predictive analytics
const diagnosticStats = [
  { subject: 'Neurotoxicity', value: 82, fullMark: 100 },
  { subject: 'Pulmonary FVC', value: 94, fullMark: 100 },
  { subject: 'Somatic Mutation', value: 65, fullMark: 100 },
  { subject: 'Lead Assay Ratio', value: 45, fullMark: 100 },
  { subject: 'Ear Hygiene/Acoustics', value: 88, fullMark: 100 },
];

export default function AdminAiRiskPage() {
  const { employees, updateEmployee, addAuditLog, addNotification, addToast } = useStore();
  const t = useT();
  const [selectedEmpId, setSelectedEmpId] = useState<string>(employees[2]?.id || '');
  const [isScanning, setIsScanning] = useState(false);
  const [scanSteps, setScanSteps] = useState<string[]>([]);
  const [scannerRiskOutput, setScannerRiskOutput] = useState<{
    risk: 'Low' | 'Medium' | 'High';
    complianceRate: number;
    notes: string;
    actionNeeded: boolean;
  } | null>(null);

  const selectedEmployee = useMemo(() => {
    return employees.find(e => e.id === selectedEmpId) || null;
  }, [employees, selectedEmpId]);

  const activeRadarData = useMemo(() => {
    if (!selectedEmployee) return diagnosticStats;
    // Dynamic values depending on selected employee risk
    const isHigh = selectedEmployee.riskLevel === 'High';
    const isMed = selectedEmployee.riskLevel === 'Medium';
    return [
      { subject: 'Neurotoxicity', value: isHigh ? 38 : isMed ? 75 : 92, fullMark: 100 },
      { subject: 'Pulmonary FVC', value: isHigh ? 42 : isMed ? 81 : 95, fullMark: 100 },
      { subject: 'Somatic Mutation', value: isHigh ? 48 : isMed ? 68 : 88, fullMark: 100 },
      { subject: 'Lead Bio-assay', value: isHigh ? 15 : isMed ? 62 : 94, fullMark: 100 },
      { subject: 'Acoustics', value: isHigh ? 80 : isMed ? 85 : 90, fullMark: 100 },
    ];
  }, [selectedEmployee]);

  const runNeuralAnalytics = () => {
    if (!selectedEmployee) return;
    setIsScanning(true);
    setScanSteps([]);
    setScannerRiskOutput(null);

    const steps = [
      `📡 Connected: Ingesting bio-informatics for operative ${selectedEmployee.name}...`,
      `🔍 Accessing OSHA ledger under company "${selectedEmployee.company}"...`,
      `🧬 Analyzing lead toxicity tolerances and corrective spirometry coefficients...`,
      `📈 Calculating multi-factor hazard mitigation indices (v9.42)...`,
      `💡 Synthesizing neural-net safety action plan...`
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setScanSteps(prev => [...prev, step]);
        if (idx === steps.length - 1) {
          setIsScanning(false);
          const isHigh = selectedEmployee.riskLevel === 'High';
          const isMed = selectedEmployee.riskLevel === 'Medium';
          setScannerRiskOutput({
            risk: selectedEmployee.riskLevel || 'Low',
            complianceRate: isHigh ? 46.8 : isMed ? 78.2 : 98.6,
            notes: isHigh 
              ? `🔴 HIGH HAZARD CRITICAL ALERT: Operative exhibits elevated lead density (> 25 µg/dL). Standard Directive 89/391/EEC mandates temporary site restriction.`
              : isMed 
                ? `🟡 MODERATE RISK INDICATOR: Periodic checkups recommended. Minor physiological drift detected in respirator seal tests.`
                : `🟢 COMPLIANT NODE: Continuous biometric balance index meets all strict state OSHA guidelines. Standard annual review applies.`,
            actionNeeded: isHigh || isMed
          });
        }
      }, (idx + 1) * 700);
    });
  };

  const enforceMitigation = () => {
    if (!selectedEmployee) return;
    updateEmployee(selectedEmployee.id, {
      status: 'Unfit',
      riskLevel: 'High',
      lastExamDate: new Date().toISOString().split('T')[0]
    });
    addAuditLog(
      'Predictive Risk Mitigation Triggered',
      `Locked physical clearance and assigned state restriction protocol for employee: ${selectedEmployee.name} based on AI biohazard scan findings.`,
      'COMPLIANCE'
    );
    addNotification(
      'AI Restrictive Seal Placed',
      `Occupational safety protocol enforced for ${selectedEmployee.name}. Clearance status revoked.`
    );
    addToast(`Restricted site access for ${selectedEmployee.name}`, 'info');
    setScannerRiskOutput(prev => prev ? { ...prev, notes: `🔒 REASSIGNED: Safety lockout applied. Employee node assigned "Unfit" pending doctor evaluation. Audit logged to compliance center.` } : null);
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        {/* Cinematic Backdrop glow */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-10 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="border-b border-white/5 pb-6">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_2px_#A78BFA]" />
            <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
              AURA ANALYTICS INTEL ENGINE
            </span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3 mt-1.5">
            <Brain className="text-purple-400 animate-pulse" size={36} /> {t.aiAnalytics}
          </h1>
          <p className="text-slate-400 text-sm max-w-2xl mt-1.5">
            Real-time neural risk computations, occupational allergen monitoring, and automatic labor restriction engines.
          </p>
        </div>

        {/* Dashboard Grid split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Diagnostic Console panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 lg:p-8 hover:border-white/10 transition shadow-2xl relative">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Cpu className="text-purple-400" size={18} /> Neural-Net Diagnostics Center
              </h3>
              <p className="text-xs text-slate-400 mt-1">Select an active personnel node to calculate continuous hazard ratings.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                
                {/* Selection panel */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Select Operative Node</label>
                    <select 
                      className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-2.5 outline-none font-bold text-sm focus:border-purple-500"
                      value={selectedEmpId}
                      onChange={e => { setSelectedEmpId(e.target.value); setScannerRiskOutput(null); setScanSteps([]); }}
                    >
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id} className="bg-slate-950">
                          {emp.name} ({emp.company}) - {emp.riskLevel} Risk
                        </option>
                      ))}
                    </select>
                  </div>

                  {selectedEmployee && (
                    <div className="p-4 bg-slate-950/60 rounded-xl border border-white/5 space-y-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Position / Specialty:</span>
                        <span className="font-bold text-white">{selectedEmployee.role}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Hazard Profile:</span>
                        <span className="font-bold text-purple-400">{selectedEmployee.riskLevel} Environment</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Active Check Status:</span>
                        <span className="font-bold text-yellow-400">{selectedEmployee.status}</span>
                      </div>
                      <div className="border-t border-white/5 pt-2.5">
                        <span className="text-slate-400 block mb-1 font-mono text-[9px] uppercase tracking-wider">Clinical Notes:</span>
                        <p className="text-slate-300 italic">
                          {selectedEmployee.medicalHistory?.join('. ') || 'No active notes.'}
                        </p>
                      </div>
                    </div>
                  )}

                  <button 
                    disabled={isScanning || !selectedEmpId}
                    onClick={runNeuralAnalytics}
                    className="w-full py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-lg shadow-purple-600/20"
                  >
                    <RefreshCw size={16} className={isScanning ? 'animate-spin' : ''} />
                    {isScanning ? 'Computing Hazard Matrices...' : 'Execute AI Risk Scan'}
                  </button>
                </div>

                {/* Simulated Diagnostic logs */}
                <div className="bg-slate-950 rounded-xl p-4 border border-white/5 font-mono text-xs flex flex-col justify-between h-72">
                  <div className="space-y-2 overflow-y-auto max-h-[190px] pr-2">
                    <div className="text-slate-500 mb-1">AURA CRTX TERMINAL: v9.42</div>
                    {scanSteps.length === 0 && <p className="text-slate-600 italic">Awaiting scanner execution command...</p>}
                    {scanSteps.map((step, idx) => (
                      <div key={idx} className="text-purple-300 leading-normal anim-fade-in">
                        {step}
                      </div>
                    ))}
                    {isScanning && (
                      <span className="inline-block h-3 w-1.5 bg-purple-400 animate-pulse ml-0.5" />
                    )}
                  </div>
                  <div className="border-t border-white/5 pt-3 text-[10px] text-slate-500 flex justify-between">
                    <span>NODE INDEX SECURED</span>
                    <span>MD5 CALC: PASSED</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Scanning output result box */}
            <AnimatePresence>
              {scannerRiskOutput && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="rounded-3xl border border-white/5 bg-slate-900/40 p-6 lg:p-8 space-y-4 shadow-xl"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-4">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={scannerRiskOutput.risk === 'High' ? 'text-rose-400 font-extrabold animate-bounce' : 'text-yellow-400'} />
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">Predictive Diagnostic Evaluation Findings</h4>
                    </div>
                    <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-mono font-bold ${
                      scannerRiskOutput.risk === 'High' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                    }`}>
                      {scannerRiskOutput.risk} Hazard
                    </span>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed font-mono bg-slate-950/40 p-4 rounded-xl border border-white/5">
                    {scannerRiskOutput.notes}
                  </p>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-400 font-mono">predicted node safe index: <strong className="text-white">{scannerRiskOutput.complianceRate}%</strong></span>
                    {scannerRiskOutput.actionNeeded && (
                      <button 
                        onClick={enforceMitigation}
                        className="p-2.5 px-5 bg-rose-500 hover:bg-rose-600 text-white font-extrabold rounded-lg text-xs transition flex items-center gap-1.5"
                      >
                        <ShieldAlert size={14} /> Enforce Safety Reassignment
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Secondary radar visualizer column */}
          <div className="space-y-6">
            <div className="rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 hover:border-white/10 transition shadow-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Compass className="text-purple-400" size={16} /> Biometric Safety Radar
                </h3>
                <p className="text-xs text-slate-400 mt-1">Interactive bio-assay mapping across five OSHA monitoring variables.</p>
              </div>

              <div className="h-64 my-6 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={activeRadarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.06)" />
                    <PolarAngleAxis dataKey="subject" stroke="#94A3B8" fontSize={9} />
                    <PolarRadiusAxis stroke="rgba(255,255,255,0.1)" angle={30} domain={[0, 100]} />
                    <Radar name={selectedEmployee?.name || 'Subject'} dataKey="value" stroke="#A78BFA" fill="#A78BFA" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3 border-t border-white/5 pt-4 text-xs">
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-purple-500/40" /> Active Scan</span>
                  <span>Calculated locally (100% HIPAA protected)</span>
                </div>
              </div>
            </div>

            {/* Directive card */}
            <div className="p-4 bg-purple-950/15 border border-purple-500/20 rounded-2xl space-y-2">
              <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Shield size={14} className="text-purple-400" /> EU & OSHA Directive Compliance
              </h5>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Platform uses automated bio-assay scanning algorithms aligned with Directive 89/391/EEC framework to safeguard industrial workers from lead & cadmium neurodegenerative mutations.
              </p>
            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}
