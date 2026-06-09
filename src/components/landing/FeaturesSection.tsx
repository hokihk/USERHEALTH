import { motion } from 'motion/react';
import { Activity, Shield, FileText, Pill, Users, Stethoscope } from 'lucide-react';
import BackgroundPattern from './BackgroundPattern.tsx';

const features = [
  { name: 'Employee Health Records', icon: FileText, desc: 'Centralized, encrypted storage.' },
  { name: 'Medical Examinations', icon: Stethoscope, desc: 'Digital checkup tracking.' },
  { name: 'Physician Assessment', icon: Activity, desc: 'Collaborative analysis tools.' },
  { name: 'Laboratory Integration', icon: Activity, desc: 'Automated result flow.' },
  { name: 'Pharmacy Coordination', icon: Pill, desc: 'Secure supply protocols.' },
  { name: 'Risk Analytics', icon: Shield, desc: 'Actionable compliance data.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
      <BackgroundPattern />
      <div className="relative container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          Platform <span className="text-cyan-500">Capabilities</span>
        </h2>
        <motion.div 
          className="grid md:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-3xl bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 backdrop-blur-xl transition-all duration-500 hover:border-cyan-500/30 hover:bg-white dark:hover:bg-slate-900 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col gap-4 relative overflow-hidden"
            >
              <div className="p-3 bg-cyan-500/10 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
                <f.icon className="text-cyan-600 dark:text-cyan-400" size={32} />
              </div>
              <h3 className="font-bold text-xl text-slate-950 dark:text-white tracking-tight">{f.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
