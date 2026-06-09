import { motion } from 'motion/react';
import { Star, Building2 } from 'lucide-react';
import BackgroundPattern from './BackgroundPattern.tsx';

const testimonials = [
  { text: 'User Health transformed our occupational health processes.', name: 'Sarah J.', role: 'Company Admin', company: 'TechNova', avatar: 'SJ' },
  { text: 'Streamlined doctor-lab communication efficiently.', name: 'Dr. Marcus', role: 'Doctor', company: 'City Health', avatar: 'DM' },
  { text: 'Best-in-class security for our workers.', name: 'Elena K.', role: 'Lawyer', company: 'LawGroup', avatar: 'EK' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <BackgroundPattern />
      <div className="relative container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          Trusted by <span className="text-amber-500">Industry Leaders</span>
        </h2>
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-3xl bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 backdrop-blur-xl transition-all duration-500 hover:border-amber-500/30 hover:bg-white dark:hover:bg-slate-900 hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col gap-6 relative overflow-hidden"
            >
              <div className="flex gap-1 text-amber-500">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" className="drop-shadow-[0_0_5px_rgba(245,158,11,0.5)]" />)}
              </div>
              
              <p className="text-slate-700 dark:text-slate-300 italic flex-grow leading-relaxed">"{t.text}"</p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-slate-200 dark:border-white/10">
                <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-lg text-amber-600 dark:text-amber-400 border-2 border-amber-500/20 shadow-inner">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-slate-950 dark:text-white text-lg">{t.name}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-300 font-bold">
                    <Building2 size={12} />
                    {t.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
