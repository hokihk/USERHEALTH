import { motion } from 'motion/react';
import { DashboardPreviewCard } from './DashboardPreviewCard.tsx';

const previews = ['Admin', 'Employee', 'Doctor', 'Lab', 'Lawyer'];

export default function DashboardPreviewsSection() {
  return (
    <section id="previews" className="py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          Platform <span className="text-cyan-500">Dashboard Previews</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {previews.map((p, i) => (
            <DashboardPreviewCard key={i} role={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
