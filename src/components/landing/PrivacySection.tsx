import { Shield } from 'lucide-react';

export default function PrivacySection() {
  return (
    <section id="privacy" className="py-24 bg-slate-900 border-y border-white/5">
      <div className="container mx-auto px-6 text-center">
        <Shield size={64} className="mx-auto text-cyan-500 mb-8" />
        <h2 className="text-4xl font-extrabold tracking-tighter mb-8">Uncompromising <span className="text-cyan-400">Privacy & Confidentiality</span></h2>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          User Health enforces strict data separation. Companies access only administrative status updates. Deep medical diagnoses, personal doctor notes, and legal consultations remain entirely confidential and isolated.
        </p>
      </div>
    </section>
  );
}
