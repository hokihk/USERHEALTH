import { motion } from 'motion/react';
import { Shield, MessageSquare, Video, FileText } from 'lucide-react';

const tools = [
  { name: 'Secure Chat', icon: MessageSquare, desc: 'End-to-end encrypted messaging.' },
  { name: 'Legal Consultations', icon: Video, desc: 'Private, confidential guidance.' },
  { name: 'Complaint Management', icon: FileText, desc: 'Secure, tracked filing systems.' },
  { name: 'Data Protection', icon: Shield, desc: 'Complete administrative isolation.' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export default function LegalProtectionSection() {
  return (
    <section id="legal" className="py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          Employee <span className="text-blue-500">Legal Protection</span>
        </h2>
        <motion.div 
          className="grid md:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {tools.map((t, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="group p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] flex gap-6"
            >
              <div className="p-4 bg-blue-500/10 rounded-2xl h-fit group-hover:scale-110 transition-transform duration-300">
                <t.icon className="text-blue-600 dark:text-blue-400" size={32} />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2 text-slate-950 dark:text-white tracking-tight">{t.name}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{t.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
