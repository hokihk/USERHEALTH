import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion, AnimatePresence } from 'motion/react';
import { useStore, Employee, MedicalExam } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  FileText, Search, Printer, CheckCircle2, AlertTriangle, ShieldCheck,
  Download, Calendar, Award, Building, Sparkles, AlertCircle, RefreshCw, Signature
} from 'lucide-react';
import { PdfExportButton } from '@/src/components/PdfExport.tsx';

export default function HealthCertificatesPage() {
  const { employees, medicalExams } = useStore();
  const t = useT();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(medicalExams.find(ex => ex.status === 'Completed')?.employeeId || employees[0]?.id || null);

  // Filter patients
  const certifiedPatients = employees.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedPatient = employees.find(p => p.id === selectedPatientId);
  const selectedExam = selectedPatient ? medicalExams.find(ex => ex.employeeId === selectedPatient.id && ex.status === 'Completed') : null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4 print:p-0">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 print:hidden">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Award className="text-blue-500" size={36}/> {t.certificates}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Generate, preview, and print legally binding Occupational Fitness to Work Clearances under state standards.
            </p>
          </div>
        </div>

        {/* Master Selector / Preview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Master Panel: Selector */}
          <div className="lg:col-span-5 bg-slate-900 border border-white/10 rounded-3xl p-6.5 shadow-2xl space-y-4 print:hidden">
            <h3 className="text-lg font-bold text-white mb-2">Patient Files</h3>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
              <input 
                type="text" 
                placeholder="Search certified patients..." 
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/80 border border-white/15 focus:border-blue-500 rounded-xl text-xs text-white focus:outline-none transition-all" 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {certifiedPatients.map(p => {
                const exam = medicalExams.find(ex => ex.employeeId === p.id && ex.status === 'Completed');
                const isSelected = selectedPatientId === p.id;

                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatientId(p.id)}
                    className={`w-full p-4 rounded-2xl flex items-center justify-between border transition text-left ${
                      isSelected 
                        ? 'bg-slate-950 border-blue-500/50 shadow-md shadow-blue-500/10' 
                        : 'bg-slate-950/40 border-white/5 hover:border-white/10'
                    }`}
                  >
                    <div className="space-y-1">
                      <p className="font-semibold text-sm text-white">{p.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">{p.role}</p>
                    </div>
                    <div className="text-right">
                      {exam ? (
                        <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-extrabold leading-none ${p.status === 'Fit' ? 'bg-emerald-500/15 border border-emerald-500/20 text-emerald-400' : 'bg-rose-500/15 border border-rose-500/20 text-rose-400'}`}>
                          {p.status === 'Fit' ? 'FIT-CERTIFIED' : 'UNFIT-BARRED'}
                        </span>
                      ) : (
                        <span className="inline-block px-2.5 py-0.5 rounded text-[10px] bg-amber-500/15 border border-amber-500/20 text-amber-400 font-bold leading-none">
                          EXAM PENDING
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Certificate Card Render Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex justify-between items-center print:hidden">
              <h3 className="text-lg font-bold text-white">Certificate Preview</h3>
              <div className="flex items-center gap-2">
                {selectedPatient && (
                  <PdfExportButton
                    contentId={`cert-preview-${selectedPatient.id}`}
                    filename={`certificate_${selectedPatient.name.replace(/\s+/g, '_')}`}
                    label="Download PDF"
                  />
                )}
                <button
                  onClick={handlePrint}
                  className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition flex items-center gap-1.5 text-xs font-bold"
                >
                  <Printer size={15} /> Print
                </button>
              </div>
            </div>

            {selectedPatient && (
              <div id={`cert-preview-${selectedPatient.id}`} className="bg-white text-slate-950 p-8 lg:p-12 rounded-[2rem] border-4 border-slate-900 shadow-2xl relative space-y-8 select-none overflow-hidden max-w-2xl mx-auto print:shadow-none print:border-none print:m-0 print:p-4">
                {/* Security Border Accent */}
                <div className="absolute inset-4 border-2 border-slate-200 pointer-events-none rounded-[1.5rem]" />
                <div className="absolute inset-5 border border-slate-100 pointer-events-none rounded-[1.4rem]" />

                {/* Left Seal Watermark */}
                <div className="absolute right-12 bottom-20 text-[100px] text-slate-100 font-mono font-bold select-none opacity-30 select-none pointer-events-none">
                  SEALED
                </div>

                {/* Certificate Heading */}
                <div className="text-center relative space-y-2 mt-4">
                  <h3 className="text-xs font-bold tracking-[0.25em] uppercase text-blue-800">State Occupational Health & Safety</h3>
                  <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 uppercase">Certificate of Fitness</h1>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest leading-none">Reference: OHS-DF-{selectedPatient.id}-2026</p>
                </div>

                {/* Main Content Declaration */}
                <div className="space-y-4 text-center mt-6 text-sm text-slate-700 px-4">
                  <p className="leading-relaxed">
                    This is official certification that physical and medical assessments have been legally executed on this day by the authorized clinical physician for:
                  </p>

                  <div className="py-4 border-y border-slate-100 my-4">
                    <h2 className="text-2xl font-black text-slate-900">{selectedPatient.name}</h2>
                    <p className="text-xs text-slate-500 font-mono mt-1 font-semibold tracking-wide">
                      Vocation: {selectedPatient.role} | Employer: {selectedPatient.company || 'Enterprise Partner'}
                    </p>
                  </div>

                  {selectedExam ? (
                    <div className="space-y-4">
                      <p className="leading-relaxed">
                        Following analysis of biochemical tests, clinical toxicological values, and physical stress spirometry, the employee is adjudged as:
                      </p>

                      <div className={`p-4 rounded-2xl border text-center font-black text-xl tracking-wider uppercase inline-block mx-auto min-w-[240px] ${
                        selectedPatient.status === 'Fit' 
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700' 
                          : 'bg-rose-500/10 border-rose-500/30 text-rose-700'
                      }`}>
                        {selectedPatient.status === 'Fit' ? '★ FIT FOR LABOUR ★' : '⚠ UNFIT FOR ACTIVE FIELD ⚠'}
                      </div>

                      <p className="text-xs text-slate-500 italic mt-2 leading-relaxed">
                        Authorized limitations / restrictions: {selectedExam.decision === 'Fit to work' ? 'None (Full physical clearance registered).' : 'Physical workload constraints, immediate safety shield and monthly reviews suggested.'}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 py-6">
                      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-800 text-xs text-center max-w-sm mx-auto space-y-1">
                        <p className="font-bold flex items-center justify-center gap-1">
                          <AlertCircle size={14} /> Medical Evaluation Pending
                        </p>
                        <p className="text-slate-600">
                          Clearance signed documents cannot be compiled. This patient is pending mandatory occupational checkups.
                        </p>
                      </div>
                      <p className="text-[11px] text-slate-400 font-mono">
                        Requires Exam pipeline completion on the Patients or Exams workspace.
                      </p>
                    </div>
                  )}
                </div>

                {/* Expiry and Certifying Body Details */}
                <div className="grid grid-cols-2 gap-8 text-xs mt-12 pt-8 border-t border-slate-100 max-w-lg mx-auto relative">
                  {/* Left Column: Certifying Authority */}
                  <div className="space-y-3 text-left">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-slate-400 tracking-wider">{t.signingAuthority}</span>
                      <span className="font-extrabold text-slate-900 block mt-1 font-sans">{t.attendingPhysician}</span>
                      <span className="text-[10px] text-slate-500 leading-tight">Chief Medical Examiner</span>
                    </div>

                    <div className="pt-2">
                      <span className="block text-[9px] uppercase font-bold text-slate-400 tracking-wider">{t.validUntil}</span>
                      <span className="font-semibold text-slate-800 flex items-center gap-1 mt-1 font-mono">
                        <Calendar size={12} className="text-blue-600" />
                        {selectedPatient.status === 'Fit' ? selectedPatient.nextCheck : 'Suspended'}
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Physical Stamp & Signature Frame */}
                  <div className="flex flex-col items-end justify-between">
                    {/* Fake Stamp & QR Code */}
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-blue-600/5 rounded-2xl border-2 border-dashed border-blue-600/20 flex flex-col items-center justify-center text-blue-700 select-none">
                        <div className="text-[8px] font-black tracking-widest text-center uppercase leading-tight font-sans">
                          OH&S<br/>CLINIC
                        </div>
                        <div className="text-[6px] text-slate-400 font-mono mt-1 font-bold">VERIFIED</div>
                      </div>
                    </div>

                    <div className="text-right border-t border-slate-300 w-full pt-2 mt-4">
                      <span className="text-[9px] uppercase font-bold text-slate-400 block pb-1">{t.electronicSignature}</span>
                      <span className="font-mono text-xs italic font-black text-slate-900 tracking-tight flex items-center justify-end gap-1">
                        {t.attendingPhysician} <ShieldCheck size={12} className="text-emerald-500 inline" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
