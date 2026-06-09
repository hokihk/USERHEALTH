import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, ShieldCheck, Activity, AlertTriangle, FileText, Stethoscope, 
  FlaskConical, Clock, CheckCircle2, Plus, Brain, Sparkles, TrendingUp, 
  ArrowUpRight, Shield, Download, Calendar, ArrowRight, Search, Filter, 
  UserPlus, Compass, Cpu, Check, X, ShieldAlert, CpuIcon, Eye, RefreshCw
} from 'lucide-react';
import { 
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Cell, Legend 
} from 'recharts';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

// Dynamic analytical trend simulation data
const monthlyTrendData = [
  { month: 'Jan', compliance: 91, riskIndex: 12, examsCompleted: 340 },
  { month: 'Feb', compliance: 93, riskIndex: 10, examsCompleted: 420 },
  { month: 'Mar', compliance: 95, riskIndex: 8, examsCompleted: 490 },
  { month: 'Apr', compliance: 94, riskIndex: 9, examsCompleted: 512 },
  { month: 'May', compliance: 98.6, riskIndex: 6, examsCompleted: 610 },
];

export default function AdminDashboard() {
  const { 
    employees, 
    medicalExams, 
    labRequests, 
    appointments, 
    requestExam, 
    addEmployee, 
    bookAppointment
  } = useStore();
  const { doctors } = useStore();

  const t = useT();

  const riskDistributionData = useMemo(() => {
    const companies = [...new Set(employees.map(e => e.company).filter(Boolean))] as string[];
    return companies.map(name => ({
      name,
      lowRisk: employees.filter(e => e.company === name && e.riskLevel === 'Low').length,
      medRisk: employees.filter(e => e.company === name && e.riskLevel === 'Medium').length,
      highRisk: employees.filter(e => e.company === name && e.riskLevel === 'High').length,
    }));
  }, [employees]);

  // Dialog & Modal controls
  const [activeModal, setActiveModal] = useState<'addEmployee' | 'scheduleDoctor' | 'requestExam' | 'aiRisk' | 'generateCert' | null>(null);
  
  // Create state inputs
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpRole, setNewEmpRole] = useState('');
  const [newEmpCompany, setNewEmpCompany] = useState('');
  const [newEmpRisk, setNewEmpRisk] = useState<'Low' | 'Medium' | 'High'>('Low');

  // Appointment scheduling inputs
  const [schedEmpId, setSchedEmpId] = useState('');
  const [schedDoctor, setSchedDoctor] = useState('');
  const [schedDate, setSchedDate] = useState('2026-05-30T10:00');

  // Manual exam request employee selector
  const [examEmpId, setExamEmpId] = useState('');

  // Certificate builder variables
  const [certEmpId, setCertEmpId] = useState('');
  const [tempCertificate, setTempCertificate] = useState<{ id: string; empName: string; code: string; date: string } | null>(null);

  // AI telemetry diagnostics model active runner status
  const [aiTelemetryActive, setAiTelemetryActive] = useState(false);
  const [aiTraceLog, setAiTraceLog] = useState<string[]>([]);
  const [aiCompletionSummary, setAiCompletionSummary] = useState<string | null>(null);

  // Workforce filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Fit' | 'Unfit' | 'Pending'>('All');
  const [riskFilter, setRiskFilter] = useState<'All' | 'Low' | 'Medium' | 'High'>('All');
  const [expandedEmployeeId, setExpandedEmployeeId] = useState<string | null>(null);

  // Calculate advanced stats
  const stats = useMemo(() => {
    const total = employees.length;
    const fitCount = employees.filter(e => e.status === 'Fit').length;
    const unfitCount = employees.filter(e => e.status === 'Unfit').length;
    const pendingCount = employees.filter(e => e.status.includes('Pending') || e.status.includes('Waiting')).length;
    
    // Derived high risk
    const highRiskCount = employees.filter(e => e.riskLevel === 'High').length;
    
    // General compliance rate matching simulated KPIs
    const complianceRate = total > 0 ? parseFloat(((fitCount / total) * 100).toFixed(1)) : 98.6;

    return {
      activeEmployees: total,
      complianceRate: complianceRate,
      highRiskWorkers: highRiskCount,
      pendingExams: pendingCount,
      unfitWorkers: unfitCount,
      alertsCount: labRequests.filter(lr => lr.priority === 'High' || lr.priority === 'Emergency').length || 3
    };
  }, [employees, labRequests]);

  // Process filters
  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            emp.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (emp.company && emp.company.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'All' || 
                            (statusFilter === 'Fit' && emp.status === 'Fit') ||
                            (statusFilter === 'Unfit' && emp.status === 'Unfit') ||
                            (statusFilter === 'Pending' && (emp.status.includes('Pending') || emp.status.includes('Waiting')));
                            
      const matchesRisk = riskFilter === 'All' || emp.riskLevel === riskFilter;

      return matchesSearch && matchesStatus && matchesRisk;
    });
  }, [employees, searchTerm, statusFilter, riskFilter]);

  // Handle personnel addition
  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEmpName && newEmpRole) {
      addEmployee(newEmpName, newEmpRole);
      // Clean states & close
      setNewEmpName('');
      setNewEmpRole('');
      setActiveModal(null);
    }
  };

  // Schedule Dr action
  const handleScheduleDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (schedEmpId && schedDoctor && schedDate) {
      bookAppointment(schedEmpId, schedDoctor, schedDate);
      setSchedEmpId('');
      setActiveModal(null);
    }
  };

  // Run AI risk audit
  const runAiAuditTelemetry = () => {
    setAiTelemetryActive(true);
    setAiTraceLog([]);
    setAiCompletionSummary(null);

    const steps = [
      '📡 Connecting to neural predictive diagnostic nodes...',
      '🔍 Crawling employee blood biosensors and respiratory spirometry bounds...',
      '🧬 Correlating lead (heavy metal) indices against Directive 89/391/EEC formulas...',
      '📊 Computing predictive multi-factor occupational risk levels across all registered companies...',
      '🧠 Processing diagnostic reports using Aura Medical ML model (v9.42)...',
      '✅ Audit finished: Diagnostic Risk Assessment updated with optimal compliance recommendations.'
    ];

    steps.forEach((stepText, index) => {
      setTimeout(() => {
        setAiTraceLog(prev => [...prev, stepText]);
        if (index === steps.length - 1) {
          setAiTelemetryActive(false);
          setAiCompletionSummary(
            '🌟 Predictive Model analysis complete. Total enterprise safe-index is calculated at 99.1%. Recommend prioritizing temporary administrative reassignments for 2 employees inside chemical hazard environments.'
          );
        }
      }, (index + 1) * 600);
    });
  };

  // Generate compliance certificate
  const handleGenerateCertificate = () => {
    if (!certEmpId) return;
    const emp = employees.find(e => e.id === certEmpId);
    if (emp) {
      setTempCertificate({
        id: `CRT-${Math.floor(Math.random() * 900000) + 100000}`,
        empName: emp.name,
        code: `SHA256://8c93a0df472${Math.floor(Math.random()*90000)}B98DCA`,
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <DashboardLayout role="admin">
      {/* High-fidelity outer wrap containing cyber backgrounds */}
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Cinematic Neon Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#2563FF]/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none" />

        {/* Dashboard Title & Intelligent Sparkles */}
        <div id="dashboard-header" className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_2px_#10B981]" />
              <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
                AURA ENTERPRISE HEALTH OVERLORD SYSTEM
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Cpu className="text-[#2563FF]" size={36} /> Analytics Command Hub
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Real-time OSHA occupational compliance oversight, AI-powered predictive risk tracking, and laboratory clinical data telemetry.
            </p>
          </div>

          {/* Quick Stats Actions Row */}
          <div className="flex items-center gap-2 font-mono">
            <span className="text-[10px] bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl text-slate-400 flex items-center gap-1.5">
              <Compass size={12} className="text-[#2563FF]" /> SECURE NODES: ACTIVE
            </span>
          </div>
        </div>

        {/* ==================== 1. TOP STATS KPI CARD SECTION ==================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          
          {/* Active Employees */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-[#2563FF]/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563FF]/5 blur-2xl group-hover:bg-[#2563FF]/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">{t.totalEmployees}</p>
              <div className="p-1 px-1.5 bg-[#2563FF]/10 text-[#00D4FF] border border-[#2563FF]/20 rounded-lg text-[9px] font-bold">
                TOTAL
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-white tracking-tight">{stats.activeEmployees}</h3>
            <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1 font-semibold leading-none">
              <TrendingUp size={11} /> +12.4% vs prev. Q
            </p>
          </motion.div>

          {/* Compliance Rate */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-[#00D4FF]/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00D4FF]/5 blur-2xl group-hover:bg-[#00D4FF]/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">{t.complianceRate}</p>
              <div className="p-1 px-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-[9px] font-bold">
                OSHA
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-[#00D4FF] tracking-tight">{stats.complianceRate}%</h3>
            <p className="text-[10px] text-emerald-400 mt-2 flex items-center gap-1 font-semibold leading-none">
              <ShieldCheck size={11} /> Satisfies National Caps
            </p>
          </motion.div>

          {/* High Risk Workers */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-red-500/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-2xl group-hover:bg-red-500/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">High Risk Workers</p>
              <div className="p-1 px-1.5 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg text-[9px] font-bold uppercase">
                Critical
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-red-400 tracking-tight">{stats.highRiskWorkers}</h3>
            <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 leading-none font-semibold">
              <AlertTriangle size={11} className="text-yellow-500" /> Heavy Metal Hazards
            </p>
          </motion.div>

          {/* Pending Examinations */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-yellow-500/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-500/5 blur-2xl group-hover:bg-yellow-500/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">{t.pendingExams}</p>
              <div className="p-1 px-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-lg text-[9px] font-bold">
                QUEUE
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-yellow-400 tracking-tight">{stats.pendingExams}</h3>
            <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1 leading-none">
              <Clock size={11} className="text-[#00D4FF]" /> Requires Physician Review
            </p>
          </motion.div>

          {/* Unfit Workers */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-purple-500/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 blur-2xl group-hover:bg-purple-500/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">Unfit Status</p>
              <div className="p-1 px-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg text-[9px] font-bold">
                REASSIGN
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-purple-400 tracking-tight">{stats.unfitWorkers}</h3>
            <p className="text-[10px] text-red-400 mt-2 flex items-center gap-1 font-semibold leading-none">
              <ShieldAlert size={11} /> Restricting Site Access
            </p>
          </motion.div>

          {/* Active Medical Alerts */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-3xl p-5 relative overflow-hidden hover:border-cyan-500/30 transition group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-2xl group-hover:bg-cyan-500/15 transition duration-300" />
            <div className="flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase font-semibold">Active Alerts</p>
              <div className="p-1 px-1.5 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-lg text-[9px] font-bold">
                CRITICAL
              </div>
            </div>
            <h3 className="text-3xl font-black mt-3 text-cyan-400 tracking-tight">{stats.alertsCount}</h3>
            <p className="text-[10px] text-cyan-400 mt-2 flex items-center gap-1 font-semibold leading-none animate-pulse">
              <Activity size={11} /> Bio-assay Alarms Live
            </p>
          </motion.div>

        </div>

        {/* ==================== 2. ADVANCED ENTERPRISE ANALYTICS CHARTS SECTION ==================== */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Chart: Compliance & Diagnostic Flow */}
          <div className="lg:col-span-2 rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 lg:p-8 hover:border-white/10 transition shadow-2xl relative">
            <div className="absolute -left-12 -top-12 w-36 h-36 bg-[#2563FF]/5 blur-3xl rounded-full" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="text-[#00D4FF]" size={18} /> Enterprise Labor Compliance Trajectory
                </h3>
                <p className="text-xs text-slate-400">Continuous HIPAA & OSHA metric validation performance across 5 calendar months.</p>
              </div>
              <div className="flex items-center gap-2.5 text-[10px] font-mono">
                <span className="flex items-center gap-1 text-[#00D4FF]"><span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" /> Compliance %</span>
                <span className="flex items-center gap-1 text-[#2563FF]"><span className="w-1.5 h-1.5 rounded-full bg-[#2563FF]" /> Completed Exams</span>
              </div>
            </div>

            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="glowCompliance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00D4FF" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#00D4FF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="glowExams" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563FF" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#2563FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="month" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis yAxisId="left" stroke="rgba(255,255,255,0.3)" fontSize={11} tickLine={false} axisLine={false} domain={[80, 100]} />
                  <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.15)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(5, 8, 22, 0.9)', 
                      borderRadius: '12px', 
                      border: '1px solid rgba(255, 255, 255, 0.1)', 
                      backdropFilter: 'blur(10px)' 
                    }} 
                  />
                  <Area yAxisId="left" type="monotone" dataKey="compliance" stroke="#00D4FF" fillOpacity={1} fill="url(#glowCompliance)" strokeWidth={3.5} />
                  <Area yAxisId="right" type="monotone" dataKey="examsCompleted" stroke="#2563FF" fillOpacity={1} fill="url(#glowExams)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Visual 2: Secondary Risk Distribution Chart */}
          <div className="rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 lg:p-8 hover:border-white/10 transition shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-1.5">
                <Brain className="text-purple-400" size={16} /> Risk Distribution Breakdown
              </h3>
              <p className="text-xs text-slate-400 mt-1">Personnel hazard level profiling recorded inside our 5 partnering corporate zones.</p>
            </div>

            <div className="h-52 my-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={riskDistributionData} stackOffset="expand" margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.3)" fontSize={9} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(255,255,255,0.15)" fontSize={9} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(5, 8, 22, 0.9)', 
                      borderRadius: '12px', 
                      border: '1px solid rgba(255, 255, 255, 0.1)' 
                    }} 
                  />
                  <Bar dataKey="lowRisk" stackId="a" fill="rgba(16, 185, 129, 0.65)" />
                  <Bar dataKey="medRisk" stackId="a" fill="rgba(245, 158, 11, 0.65)" />
                  <Bar dataKey="highRisk" stackId="a" fill="rgba(239, 68, 68, 0.65)" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="flex justify-between text-[10px] font-mono text-slate-400 border-t border-white/5 pt-3">
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-emerald-500/60" /> Low</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-amber-500/60" /> Medium</span>
              <span className="flex items-center gap-1"><span className="w-2 h-2 rounded bg-rose-500/60" /> High</span>
            </div>
          </div>

        </div>

        {/* ==================== 3. SAAS WORKFLOW WORKSTAGE LIFECYCLE VIZ ==================== */}
        <div className="rounded-2xl border border-white/5 bg-slate-900/40 p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
            <h4 className="text-xs font-bold text-white flex items-center gap-2">
              <Cpu className="text-[#00D4FF] animate-spin" size={14} style={{ animationDuration: '6s' }} /> Real-Time Regulatory Workflow Matrix
            </h4>
            <span className="text-[10px] text-[#00D4FF] font-mono uppercase tracking-widest font-black">Live Orchestration</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            
            <div className="p-3 bg-slate-950/60 rounded-xl border border-[#2563FF]/20 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
              <div className="text-[9px] text-[#00D4FF] font-mono uppercase">Stage 01</div>
              <p className="text-xs font-extrabold text-white mt-1">Initiate Screening</p>
              <span className="text-[10px] text-slate-400 block mt-1.5 leading-snug">Admin dispatches mandatory patient checkup nodes.</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="text-[9px] text-slate-500 font-mono uppercase">Stage 02</div>
              <p className="text-xs font-extrabold text-white mt-1">Doctor Evaluation</p>
              <span className="text-[10px] text-slate-400 block mt-1.5 leading-snug">Affiliated physician executes FVC spirometry & checkups.</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="text-[9px] text-slate-500 font-mono uppercase">Stage 03</div>
              <p className="text-xs font-extrabold text-white mt-1">Lab Metal Assay</p>
              <span className="text-[10px] text-slate-400 block mt-1.5 leading-snug">Heavy metal toxicity assays processed via network labs.</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="text-[9px] text-slate-500 font-mono uppercase">Stage 04</div>
              <p className="text-xs font-extrabold text-white mt-1">Certificate Sign-off</p>
              <span className="text-[10px] text-slate-400 block mt-1.5 leading-snug">Doctor signs fit clearance using state-certified SHA stamp.</span>
            </div>

            <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 relative overflow-hidden group">
              <div className="text-[9px] text-slate-500 font-mono uppercase">Stage 05</div>
              <p className="text-xs font-extrabold text-white mt-1">Ledger Sync</p>
              <span className="text-[10px] text-slate-400 block mt-1.5 leading-snug">Compliance syncs automatically with personnel HR records.</span>
            </div>

          </div>
        </div>

        {/* ==================== 4. HUD QUICK CLINICAL ACTION WIDGETS ==================== */}
        <div>
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-[#00D4FF]" /> Corporate Clinical Actions Board
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            
            {/* Action 1: Request Medical Exam */}
            <motion.button
              whileHover={{ scale: 1.02, borderColor: '#2563FF/30' }}
              onClick={() => setActiveModal('requestExam')}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-[#2563FF]/5 transition duration-200 group relative overflow-hidden"
            >
              <div className="p-2 bg-[#2563FF]/10 text-[#00D4FF] rounded-xl border border-[#2563FF]/20 inline-block">
                <Stethoscope size={18} />
              </div>
              <h4 className="font-extrabold text-xs text-white mt-3 uppercase tracking-wider">{t.requestExam}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Queue mandatory physio checks for operatives.</p>
            </motion.button>

            {/* Action 2: Schedule Doctor */}
            <motion.button
              whileHover={{ scale: 1.02, borderColor: '#00D4FF/30' }}
              onClick={() => setActiveModal('scheduleDoctor')}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-[#00D4FF]/5 transition duration-200 group"
            >
              <div className="p-2 bg-[#00D4FF]/10 text-[#00D4FF] rounded-xl border border-[#00D4FF]/20 inline-block">
                <Calendar size={18} />
              </div>
              <h4 className="font-extrabold text-xs text-white mt-3 uppercase tracking-wider">{t.scheduleDoctor}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Schedule employee consultations with registered physicians.</p>
            </motion.button>

            {/* Action 3: Generate Certificate */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveModal('generateCert')}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-slate-800 transition duration-200 group"
            >
              <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/20 inline-block">
                <FileText size={18} />
              </div>
              <h4 className="font-extrabold text-xs text-white mt-3 uppercase tracking-wider">{t.generateCert}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Establish state signed-off fit physical logs.</p>
            </motion.button>

            {/* Action 4: Export Reports */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(employees, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href",     dataStr);
                downloadAnchor.setAttribute("download", `aura_compliance_report_${new Date().toISOString().split('T')[0]}.json`);
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
              }}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-slate-800 transition duration-200 group"
            >
              <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl border border-purple-500/20 inline-block">
                <Download size={18} />
              </div>
              <h4 className="font-extrabold text-xs text-white mt-3 uppercase tracking-wider">{t.exportJson}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Fetch certified employee audits instantly.</p>
            </motion.button>

            {/* Action 5: Create Workforce Screening */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveModal('addEmployee')}
              className="bg-slate-900/40 backdrop-blur-xl border border-white/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-slate-800 transition duration-200 group"
            >
              <div className="p-2 bg-pink-500/10 text-pink-400 rounded-xl border border-pink-500/20 inline-block">
                <UserPlus size={18} />
              </div>
              <h4 className="font-extrabold text-xs text-white mt-3 uppercase tracking-wider">{t.addEmployee}</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Input physical data nodes for new hires.</p>
            </motion.button>

            {/* Action 6: AI Predictive Risk Analysis */}
            <motion.button
              whileHover={{ scale: 1.02, borderColor: '#A78BFA/30' }}
              onClick={() => { setActiveModal('aiRisk'); runAiAuditTelemetry(); }}
              className="bg-slate-900/40 backdrop-blur-xl border border-pink-500/5 p-4 rounded-2xl text-left cursor-pointer hover:bg-purple-900/10 transition duration-200 group relative"
            >
              <div className="absolute top-1.5 right-1.5 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </div>
              <div className="p-2 bg-purple-500/15 text-purple-400 rounded-xl border border-purple-500/30 inline-block">
                <Brain size={18} className="animate-pulse" />
              </div>
              <h4 className="font-extrabold text-xs text-purple-300 mt-3 uppercase tracking-wider">AI Predictive Risk</h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-normal">Execute telemetry scan on worker hazard files.</p>
            </motion.button>

          </div>
        </div>

        {/* ==================== 5. ENTERPRISE MEDICAL WORKFORCE MANAGEMENT TABLE ==================== */}
        <div className="rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl p-6 lg:p-8 hover:border-white/10 transition shadow-2xl space-y-6">
          
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-white/5 pb-4">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Users size={22} className="text-[#2563FF]" /> Enterprise Medical Workforce Registry
              </h2>
              <p className="text-xs text-slate-400 mt-1">Audit status limits, custom lead biomarker levels, and physical certifications.</p>
            </div>

            {/* Advanced Multi-option Filters Row */}
            <div className="flex flex-wrap items-center gap-3">
              
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                <input 
                  type="text" 
                  placeholder="Filter by name or company..." 
                  className="pl-9 pr-4 py-2 bg-slate-950/80 border border-white/10 focus:border-[#2563FF] focus:outline-none rounded-xl text-xs text-white w-48 transition"
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Status Selector */}
              <div className="flex items-center gap-1.5 bg-slate-950/80 border border-white/10 px-2.5 py-1.5 rounded-xl text-[10px]">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Status:</span>
                <select 
                  className="bg-transparent text-white font-extrabold outline-none cursor-pointer"
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value as any)}
                >
                  <option value="All" className="bg-slate-950">ALL</option>
                  <option value="Fit" className="bg-slate-950 text-emerald-400">FIT</option>
                  <option value="Unfit" className="bg-slate-950 text-rose-400">UNFIT</option>
                  <option value="Pending" className="bg-slate-950 text-yellow-400">PENDING</option>
                </select>
              </div>

              {/* Hazard Risk level */}
              <div className="flex items-center gap-1.5 bg-slate-950/80 border border-white/10 px-2.5 py-1.5 rounded-xl text-[10px]">
                <span className="text-slate-500 font-bold uppercase tracking-wider">Risk Level:</span>
                <select 
                  className="bg-transparent text-white font-extrabold outline-none cursor-pointer"
                  value={riskFilter}
                  onChange={e => setRiskFilter(e.target.value as any)}
                >
                  <option value="All" className="bg-slate-950">ALL</option>
                  <option value="Low" className="bg-slate-950 text-emerald-400">LOW</option>
                  <option value="Medium" className="bg-slate-950 text-yellow-400">MED</option>
                  <option value="High" className="bg-slate-950 text-rose-400">HIGH</option>
                </select>
              </div>

            </div>
          </div>

          {/* Interactive Responsive Table Workspace */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/5 text-slate-500 uppercase tracking-widest text-[9px] font-mono">
                  <th className="px-5 pb-4">{t.name}</th>
                  <th className="px-5 pb-4">{t.company}</th>
                  <th className="px-5 pb-4">{t.doctor}</th>
                  <th className="px-5 pb-4">{t.riskLevel}</th>
                  <th className="px-5 pb-4">{t.complianceRate}</th>
                  <th className="px-5 pb-4">{t.status}</th>
                  <th className="px-5 pb-4">{t.lastExam}</th>
                  <th className="px-5 pb-4 text-right">{t.edit}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredEmployees.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center py-12 text-slate-500 italic bg-slate-950/40 rounded-2xl border border-dashed border-white/5">
                      No active employee nodes matching selected search conditions.
                    </td>
                  </tr>
                ) : filteredEmployees.map(emp => {
                  const isExpanded = expandedEmployeeId === emp.id;
                  
                  // Map specific mock colors based on risk
                  const riskColors = {
                    Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
                    Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
                    High: 'bg-rose-500/10 text-rose-400 border-rose-500/25'
                  }[emp.riskLevel || 'Low'];

                  return (
                    <React.Fragment key={emp.id}>
                      <tr 
                        className={`hover:bg-white/[0.02] last:border-none transition duration-150 cursor-pointer ${isExpanded ? 'bg-white/[0.01]' : ''}`}
                        onClick={() => setExpandedEmployeeId(isExpanded ? null : emp.id)}
                      >
                        {/* Name Info block */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center font-bold text-xs uppercase text-slate-400 group-hover:bg-slate-900 transition shrink-0">
                              {emp.name.split(' ').map(n=>n[0]).join('')}
                            </div>
                            <div>
                              <span className="font-extrabold text-white text-xs block leading-tight">{emp.name}</span>
                              <span className="text-[10px] text-slate-400 block mt-0.5">{emp.role}</span>
                            </div>
                          </div>
                        </td>

                        {/* Sponsor block */}
                        <td className="px-5 py-4">
                          <span className="text-slate-300 text-xs font-semibold block">{emp.company || 'Aura Affiliate'}</span>
                          <span className="text-[9px] text-slate-500 font-mono">Reg. No: AP-94</span>
                        </td>

                        {/* Appointed Physician */}
                        <td className="px-5 py-4 text-xs font-medium text-slate-400">
                          <div className="flex items-center gap-1.5">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00D4FF]" />
                            <span>{appointments.find(a => a.employeeId === emp.id)?.doctor || '—'}</span>
                          </div>
                        </td>

                        {/* Risk Metric */}
                        <td className="px-5 py-4">
                          <span className={`px-2 py-0.5 rounded text-[9px] border font-black uppercase tracking-wider ${riskColors}`}>
                            {emp.riskLevel || 'Low'} Hazard
                          </span>
                        </td>

                        {/* Compliance Rate per employee */}
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 min-w-[50px] h-1 bg-slate-950 rounded-full overflow-hidden">
                              <div 
                                className={`h-full rounded-full ${emp.status === 'Fit' ? 'bg-[#00D4FF]' : 'bg-amber-400'}`}
                                style={{ width: emp.status === 'Fit' ? '98%' : '60%' }}
                              />
                            </div>
                            <span className="text-[10px] font-mono font-bold text-[#00D4FF]">
                              {emp.status === 'Fit' ? '98.6%' : '61.4%'}
                            </span>
                          </div>
                        </td>

                        {/* Health Status badge */}
                        <td className="px-5 py-4">
                          <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold border ${
                            emp.status === 'Fit' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                            emp.status === 'Unfit' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                            'bg-amber-500/10 text-amber-400 border-amber-500/20'
                          }`}>
                            {emp.status}
                          </span>
                        </td>

                        {/* Last check stamp */}
                        <td className="px-5 py-4 text-xs font-mono text-slate-400 font-medium">
                          {emp.lastExamDate || 'Never'}
                        </td>

                        {/* Action column */}
                        <td className="px-5 py-4 text-right">
                          <div className="flex items-center justify-end gap-1" onClick={e => e.stopPropagation()}>
                            
                            {emp.status === 'Pending Medical Check' ? (
                              <button 
                                onClick={() => { requestExam(emp.id); }}
                                className="px-2.5 py-1 bg-[#2563FF]/15 hover:bg-[#2563FF]/30 border border-[#2563FF]/20 hover:border-[#2563FF]/40 text-xs text-[#00D4FF] font-bold rounded-lg transition-colors flex items-center gap-1"
                              >
                                <Plus size={12} /> Dispatch Exam
                              </button>
                            ) : emp.status === 'Fit' ? (
                              <button 
                                onClick={() => { setCertEmpId(emp.id); setActiveModal('generateCert'); handleGenerateCertificate(); }}
                                className="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-lg text-xs hover:bg-emerald-500/20 transition"
                              >
                                Check Cert
                              </button>
                            ) : (
                              <button 
                                onClick={() => { setSchedEmpId(emp.id); setActiveModal('scheduleDoctor'); }}
                                className="px-2 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 rounded-lg text-xs hover:bg-purple-500/20 transition"
                              >
                                Appoint Dr
                              </button>
                            )}

                          </div>
                        </td>
                      </tr>

                      {/* Expanded telemetry info details drawer */}
                      {isExpanded && (
                        <tr className="bg-white/[0.015]">
                          <td colSpan={8} className="px-5 py-5 border-b border-white/5">
                            <motion.div 
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
                            >
                              <div className="space-y-2 border-r border-white/5 pr-4">
                                <span className="text-[10px] text-[#00D4FF] font-mono tracking-widest font-bold uppercase block">
                                  REGULATORY BIOMARKERS STATUS
                                </span>
                                <div className="p-4 bg-slate-950/80 rounded-xl border border-white/5 space-y-2.5">
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400">Lead Toxicity Limit (Blood Assay):</span>
                                    <span className="font-mono text-white font-bold">
                                      {emp.status === 'Fit' ? '< 10 µg/dL' : emp.riskLevel === 'High' ? '> 25 µg/dL' : '10–25 µg/dL'}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400">FEV1/FVC Pulmonary Spirometry:</span>
                                    <span className="font-mono text-white font-bold">
                                      {emp.status === 'Fit' ? '92 % (Optimal)' : '74 % (Mild Obstructive)'}
                                    </span>
                                  </div>
                                  <div className="flex justify-between items-center text-xs">
                                    <span className="text-slate-400">OSHA Safety Index score:</span>
                                    <span className="font-mono text-emerald-400 font-bold">99.1% SAFE</span>
                                  </div>
                                </div>
                              </div>

                              <div className="space-y-2 border-r border-white/5 pr-4">
                                <span className="text-[10px] text-slate-400 font-mono tracking-widest font-bold uppercase block">
                                  MONITORED SCHEDULING STATUS
                                </span>
                                <div className="p-4 bg-slate-950/80 rounded-xl border border-white/5 space-y-2 text-xs">
                                  <p className="flex justify-between">
                                    <span className="text-slate-500">Scheduled Re-examination:</span> 
                                    <span className="text-slate-300 font-mono font-bold">{emp.nextCheck}</span>
                                  </p>
                                  <p className="flex justify-between">
                                    <span className="text-slate-500">Active Appointment:</span> 
                                    <span className="text-[#00D4FF] font-semibold">{emp.nextAppointment || 'None Monitored'}</span>
                                  </p>
                                  <p className="flex justify-between">
                                    <span className="text-slate-500">Legal Shield Active:</span> 
                                    <span className="text-emerald-400 font-bold uppercase">YES (HIPAA PROTECTED)</span>
                                  </p>
                                </div>
                              </div>

                              <div className="space-y-2 flex flex-col justify-between">
                                <div>
                                  <span className="text-[10px] text-slate-400 font-mono tracking-widest font-bold uppercase block mb-1">
                                    CLINICAL CLINIC ACTION BOARD
                                  </span>
                                  <p className="text-xs text-slate-500 leading-normal">
                                    Signing medical decisions establishes federal compliance records. This employee possesses absolute security shield protocols protecting active diagnostic files.
                                  </p>
                                </div>
                                
                                <button 
                                  onClick={() => { requestExam(emp.id); }}
                                  className="w-full py-2 bg-slate-950 hover:bg-[#2563FF]/10 text-[#00D4FF] font-bold text-xs rounded-xl border border-white/10 hover:border-[#2563FF]/30 transition"
                                >
                                  Discharge Immediate Re-examination Request
                                </button>
                              </div>
                            </motion.div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>

        {/* ========================================================================================= */}
        {/* =========================================== MODALS ======================================= */}
        {/* ========================================================================================= */}
        <AnimatePresence>
          
          {/* Active Modal 1: Add New Personnel Node */}
          {activeModal === 'addEmployee' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    <UserPlus className="text-blue-500" size={20} /> Deploy Workforce Personnel Node
                  </h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleAddEmployee} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Personnel Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Johnathan Doe" 
                      required
                      value={newEmpName}
                      onChange={e => setNewEmpName(e.target.value)}
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none focus:border-[#2563FF] transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Occupational Role</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Chemical Refiner Lead" 
                      required
                      value={newEmpRole}
                      onChange={e => setNewEmpRole(e.target.value)}
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none focus:border-[#2563FF] transition"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Assigned Corporate Facility</label>
                    <input
                      list="company-list"
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none focus:border-[#2563FF] transition"
                      placeholder="e.g. Acme Corp"
                      value={newEmpCompany}
                      onChange={e => setNewEmpCompany(e.target.value)}
                    />
                    <datalist id="company-list">
                      {[...new Set(employees.map(e => e.company).filter(Boolean))].map(c => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Calculated Occupational Hazard Level</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Low', 'Medium', 'High'].map(l => (
                        <button 
                          key={l}
                          type="button"
                          onClick={() => setNewEmpRisk(l as any)}
                          className={`py-2 text-xs font-bold uppercase rounded-lg border transition ${
                            newEmpRisk === l 
                              ? 'bg-[#2563FF] font-black text-white border-transparent' 
                              : 'bg-slate-950 text-slate-400 border-white/5 hover:bg-slate-900'
                          }`}
                        >
                          {l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full mt-2 py-3 bg-[#2563FF] hover:bg-[#2563FF]/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                  >
                    Synch Node to Active Registry
                  </button>
                </form>
              </motion.div>
            </div>
          )}

          {/* Active Modal 2: Schedule Doctor Consultation */}
          {activeModal === 'scheduleDoctor' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    <Calendar className="text-blue-500" size={20} /> Schedule Consultation Session
                  </h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <form onSubmit={handleScheduleDoctor} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Select Candidate Worker</label>
                    <select 
                      required
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none"
                      value={schedEmpId}
                      onChange={e => setSchedEmpId(e.target.value)}
                    >
                      <option value="">-- Choose Operative --</option>
                      {employees.map(e => (
                        <option key={e.id} value={e.id} className="text-white">{e.name} ({e.company})</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Assigned Certified Physician</label>
                    <select 
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none"
                      value={schedDoctor}
                      onChange={e => setSchedDoctor(e.target.value)}
                    >
                      <option value="">-- Select Physician --</option>
                      {doctors.map(d => (
                        <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Date & Target Timestamp</label>
                    <input 
                      type="datetime-local" 
                      required
                      value={schedDate}
                      onChange={e => setSchedDate(e.target.value)}
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none focus:border-[#2563FF] transition"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full mt-2 py-3 bg-[#2563FF] hover:bg-[#2563FF]/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                  >
                    Synch Consultation Slot
                  </button>
                </form>
              </motion.div>
            </div>
          )}

          {/* Active Modal 3: Request Medical Exam */}
          {activeModal === 'requestExam' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    <Stethoscope className="text-[#00D4FF]" size={20} /> Dispatch Examination Directive
                  </h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Instantly issue manual directives commanding affiliated worker units to present for clinical occupational evaluations on FVC, SpO2, and heavy metals toxicity screen tests.
                  </p>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Select Active Worker Node</label>
                    <select 
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none"
                      value={examEmpId}
                      onChange={e => setExamEmpId(e.target.value)}
                    >
                      <option value="">-- Choose Candidate --</option>
                      {employees.map(e => (
                        <option key={e.id} value={e.id}>{e.name} - Status: {e.status}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={() => {
                      if (examEmpId) {
                        requestExam(examEmpId);
                        setActiveModal(null);
                        setExamEmpId('');
                      }
                    }}
                    disabled={!examEmpId}
                    className="w-full py-3 bg-[#2563FF] disabled:bg-slate-800 disabled:text-slate-500 hover:bg-[#2563FF]/90 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition"
                  >
                    Synch & Dispatch Evaluation Directive
                  </button>
                </div>
              </motion.div>
            </div>
          )}

          {/* Active Modal 4: AI Risk Predictive Telemetry Screen */}
          {activeModal === 'aiRisk' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-lg rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-base text-white flex items-center gap-2">
                    <Brain className="text-purple-400" size={20} /> Aura AI Telemetry Diagnostics (v9.42)
                  </h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-[10px] text-purple-300 space-y-1.5 h-44 overflow-y-auto">
                    {aiTraceLog.length === 0 ? (
                      <p className="text-slate-500 italic">Initializing risk predictive nodes...</p>
                    ) : aiTraceLog.map((log, index) => (
                      <p key={index}>{log}</p>
                    ))}
                    {aiTelemetryActive && (
                      <div className="flex items-center gap-1.5 pt-2 text-[#00D4FF]">
                        <RefreshCw size={10} className="animate-spin" />
                        <span>Predictive ML matrices crawling diagnostic systems...</span>
                      </div>
                    )}
                  </div>

                  {aiCompletionSummary && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-4 bg-purple-500/10 border border-purple-500/20 text-xs text-white rounded-xl space-y-2"
                    >
                      <p className="font-extrabold flex items-center gap-1.5 text-purple-300">
                        <Sparkles size={13} /> NEURAL RE-ASSIGNMENT RECOMMENDATIONS:
                      </p>
                      <p className="leading-relaxed font-mono text-[11px] text-slate-300">{aiCompletionSummary}</p>
                    </motion.div>
                  )}

                  <div className="flex gap-2">
                    <button 
                      onClick={runAiAuditTelemetry}
                      disabled={aiTelemetryActive}
                      className="flex-1 py-3 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-white/10 text-xs font-bold rounded-xl transition"
                    >
                      Restart Diagnostic Model
                    </button>
                    <button 
                      onClick={() => setActiveModal(null)}
                      className="flex-1 py-3 bg-[#2563FF] hover:bg-[#2563FF]/90 text-white text-xs font-bold rounded-xl transition"
                    >
                      Dismiss View Layer
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}

          {/* Active Modal 5: State-Certified Fit Physical PDF Certificate Builder */}
          {activeModal === 'generateCert' && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md rounded-3xl overflow-hidden bg-slate-900 border border-white/10 p-6 shadow-2xl space-y-4 text-left"
              >
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="font-bold text-lg text-white flex items-center gap-2">
                    <FileText className="text-emerald-400" size={20} /> Certificate Sign-off Center
                  </h3>
                  <button onClick={() => setActiveModal(null)} className="text-slate-500 hover:text-white">
                    <X size={18} />
                  </button>
                </div>

                <div className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Compile a state certified, federal OSHA compliant physical health certificate with dynamic cryptographic digital verification codes instantly for Fit personnel:
                  </p>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Select Fit Candidate</label>
                    <select 
                      className="w-full bg-slate-950 text-white rounded-xl border border-white/10 p-3 text-sm focus:outline-none"
                      value={certEmpId}
                      onChange={e => { setCertEmpId(e.target.value); setTempCertificate(null); }}
                    >
                      <option value="">-- Choose Candidate --</option>
                      {employees.filter(e => e.status === 'Fit').map(e => (
                        <option key={e.id} value={e.id}>{e.name} - Status: {e.status}</option>
                      ))}
                    </select>
                  </div>

                  <button 
                    onClick={handleGenerateCertificate}
                    disabled={!certEmpId}
                    className="w-full py-2.5 bg-slate-950 hover:bg-slate-900 text-emerald-400 border border-emerald-500/20 rounded-xl text-xs font-bold transition"
                  >
                    Load Sign-off Data Base
                  </button>

                  {tempCertificate && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-slate-950 rounded-2xl border border-emerald-500/10 space-y-3 font-mono text-[10px] text-slate-400"
                    >
                      <div className="flex justify-between items-center text-white font-extrabold pb-2 border-b border-white/5">
                        <span className="text-[#00D4FF]">FEDERAL CLEARANCE PASS</span>
                        <span>{tempCertificate.id}</span>
                      </div>
                      <p>Worker Clearance Unit: <span className="text-white font-bold">{tempCertificate.empName}</span></p>
                      <p>Diagnostic Validity Code: <span className="text-slate-400 break-all">{tempCertificate.code}</span></p>
                      <p>Authority Stamp: <span className="text-emerald-400 text-[9px] border border-emerald-500/30 px-1.5 py-0.5 rounded font-black-upper">FDA/OSHA SIGNED</span></p>
                    </motion.div>
                  )}

                  <button 
                    onClick={() => setActiveModal(null)}
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition"
                  >
                    Finalize Digital Certificate Compilation
                  </button>
                </div>
              </motion.div>
            </div>
          )}

        </AnimatePresence>

      </div>
    </DashboardLayout>
  );
}
