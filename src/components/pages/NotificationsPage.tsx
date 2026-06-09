import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, Check, Trash2, MailOpen, Radio, Send, 
  Sparkles, ShieldAlert, Cpu, HeartHandshake, RefreshCw
} from 'lucide-react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { useStore } from '@/src/store.ts';
import { Role } from '@/src/types.ts';
import { useT } from '@/src/i18n.ts';

export default function NotificationsPage({ role }: { role: Role }) {
  const t = useT();
  const { notifications, markAllRead, addNotification, addToast } = useStore();
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');

  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;

    addNotification(broadcastTitle, broadcastMessage);
    addToast('Emergency warning broadcasted system-wide.', 'success');

    setBroadcastTitle('');
    setBroadcastMessage('');
  };

  const markReadLocal = () => {
    markAllRead();
    addToast('Marked all notifications as read.', 'info');
  };

  return (
    <DashboardLayout role={role}>
      <div className="space-y-8 text-left bg-[#050816] text-[#FFFFFF] -m-8 p-8 min-h-screen relative overflow-hidden select-none">
        
        {/* Layered Cyber Lights */}
        <div className="absolute right-0 top-0 w-[400px] h-[400px] bg-red-650/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute left-1/4 bottom-0 w-[300px] h-[300px] bg-[#2563FF]/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-white/5 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_2px_#EF4444]" />
              <span className="text-[10px] font-mono tracking-widest text-red-400 font-black uppercase">
                AURA EMERGENCY BROADCAST PROTOCOL
              </span>
            </div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Bell className="text-red-500" size={36} /> {t.notificationsTitle}
            </h1>
            <p className="text-slate-400 text-sm max-w-2xl">
              Inspect critical clinical exceptions, review compliance reminders, and audit medical dispatcher alerts.
            </p>
          </div>

          {unreadCount > 0 && (
            <button 
              onClick={markReadLocal}
              className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-white/10 font-bold text-xs rounded-xl transition flex items-center gap-1.5 shadow"
            >
              <MailOpen size={14} className="text-red-400" /> {t.markAllRead} ({unreadCount})
            </button>
          )}
        </div>

        {/* Multi-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main notifications queue column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-2">Live Alerts Buffer Queue</h3>
            
            {notifications.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-white/10 rounded-3xl bg-slate-900/10 text-slate-500 italic text-sm">
                Clean system buffers. Zero pending notifications reported.
              </div>
            ) : (
              <div className="space-y-4">
                {notifications.map(notif => (
                  <motion.div 
                    key={notif.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-5 rounded-2xl border flex gap-4 text-left group transition-all relative overflow-hidden ${
                      notif.read 
                        ? 'bg-slate-900/20 border-white/5 opacity-70' 
                        : 'bg-slate-900/60 border-red-500/10 hover:border-red-500/25 shadow-xl'
                    }`}
                  >
                    {!notif.read && (
                      <div className="absolute top-0 right-0 w-1.5 h-full bg-red-500" />
                    )}

                    <div className="w-10 h-10 rounded-xl bg-slate-950 border border-white/11 flex items-center justify-center shrink-0">
                      <Bell size={18} className={notif.read ? 'text-slate-500' : 'text-red-400 animate-pulse'} />
                    </div>

                    <div className="space-y-1.5 flex-1 min-w-0">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-extrabold text-[#FFFFFF] text-sm leading-tight truncate">{notif.title}</h4>
                        <span className="text-[10px] font-mono text-slate-500 shrink-0">{new Date(notif.timestamp).toLocaleTimeString()}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed font-mono">
                        {notif.message}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {/* Broadcaster Side Panel for Admin */}
          <div className="space-y-6 text-left">
            {role === 'admin' ? (
              <div className="bg-slate-900/40 border border-white/5 backdrop-blur-xl p-6 rounded-2xl">
                <h3 className="font-extrabold text-white text-sm flex items-center gap-1.5 mb-2.5">
                  <Radio size={16} className="text-red-400 animate-pulse" /> System Broadcast Console
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">Transmit critical directives or warning warnings directly to all affiliated operative dashboards and clinician logs.</p>

                <form onSubmit={handleBroadcast} className="space-y-3">
                  <div>
                    <label className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Alert Title</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. OSHA Severe Lead Spreading lock"
                      value={broadcastTitle}
                      onChange={e => setBroadcastTitle(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 p-2 text-xs font-bold text-white outline-none focus:border-red-500 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">Transmission content</label>
                    <textarea 
                      required
                      rows={3}
                      placeholder="Write alert instructions node..."
                      value={broadcastMessage}
                      onChange={e => setBroadcastMessage(e.target.value)}
                      className="w-full bg-slate-950 border border-white/10 p-2 text-xs font-bold font-mono text-white outline-none focus:border-red-500 rounded-lg"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-2 bg-red-650 hover:bg-red-500 text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow"
                  >
                    <Send size={13} /> {t.send}
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-5 bg-[#EF4444]/5 border border-[#EF4444]/10 rounded-2xl space-y-2">
                <h5 className="text-xs font-bold text-red-400 flex items-center gap-1.5">
                  <ShieldAlert size={14} /> National Warning Service Act
                </h5>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  As an accredited operator, this dashboard receives legal alerts directly logged by the compliance team of sponsor employers regarding OSHA violations or lock restrictions.
                </p>
              </div>
            )}

            <div className="p-4 bg-slate-950 rounded-xl border border-white/5 space-y-1.5">
              <span className="text-[9px] text-slate-500 font-mono uppercase font-semibold">Active Alarm sync level</span>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-emerald-400 font-mono">100% ONLINE CLOUD CONNECT</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </DashboardLayout>
  );
}
