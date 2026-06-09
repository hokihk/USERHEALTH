import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import BackgroundPattern from './BackgroundPattern.tsx';

const solutions = [
  'Centralized, secure employee health records.',
  'Automated medical check workflows.',
  'Integrated laboratory and doctor portals.',
  'Occupational risk tracking dashboard.',
  'Encrypted legal & complaint channels.'
];

export default function SolutionSection() {
  return (
    <section id="solutions" className="relative py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <BackgroundPattern />
      <div className="relative container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          The Intelligent <span className="text-blue-500">Solution</span>
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {solutions.map((s, i) => (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}                
              className="group p-8 rounded-3xl bg-white dark:bg-blue-950/20 border border-slate-200 dark:border-blue-500/20 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex gap-4"
            >
              <CheckCircle2 className="text-blue-600 dark:text-blue-500 shrink-0" />
              <p className="text-slate-600 dark:text-slate-300">{s}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
