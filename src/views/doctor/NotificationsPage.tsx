import React from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import {
  Bell, Check, Inbox, Clock, ShieldAlert, Sparkles,
  CheckCircle2, AlertTriangle, Play, Calendar, FlaskConical
} from 'lucide-react';

export default function NotificationsPage() {
  const { notifications, markAllRead } = useStore();
  const t = useT();

  return (
    <DashboardLayout role="doctor">
      <div className="space-y-8 p-1 lg:p-4">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tighter text-white flex items-center gap-3">
              <Bell className="text-blue-500" size={36}/> {t.notificationsTitle}
            </h1>
            <p className="text-slate-400 mt-1 text-sm">
              Keep track of direct lab results uploads, exam requests, and vital healthcare updates.
            </p>
          </div>
          <button 
            onClick={markAllRead}
            className="p-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-1.5"
          >
            <Check size={14} /> Clear All Alerts
          </button>
        </div>

        {/* Notifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 text-left">
          {/* Main Feed */}
          <div className="lg:col-span-2 bg-slate-900 border border-white/10 rounded-3xl p-6 lg:p-8 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 border-b border-white/5 pb-2">
              <Inbox size={18} className="text-blue-400" /> Inbox Notification Stream
            </h3>

            <div className="space-y-3.5">
              {notifications.length === 0 ? (
                <div className="text-center py-12 text-slate-500 italic bg-slate-950 rounded-2xl border border-white/5">
                  No notifications recorded. Your inbox is current!
                </div>
              ) : notifications.map(notif => {
                const isUrgent = notif.title.toLowerCase().includes('critical') || 
                                 notif.title.toLowerCase().includes('upload') ||
                                 notif.title.toLowerCase().includes('poison') ||
                                 notif.message.toLowerCase().includes('elevated');

                return (
                  <div 
                    key={notif.id}
                    className={`p-5 rounded-2xl border flex items-start gap-4 transition ${
                      notif.read 
                        ? 'bg-slate-950/45 border-white/5 opacity-70' 
                        : 'bg-slate-950 border-blue-500/20 shadow-md shadow-blue-500/5 hover:border-blue-500/30'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 ${
                      isUrgent 
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/20' 
                        : 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                    }`}>
                      {isUrgent ? <ShieldAlert size={18} /> : <FlaskConical size={18} />}
                    </div>
                    
                    <div className="space-y-1 w-full">
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-extrabold text-sm text-white">{notif.title}</h4>
                        <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1 shrink-0">
                          <Clock size={10} /> Just now
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs leading-relaxed max-w-xl">{notif.message}</p>
                      
                      {!notif.read && (
                        <span className="inline-block mt-2 text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded-lg border border-blue-500/20 font-bold uppercase">
                          New Alert
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Stats sidebar / Guidelines */}
          <div className="space-y-6">
            <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-4">
              <h3 className="text-base font-bold text-white border-b border-white/5 pb-2">Active Monitor Overview</h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 space-y-0.5">
                  <span className="text-2xl font-black text-blue-400">{notifications.filter(n=>!n.read).length}</span>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Unread Alerts</span>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-white/5 space-y-0.5">
                  <span className="text-2xl font-black text-white">{notifications.length}</span>
                  <span className="text-[10px] text-slate-500 block uppercase font-bold">Total History</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-white/10 rounded-3xl p-6 shadow-2xl space-y-3 font-sans text-xs text-slate-400">
              <h4 className="font-extrabold text-white flex items-center gap-1">
                <Sparkles size={14} className="text-blue-500" /> Physician Best Practices
              </h4>
              <p className="leading-relaxed">
                Check notifications regularly. Critical toxicological alerts are synchronized from external clinical partner databases instantaneously. If a metal limit is elevated, recommend shifting the patient to general non-hazard zones promptly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
