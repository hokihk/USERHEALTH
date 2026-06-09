import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Lock, Globe } from 'lucide-react';
import BackgroundPattern from './BackgroundPattern.tsx';

export default function GlobalReadySection() {
  return (
    <section className="relative py-32 overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      <BackgroundPattern />
      <div className="relative container mx-auto px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative group p-12 md:p-20 rounded-[3rem] bg-slate-900 border border-white/5 shadow-2xl overflow-hidden"
        >
          {/* Animated Gradient Background */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 rounded-[3.1rem] opacity-20 group-hover:opacity-40 transition-opacity duration-700 blur" />
          
          <div className="relative z-10 text-center">
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-8 leading-[0.9]">
              Ready to Transform Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200">Occupational Health?</span>
            </h2>
            
            <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join the future of enterprise health management. Secure, scalable, and compliant across all your global operations.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white text-slate-950 font-bold rounded-full flex items-center gap-2 text-lg shadow-2xl hover:shadow-cyan-500/20 transition-all"
              >
                Get Started <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white/5 text-white font-bold rounded-full border border-white/10 flex items-center gap-2 text-lg backdrop-blur-sm transition-all"
              >
                Schedule Demo
              </motion.button>
            </div>
          </div>
          
          {/* Floating Trust Badges */}
          <div className="relative z-10 flex justify-center flex-wrap gap-8 mt-16 pt-10 border-t border-white/5">
            {[
              { icon: Lock, text: 'Encrypted' },
              { icon: ShieldCheck, text: 'GDPR Compliant' },
              { icon: Globe, text: 'Global Ready' }
            ].map((badge, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}                
                className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
              >
                <badge.icon size={18} /> {badge.text}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
