import { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import { Badge, statusToBadge } from '@/src/components/ui/Badge.tsx';
import { Modal } from '@/src/components/ui/Modal.tsx';
import {
  ClipboardList, FlaskConical, Briefcase, FileText, Upload,
  Search, CheckCircle, Clock, AlertTriangle, MessageSquare, Plus,
  User, ChevronRight,
} from 'lucide-react';
import { format } from 'date-fns';

// ─────────────────────────────────────────────────────────────────────────────
// LAB: Requests Page
// ─────────────────────────────────────────────────────────────────────────────
export function LabRoleRequestsPage() {
  const { labRequests, uploadLabResult } = useStore();
  const t = useT();
  const [search, setSearch] = useState('');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [resultText, setResultText] = useState('');

  const filtered = labRequests.filter(r =>
    r.testType.toLowerCase().includes(search.toLowerCase()) ||
    r.patientName.toLowerCase().includes(search.toLowerCase())
  );

  const active = labRequests.find(r => r.id === activeId);

  const handleUpload = () => {
    if (activeId && resultText.trim()) {
      uploadLabResult(activeId, resultText.trim());
      setActiveId(null);
      setResultText('');
    }
  };

  const priorityColor: Record<string, string> = {
    Low: 'badge-low', Medium: 'badge-medium', High: 'badge-high', Emergency: 'badge-emergency',
  };

  return (
    <DashboardLayout role="lab">
      <div className="space-y-5 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.labRequests}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {labRequests.filter(r => r.status === 'Pending').length} pending · {labRequests.length} total
            </p>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              className="input pl-9 text-sm"
              placeholder="Search requests..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Pending',   count: labRequests.filter(r => r.status === 'Pending').length,         color: 'bg-amber-500/10 text-amber-400',  icon: Clock },
            { label: 'In Progress', count: labRequests.filter(r => r.status === 'In Progress').length,   color: 'bg-blue-500/10 text-blue-400',    icon: FlaskConical },
            { label: 'Uploaded',  count: labRequests.filter(r => r.status === 'Result Uploaded').length, color: 'bg-emerald-500/10 text-emerald-400', icon: CheckCircle },
          ].map(s => (
            <div key={s.label} className="card p-4 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${s.color}`}>
                <s.icon size={15} />
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">{s.label}</p>
                <p className="text-xl font-bold text-[var(--text-primary)]">{s.count}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="card overflow-hidden">
          <table className="table-base">
            <thead>
              <tr>
                {['Patient', 'Test Type', 'Priority', 'Status', 'Date', 'Action'].map(h => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r => (
                <tr key={r.id}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-violet-500/15 text-violet-400 flex items-center justify-center text-xs font-bold">
                        {r.patientName.charAt(0)}
                      </div>
                      <span className="text-xs font-medium text-[var(--text-primary)]">{r.patientName}</span>
                    </div>
                  </td>
                  <td><span className="text-xs text-[var(--text-secondary)]">{r.testType}</span></td>
                  <td><span className={`badge ${priorityColor[r.priority] ?? 'badge'}`}>{r.priority}</span></td>
                  <td><Badge variant={statusToBadge(r.status)}>{r.status}</Badge></td>
                  <td><span className="text-xs text-[var(--text-muted)]">{r.createdDate}</span></td>
                  <td>
                    {r.status !== 'Result Uploaded' && r.status !== 'Reviewed' ? (
                      <button
                        onClick={() => setActiveId(r.id)}
                        className="btn btn-primary btn-sm"
                      >
                        <Upload size={11} /> Upload Result
                      </button>
                    ) : (
                      <span className="text-xs text-emerald-400 flex items-center gap-1">
                        <CheckCircle size={12} /> Done
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-10 text-[var(--text-muted)] text-sm">
                    No lab requests found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal open={!!activeId} onClose={() => setActiveId(null)} title="Upload Lab Result" icon={Upload} iconColor="violet">
        {active && (
          <div className="space-y-4">
            <div className="p-3 rounded-xl bg-[var(--bg-elevated)] text-xs space-y-1">
              <p><span className="text-[var(--text-muted)]">Patient:</span> <span className="text-[var(--text-primary)] font-medium ml-1">{active.patientName}</span></p>
              <p><span className="text-[var(--text-muted)]">Test:</span> <span className="text-[var(--text-primary)] ml-1">{active.testType}</span></p>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">Result / Interpretation</label>
              <textarea
                rows={4}
                className="input resize-none"
                placeholder="Enter test result values and interpretation..."
                value={resultText}
                onChange={e => setResultText(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setActiveId(null)} className="btn btn-secondary flex-1">Cancel</button>
              <button onClick={handleUpload} disabled={!resultText.trim()} className="btn btn-primary flex-1">
                <Upload size={13} /> Submit Result
              </button>
            </div>
          </div>
        )}
      </Modal>
    </DashboardLayout>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LAB: Results Page
// ─────────────────────────────────────────────────────────────────────────────
export function LabRoleResultsPage() {
  const { labRequests } = useStore();
  const t = useT();
  const completed = labRequests.filter(r => r.status === 'Result Uploaded' || r.status === 'Reviewed');

  return (
    <DashboardLayout role="lab">
      <div className="space-y-5 animate-fade-up">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.labResults}</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{completed.length} results submitted</p>
        </div>

        <div className="card overflow-hidden">
          {completed.length === 0 ? (
            <div className="text-center py-16">
              <FlaskConical size={28} className="mx-auto mb-2 text-[var(--text-muted)] opacity-30" />
              <p className="text-sm text-[var(--text-muted)]">No results uploaded yet</p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {completed.map(r => (
                <div key={r.id} className="flex items-start justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                      <CheckCircle size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{r.patientName}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{r.testType}</p>
                      {r.result && (
                        <p className="text-xs text-[var(--text-secondary)] mt-1.5 max-w-md leading-relaxed">
                          {r.result.slice(0, 120)}{r.result.length > 120 ? '...' : ''}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <Badge variant="fit">{r.status}</Badge>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">{r.analyzedDate ?? r.createdDate}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LAWYER: Consultations Page
// ─────────────────────────────────────────────────────────────────────────────
export function LawyerConsultationsPage() {
  const { legalCases, employees, addLegalMessage } = useStore();
  const t = useT();
  const [activeCase, setActiveCase] = useState<string | null>(legalCases[0]?.id ?? null);
  const [msg, setMsg] = useState('');

  const current = legalCases.find(c => c.id === activeCase);
  const emp = employees.find(e => e.id === current?.employeeId);

  const send = () => {
    if (activeCase && msg.trim()) {
      addLegalMessage(activeCase, 'Lawyer', msg.trim());
      setMsg('');
    }
  };

  return (
    <DashboardLayout role="lawyer">
      <div className="space-y-5 animate-fade-up">
        <div>
          <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.consultations}</h1>
          <p className="text-sm text-[var(--text-secondary)] mt-0.5">{legalCases.filter(c => c.status === 'Open').length} {t.openCasesCount}</p>
        </div>

        {legalCases.length === 0 ? (
          <div className="card p-16 text-center">
            <Briefcase size={28} className="mx-auto mb-3 opacity-20 text-[var(--text-muted)]" />
            <p className="text-sm text-[var(--text-muted)]">No legal cases yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Case list */}
            <div className="card overflow-hidden">
              <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
                <p className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.caseList}</p>
              </div>
              <div className="divide-y divide-[var(--border-subtle)]">
                {legalCases.map(c => {
                  const e = employees.find(x => x.id === c.employeeId);
                  return (
                    <button
                      key={c.id}
                      onClick={() => setActiveCase(c.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${activeCase === c.id ? 'bg-blue-500/10' : 'hover:bg-white/[0.02]'}`}
                    >
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">{e?.name ?? 'Unknown'}</p>
                        <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{c.messages.length} messages</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={c.status === 'Open' ? 'pending' : 'fit'}>{c.status}</Badge>
                        <ChevronRight size={12} className="text-[var(--text-muted)]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Chat */}
            <div className="lg:col-span-2 card flex flex-col" style={{ minHeight: 420 }}>
              {current && emp ? (
                <>
                  <div className="px-5 py-4 border-b border-[var(--border-subtle)] flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center text-xs font-bold">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{emp.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{emp.company} · {emp.role}</p>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: 280 }}>
                    {current.messages.length === 0 && (
                      <p className="text-center text-xs text-[var(--text-muted)] py-8">{t.noMessages}</p>
                    )}
                    {current.messages.map((m, i) => (
                      <div key={i} className={`flex ${m.sender === 'Lawyer' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-xl text-xs ${m.sender === 'Lawyer' ? 'bg-blue-500 text-white' : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'}`}>
                          <p>{m.text}</p>
                          <p className="text-[10px] opacity-60 mt-1">{format(new Date(m.timestamp), 'HH:mm')}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="px-4 pb-4 pt-2 border-t border-[var(--border-subtle)] flex gap-2">
                    <input
                      className="input flex-1 text-sm"
                      placeholder={t.typeMessage}
                      value={msg}
                      onChange={e => setMsg(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && send()}
                    />
                    <button onClick={send} disabled={!msg.trim()} className="btn btn-primary btn-sm">
                      <MessageSquare size={13} /> Send
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-[var(--text-muted)] text-sm">
                  {t.selectCase}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// LAWYER: Files Page
// ─────────────────────────────────────────────────────────────────────────────
export function LawyerFilesPage() {
  const { documents, employees } = useStore();
  const t = useT();
  const [search, setSearch] = useState('');

  const filtered = documents.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.type.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor: Record<string, string> = {
    Approved: 'badge-fit', Pending: 'badge-pending', Declined: 'badge-unfit',
  };

  return (
    <DashboardLayout role="lawyer">
      <div className="space-y-5 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.files}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">{documents.length} documents</p>
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input className="input pl-9 text-sm" placeholder="Search files..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="card overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <FileText size={28} className="mx-auto mb-2 opacity-20 text-[var(--text-muted)]" />
              <p className="text-sm text-[var(--text-muted)]">No documents found</p>
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {filtered.map(doc => (
                <div key={doc.id} className="flex items-center justify-between px-5 py-4 hover:bg-white/[0.02] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                      <FileText size={15} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{doc.name}</p>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{doc.type} · {doc.size}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-[var(--text-muted)]">By {doc.uploadedBy}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{format(new Date(doc.uploadedAt), 'MMM d, yyyy')}</p>
                    </div>
                    <Badge variant={statusToBadge(doc.status)}>{doc.status}</Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
