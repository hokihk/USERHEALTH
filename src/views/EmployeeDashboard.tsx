import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { Calendar, Stethoscope, FileText, ShieldCheck, Clock, CheckCircle2, AlertTriangle, User, ArrowRight, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '@/src/store.ts';
import { StatCard } from '@/src/components/ui/index.ts';
import { Badge, statusToBadge } from '@/src/components/ui/Badge.tsx';
import { useNavigate } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

export default function EmployeeDashboard() {
  const { employees, appointments, notifications, currentUser } = useStore();
  const navigate = useNavigate();
  const t = useT();
  const me = employees.find(e => e.email === currentUser?.email) ?? employees[0];
  const activityData = appointments.filter(a => a.employeeId === me?.id).slice(0, 7).map((a, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i % 7],
    score: 70 + Math.floor(i * 4)
  }));
  const myAppointments = appointments.filter(a => a.employeeId === me?.id);
  const unread = notifications.filter(n => !n.read).length;

  return (
    <DashboardLayout role="employee">
      <div className="space-y-6 animate-fade-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.empDashTitle}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {t.empDashSub}
            </p>
          </div>
          <button onClick={() => navigate('/employee/appointments')} className="btn btn-primary">
            <Calendar size={15} /> {t.bookAppointment}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label={t.myHealthStatus}  value={me?.status ?? 'N/A'} icon={ShieldCheck} accentColor="green"
            subtitle={me?.status === 'Fit' ? t.fit : t.pending} />
          <StatCard label={t.myNextCheck}    value={me?.nextCheck ?? '—'} icon={Calendar}    accentColor="blue" />
          <StatCard label={t.myAppointments} value={myAppointments.length} icon={Clock}     accentColor="cyan" />
          <StatCard label={t.notifications}  value={unread}               icon={Activity}    accentColor="amber" />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Health profile card */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.healthProfile}</h3>
              <Badge variant={statusToBadge(me?.status ?? '')}>{me?.status}</Badge>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg">
                {me?.name.charAt(0) ?? 'E'}
              </div>
              <div>
                <p className="font-semibold text-[var(--text-primary)] text-sm">{me?.name}</p>
                <p className="text-xs text-[var(--text-muted)]">{me?.role}</p>
                <p className="text-xs text-[var(--text-muted)]">{me?.company}</p>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[var(--border-subtle)]">
              {[
                { label: t.myDepartment, value: me?.department ?? '—' },
                { label: t.riskLevel,    value: me?.riskLevel ?? '—' },
                { label: t.myLastExam,   value: me?.lastExamDate ?? '—' },
                { label: t.myNextCheck,  value: me?.nextCheck ?? '—' },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between text-xs">
                  <span className="text-[var(--text-muted)]">{item.label}</span>
                  <span className="text-[var(--text-secondary)] font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity trend */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.weeklyActivityScore}</h3>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.healthWellnessTracking}</p>
              </div>
              <span className="text-2xl font-bold text-emerald-400">85</span>
            </div>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="empGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10b981" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} domain={[50, 100]} />
                  <Tooltip
                    contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '10px', fontSize: '12px' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#10b981" strokeWidth={2.5} fill="url(#empGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Upcoming appointments */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.myAppointments}</h3>
            <button onClick={() => navigate('/employee/appointments')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
              {t.viewAll} <ArrowRight size={12} />
            </button>
          </div>

          {myAppointments.length === 0 ? (
            <div className="text-center py-8 text-[var(--text-muted)] text-sm">
              <Calendar size={28} className="mx-auto mb-2 opacity-30" />
              {t.noAppointmentsScheduled}
            </div>
          ) : (
            <div className="space-y-3">
              {myAppointments.slice(0, 3).map(apt => (
                <div key={apt.id} className="flex items-center justify-between p-3 rounded-xl"
                     style={{ background: 'var(--bg-elevated)' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-blue-500/15 flex items-center justify-center text-blue-400">
                      <Stethoscope size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{apt.doctor}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{new Date(apt.date).toLocaleString()}</p>
                    </div>
                  </div>
                  <Badge variant="pending">Scheduled</Badge>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Medical history */}
        {me?.medicalHistory && me.medicalHistory.length > 0 && (
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Medical History Notes</h3>
            <ul className="space-y-2">
              {me.medicalHistory.map((note, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
                  <CheckCircle2 size={13} className="text-emerald-400 mt-0.5 shrink-0" />
                  {note}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
