import { motion } from 'motion/react';
import { AlertCircle } from 'lucide-react';

const problems = [
  'Paper-based medical files lead to data loss and slow access.',
  'Delayed health screenings impacting workplace productivity.',
  'Disconnected laboratory workflows delaying diagnosis.',
  'Occupational risks unmonitored and unmitigated.',
  'Confidential legal and health complaints lack secure channels.'
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function ProblemSection() {
  return (
    <section id="problems" className="py-24 bg-slate-900 border-y border-white/5">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold tracking-tighter text-center mb-16">The Challenges Facing <span className="text-red-400">Modern Enterprises</span></h2>
        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {problems.map((p, i) => (
            <motion.div key={i} variants={itemVariants} whileHover={{ y: -5, scale: 1.02 }} transition={{ type: "spring", stiffness: 300, damping: 20 }} className="p-8 rounded-3xl bg-slate-950 border border-white/5 flex gap-4 hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.1)]">
              <AlertCircle className="text-red-500 shrink-0" />
              <p className="text-slate-400">{p}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
