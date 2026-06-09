import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { Scale, MessageSquare, FileText, AlertTriangle, Clock, ShieldCheck, ArrowRight, Plus } from 'lucide-react';
import { useStore } from '@/src/store.ts';
import { StatCard } from '@/src/components/ui/Card.tsx';
import { Badge } from '@/src/components/ui/Badge.tsx';
import { useNavigate } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

export default function LawyerDashboard() {
  const { legalCases, employees, startLegalCase } = useStore();
  const navigate = useNavigate();

  const t = useT();
  const openCases   = legalCases.filter(c => c.status === 'Open');
  const closedCases = legalCases.filter(c => c.status === 'Closed');

  const getCaseEmployee = (employeeId: string) =>
    employees.find(e => e.id === employeeId);

  return (
    <DashboardLayout role="lawyer">
      <div className="space-y-6 animate-fade-up">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.lawyerDashTitle}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {t.lawyerDashSub}
              <span className="ml-2 badge badge-info">Confidential</span>
            </p>
          </div>
          <button onClick={() => navigate('/lawyer/consultations')} className="btn btn-primary">
            <Plus size={15} /> {t.newConsultation}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label={t.activeCasesCount}  value={openCases.length}   icon={Scale}       accentColor="amber" />
          <StatCard label={t.resolvedCases}     value={closedCases.length} icon={ShieldCheck} accentColor="green" />
          <StatCard label={t.totalCases}        value={legalCases.length}  icon={FileText}    accentColor="blue" />
          <StatCard label={t.pendingConsult}    value={openCases.reduce((s,c) => s + c.messages.length, 0)} icon={MessageSquare} accentColor="purple" />
        </div>

        {/* Cases grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Active cases */}
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.activeCases}</h3>
              <button onClick={() => navigate('/lawyer/consultations')}
                className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
                View all <ArrowRight size={12} />
              </button>
            </div>

            {openCases.length === 0 ? (
              <div className="text-center py-12 text-[var(--text-muted)] text-sm">
                <Scale size={28} className="mx-auto mb-2 opacity-30" />
                No open cases
              </div>
            ) : (
              <div className="divide-y divide-[var(--border-subtle)]">
                {openCases.slice(0, 5).map(c => {
                  const emp = getCaseEmployee(c.employeeId);
                  return (
                    <div key={c.id} className="px-5 py-3.5 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-amber-500/15 flex items-center justify-center text-amber-400 text-xs font-bold">
                          {emp?.name.charAt(0) ?? '?'}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-primary)]">{emp?.name ?? 'Unknown'}</p>
                          <p className="text-[11px] text-[var(--text-muted)]">{emp?.role ?? '—'} · {emp?.company ?? '—'}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-[var(--text-muted)] font-mono">{c.messages.length} msg</span>
                        <Badge variant="pending">Open</Badge>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Recent consultation */}
          <div className="card p-5 space-y-4">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Recent Consultation</h3>

            {openCases.length === 0 || openCases[0].messages.length === 0 ? (
              <div className="text-center py-8 text-[var(--text-muted)] text-sm">
                <MessageSquare size={28} className="mx-auto mb-2 opacity-30" />
                No messages yet
              </div>
            ) : (
              <div className="space-y-3">
                {openCases[0].messages.slice(-3).map((msg, i) => (
                  <div key={i} className={`flex ${msg.sender === 'lawyer' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-xs leading-relaxed ${
                      msg.sender === 'lawyer'
                        ? 'bg-blue-500/20 text-blue-100'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                    }`}>
                      <p className="font-semibold mb-0.5 text-[10px] uppercase tracking-wider opacity-60">{msg.sender}</p>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button onClick={() => navigate('/lawyer/consultations')} className="btn btn-secondary w-full btn-sm">
              Open Consultation Interface
            </button>
          </div>
        </div>

        {/* High-risk employees needing legal review */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">Employees Requiring Legal Review</h3>
          <div className="space-y-2">
            {employees.filter(e => e.status === 'Unfit' || e.riskLevel === 'High').map(emp => (
              <div key={emp.id} className="flex items-center justify-between p-3 rounded-xl"
                   style={{ background: 'var(--bg-elevated)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-rose-500/15 flex items-center justify-center text-rose-400 text-xs font-bold">
                    {emp.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-primary)]">{emp.name}</p>
                    <p className="text-[11px] text-[var(--text-muted)]">{emp.company}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={emp.riskLevel?.toLowerCase() as any}>{emp.riskLevel} Risk</Badge>
                  <button onClick={() => startLegalCase(emp.id)} className="btn btn-secondary btn-sm">
                    Open Case
                  </button>
                </div>
              </div>
            ))}
            {employees.filter(e => e.status === 'Unfit' || e.riskLevel === 'High').length === 0 && (
              <p className="text-sm text-center text-[var(--text-muted)] py-4">No employees require legal review</p>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
