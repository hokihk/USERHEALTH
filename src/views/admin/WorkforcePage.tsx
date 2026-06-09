import React, { useState, useMemo } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, Search, Plus, Filter, FileText, CheckCircle2, 
  AlertTriangle, FlaskConical, Stethoscope, ChevronRight,
  ShieldAlert, Activity, Calendar, FileBadge, ArrowLeft, Briefcase
} from 'lucide-react';

export default function AdminWorkforcePage() {
  const {
    employees, addEmployee, requestExam, bookAppointment, startLegalCase,
    medicalExams, labRequests, appointments, legalCases, doctors
  } = useStore();
  
  const t = useT();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeEmployeeId, setActiveEmployeeId] = useState<string | null>(null);
  
  const [isAdding, setIsAdding] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');

  const filteredEmployees = useMemo(() => {
    return employees.filter(e => 
      e.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      e.role.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [employees, searchQuery]);

  const activeEmployee = employees.find(e => e.id === activeEmployeeId);

  const employeeExams = medicalExams.filter(e => e.employeeId === activeEmployee?.id);
  const employeeLabs = labRequests.filter(l => l.patientId === activeEmployee?.id);
  const employeeAppointments = appointments.filter(a => a.employeeId === activeEmployee?.id);
  const employeeCases = legalCases.filter(c => c.employeeId === activeEmployee?.id);

  const getStatusColor = (status: string) => {
    if (status === 'Fit') return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (status === 'Unfit') return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
  };

  const [bookingDate, setBookingDate] = useState('');
  const [bookingDoctor, setBookingDoctor] = useState('');
  const [showBooking, setShowBooking] = useState(false);

  return (
    <DashboardLayout role="admin">
      <div className="bg-[#050816] min-h-screen text-white -m-8 p-8 flex flex-col h-screen overflow-hidden font-sans">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 shrink-0">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Users className="text-[#2563FF]" /> {t.employees}
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage personnel, health records, and medical compliance.</p>
          </div>
          
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                className="pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-white/10 text-sm text-white focus:outline-none focus:border-[#2563FF] w-64 transition-all"
                placeholder={t.search}
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              className="px-4 py-2 bg-[#2563FF] hover:bg-[#2563FF]/90 transition-colors text-white rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-[#2563FF]/20"
              onClick={() => setIsAdding(!isAdding)}
            >
              <Plus size={16} /> Add Personnel
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex gap-6 min-h-0">
          
          {/* Main List */}
          <div className={`transition-all duration-500 ease-in-out flex flex-col min-h-0 bg-slate-900/40 border border-white/5 rounded-2xl ${activeEmployee ? 'w-1/3' : 'w-full'}`}>
            
            {/* Adding Panel (Overlay-ish) */}
            <AnimatePresence>
              {isAdding && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-white/5 overflow-hidden bg-[#2563FF]/5"
                >
                  <div className="p-4 space-y-4">
                    <h2 className="text-xs font-bold text-[#2563FF] uppercase tracking-wider">New Personnel Entry</h2>
                    <div className="flex gap-3">
                      <input className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 flex-1 text-sm text-white focus:outline-none focus:border-[#2563FF]" placeholder="Employee Name" value={newName} onChange={e => setNewName(e.target.value)} />
                      <input className="px-3 py-2 rounded-lg bg-slate-950 border border-white/10 flex-1 text-sm text-white focus:outline-none focus:border-[#2563FF]" placeholder="Role / Title" value={newRole} onChange={e => setNewRole(e.target.value)} />
                      <button 
                        className="px-4 py-2 bg-[#2563FF] text-white rounded-lg text-sm font-bold"
                        onClick={() => {
                          if (newName && newRole) {
                            addEmployee(newName, newRole);
                            setNewName('');
                            setNewRole('');
                            setIsAdding(false);
                          }
                        }}
                      >Save</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            
            <div className="overflow-y-auto flex-1 p-2 space-y-1 custom-scrollbar">
              {filteredEmployees.map(e => (
                <button
                  key={e.id}
                  onClick={() => setActiveEmployeeId(e.id)}
                  className={`w-full text-left p-4 rounded-xl transition-all border flex items-center justify-between group ${
                    activeEmployeeId === e.id 
                    ? 'bg-white/10 border-white/20 shadow-lg' 
                    : 'bg-transparent border-transparent hover:bg-white/5 hover:border-white/10'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm text-white group-hover:text-[#00D4FF] transition-colors">{e.name}</div>
                    <div className="text-xs text-slate-400 mt-1">{e.role}</div>
                  </div>
                  <div className="flex items-center gap-3">
                     {!activeEmployee && (
                         <span className="text-xs text-slate-500 hidden md:block">{e.company}</span>
                     )}
                     <span className={`px-2 py-1 rounded-md text-[10px] font-mono font-bold border ${getStatusColor(e.status)}`}>
                       {e.status}
                     </span>
                     {!activeEmployee && (
                       <ChevronRight size={16} className="text-slate-600 group-hover:text-white transition-colors" />
                     )}
                  </div>
                </button>
              ))}
              {filteredEmployees.length === 0 && (
                 <div className="p-8 text-center text-slate-500 text-sm">
                   No personnel matching "{searchQuery}"
                 </div>
              )}
            </div>
          </div>
          
          {/* Detail Panel */}
          <AnimatePresence>
            {activeEmployee && (
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                className="w-2/3 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col min-h-0 relative overflow-hidden"
              >
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#2563FF]/10 to-transparent pointer-events-none" />
                
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex shrink-0 justify-between items-start z-10">
                  <div className="flex gap-4 items-center">
                     <button 
                       onClick={() => setActiveEmployeeId(null)}
                       className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                     >
                        <ArrowLeft size={16} />
                     </button>
                     <div>
                       <h2 className="text-2xl font-black text-white">{activeEmployee.name}</h2>
                       <div className="text-sm text-slate-400 flex items-center gap-2 mt-1">
                          <Briefcase size={14} /> {activeEmployee.role} • {activeEmployee.company}
                       </div>
                     </div>
                  </div>
                  
                  <div className="flex gap-2">
                     <button 
                       onClick={() => requestExam(activeEmployee.id)}
                       className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
                     >
                        <Activity size={14} className="text-emerald-400"/> Request Exam
                     </button>
                     <button 
                       onClick={() => setShowBooking(true)}
                       className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
                     >
                        <Calendar size={14} className="text-blue-400"/> Book Appointment
                     </button>
                     <button 
                       onClick={() => startLegalCase(activeEmployee.id)}
                       className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
                     >
                        <ShieldAlert size={14} className="text-rose-400"/> Legal Halt
                     </button>
                  </div>
                </div>

                {/* Booking Overlay Inline */}
                <AnimatePresence>
                  {showBooking && (
                     <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-b border-white/5 bg-[#2563FF]/10 overflow-hidden"
                     >
                       <div className="p-4 flex gap-4 items-center">
                          <input type="datetime-local" className="px-3 py-2 rounded-lg bg-slate-950 border border-[#2563FF]/30 text-sm focus:outline-none" value={bookingDate} onChange={e => setBookingDate(e.target.value)} />
                          <select className="px-3 py-2 rounded-lg bg-slate-950 border border-[#2563FF]/30 text-sm focus:outline-none" value={bookingDoctor} onChange={e => setBookingDoctor(e.target.value)}>
                             <option value="">Select Doctor</option>
                             {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                          </select>
                          <button 
                            className="px-4 py-2 bg-[#2563FF] text-white rounded-lg text-sm font-bold"
                            onClick={() => {
                               if (bookingDate) {
                                  bookAppointment(activeEmployee.id, bookingDoctor, bookingDate);
                                  setShowBooking(false);
                                  setBookingDate('');
                               }
                            }}
                          >Confirm</button>
                          <button className="px-4 py-2 text-slate-400 text-sm hover:text-white" onClick={() => setShowBooking(false)}>Cancel</button>
                       </div>
                     </motion.div>
                  )}
                </AnimatePresence>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar z-10">
                   
                   <div className="flex gap-4">
                     <div className="flex-1 bg-slate-950/50 p-4 rounded-xl border border-white/5">
                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Status</div>
                        <div className={`text-lg font-black ${getStatusColor(activeEmployee.status).split(' ')[0]}`}>{activeEmployee.status}</div>
                     </div>
                     <div className="flex-1 bg-slate-950/50 p-4 rounded-xl border border-white/5">
                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Risk Level</div>
                        <div className={`text-lg font-black ${activeEmployee.riskLevel === 'High' ? 'text-rose-400' : activeEmployee.riskLevel === 'Medium' ? 'text-amber-400' : 'text-emerald-400'}`}>
                           {activeEmployee.riskLevel || 'Unknown'}
                        </div>
                     </div>
                     <div className="flex-1 bg-slate-950/50 p-4 rounded-xl border border-white/5">
                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Next Appointment</div>
                        <div className="text-lg font-black text-white">{activeEmployee.nextAppointment || 'None'}</div>
                     </div>
                     <div className="flex-1 bg-slate-950/50 p-4 rounded-xl border border-white/5">
                        <div className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Next Periodic Check</div>
                        <div className="text-lg font-black text-white">{activeEmployee.nextCheck}</div>
                     </div>
                   </div>

                   {/* History sections Grid */}
                   <div className="grid grid-cols-2 gap-6">
                      
                      {/* Medical Exams */}
                      <div className="space-y-3">
                         <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2"><Stethoscope size={16} className="text-[#00D4FF]"/> Examination History</h3>
                         {employeeExams.length === 0 ? <p className="text-xs text-slate-500 italic">No exams recorded.</p> : (
                            <div className="space-y-2">
                               {employeeExams.map(ex => (
                                  <div key={ex.id} className="p-3 bg-slate-950/50 border border-white/5 rounded-xl text-sm">
                                     <div className="flex justify-between items-center mb-2">
                                        <div className="font-mono text-[10px] text-slate-500">{ex.id}</div>
                                        <div className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10">{ex.status}</div>
                                     </div>
                                     {ex.decision ? (
                                        <div className="font-bold text-white text-xs">Decision: {ex.decision}</div>
                                     ) : (
                                        <div className="text-slate-400 text-xs italic">Awaiting decision...</div>
                                     )}
                                  </div>
                               ))}
                            </div>
                         )}
                      </div>

                      {/* Lab Requests */}
                      <div className="space-y-3">
                         <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2"><FlaskConical size={16} className="text-pink-400"/> Laboratory Logistics</h3>
                         {employeeLabs.length === 0 ? <p className="text-xs text-slate-500 italic">No lab tests recorded.</p> : (
                            <div className="space-y-2">
                               {employeeLabs.map(lab => (
                                  <div key={lab.id} className="p-3 bg-slate-950/50 border border-white/5 rounded-xl text-sm">
                                     <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <div className="font-bold text-xs text-white">{lab.testType}</div>
                                            <div className="font-mono text-[10px] text-slate-500">{lab.createdDate}</div>
                                        </div>
                                        <div className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10">{lab.status}</div>
                                     </div>
                                     {lab.result ? (
                                        <div className="text-xs text-slate-300 bg-[#2563FF]/10 p-2 rounded border border-[#2563FF]/20 mt-2">
                                          {lab.result}
                                        </div>
                                     ) : null}
                                  </div>
                               ))}
                            </div>
                         )}
                      </div>

                   </div>

                   <div className="border-t border-white/5 pt-6 mt-6">
                      <h3 className="text-sm font-bold text-slate-300 flex items-center gap-2 mb-4"><ShieldAlert size={16} className="text-rose-400"/> Legal & Compliance Alerts</h3>
                      {employeeCases.length === 0 ? (
                         <div className="p-4 bg-emerald-500/5 items-center flex gap-3 rounded-lg border border-emerald-500/10">
                            <CheckCircle2 size={16} className="text-emerald-500" />
                            <span className="text-xs text-emerald-100">No active legal or compliance hold cases. Worker is clear for standard operations.</span>
                         </div>
                      ) : (
                         <div className="space-y-3">
                            {employeeCases.map(c => (
                               <div key={c.id} className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl">
                                  <div className="flex justify-between items-center mb-3">
                                     <div className="font-bold text-rose-400 text-sm">Legal Review Case: {c.id}</div>
                                     <span className="px-2 py-0.5 bg-rose-500/20 text-rose-300 rounded text-[10px] font-bold uppercase">{c.status}</span>
                                  </div>
                                  {c.messages.length > 0 ? (
                                      <div className="space-y-2 mt-2">
                                        {c.messages.map((m, idx) => (
                                           <div key={idx} className="bg-slate-950 p-2 rounded text-xs border border-white/5">
                                              <span className="font-bold text-[#00D4FF]">{m.sender}:</span> <span className="text-slate-300">{m.text}</span>
                                           </div>
                                        ))}
                                      </div>
                                  ) : (
                                      <div className="text-xs text-slate-400 italic">Case opened. Awaiting legal counsel input.</div>
                                  )}
                               </div>
                            ))}
                         </div>
                      )}
                   </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </DashboardLayout>
  );
}
