import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { Users, FlaskConical, Activity, Clock, ArrowRight, CheckCircle2, AlertCircle, Stethoscope } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '@/src/store.ts';
import { StatCard } from '@/src/components/ui/Card.tsx';
import { Badge, statusToBadge } from '@/src/components/ui/Badge.tsx';
import { useNavigate } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

const volumeData = [
  { day: 'Mon', count: 12 }, { day: 'Tue', count: 18 }, { day: 'Wed', count: 15 },
  { day: 'Thu', count: 22 }, { day: 'Fri', count: 19 },
];

export default function DoctorDashboard() {
  const { employees, medicalExams, labRequests, submitDecision } = useStore();
  const navigate = useNavigate();

  const t = useT();
  const patients          = employees.map(emp => ({ ...emp, latestExam: medicalExams.find(e => e.employeeId === emp.id) }));
  const pendingLab        = labRequests.filter(l => l.status === 'Pending');
  const awaitingDecisions = medicalExams.filter(e => e.status === 'Reviewing');

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-6 animate-fade-up">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.doctorDashTitle}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">{t.doctorDashSub}</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => navigate('/doctor/patients')} className="btn btn-secondary">
              <Users size={14} /> {t.viewPatients}
            </button>
            <button onClick={() => navigate('/doctor/medical-decisions')} className="btn btn-primary">
              <CheckCircle2 size={14} /> {t.pendingDecisions}
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label={t.activePatients}    value={employees.length}           icon={Users}       accentColor="blue" />
          <StatCard label={t.pendingLab}       value={pendingLab.length}          icon={FlaskConical} accentColor="amber" />
          <StatCard label={t.awaitingDecision} value={awaitingDecisions.length}   icon={Activity}    accentColor="purple" />
          <StatCard label={t.todaysReviews}    value={4}                          icon={Clock}       accentColor="cyan" />
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Patient list */}
          <div className="lg:col-span-2 card overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Users size={15} className="text-blue-400" /> {t.patientOverview}
              </h3>
              <button onClick={() => navigate('/doctor/patients')}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {patients.slice(0, 6).map(p => (
                <div key={p.id}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.02] transition-colors cursor-pointer"
                  onClick={() => navigate('/doctor/patients')}>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/10 flex items-center justify-center text-cyan-400 text-sm font-bold">
                      {p.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{p.name}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{p.role} · {p.company}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.latestExam && (
                      <span className="text-[10px] text-[var(--text-muted)] font-mono">
                        Exam: {p.latestExam.status}
                      </span>
                    )}
                    <Badge variant={statusToBadge(p.status)}>{p.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Volume chart */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1">Patient Volume</h3>
            <p className="text-xs text-[var(--text-muted)] mb-4">This week's consultations</p>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={volumeData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="docGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#06b6d4" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '10px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="count" stroke="#06b6d4" strokeWidth={2.5} fill="url(#docGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Quick stats */}
            <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2">
              {[
                { label: 'Fit',     count: employees.filter(e => e.status === 'Fit').length,   color: 'bg-emerald-400' },
                { label: 'Unfit',   count: employees.filter(e => e.status === 'Unfit').length, color: 'bg-rose-400' },
                { label: 'Pending', count: employees.filter(e => e.status.includes('Pending') || e.status.includes('Waiting')).length, color: 'bg-amber-400' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-2 text-xs">
                  <span className={`w-2 h-2 rounded-full ${s.color}`} />
                  <span className="text-[var(--text-muted)] flex-1">{s.label}</span>
                  <span className="font-semibold text-[var(--text-secondary)]">{s.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pending lab requests */}
        {pendingLab.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <AlertCircle size={15} className="text-amber-400" /> {t.labRequestsOverview}
              </h3>
              <button onClick={() => navigate('/doctor/lab-requests')}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {pendingLab.slice(0, 4).map(req => (
                <div key={req.id} className="flex items-center justify-between px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center">
                      <FlaskConical size={14} className="text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{req.patientName}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{req.testType} · {req.laboratoryName}</p>
                    </div>
                  </div>
                  <Badge variant={req.priority === 'Emergency' ? 'emergency' : req.priority === 'High' ? 'high' : 'pending'}>
                    {req.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Awaiting decisions */}
        {awaitingDecisions.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--text-primary)] flex items-center gap-2">
                <Stethoscope size={15} className="text-purple-400" /> {t.pendingDecisions}
              </h3>
              <button onClick={() => navigate('/doctor/medical-decisions')}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                Review all <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-[var(--border-subtle)]">
              {awaitingDecisions.slice(0, 3).map(exam => {
                const patient = employees.find(e => e.id === exam.employeeId);
                return (
                  <div key={exam.id} className="flex items-center justify-between px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-xl bg-purple-500/15 flex items-center justify-center text-purple-400 text-xs font-bold">
                        {patient?.name.charAt(0) ?? '?'}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">{patient?.name}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">Exam #{exam.id} · Lab results ready</p>
                      </div>
                    </div>
                    <button
                      onClick={() => submitDecision(exam.id, 'Fit to work')}
                      className="btn btn-primary btn-sm">
                      Review
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
