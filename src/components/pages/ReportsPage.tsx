import { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { Role } from '@/src/types.ts';
import { useStore } from '@/src/store.ts';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Download, TrendingUp, Users, FlaskConical, ShieldCheck, FileText } from 'lucide-react';
import { StatCard } from '@/src/components/ui/Card.tsx';
import { PdfExportButton } from '@/src/components/PdfExport.tsx';
import { useT } from '@/src/i18n.ts';

const COLORS = ['#10b981', '#f59e0b', '#f43f5e', '#3b82f6'];

const months = ['Jan','Feb','Mar','Apr','May'];

export default function ReportsPage({ role }: { role: string }) {
  const r = role as Role;
  const t = useT();
  const { employees, medicalExams, labRequests, certificates } = useStore();
  const [period, setPeriod] = useState<'week'|'month'|'quarter'>('month');

  const fitCount     = employees.filter(e => e.status === 'Fit').length;
  const unfitCount   = employees.filter(e => e.status === 'Unfit').length;
  const pendingCount = employees.filter(e => !['Fit','Unfit'].includes(e.status)).length;
  const labDone      = labRequests.filter(l => l.status === 'Result Uploaded' || l.status === 'Reviewed').length;

  const statusData = [
    { name: t.fit,     value: fitCount,     color: '#10b981' },
    { name: t.unfit,   value: unfitCount,   color: '#f43f5e' },
    { name: t.pending, value: pendingCount, color: '#f59e0b' },
  ];

  const riskData = [
    { label: t.low,    count: employees.filter(e => e.riskLevel === 'Low').length },
    { label: t.medium, count: employees.filter(e => e.riskLevel === 'Medium').length },
    { label: t.high,   count: employees.filter(e => e.riskLevel === 'High').length },
  ];

  const trendData = months.map((m, i) => ({
    month: m,
    compliance: 88 + i * 2.2,
    exams: 30 + i * 12,
    certificates: 8 + i * 3,
  }));

  const handleExport = () => {
    const data = { generated: new Date().toISOString(), employees, medicalExams, labRequests, certificates };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `userhealth_report_${new Date().toISOString().split('T')[0]}.json`;
    a.click(); URL.revokeObjectURL(url);
  };

  return (
    <DashboardLayout role={r}>
      <div className="space-y-6 animate-fade-up">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.reportsAnalytics}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">{t.workforceOverview}</p>
          </div>
          <div className="flex gap-2 items-center">
            <div className="flex gap-1 p-1 rounded-xl" style={{ background: 'var(--bg-elevated)' }}>
              {(['week','month','quarter'] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${period === p ? 'bg-blue-500 text-white' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}>
                  {p === 'week' ? t.week : p === 'month' ? t.month : t.quarter}
                </button>
              ))}
            </div>
            <PdfExportButton contentId="reports-pdf-content" filename="userhealth_report" label={t.exportPdf} />
            <button onClick={handleExport} className="btn btn-secondary btn-sm">
              <Download size={13} /> {t.exportJson}
            </button>
          </div>
        </div>

        {/* PDF-exportable section */}
        <div id="reports-pdf-content">

        {/* KPI stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label={t.totalEmployees} value={employees.length}     icon={Users}       accentColor="blue" />
          <StatCard label={t.complianceRate} value={`${employees.length > 0 ? ((fitCount/employees.length)*100).toFixed(1) : 0}%`} icon={ShieldCheck} accentColor="green" />
          <StatCard label={t.labTestsDone}  value={labDone}             icon={FlaskConical} accentColor="cyan" />
          <StatCard label={t.certificatesIssued} value={certificates.length} icon={FileText} accentColor="purple" />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

          {/* Compliance trend */}
          <div className="lg:col-span-2 card p-5">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp size={15} className="text-blue-400" />
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.complianceTrend2}</h3>
            </div>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="repGrad1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="repGrad2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%"  stopColor="#10b981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                  <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '10px', fontSize: '12px' }} />
                  <Area type="monotone" dataKey="compliance"  stroke="#3b82f6" strokeWidth={2.5} fill="url(#repGrad1)" name="Compliance %" />
                  <Area type="monotone" dataKey="exams"       stroke="#10b981" strokeWidth={2}   fill="url(#repGrad2)" name="Exams" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Status donut */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-5">{t.healthStatusDist}</h3>
            <div className="h-36">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" innerRadius={38} outerRadius={60} dataKey="value" paddingAngle={3}>
                    {statusData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '10px', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 space-y-1.5">
              {statusData.map(s => (
                <div key={s.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                  <span className="text-[var(--text-muted)] flex-1">{s.name}</span>
                  <span className="font-semibold text-[var(--text-secondary)]">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Risk distribution bar */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-5">{t.riskDistribution2}</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: '10px', fontSize: '12px' }} />
                <Bar dataKey="count" radius={[6,6,0,0]}>
                  {riskData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        </div>{/* end reports-pdf-content */}
      </div>
    </DashboardLayout>
  );
}
