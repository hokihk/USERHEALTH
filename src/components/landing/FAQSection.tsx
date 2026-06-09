import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import BackgroundPattern from './BackgroundPattern.tsx';

const faqData = [
  {
    q: 'How is platform security and data privacy maintained?',
    a: 'User Health utilizes enterprise-grade encryption for all data at rest and in transit. Strict role-based access control (RBAC) ensures users only access data necessary for their role, with full audit logging for compliance.'
  },
  {
    q: 'What languages are currently supported?',
    a: 'The platform is built for global enterprises, supporting English (LTR), French (LTR), and Arabic (RTL) out of the box with intelligent locale-specific UX adjustments.'
  },
  {
    q: 'How is access managed across different roles?',
    a: 'Access is strictly governed by pre-defined roles. For instance, Company Admins only view administrative medical status, while detailed medical history remains strictly confidential within the doctor-patient-lab loop.'
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 overflow-hidden">
      <BackgroundPattern />
      <div className="relative container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center mb-16 text-slate-950 dark:text-white">
          Frequently Asked <span className="text-blue-500">Questions</span>
        </h2>
        
        <div className="space-y-4">
          {faqData.map((item, i) => (
            <motion.div 
              key={i} 
              className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/5 backdrop-blur-sm transition-all hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] overflow-hidden"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center p-8 text-left font-bold text-lg text-slate-950 dark:text-white tracking-tight"
              >
                {item.q}
                <motion.div animate={{ rotate: openIndex === i ? 180 : 0 }}>
                  <ChevronDown className="text-blue-600 dark:text-blue-400" />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="px-8 pb-8 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
