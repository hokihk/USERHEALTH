import React from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  User, Shield, Award, AwardIcon, CheckCircle2, Building,
  MapPin, Phone, Mail, FileText, Globe, Sparkles
} from 'lucide-react';

export default function ProfilePage() {
  const { doctors } = useStore();
  const t = useT();
  const doctor = doctors[0];
  const doctorName = doctor ? doctor.name : 'Attending Physician';
  const initials = doctorName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4 text-left">
        {/* Profile Card Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl relative overflow-hidden text-white flex flex-col md:flex-row gap-6 items-center">
          <div className="absolute right-0 top-0 opacity-10 select-none font-black text-[120px] pointer-events-none tracking-tighter">
            MD
          </div>

          <div className="w-24 h-24 bg-white/10 rounded-2xl border-2 border-white/20 flex items-center justify-center font-black text-3xl uppercase tracking-tighter shadow-xl shrink-0">
            {initials}
          </div>

          <div className="space-y-1.5 text-center md:text-left">
            <h1 className="text-3xl font-black tracking-tight">{doctorName}</h1>
            <p className="text-sm text-blue-100 font-semibold font-mono">{t.licenseNumber}: OHS-MD-59837-A &bull; {t.chiefMedicalOfficer}</p>
            <div className="flex flex-wrap gap-2.5 justify-center md:justify-start pt-1 text-xs">
              <span className="bg-white/10 px-2.5 py-0.5 rounded-lg border border-white/10 font-bold uppercase">
                {t.occupationalExpert}
              </span>
              <span className="bg-white/10 px-2.5 py-0.5 rounded-lg border border-white/10 font-bold uppercase">
                {t.toxicologyExpert}
              </span>
            </div>
          </div>
        </div>

        {/* Credentials and Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-slate-900 border border-white/10 rounded-3xl p-8 shadow-2xl space-y-6">
            <h3 className="text-lg font-bold text-white border-b border-white/5 pb-3">{t.professionalBio}</h3>
            
            <p className="text-sm text-slate-300 leading-relaxed leading-normal">
              Director of the Occupational Safety Advisory Board. Holds advanced certification in chemical toxicological screenings, pulmonary spirometry, and workforce epidemiological assessments. Clinical work focuses on isolating exposed workforce groups from industrial hazards.
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">{t.clinicalAffiliations}</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="p-4 bg-slate-950 rounded-xl border border-white/5 flex gap-3 items-center">
                  <Building size={18} className="text-blue-400" />
                  <div>
                    <span className="font-semibold text-white block">Apex Health Diagnostic Academy</span>
                    <span className="text-slate-500 text-xs">Senior Advisory Faculty</span>
                  </div>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-white/5 flex gap-3 items-center">
                  <Shield size={18} className="text-emerald-400" />
                  <div>
                    <span className="font-semibold text-white block">National Toxicology Registry Commission</span>
                    <span className="text-slate-500 text-xs">Accredited Physician Seal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Licensing and stamp verification */}
          <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-5">
            <h3 className="text-base font-bold text-white border-b border-white/5 pb-2">{t.certificationsSeals}</h3>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-600/10 text-blue-400 rounded-xl shrink-0 border border-blue-500/15">
                  <Award size={18} />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-white block uppercase">{t.boardCertified}</span>
                  <span className="text-[11px] text-slate-500">Board renewal executed 2026. Code OHS-92</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-600/10 text-emerald-400 rounded-xl shrink-0 border border-emerald-500/15">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-white block uppercase">{t.digitalStampActive}</span>
                  <span className="text-[11px] text-slate-500">Signature keys stored on isolated crypto-chip.</span>
                </div>
              </div>

              <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 space-y-1 text-xs">
                <span className="font-bold text-slate-300 block">Digital Verification Stamp Block</span>
                <span className="text-[10px] text-slate-500 font-mono break-all font-semibold">
                  SHA-256://8c93a0df4721ac63188d22c9b36ea71e0a9693bc2f68b2098dca
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
