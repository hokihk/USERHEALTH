import { useState } from 'react';
import { motion } from 'motion/react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { Role } from '@/src/types.ts';
import { useStore } from '@/src/store.ts';
import { User, Mail, Phone, MapPin, Building, Briefcase, Edit2, Save, X, Shield, Activity, Award } from 'lucide-react';
import { Badge, statusToBadge } from '@/src/components/ui/Badge.tsx';
import { useT } from '@/src/i18n.ts';

const roleGradients: Record<Role, string> = {
  admin: 'from-blue-500 to-indigo-600', doctor: 'from-cyan-500 to-teal-600',
  lab: 'from-violet-500 to-purple-600', lawyer: 'from-amber-500 to-orange-600',
  employee: 'from-emerald-500 to-green-600',
};
const roleLabelsEn: Record<Role, string> = {
  admin: 'System Administrator', doctor: 'Clinical Doctor',
  lab: 'Lab Technician', lawyer: 'Legal Counsel', employee: 'Employee',
};

export default function ProfilePage({ role }: { role: string }) {
  const r = role as Role;
  const t = useT();
  const roleLabels: Record<Role, string> = {
    admin: t.administrator, doctor: t.clinicalDoctor,
    lab: t.labTechnician, lawyer: t.legalCounsel, employee: t.employee,
  };
  const { employees, currentUser } = useStore();
  const emp = r === 'employee' ? (employees.find(e => e.email === currentUser?.email) ?? employees[0]) : null;
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name ?? emp?.name ?? roleLabelsEn[r]);
  const [email, setEmail] = useState(currentUser?.email ?? emp?.email ?? `${r}@userhealth.com`);

  return (
    <DashboardLayout role={r}>
      <div className="max-w-3xl mx-auto space-y-5 animate-fade-up">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.myProfile}</h1>

        {/* Cover + avatar */}
        <div className="card overflow-hidden">
          <div className={`h-28 bg-gradient-to-br ${roleGradients[r]} relative`}>
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
          </div>
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-8 mb-5">
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${roleGradients[r]} flex items-center justify-center text-white text-2xl font-bold shadow-xl ring-4 ring-[var(--bg-surface)]`}>
                {name.charAt(0)}
              </div>
              <button
                onClick={() => setEditing(v => !v)}
                className={`btn btn-sm ${editing ? 'btn-secondary' : 'btn-primary'}`}>
                {editing ? <><X size={13} /> {t.cancel}</> : <><Edit2 size={13} /> {t.edit}</>}
              </button>
            </div>

            {editing ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.fullName}</label>
                  <input className="input" value={name} onChange={e => setName(e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.email}</label>
                  <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <button onClick={() => setEditing(false)} className="btn btn-primary btn-sm">
                  <Save size={13} /> {t.save}
                </button>
              </div>
            ) : (
              <div>
                <h2 className="text-xl font-bold text-[var(--text-primary)]">{name}</h2>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{roleLabels[r]}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1">{email}</p>
              </div>
            )}
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Account info */}
          <div className="card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
              <User size={14} className="text-blue-400" /> {t.accountInfo}
            </h3>
            {[
              { icon: Mail, label: t.email, value: email },
              { icon: Briefcase, label: t.role, value: roleLabels[r] },
              { icon: Shield, label: t.accessLevel, value: roleLabels[r] },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <item.icon size={13} />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">{item.label}</p>
                  <p className="text-xs text-[var(--text-secondary)] font-medium">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* If employee role, show health info */}
          {r === 'employee' && emp && (
            <div className="card p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Activity size={14} className="text-emerald-400" /> {t.healthStatus}
              </h3>
              {[
                { label: t.status,    value: emp.status,          extra: <Badge variant={statusToBadge(emp.status)} className="ml-auto">{emp.status}</Badge> },
                { label: t.riskLevel, value: emp.riskLevel ?? '—' },
                { label: t.company,   value: emp.company ?? '—' },
                { label: t.management,value: emp.department ?? '—' },
                { label: t.lastExam,  value: emp.lastExamDate ?? '—' },
                { label: t.nextCheck, value: emp.nextCheck ?? '—' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">{item.label}</span>
                  {item.extra ?? <span className="text-[var(--text-secondary)] font-medium">{item.value}</span>}
                </div>
              ))}
            </div>
          )}

          {/* Security */}
          <div className={`card p-5 space-y-4 ${r !== 'employee' ? 'sm:col-span-2' : ''}`}>
            <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
              <Shield size={14} className="text-amber-400" /> {t.security}
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-primary)]">{t.password}</p>
                <p className="text-[11px] text-[var(--text-muted)]">{t.lastChanged}</p>
              </div>
              <button className="btn btn-secondary btn-sm">{t.changePassword}</button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-[var(--text-primary)]">{t.twoFactor}</p>
                <p className="text-[11px] text-[var(--text-muted)]">{t.twoFactorSub}</p>
              </div>
              <div className="w-10 h-5 bg-[var(--border-default)] rounded-full cursor-pointer relative">
                <div className="w-4 h-4 bg-white rounded-full absolute top-0.5 left-0.5 transition-transform" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
