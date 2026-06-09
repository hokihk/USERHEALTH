import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Search, Plus, Trash2, ShieldCheck, Clock, Upload, 
  Check, X, Eye, FileDown, Paperclip, Filter, CheckCircle2, ShieldAlert
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, VerifiedDocument } from '@/src/store.ts';
import { Role } from '@/src/types.ts';
import { useT } from '@/src/i18n.ts';

export default function DocumentsPage({ role }: { role: Role }) {
  const {
    documents,
    uploadDocument,
    verifyDocument,
    addAuditLog,
    addToast
  } = useStore();
  const t = useT();

  const [activeModal, setActiveModal] = useState<'upload' | 'view' | null>(null);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  // Form states for document upload
  const [newDocName, setNewDocName] = useState('');
  const [newDocType, setNewDocType] = useState('Laboratory Report');
  const [newDocNotes, setNewDocNotes] = useState('');

  // Filtering
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredDocs = useMemo(() => {
    return documents.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            doc.type.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [documents, searchTerm, statusFilter]);

  const activeDocObj = useMemo(() => {
    return documents.find(d => d.id === selectedDocId) || null;
  }, [documents, selectedDocId]);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName) return;

    // Simulate file size
    const randomSize = (Math.random() * 3 + 0.5).toFixed(1) + ' MB';

    uploadDocument({
      name: newDocName.endsWith('.pdf') || newDocName.endsWith('.pdf') ? newDocName : `${newDocName}.pdf`,
      type: newDocType,
      size: randomSize,
      notes: newDocNotes || undefined,
      uploadedBy: `Affiliated ${role.toUpperCase()}`,
    });

    addToast(`Ingested record: ${newDocName}`, 'success');

    // resets
    setNewDocName('');
    setNewDocNotes('');
    setActiveModal(null);
  };

  const handleVerify = (id: string, status: 'Approved' | 'Declined') => {
    verifyDocument(id, status, `Manually validated by console operator under policy rule directive 89/391.`);
    addToast(`File ${status === 'Approved' ? 'certified' : 'rejected'}.`, 'info');
    setActiveModal(null);
  };

  return (
    <DashboardLayout role={role}>
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Cyber Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-sky-600/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-sky-500 animate-pulse shadow-[0_0_10px_2px_#0EA5E9]" />
              <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
                AURA DOCUMENTATION INGESTION MODULE
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <FileText className="text-sky-500" size={36} /> {t.documents}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Audit secure medical dossiers, authorize external biological lab sheets, and maintain HIPAA-shielded data stores.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal('upload')}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-sky-500/20"
          >
            <Upload size={16} /> Ingest Doc Node
          </button>
        </div>

        {/* Filters and search options */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-2xl border border-white/5">
          <div className="relative flex-1 max-w-sm text-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" size={15} />
            <input 
              type="text" 
              placeholder="Search documents by name or category..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-white/10 rounded-xl text-white outline-none focus:border-sky-500 transition"
            />
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">Audit Status:</span>
            <select 
              value={statusFilter} 
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-white/10 p-2 text-xs font-bold text-white rounded-xl outline-none"
            >
              <option value="All">ALL STATUSES</option>
              <option value="Pending">PENDING AUDIT</option>
              <option value="Approved">APPROVED / PASSED</option>
              <option value="Declined">DECLINED / BLOCKED</option>
            </select>
          </div>
        </div>

        {/* Dynamic Cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDocs.length === 0 ? (
            <div className="col-span-full text-center py-16 border border-dashed border-white/10 rounded-3xl bg-slate-900/20 text-slate-500 italic text-sm">
              No personnel file directories mapped inside current filters.
            </div>
          ) : filteredDocs.map(doc => (
            <motion.div 
              key={doc.id}
              whileHover={{ scale: 1.01 }}
              className="p-5 bg-slate-900/40 border border-white/5 shadow-2xl rounded-2xl flex flex-col justify-between hover:border-sky-500/30 transition text-left"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center font-bold text-lg text-sky-400 uppercase">
                    <Paperclip size={18} />
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                    doc.status === 'Approved' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    doc.status === 'Declined' ? 'bg-rose-500/10 text-rose-400 border-rose-500/30' :
                    'bg-amber-500/10 text-amber-400 border-amber-500/20 animate-pulse'
                  }`}>
                    {doc.status}
                  </span>
                </div>

                <div className="mt-4 space-y-1">
                  <h3 className="text-sm font-extrabold text-white block truncate">{doc.name}</h3>
                  <span className="text-[10px] text-sky-400 font-medium block">{doc.type}</span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-white/5 text-[11px] text-slate-400">
                  <div>
                    <span>Source:</span>
                    <strong className="text-slate-200 block truncate font-mono mt-0.5">{doc.uploadedBy}</strong>
                  </div>
                  <div>
                    <span>File Index:</span>
                    <strong className="text-slate-200 block truncate font-mono mt-0.5">{doc.size}</strong>
                  </div>
                  <div className="col-span-2">
                    <span>Uploaded Date:</span>
                    <span className="text-slate-300 block font-mono mt-0.5">{new Date(doc.uploadedAt).toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/5 pt-4 mt-5 flex justify-between items-center">
                <button 
                  onClick={() => { setSelectedDocId(doc.id); setActiveModal('view'); }}
                  className="p-1 px-2.5 bg-slate-950 hover:bg-slate-900 text-[10px] text-slate-300 rounded-lg border border-white/10 transition-colors inline-flex items-center gap-1.5"
                >
                  <Eye size={12} /> Inspect file
                </button>

                {role === 'admin' && doc.status === 'Pending' && (
                  <div className="flex gap-1.5">
                    <button 
                      onClick={() => handleVerify(doc.id, 'Approved')}
                      className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-emerald-300 rounded-lg transition"
                    >
                      <Check size={12} />
                    </button>
                    <button 
                      onClick={() => handleVerify(doc.id, 'Declined')}
                      className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 rounded-lg transition"
                    >
                      <X size={12} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* DIALOG UPLOAD / INSPECT MODAL */}
        <AnimatePresence>
          {activeModal && (
            <div className="fixed inset-0 bg-[#000000]/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 text-left relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-sky-500" />
                
                <h3 className="text-lg font-bold text-white mb-2">
                  {activeModal === 'upload' ? 'Ingest Certified Records' : 'Inspect Regulatory Dossier'}
                </h3>
                <p className="text-xs text-slate-400 mb-6 font-mono uppercase tracking-[0.05em]">Aura Encryption Gateway Channel</p>

                {activeModal === 'view' && activeDocObj ? (
                  <div className="space-y-4">
                    <div className="p-3 bg-slate-950 rounded-lg border border-white/5 space-y-2 text-xs text-left">
                      <div className="flex justify-between font-mono">
                        <span className="text-slate-500">DOCUMENT ID:</span>
                        <strong className="text-sky-400">{activeDocObj.id}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">File Reference:</span>
                        <strong className="text-white">{activeDocObj.name}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Source Payload:</span>
                        <strong className="text-white">{activeDocObj.uploadedBy}</strong>
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <span className="text-[10px] text-slate-400 font-mono font-bold block uppercase tracking-wider mb-1.5">OCR Automated Findings Extract</span>
                      <p className="p-4 bg-slate-950/80 text-xs font-mono border border-white/5 rounded-xl text-slate-200 whitespace-pre-wrap leading-relaxed italic">
                        "{activeDocObj.notes || 'No OCR findings mapped for this record file.'}"
                      </p>
                    </div>

                    <div className="flex gap-2 justify-end pt-4 border-t border-white/5">
                      {role === 'admin' && activeDocObj.status === 'Pending' ? (
                        <>
                          <button onClick={() => handleVerify(activeDocObj.id, 'Declined')} className="px-4 py-2 border border-rose-500/40 text-rose-400 rounded-lg text-xs font-bold transition">Decline Entry</button>
                          <button onClick={() => handleVerify(activeDocObj.id, 'Approved')} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-black font-bold rounded-lg text-xs transition">Confirm Compliance Approve</button>
                        </>
                      ) : (
                        <button onClick={() => setActiveModal(null)} className="px-4 py-2 bg-sky-650 hover:bg-sky-500 text-white rounded-lg text-xs font-bold transition">Close inspect card</button>
                      )}
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleUploadSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Record Identifier Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Spirometry_Verification_Rostova"
                        value={newDocName}
                        onChange={e => setNewDocName(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none focus:border-sky-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Dossier Classification Type</label>
                      <select 
                        value={newDocType}
                        onChange={e => setNewDocType(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value="Pulmonary Spirometry Curve">Pulmonary Spirometry Curve</option>
                        <option value="Heavy Metals Laboratory Report">Heavy Metals Laboratory Report</option>
                        <option value="Personnel Identity Verification">Personnel Identity Verification</option>
                        <option value="Employer Hazard Protocol Document">Employer Hazard Protocol Document</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Diagnostic OCR Metadata Transcript</label>
                      <textarea 
                        rows={3}
                        placeholder="Add parsed biometric readings context..."
                        value={newDocNotes}
                        onChange={e => setNewDocNotes(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-3 rounded-xl text-xs font-mono text-white outline-none focus:border-sky-500"
                      />
                    </div>

                    <div className="flex justify-end gap-2.5 pt-4">
                      <button type="button" onClick={() => setActiveModal(null)} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                      <button type="submit" className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-lg text-xs transition">Establish Secured Ingestion</button>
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
