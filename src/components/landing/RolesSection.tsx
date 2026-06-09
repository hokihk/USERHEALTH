import { motion } from 'motion/react';

const roles = ['Company Admin', 'Employee', 'Doctor', 'Laboratory Staff', 'Lawyer'];

export default function RolesSection() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold tracking-tighter text-center mb-16">Who User Health <span className="text-blue-400">Serves</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {roles.map((r, i) => (
            <motion.div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center font-bold">
              {r}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
