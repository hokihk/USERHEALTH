import { motion } from 'motion/react';

const steps = [
  'Company registration',
  'Employee onboarding',
  'Medical examination',
  'Lab results workflow',
  'Confidential reporting'
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-extrabold tracking-tighter text-center mb-16">How It <span className="text-blue-400">Works</span></h2>
        <div className="flex flex-col md:flex-row justify-between gap-8">
          {steps.map((s, i) => (
            <div key={i} className="flex-1 text-center">
              <div className="w-16 h-16 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                {i + 1}
              </div>
              <p className="font-bold">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
