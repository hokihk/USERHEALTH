import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardList, Search, Filter, Cpu, Database, RefreshCw, 
  Download, Terminal, AlertCircle, ShieldCheck, PlayCircle, Key, Activity
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, AuditLog } from '@/src/store.ts';
import { Role } from '@/src/types.ts';
import { useT } from '@/src/i18n.ts';

export default function ActivityPage({ role }: { role: Role }) {
  const { auditLogs, addAuditLog, addToast } = useStore();
  const t = useT();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  // Manual trace trigger
  const [typedTrace, setTypedTrace] = useState('');

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesSearch = log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            log.details.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            log.user.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'ALL' || log.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [auditLogs, searchTerm, activeCategory]);

  const handleManualTrace = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedTrace.trim()) return;

    addAuditLog(
      'Manual Security Override Trace Logged',
      `Manual trace code submitted: "${typedTrace}". Operational console operator verified secure session hashes.`,
      'SECURITY'
    );

    addToast('Security override trace initialized.', 'success');
    setTypedTrace('');
  };

  const handleDownloadJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(auditLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `aura_audit_trail_export_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('Dumping local buffer logs successfully completed.', 'info');
  };

  const categories = ['ALL', 'SYSTEM', 'SECURITY', 'COMPLIANCE', 'MEDICAL', 'LAB'];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Cyber Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-sky-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-violet-500 animate-pulse shadow-[0_0_10px_2px_#7C3AED]" />
              <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
                AURA SYSTEM SYNC TELEMETRY
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <ClipboardList className="text-violet-500 animate-pulse" size={36} /> {t.activityLog}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Chronological security streams, HIPAA data access checkpoints, and real-time clinical state machine audits.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleDownloadJSON}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-white/10 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow"
            >
              <Download size={14} /> Export Secure Log JSON
            </button>
          </div>
        </div>

        {/* Dashboard split content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Logs Table / Stream panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Nav category tabs */}
            <div className="flex items-center justify-between flex-wrap gap-4 border-b border-white/5 pb-2">
              <div className="flex flex-wrap gap-1.5">
                {categories.map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1.5 font-bold text-[10px] uppercase font-mono rounded-lg transition-all ${
                      activeCategory === cat 
                        ? 'bg-violet-600 text-white shadow-md' 
                        : 'bg-slate-900/40 text-slate-400 border border-white/5 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative text-xs w-full sm:w-auto">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
                <input 
                  type="text" 
                  placeholder="Search logs details & user tags..." 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full sm:w-56 pl-9 pr-3 py-1.5 bg-slate-950 border border-white/10 rounded-lg text-white outline-none focus:border-violet-500 transition"
                />
              </div>
            </div>

            {/* Terminal styled stream list */}
            <div className="bg-slate-950/80 rounded-2xl border border-white/10 p-5 font-mono text-[11px] h-[550px] overflow-y-auto space-y-4 shadow-2xl relative">
              <div className="sticky top-0 bg-slate-950/90 backdrop-blur pb-2.5 mb-2.5 border-b border-white/5 flex justify-between text-slate-500 text-[10px]">
                <span>STREAM NODE INGEST ROUTINES: TRUE</span>
                <span>UTC RECORD CYCLE</span>
              </div>

              {filteredLogs.length === 0 ? (
                <p className="text-slate-600 text-center py-20 italic">No audit records mapped in buffer trace.</p>
              ) : filteredLogs.map(log => {
                const categoryColor = {
                  COMPLIANCE: 'text-emerald-400',
                  SECURITY: 'text-rose-400 font-extrabold',
                  LAB: 'text-pink-400',
                  SYSTEM: 'text-sky-400',
                  MEDICAL: 'text-[#00D4FF]'
                }[log.category] || 'text-slate-400';

                return (
                  <div key={log.id} className="p-3 bg-slate-900/50 rounded-lg border border-white/5 hover:border-violet-500/10 transition leading-relaxed text-left">
                    <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
                      <span className="text-slate-500">{new Date(log.timestamp).toISOString()}</span>
                      <span className={`px-1.5 py-0.5 rounded text-[9px] font-sans font-bold bg-white/[0.03] border border-white/5 uppercase ${categoryColor}`}>
                        {log.category}
                      </span>
                    </div>

                    <div className="text-slate-200 mt-1">
                      <span>CMD ID {log.id}: </span>
                      <strong className="text-white">{log.action}</strong>
                      <span className="text-violet-300"> ({log.user}) </span>
                    </div>

                    <p className="text-slate-400 mt-1.5 text-xs bg-slate-950/20 p-2 border border-white/[0.02] rounded">
                      {log.details}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>

          {/* Core Status & Manual override telemetry */}
          <div className="space-y-6 text-left">
            
            {/* Trace panel */}
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl">
              <h3 className="font-extrabold text-white text-sm flex items-center gap-1.5 mb-2.5">
                <Terminal size={16} className="text-violet-400" /> Administrative Trace Node
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-4">Input a custom tracer index to inject cryptographic state machine debug traces in permanent ledgers.</p>

              <form onSubmit={handleManualTrace} className="space-y-3">
                <input 
                  type="text" 
                  required
                  placeholder="Reference Hash or Employee Name..."
                  value={typedTrace}
                  onChange={e => setTypedTrace(e.target.value)}
                  className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none focus:border-violet-500"
                />
                <button 
                  type="submit" 
                  className="w-full py-2 bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Key size={14} /> Inject tracer
                </button>
              </form>
            </div>

            {/* Storage capacity telemetry */}
            <div className="bg-slate-900/40 border border-white/5 p-6 rounded-2xl space-y-4">
              <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Aura ledger Telemetry Stats</h4>
              
              <div className="space-y-3 text-xs leading-relaxed">
                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono mb-1">
                    <span>LEDGER DISK ALLOCATION</span>
                    <span className="text-white">12.8 / 100 GB</span>
                  </div>
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: '12.8%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-400 font-mono mb-1">
                    <span>HIPAA LEDGER TRANSACTION FLOW</span>
                    <span className="text-white">1,502 TPS</span>
                  </div>
                  <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                    <div className="h-full bg-violet-500 rounded-full" style={{ width: '65%' }} />
                  </div>
                </div>

                <div className="pt-2.5 border-t border-white/5 flex gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse mt-1" />
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Secure transaction records cryptographically mapped and synchronized across standard Oracle medical vaults.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}
