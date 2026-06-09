import React from 'react';
import { motion } from 'motion/react';
import { Activity, ShieldCheck, FileText, Pill, Users, Stethoscope, AlertCircle } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', value: 40 },
  { name: 'Tue', value: 30 },
  { name: 'Wed', value: 50 },
  { name: 'Thu', value: 27 },
  { name: 'Fri', value: 60 },
];

const icons = {
  Admin: ShieldCheck,
  Employee: Users,
  Doctor: Stethoscope,
  Lab: Activity,
  Lawyer: AlertCircle,
};

export const DashboardPreviewCard: React.FC<{ role: string }> = ({ role }) => {
  const Icon = icons[role as keyof typeof icons] || FileText;

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="h-72 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 p-6 relative overflow-hidden backdrop-blur-sm transition-all hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col gap-4"
    >
      <div className="flex items-center gap-3">
        <div className="p-2 bg-blue-500/10 rounded-xl">
          <Icon className="text-blue-600 dark:text-cyan-400" size={20} />
        </div>
        <div className="font-bold text-sm text-slate-900 dark:text-white">{role} Dashboard</div>
      </div>
      
      {/* Mini Chart */}
      <div className="h-24 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-auto space-y-2">
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Compliance</span>
          <span className="font-medium text-emerald-600 dark:text-emerald-400">98%</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-slate-500">Active Cases</span>
          <span className="font-medium text-slate-900 dark:text-white">12</span>
        </div>
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-white/5 text-[10px] text-slate-400">
          Last update: 2m ago.
        </div>
      </div>
    </motion.div>
  );
};
