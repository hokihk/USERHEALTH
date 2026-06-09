import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Stethoscope, Users, Search, Plus, Trash2, Edit2, 
  UserCheck, ShieldCheck, Mail, Calendar, Sparkles, Filter, ShieldAlert, Star
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, Doctor, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';

export default function AdminDoctorsPage() {
  const { 
    doctors, 
    employees, 
    appointments,
    addDoctor, 
    updateDoctor, 
    deleteDoctor, 
    bookAppointment, 
    addAuditLog, 
    addToast 
  } = useStore();

  const t = useT();
  const [activeModal, setActiveModal] = useState<'add' | 'edit' | 'schedule' | null>(null);
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  // Form states for Doctor addition/editing
  const [docName, setDocName] = useState('');
  const [docSpecialty, setDocSpecialty] = useState('Occupational Health & Toxicology');
  const [docEmail, setDocEmail] = useState('');
  const [docStatus, setDocStatus] = useState<'Available' | 'Busy' | 'On Leave'>('Available');
  const [docRating, setDocRating] = useState(4.8);

  // Appointment schedule state
  const [schedEmpId, setSchedEmpId] = useState('');
  const [schedDate, setSchedDate] = useState('2026-06-02T10:00');

  // Search/Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('All');

  // Filtered lists
  const filteredDoctors = useMemo(() => {
    return doctors.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialty = specialtyFilter === 'All' || doc.specialty === specialtyFilter;
      return matchesSearch && matchesSpecialty;
    });
  }, [doctors, searchTerm, specialtyFilter]);

  const specialties = useMemo(() => {
    return ['All', ...Array.from(new Set(doctors.map(d => d.specialty)))];
  }, [doctors]);

  // Employees waiting for appointments
  const waitingEmployees = useMemo(() => {
    return employees.filter(emp => emp.status === 'Pending Medical Check' || emp.status === 'Waiting for Doctor Review');
  }, [employees]);

  // Handle additions
  const handleAddDoctorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName || !docEmail) return;
    addDoctor({
      name: docName,
      specialty: docSpecialty,
      email: docEmail,
      status: docStatus,
      rating: parseFloat(docRating as any) || 4.7,
      workload: 0
    });
    addAuditLog(
      'Physician Credential Ingested',
      `Registered a new clinical provider node: ${docName} (${docSpecialty}) under credential registers.`,
      'SECURITY'
    );
    resetForm();
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDocId || !docName || !docEmail) return;
    updateDoctor(selectedDocId, {
      name: docName,
      specialty: docSpecialty,
      email: docEmail,
      status: docStatus,
      rating: docRating
    });
    addAuditLog(
      'Physician Profile Updated',
      `Modified clinical parameters and status boundaries for ${docName}.`,
      'SYSTEM'
    );
    resetForm();
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedEmpId || !selectedDocId || !schedDate) return;
    const doc = doctors.find(d => d.id === selectedDocId);
    if (!doc) return;

    bookAppointment(schedEmpId, doc.name, schedDate);
    addAuditLog(
      'Audit Scheduled Consultation',
      `Assigned doctor consultation slot. Physician: ${doc.name}, Date: ${schedDate}.`,
      'MEDICAL'
    );
    
    // Increment Doctor workload locally
    updateDoctor(doc.id, { workload: doc.workload + 1 });
    
    setSchedEmpId('');
    setActiveModal(null);
  };

  const resetForm = () => {
    setDocName('');
    setDocSpecialty('Occupational Health & Toxicology');
    setDocEmail('');
    setDocStatus('Available');
    setDocRating(4.8);
    setSelectedDocId(null);
    setActiveModal(null);
  };

  const loadEditDoc = (doc: Doctor) => {
    setSelectedDocId(doc.id);
    setDocName(doc.name);
    setDocSpecialty(doc.specialty);
    setDocEmail(doc.email);
    setDocStatus(doc.status);
    setDocRating(doc.rating);
    setActiveModal('edit');
  };

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        {/* Layered Cyber Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-[#2563FF]/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#00D4FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#00D4FF] animate-pulse shadow-[0_0_10px_2px_#00D4FF]" />
              <span className="text-[10px] font-mono tracking-widest text-[#00D4FF] font-black uppercase">
                AURA SECURITY DIRECTORY
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Stethoscope className="text-[#00D4FF]" size={36} /> {t.doctors}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Authorize diagnostic physicians, track occupational clinic loads, and orchestrate patient examinations.
            </p>
          </div>

          <button 
            onClick={() => setActiveModal('add')}
            className="px-4 py-2.5 bg-[#2563FF] hover:bg-blue-500 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow-lg shadow-blue-500/20"
          >
            <Plus size={16} /> Accredite Doctor Node
          </button>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900/30 p-4 rounded-2xl border border-white/5">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input 
              type="text" 
              placeholder="Search doctors by name or specialty..." 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-white/10 rounded-xl text-xs text-white focus:border-[#00D4FF] outline-none transition"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-mono text-slate-500 font-bold">Specialty Filter:</span>
            <select 
              value={specialtyFilter} 
              onChange={e => setSpecialtyFilter(e.target.value)}
              className="bg-slate-950 border border-white/10 p-2 text-xs font-bold text-white rounded-xl outline-none"
            >
              {specialties.map(spec => (
                <option key={spec} value={spec}>{spec === 'All' ? 'ALL SPECIALTIES' : spec.toUpperCase()}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Doctor Grid displaying workloads and status */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.length === 0 ? (
            <div className="col-span-full text-center py-16 border border-dashed border-white/10 rounded-3xl bg-slate-900/20 text-slate-500 italic text-sm">
              No registered physician codes found in active indices.
            </div>
          ) : filteredDoctors.map(doc => {
            const workloadPercentage = Math.min((doc.workload / 8) * 100, 100);
            return (
              <motion.div 
                key={doc.id}
                whileHover={{ y: -4 }}
                className="bg-slate-900/40 border border-white/5 backdrop-blur-xl p-6 rounded-2xl flex flex-col justify-between hover:border-[#00D4FF]/30 transition group relative"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/10 flex items-center justify-center font-bold text-md text-[#00D4FF] uppercase shrink-0">
                        {doc.name.replace('Dr. ', '').slice(0, 2)}
                      </div>
                      <div className="text-left">
                        <h3 className="font-extrabold text-white text-sm leading-tight">{doc.name}</h3>
                        <span className="text-[10px] text-[#00D4FF] font-medium block mt-1">{doc.specialty}</span>
                      </div>
                    </div>

                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${
                      doc.status === 'Available' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                      doc.status === 'Busy' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                      'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}>
                      {doc.status}
                    </span>
                  </div>

                  <div className="mt-5 space-y-2.5 text-xs text-left">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Mail size={13} className="text-slate-500" />
                      <span>{doc.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Star size={13} className="text-yellow-500 fill-yellow-500" />
                      <span>Platform Rating: <strong className="text-white font-mono">{doc.rating.toFixed(2)}</strong></span>
                    </div>

                    {/* Progress Workload tracking */}
                    <div className="border-t border-white/5 pt-3.5 mt-2">
                      <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-1.5">
                        <span className="uppercase font-bold">Physical Evaluation Queue:</span>
                        <span className="font-bold text-white uppercase">{doc.workload} / 8 ACTIVE</span>
                      </div>
                      <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all ${
                            doc.workload > 5 ? 'bg-amber-500' : 'bg-[#00D4FF]'
                          }`}
                          style={{ width: `${workloadPercentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t border-white/5 pt-4 mt-6">
                  <button 
                    onClick={() => { setSelectedDocId(doc.id); setActiveModal('schedule'); }}
                    disabled={doc.status === 'On Leave'}
                    className="p-1.5 px-3 bg-[#00D4FF]/10 hover:bg-[#00D4FF]/20 border border-[#00D4FF]/20 text-[#00D4FF] rounded-lg text-xs font-bold transition disabled:opacity-40"
                  >
                    Schedule Exam Slot
                  </button>

                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => loadEditDoc(doc)}
                      className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition"
                    >
                      <Edit2 size={13} />
                    </button>
                    <button 
                      onClick={() => {
                        deleteDoctor(doc.id);
                        addToast(`Accreditation revoked for ${doc.name}`, 'info');
                        addAuditLog('Doctor Deleted', `Revoked clinician permissions for ${doc.name}`, 'SECURITY');
                      }}
                      className="p-1.5 hover:bg-rose-500/15 text-rose-400 rounded-lg transition"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MODAL: ADD / EDIT / SCHEDULE */}
        <AnimatePresence>
          {activeModal && (
            <div className="fixed inset-0 bg-[#000000]/60 backdrop-blur-md flex items-center justify-center z-50 p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-md bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-6 text-left relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-[#00D4FF]" />
                
                <h3 className="text-lg font-bold text-white mb-2">
                  {activeModal === 'add' ? 'Accredite Clinical Physician' : activeModal === 'edit' ? 'Modify Physician Parameters' : 'Orchestrate Patient Consultation'}
                </h3>
                <p className="text-xs text-slate-400 mb-6">Enter official HIPAA credential identifiers to establish cloud sync.</p>

                {activeModal === 'schedule' ? (
                  <form onSubmit={handleBookSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Select Unassigned Operative</label>
                      <select 
                        required
                        value={schedEmpId} 
                        onChange={e => setSchedEmpId(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 text-white rounded-xl p-2.5 outline-none font-bold text-xs"
                      >
                        <option value="">-- SELECT PENDING PATIENT --</option>
                        {waitingEmployees.map(emp => (
                          <option key={emp.id} value={emp.id}>
                            {emp.name} ({emp.company}) - {emp.status}
                          </option>
                        ))}
                      </select>
                      {waitingEmployees.length === 0 && (
                        <p className="text-[10px] text-emerald-400 mt-2 font-mono">✓ High Compliance: No active workers are waiting for medical checks.</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Exam Appointment Slot Date</label>
                      <input 
                        type="datetime-local" 
                        required
                        value={schedDate}
                        onChange={e => setSchedDate(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      />
                    </div>

                    <div className="flex justify-end gap-2.5 pt-4">
                      <button type="button" onClick={resetForm} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                      <button type="submit" disabled={!schedEmpId} className="px-4 py-2 bg-[#00D4FF] hover:bg-cyan-500 disabled:opacity-40 text-black font-bold rounded-lg text-xs transition">Dispatch Schedule Slot</button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={activeModal === 'add' ? handleAddDoctorSubmit : handleEditSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Physician Formal Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Dr. Alexander Fleming, MD"
                        value={docName}
                        onChange={e => setDocName(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none focus:border-[#00D4FF]"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Clinical Specialization</label>
                      <select 
                        value={docSpecialty}
                        onChange={e => setDocSpecialty(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                      >
                        <option value="Occupational Health & Toxicology">Occupational Health & Toxicology</option>
                        <option value="Pulmonology & Environmental Hygiene">Pulmonology & Environmental Hygiene</option>
                        <option value="Genetic Biometrics & Cellular Analysis">Genetic Biometrics & Cellular Analysis</option>
                        <option value="Cardiology & Hazard Performance">Cardiology & Hazard Performance</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Aura Secure Email Node</label>
                      <input 
                        type="email" 
                        required
                        placeholder="a.fleming@aurahealth.net"
                        value={docEmail}
                        onChange={e => setDocEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none focus:border-[#00D4FF]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Availability Status</label>
                        <select 
                          value={docStatus}
                          onChange={e => setDocStatus(e.target.value as any)}
                          className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                        >
                          <option value="Available text-emerald-400">Available</option>
                          <option value="Busy text-amber-500">Busy</option>
                          <option value="On Leave text-rose-400">On Leave</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-2">Board Rating Mark</label>
                        <input 
                          type="number" 
                          step="0.1" 
                          min="3.0" 
                          max="5.0"
                          value={docRating}
                          onChange={e => setDocRating(parseFloat(e.target.value))}
                          className="w-full bg-slate-950 border border-white/10 p-2.5 rounded-xl text-xs font-bold text-white outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2.5 pt-4">
                      <button type="button" onClick={resetForm} className="px-4 py-2 border border-white/10 text-slate-400 hover:text-white rounded-lg text-xs font-bold transition">Cancel</button>
                      <button type="submit" className="px-4 py-2 bg-[#2563FF] hover:bg-blue-600 text-white font-bold rounded-lg text-xs transition">
                        {activeModal === 'add' ? 'Establish Sync' : 'Apply Overrides'}
                      </button>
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
