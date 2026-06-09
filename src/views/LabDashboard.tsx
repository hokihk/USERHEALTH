import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { FlaskConical, Clock, CheckCircle2, UploadCloud, ArrowRight, AlertTriangle, Activity } from 'lucide-react';
import { useStore } from '@/src/store.ts';
import { StatCard } from '@/src/components/ui/Card.tsx';
import { Badge, statusToBadge } from '@/src/components/ui/Badge.tsx';
import { useNavigate } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

const priorityBadge = (p: string) => {
  if (p === 'Emergency') return 'emergency';
  if (p === 'High') return 'high';
  if (p === 'Medium') return 'medium';
  return 'low';
};

export default function LabDashboard() {
  const { labRequests, uploadLabResult } = useStore();
  const navigate = useNavigate();

  const t = useT();
  const pending   = labRequests.filter(r => r.status === 'Pending');
  const inProg    = labRequests.filter(r => r.status === 'In Progress');
  const completed = labRequests.filter(r => r.status === 'Result Uploaded' || r.status === 'Reviewed');
  const emergency = labRequests.filter(r => r.priority === 'Emergency');

  return (
    <DashboardLayout role="lab">
      <div className="space-y-6 animate-fade-up">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.labDashTitle}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">{t.labDashSub}</p>
          </div>
          <button onClick={() => navigate('/lab/requests')} className="btn btn-primary">
            <UploadCloud size={15} /> {t.upload}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label={t.pendingTests}     value={pending.length}   icon={FlaskConical}  accentColor="blue" />
          <StatCard label={t.inProgressTests} value={inProg.length}    icon={Activity}      accentColor="amber" />
          <StatCard label={t.completedToday}  value={completed.length} icon={CheckCircle2}  accentColor="green" />
          <StatCard label={t.urgentTests}     value={emergency.length} icon={AlertTriangle} accentColor="rose" />
        </div>

        {/* Request table */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">Recent Requests</h3>
            <button onClick={() => navigate('/lab/requests')}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1">
              View all <ArrowRight size={12} />
            </button>
          </div>

          {labRequests.length === 0 ? (
            <div className="text-center py-12 text-[var(--text-muted)] text-sm">
              <FlaskConical size={30} className="mx-auto mb-2 opacity-30" />
              No lab requests
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="table-base">
                <thead>
                  <tr>
                    <th>{t.patient}</th>
                    <th>{t.testType}</th>
                    <th>{t.laboratory}</th>
                    <th>{t.priority}</th>
                    <th>{t.status}</th>
                    <th>{t.requestedDate}</th>
                    <th>{t.edit}</th>
                  </tr>
                </thead>
                <tbody>
                  {labRequests.slice(0, 8).map(req => (
                    <tr key={req.id}>
                      <td>
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-violet-500/15 flex items-center justify-center text-violet-400 text-xs font-bold">
                            {req.patientName.charAt(0)}
                          </div>
                          <span className="font-medium text-[var(--text-primary)] text-xs">{req.patientName}</span>
                        </div>
                      </td>
                      <td className="text-xs">{req.testType}</td>
                      <td className="text-xs">{req.laboratoryName}</td>
                      <td><Badge variant={priorityBadge(req.priority) as any}>{req.priority}</Badge></td>
                      <td><Badge variant={statusToBadge(req.status)}>{req.status}</Badge></td>
                      <td className="font-mono text-xs">{req.createdDate}</td>
                      <td>
                        {req.status === 'Pending' || req.status === 'In Progress' ? (
                          <button
                            onClick={() => uploadLabResult(req.id, `Analysis complete. Reference range normal for ${req.testType}.`)}
                            className="btn btn-secondary btn-sm">
                            Upload
                          </button>
                        ) : (
                          <span className="text-xs text-[var(--text-muted)]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Upload zone */}
        <div className="card p-5">
          <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-3">Secure File Upload</h3>
          <div className="border-2 border-dashed border-[var(--border-default)] rounded-xl p-8 text-center hover:border-blue-500/50 transition-colors cursor-pointer"
               onClick={() => navigate('/lab/requests')}>
            <UploadCloud size={28} className="mx-auto mb-2 text-[var(--text-muted)]" />
            <p className="text-sm text-[var(--text-secondary)] font-medium">Drop lab result files here</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">PDF, DOCX, JPG up to 25MB · HIPAA-secured</p>
            <button className="btn btn-primary btn-sm mt-4">Browse Files</button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
