import { motion } from 'motion/react';

export default function BackgroundPattern() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-50 dark:opacity-30 overflow-hidden mix-blend-screen">
      {/* Subtle Dynamic Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

      {/* Layered Depth Blobs */}
      <motion.div
        className="absolute top-0 -left-1/4 w-[60%] h-[60%] rounded-full bg-blue-500/10 blur-[150px]"
        animate={{ x: [0, 150, 0], y: [0, 100, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 -right-1/4 w-[60%] h-[60%] rounded-full bg-cyan-500/10 blur-[150px]"
        animate={{ x: [0, -150, 0], y: [0, -100, 0] }}
        transition={{ duration: 35, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-[40%] h-[40%] rounded-full bg-amber-500/5 blur-[120px]"
        animate={{ x: [-100, 100, -100], y: [-50, 50, -50] }}
        transition={{ duration: 40, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Subtle Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-blue-300 dark:bg-cyan-200/20"
          initial={{ opacity: 0.1, x: Math.random() * 100 + '%', y: Math.random() * 100 + '%' }}
          animate={{ x: [Math.random() * 100 + '%', Math.random() * 100 + '%'], y: [Math.random() * 100 + '%', Math.random() * 100 + '%'], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </div>
  );
}
