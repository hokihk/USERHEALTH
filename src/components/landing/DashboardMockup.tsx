import { motion } from 'motion/react';
import { Activity, ShieldCheck, Bell, TrendingUp, AlertTriangle, UserCheck } from 'lucide-react';

export default function DashboardMockup() {
  return (
    <div className="relative w-full max-w-4xl mx-auto mt-24">
      {/* Floating Widgets */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-12 -left-12 flex items-center gap-3 px-4 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20"
      >
        <div className="p-2 bg-emerald-500/10 rounded-full text-emerald-500">
          <UserCheck size={16} />
        </div>
        <span className="text-xs font-semibold text-slate-800 dark:text-white">Compliance High: 98%</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, 15, 0] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-10 -right-10 flex items-center gap-3 px-4 py-3 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-2xl shadow-xl border border-white/20"
      >
        <div className="p-2 bg-amber-500/10 rounded-full text-amber-500">
          <Bell size={16} />
        </div>
        <span className="text-xs font-semibold text-slate-800 dark:text-white">Action Needed: 2</span>
      </motion.div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="absolute top-1/4 -right-16 flex items-center gap-3 px-4 py-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md rounded-full shadow-lg border border-white/20"
      >
        <span className="text-[10px] uppercase tracking-wider text-slate-500">AI Health Insight</span>
        <AlertTriangle size={14} className="text-blue-500" />
      </motion.div>

      {/* Main Mockup */}
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        className="relative p-6 bg-slate-950/20 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-2xl"
      >
        {/* Glassy Dashboard Header */}
        <div className="flex items-center justify-between mb-8 pb-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
              <Activity className="text-blue-400" size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm">Enterprise Health Scan</h3>
              <p className="text-xs text-slate-400">System operational</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <ShieldCheck className="text-emerald-400" size={20} />
            <Bell className="text-white" size={20} />
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            <div className="h-32 bg-white/5 rounded-2xl flex items-end p-4 gap-2">
              {[40, 70, 45, 90, 60, 85].map((h, i) => (
                <div key={i} className="flex-1 bg-blue-500/30 rounded-t-lg" style={{ height: `${h}%` }} />
              ))}
            </div>
            <div className="flex gap-4">
              <div className="flex-1 h-20 bg-white/5 rounded-2xl p-4">
                <p className="text-xs text-slate-400">Risk Level</p>
                <div className="font-bold text-lg text-emerald-400">Low</div>
              </div>
              <div className="flex-1 h-20 bg-white/5 rounded-2xl p-4">
                <p className="text-xs text-slate-400">Active Cases</p>
                <div className="font-bold text-lg">142</div>
              </div>
            </div>
          </div>
          
          {/* Sidebar Cards */}
          <div className="space-y-4">
            <div className="h-44 bg-white/5 rounded-2xl p-4">
              <p className="text-xs text-slate-400 mb-2">Legal Protection</p>
              <div className="text-sm font-medium">Chat: <span className="text-blue-400">Active</span></div>
              <div className="text-sm font-medium mt-1">Consult: <span className="text-emerald-400">Queue Open</span></div>
            </div>
            <div className="h-24 bg-white/5 rounded-2xl p-4 flex items-center gap-3">
              <TrendingUp size={24} className="text-cyan-400"/>
              <div className="text-sm font-medium">Compliance: 98%</div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
