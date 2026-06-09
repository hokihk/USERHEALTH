import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Search, Plus, Trash2, ShieldCheck, HelpCircle, 
  Settings, CheckCircle, RefreshCw, Calendar, Sparkles, Filter, X, ShieldAlert
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, MedicalCertificate, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

export default function AdminCertificatesPage() {
  const {
    certificates,
    employees,
    doctors,
    addCertificate,
    revokeCertificate,
    addAuditLog,
    addNotification,
    addToast
  } = useStore();

  const t = useT();
  const [activeModal, setActiveModal] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');

  // Form states for manually generating a certificate code
  const [selectedEmpId, setSelectedEmpId] = useState('');
  const [certType, setCertType] = useState('Annual Physical Fitness Certification');
  const [issuingDoctor, setIssuingDoctor] = useState('');
  const [expirationMonths, setExpirationMonths] = useState(12);

  // Eligible employees (already Fit or Waiting review)
  const eligibleEmployees = useMemo(() => {
    return employees.filter(e => e.status === 'Fit' || e.status === 'Waiting for Doctor Review');
  }, [employees]);

  const filteredCerts = useMemo(() => {
    return certificates.filter(cert => {
      const matchesSearch = cert.employeeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            cert.issuedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            cert.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || cert.type === typeFilter;
      return matchesSearch && matchesType;
    });
  }, [certificates, searchTerm, typeFilter]);

  const certTypes = useMemo(() => {
    return ['All', ...Array.from(new Set(certificates.map(c => c.type)))];
  }, [certificates]);

  const handleCreateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEmpId) return;

    const empObj = employees.find(e => e.id === selectedEmpId);
    if (!empObj) return;

    const issuedDate = new Date().toISOString().split('T')[0];
    const expiryDate = new Date(Date.now() + expirationMonths * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    addCertificate({
      employeeId: empObj.id,
      employeeName: empObj.name,
      type: certType,
      issuedBy: issuingDoctor,
      issuedDate,
      expiryDate
    });

    addToast(`Occupational clearance stamped for ${empObj.name}`, 'success');
    
    // Clear & close
    setSelectedEmpId('');
    setActiveModal(false);
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Cyber Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-purple-500 animate-pulse shadow-[0_0_10px_2px_#A78BFA]" />
              <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
                AURA STAMP SIGNATURE VAULT
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <FileText className="text-purple-500" size={36} /> {t.certificates}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Inspect cryptographically stamped fitness clearances, sign regulatory certificates, and manage operative access keys.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal(true)}
            className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-purple-500/20"
          >
            <Plus size={16} /> Seal New Certificate
          </button>
        </div>

        {/* Filter Toolbar Options */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-2xl border border-white/5">
          <div className="relative flex-1 max-w-sm text-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
            <input 
              type="text" 
              placeholder="Search by worker name, issuer or hash..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white outline-none focus:border-purple-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">Verification:</span>
            <select 
              value={typeFilter} 
              onChange={e => setTypeFilter(e.target.value)}
              className="bg-slate-950 border border-white/10 p-2 text-xs font-bold text-white rounded-xl outline-none"
            >
              {certTypes.map(c => (
                <option key={c} value={c}>{c === 'All' ? 'ALL CERT TYPES' : c.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Holographic Certificates list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCerts.length === 0 ? (
            <div className="col-span-full text-center py-16 border border-dashed border-white/10 rounded-3xl bg-slate-900/20 text-slate-500 italic text-sm">
              No signed fitness declarations archived inside registries.
            </div>
          ) : filteredCerts.map(cert => (
            <motion.div 
              key={cert.id}
              whileHover={{ scale: 1.01 }}
              className="p-6 bg-slate-900/40 border border-white/5 shadow-2xl rounded-2xl flex flex-col justify-between text-left hover:border-purple-500/30 transition relative overflow-hidden"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] text-purple-400 font-mono tracking-wider font-extrabold uppercase">STATE REGULATED DOCUMENT</span>
                    <h3 className="text-base font-extrabold text-white mt-1">{cert.type}</h3>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border shrink-0 ${
                    cert.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  }`}>
                    {cert.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-white/5 text-xs">
                  <div>
                    <span className="text-slate-500 font-medium block">Worker Node:</span>
                    <strong className="text-slate-200 block mt-0.5">{cert.employeeName}</strong>
                    <span className="text-[10px] text-slate-500 block">ID Reference: {cert.employeeId}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 font-medium block">Certified Doctor:</span>
                    <strong className="text-[#00D4FF] block mt-0.5">{cert.issuedBy}</strong>
                  </div>

                  <div>
                    <span className="text-slate-500 font-medium block">Issued Date:</span>
                    <span className="text-slate-300 font-mono">{cert.issuedDate}</span>
                  </div>

                  <div>
                    <span className="text-slate-500 font-medium block">Statutory Expiration:</span>
                    <span className="text-slate-300 font-mono">{cert.expiryDate}</span>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-950 rounded-xl border border-white/5">
                  <span className="text-[9px] text-slate-500 font-mono block">SHA256 STAMP SIGNATURE HASH VALUE</span>
                  <p className="text-[9px] font-mono text-purple-300 block truncate mt-1">{cert.signatureHash}</p>
                </div>
              </div>

              {cert.status === 'Active' && (
                <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-6">
                  <span className="text-[10px] font-mono text-slate-500 flex items-center gap-1">
                    <ShieldCheck size={12} className="text-emerald-400" /> SEAL VERIFIED
                  </span>
                  
                  <button 
                    onClick={() => {
                      revokeCertificate(cert.id);
                      addToast(`Clearance revoked for ${cert.employeeName}`, 'info');
                    }}
                    className="p-1 px-2 text-[10px] bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-400 font-black rounded-lg transition"
                  >
                    Nullify & Revoke Clearance
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* DIALOG MANUALLY GENERATE CERTIFICATE */}
        <AnimatePresence>
          {activeModal && (
            <div className="fixed inset-0 bg-[#000000]/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 text-left relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-purple-600" />
                
                <h3 className="text-lg font-bold text-white mb-2">Seal Statutory Fitness Certificate</h3>
                <p className="text-xs text-slate-400 mb-6 font-mono uppercase tracking-[0.05em]">Aura National Occupational Board Sync</p>

                <form onSubmit={handleCreateCertificate} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Select Qualified Operative</label>
                    <select 
                      required
                      value={selectedEmpId} 
                      onChange={e => setSelectedEmpId(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-2.5 outline-none font-bold text-xs"
                    >
                      <option value="">-- CHOOSE ELIGIBLE WORKER --</option>
                      {eligibleEmployees.map(emp => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} ({emp.company}) - Status: {emp.status}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Clearance Certificate Type</label>
                    <select 
                      value={certType}
                      onChange={e => setCertType(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                    >
                      <option value="Annual Physical Fitness Certification">Annual Physical Fitness Certification</option>
                      <option value="Temporary Chemical Hazard Clearance">Temporary Chemical Hazard Clearance</option>
                      <option value="Respirator Spirometry Authorization">Respirator Spirometry Authorization</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Sealing Officer</label>
                      <select 
                        value={issuingDoctor}
                        onChange={e => setIssuingDoctor(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value="">Select Doctor</option>
                        {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Validity Duration</label>
                      <select 
                        value={expirationMonths}
                        onChange={e => setExpirationMonths(parseInt(e.target.value))}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value={3}>3 Months</option>
                        <option value={6}>6 Months</option>
                        <option value={12}>12 Months (Standard)</option>
                        <option value={24}>24 Months</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2.5 pt-4">
                    <button type="button" onClick={() => setActiveModal(false)} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                    <button type="submit" className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg text-xs transition">Apply Digital Seal Signature</button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
