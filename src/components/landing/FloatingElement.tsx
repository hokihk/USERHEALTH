import { motion } from 'motion/react';

export default function FloatingElement({ icon: Icon, text, delay = 0 }: { icon: any, text: string, delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: delay, duration: 0.8 }}
      className="absolute right-10 p-4 bg-white/10 dark:bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 flex items-center gap-3 shadow-xl"
    >
      <div className="p-2 bg-blue-500/20 rounded-lg">
        <Icon size={16} className="text-blue-400" />
      </div>
      <span className="text-xs font-bold">{text}</span>
    </motion.div>
  );
}
