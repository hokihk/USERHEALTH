import { useState, useMemo } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer, Views, Event } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale/en-US';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { Role } from '@/src/types.ts';
import { useStore } from '@/src/store.ts';
import { Badge } from '@/src/components/ui/Badge.tsx';
import { Modal } from '@/src/components/ui/Modal.tsx';
import { Calendar, Plus, Clock, User, Stethoscope } from 'lucide-react';
import { useT } from '@/src/i18n.ts';

const localizer = dateFnsLocalizer({ format, parse, startOfWeek, getDay, locales: { 'en-US': enUS } });

interface CalEvent extends Event { id: string; doctor: string; employeeName: string; }

export default function AppointmentsPage({ role }: { role: string }) {
  const r = role as Role;
  const t = useT();
  const { appointments, employees, doctors, bookAppointment } = useStore();
  const [view, setView] = useState<'month'|'week'|'day'>('month');
  const [date, setDate] = useState(new Date());
  const [selected, setSelected] = useState<CalEvent | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newEmpId, setNewEmpId] = useState('');
  const [newDoctor, setNewDoctor] = useState('');
  const [newDate, setNewDate] = useState('');

  const events: CalEvent[] = useMemo(() => appointments.map(a => {
    const emp = employees.find(e => e.id === a.employeeId);
    return {
      id: a.id,
      title: `${emp?.name ?? 'Unknown'} — ${a.doctor}`,
      start: new Date(a.date),
      end: new Date(new Date(a.date).getTime() + 60 * 60 * 1000),
      doctor: a.doctor,
      employeeName: emp?.name ?? 'Unknown',
    };
  }), [appointments, employees]);

  const handleAdd = () => {
    if (newEmpId && newDoctor && newDate) {
      bookAppointment(newEmpId, newDoctor, newDate);
      setNewEmpId(''); setNewDoctor(''); setNewDate('');
      setAddOpen(false);
    }
  };

  return (
    <DashboardLayout role={r}>
      <div className="space-y-5 animate-fade-up">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.appointments}</h1>
            <p className="text-sm text-[var(--text-secondary)] mt-0.5">
              {appointments.length} {t.total} · {appointments.filter(a => new Date(a.date) >= new Date()).length} {t.upcoming}
            </p>
          </div>
          <button onClick={() => setAddOpen(true)} className="btn btn-primary">
            <Plus size={15} /> {t.scheduleAppointment}
          </button>
        </div>

        {/* Calendar */}
        <div className="card p-4" style={{ height: 560 }}>
          <BigCalendar
            localizer={localizer}
            events={events}
            view={view as any}
            onView={v => setView(v as any)}
            date={date}
            onNavigate={setDate}
            onSelectEvent={e => setSelected(e as CalEvent)}
            style={{ height: '100%' }}
            eventPropGetter={() => ({
              style: { background: '#2563eb', border: 'none', borderRadius: '6px', fontSize: '11px', padding: '2px 6px' }
            })}
          />
        </div>

        {/* List view below calendar */}
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border-subtle)]">
            <h3 className="text-sm font-semibold text-[var(--text-primary)]">{t.allAppointments}</h3>
          </div>
          {appointments.length === 0 ? (
            <div className="text-center py-12 text-[var(--text-muted)] text-sm">
              <Calendar size={28} className="mx-auto mb-2 opacity-30" />
              {t.noAppointments}
            </div>
          ) : (
            <div className="divide-y divide-[var(--border-subtle)]">
              {appointments.map(a => {
                const emp = employees.find(e => e.id === a.employeeId);
                const isPast = new Date(a.date) < new Date();
                return (
                  <div key={a.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold ${isPast ? 'bg-[var(--bg-elevated)] text-[var(--text-muted)]' : 'bg-blue-500/15 text-blue-400'}`}>
                        {emp?.name.charAt(0) ?? '?'}
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[var(--text-primary)]">{emp?.name ?? 'Unknown Employee'}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">{a.doctor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-[var(--text-secondary)] font-medium">{format(new Date(a.date), 'MMM d, yyyy')}</p>
                        <p className="text-[11px] text-[var(--text-muted)]">{format(new Date(a.date), 'h:mm a')}</p>
                      </div>
                      <Badge variant={isPast ? 'default' : 'pending'}>{isPast ? 'Completed' : 'Scheduled'}</Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Appointment detail modal */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title="Appointment Details" icon={Calendar}>
        {selected && (
          <div className="space-y-4">
            {[
              { icon: User, label: t.patient, value: selected.employeeName },
              { icon: Stethoscope, label: t.doctorLabel, value: selected.doctor },
              { icon: Clock, label: t.dateTime, value: format(selected.start!, 'PPP · p') },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400">
                  <item.icon size={14} />
                </div>
                <div>
                  <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider font-semibold">{item.label}</p>
                  <p className="text-sm text-[var(--text-primary)] font-medium">{item.value}</p>
                </div>
              </div>
            ))}
            <button onClick={() => setSelected(null)} className="btn btn-secondary w-full mt-2">{t.close}</button>
          </div>
        )}
      </Modal>

      {/* Add appointment modal */}
      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Schedule Appointment" icon={Plus}>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.employee}</label>
            <select className="input" value={newEmpId} onChange={e => setNewEmpId(e.target.value)}>
              <option value="">—</option>
              {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.doctorLabel}</label>
            <select className="input" value={newDoctor} onChange={e => setNewDoctor(e.target.value)}>
              <option value="">—</option>
              {doctors.map(d => <option key={d.id} value={d.name}>{d.name}</option>)}
            </select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.dateTime}</label>
            <input type="datetime-local" className="input" value={newDate} onChange={e => setNewDate(e.target.value)} />
          </div>
          <div className="flex gap-2 pt-1">
            <button onClick={() => setAddOpen(false)} className="btn btn-secondary flex-1">{t.cancel}</button>
            <button onClick={handleAdd} disabled={!newEmpId || !newDoctor || !newDate} className="btn btn-primary flex-1">{t.scheduleAppointment}</button>
          </div>
        </div>
      </Modal>
    </DashboardLayout>
  );
}
