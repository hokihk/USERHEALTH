import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate, Link } from 'react-router-dom';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import { authService } from '@/src/services/auth.service.ts';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, ChevronRight, Shield, Stethoscope, FlaskConical, Scale } from 'lucide-react';
import { Role } from '@/src/types.ts';

const ROLES: { role: Role; label: string; icon: React.ElementType; color: string }[] = [
  { role: 'admin',    label: 'Admin',      icon: Shield,       color: 'border-blue-500/40 text-blue-400'   },
  { role: 'doctor',   label: 'Doctor',     icon: Stethoscope,  color: 'border-cyan-500/40 text-cyan-400'    },
  { role: 'lab',      label: 'Lab Tech',   icon: FlaskConical, color: 'border-violet-500/40 text-violet-400' },
  { role: 'lawyer',   label: 'Lawyer',     icon: Scale,        color: 'border-amber-500/40 text-amber-400'  },
  { role: 'employee', label: 'Employee',   icon: User,         color: 'border-emerald-500/40 text-emerald-400' },
];

export default function RegisterPage() {
  const navigate = useNavigate();
  const { loginUser } = useStore();
  const t = useT();
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({ name: '', email: '', password: '', role: '' as Role | '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.role) { setError('Please select a role.'); return; }
    setError('');
    setLoading(true);
    try {
      const result = await authService.register({ name: form.name, email: form.email, password: form.password, role: form.role });
      loginUser(result.user);
      navigate(`/${result.user.role}/dashboard`);
    } catch (err: any) {
      setError(err?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--bg-base)' }}>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-base font-bold text-[var(--text-primary)]">User Health</span>
        </div>

        <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">{t.createAccount}</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-8">Join your organization's health platform</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.fullName}</label>
            <div className="relative">
              <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input type="text" required placeholder="John Doe" className="input pl-9"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.email}</label>
            <div className="relative">
              <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input type="email" required placeholder="you@company.com" className="input pl-9"
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.password}</label>
            <div className="relative">
              <Lock size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input type={showPass ? 'text' : 'password'} required placeholder="Min. 8 characters" className="input pl-9 pr-10"
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              <button type="button" onClick={() => setShowPass(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.selectRole}</label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {ROLES.map(r => (
                <button key={r.role} type="button"
                  onClick={() => setForm(f => ({ ...f, role: r.role }))}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border text-xs font-semibold transition-all ${form.role === r.role ? r.color + ' bg-white/5' : 'border-[var(--border-default)] text-[var(--text-muted)] hover:border-[var(--border-strong)]'}`}>
                  <r.icon size={16} />
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full mt-2">
            {loading ? t.loading : <>{t.createAccount} <ChevronRight size={16} /></>}
          </button>
        </form>

        <p className="text-sm text-center text-[var(--text-muted)] mt-5">
          {t.alreadyAccount}{' '}
          <Link to="/auth/login" className="text-blue-400 hover:text-blue-300 font-medium">{t.signInHere}</Link>
        </p>
      </motion.div>
    </div>
  );
}
