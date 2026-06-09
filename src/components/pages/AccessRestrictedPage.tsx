import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

export default function AccessRestrictedPage() {
  const navigate = useNavigate();
  const t = useT();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }} 
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-slate-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-3xl text-center shadow-2xl"
      >
        <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={40} className="text-red-500" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tighter text-white mb-2">{t.accessRestricted}</h1>
        <p className="text-slate-400 mb-8">You do not have permission to access this area.</p>
        <button
          onClick={() => navigate('/')}
          className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-slate-200 transition"
        >
          {t.backToDashboard}
        </button>
      </motion.div>
    </div>
  );
}
