import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, Appointment, Employee } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Calendar, Search, Filter, Clock, User, Plus, X,
  ChevronRight, CalendarDays, CheckCircle2, UserCheck, Trash2
} from 'lucide-react';

export default function AppointmentsPage() {
  const { appointments, employees, doctors, bookAppointment } = useStore();
  const t = useT();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // New appointment form states
  const [patientId, setPatientId] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('10:00');

  // Filter schedules
  const filteredAppointments = appointments.filter(app => {
    const patient = employees.find(e => e.id === app.employeeId);
    if (!patient) return false;
    return patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
           app.doctor.toLowerCase().includes(searchTerm.toLowerCase()) || 
           app.id.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientId || !doctorName || !appointmentDate || !appointmentTime) return;
    
    const combinedDateTime = `${appointmentDate}T${appointmentTime}:00Z`;
    bookAppointment(patientId, doctorName, combinedDateTime);
    setIsModalOpen(false);
    
    // reset form
    setPatientId('');
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Calendar className="text-blue-500" size={36}/> {t.appointments}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Schedule, track, and manage occupational health consultations, workplace reviews, and mandatory medical clearances.
            </p>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white font-extrabold px-5 py-3 rounded-2xl transition shadow-lg shadow-blue-600/25 flex items-center gap-2 text-sm"
          >
            <Plus size={18} /> Schedule Appointment
          </button>
        </div>

        {/* Filters */}
        <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18}/>
            <input 
              type="text" 
              placeholder="Search by Patient name, physician, or appointment ID..." 
              className="w-full pl-11 pr-4 py-3 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-2xl text-sm text-white focus:outline-none transition-all placeholder:text-slate-500" 
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-950 px-4 py-3 rounded-xl border border-white/5 font-mono">
            <CheckCircle2 size={14} className="text-emerald-500" />
            <span className="text-slate-300 font-bold">{appointments.length} Total Booked Consultations</span>
          </div>
        </div>

        {/* Dashboard Grid split into Calendar Cards & Booking Logs */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Appointment Board */}
          <div className="lg:col-span-2 bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2 border-b border-white/5 pb-4">
              <CalendarDays className="text-blue-500" size={20} /> Today & Upcoming Consultations
            </h3>

            <div className="space-y-4">
              {filteredAppointments.length === 0 ? (
                <div className="text-center py-12 text-slate-500 italic bg-slate-950 rounded-2xl border border-white/5 space-y-2">
                  <p>No appointments match the search terms.</p>
                  <p className="text-xs">Schedule a new consultation to display records here.</p>
                </div>
              ) : filteredAppointments.map(app => {
                const patient = employees.find(e => e.id === app.employeeId);
                const isUrgent = patient?.riskLevel === 'High';
                
                // Format date manually for robust display
                let formattedDate = app.date;
                try {
                  const d = new Date(app.date);
                  // Ensure we show something clear
                  formattedDate = d.toLocaleString('en-US', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
                } catch(e) {}

                return (
                  <div 
                    key={app.id}
                    className="flex flex-col md:flex-row md:items-center justify-between p-5 bg-slate-950 hover:bg-slate-950/80 rounded-2xl border border-white/5 hover:border-blue-500/30 transition gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-900 flex flex-col items-center justify-center border border-white/10 shrink-0 text-blue-400">
                        <Clock size={20} />
                      </div>
                      <div className="space-y-0.5">
                        <p className="font-semibold text-white text-base">{patient?.name}</p>
                        <p className="text-sm text-slate-400 font-mono">{patient?.role} &bull; <span className="text-slate-500">{patient?.company}</span></p>
                        <p className="text-xs text-slate-500 font-mono mt-1">Physician: {app.doctor} | Appointment Ref: {app.id}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:flex-col md:items-end gap-2.5">
                      <span className="text-xs font-mono font-bold text-blue-400 bg-blue-500/10 border border-blue-500/25 px-3 py-1 rounded-xl">
                        {formattedDate}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase ${isUrgent ? 'bg-rose-500/15 border border-rose-500/25 text-rose-400' : 'bg-emerald-500/15 border border-emerald-500/25 text-emerald-400'}`}>
                        {isUrgent ? 'Industrial High Risk Check' : 'Routine Baseline Check'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clinical Direct Booking Shortcuts / Scheduling Tips */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6.5 shadow-2xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-white/5 pb-3">Scheduling Guidelines</h3>
            
            <div className="space-y-4 text-xs text-slate-300 leading-relaxed">
              <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-2">
                <p className="font-bold text-white">1. Mandatory Periodic Recalls</p>
                <p className="text-slate-400">Employees working under hazardous chemical profiles must be scheduled for a medical check-up every 12 months.</p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-2">
                <p className="font-bold text-white">2. Pre-placement Screenings</p>
                <p className="text-slate-400">New employees require clinical check-ups completed prior to physical work deployment of critical duty assignments.</p>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-2">
                <p className="font-bold text-white">3. Medical Follow-up</p>
                <p className="text-slate-400">After any "Unfit to work" decision, scheduling is authorized within 30 days to review biometrics and assess recovery levels.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Consultation Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 text-left">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl text-white"
              >
                <div className="p-6 bg-slate-950 flex items-center justify-between border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <Calendar className="text-blue-500" size={24} />
                    <h3 className="font-bold text-lg">Schedule Consultation</h3>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="text-slate-500 hover:text-white transition p-1">
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Patient / Employee</label>
                    <select
                      required
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none focus:border-blue-500 text-sm"
                      value={patientId}
                      onChange={e => setPatientId(e.target.value)}
                    >
                      <option value="">-- Select Patient --</option>
                      {employees.map(emp => (
                        <option key={emp.id} value={emp.id}>
                          {emp.name} ({emp.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-bold uppercase block">Physician</label>
                    <select
                      className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none text-sm"
                      value={doctorName}
                      onChange={e => setDoctorName(e.target.value)}
                      required
                    >
                      <option value="">Select Doctor</option>
                      {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold uppercase block">Date</label>
                      <input 
                        type="date"
                        className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none text-sm"
                        value={appointmentDate}
                        onChange={e => setAppointmentDate(e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs text-slate-400 font-bold uppercase block">Time</label>
                      <input 
                        type="time"
                        className="w-full bg-slate-950 text-white border border-white/10 p-3 rounded-xl focus:outline-none text-sm animate-none"
                        value={appointmentTime}
                        onChange={e => setAppointmentTime(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl transition text-sm shadow-lg shadow-blue-500/20"
                  >
                    Confirm Appointment Schedule
                  </button>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardLayout>
  );
}
