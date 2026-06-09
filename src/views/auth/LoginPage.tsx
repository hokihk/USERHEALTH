import { useState } from 'react';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Sparkles, ChevronRight, AlertCircle } from 'lucide-react';
import { authService } from '@/src/services/auth.service.ts';

export default function LoginPage() {
  const { loginUser } = useStore();
  const t = useT();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await authService.login(email, password);
      loginUser(result.user);
      navigate(`/${result.user.role}/dashboard`);
    } catch (err: any) {
      setError(err?.message || t.invalidCredentials);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: 'var(--bg-base)' }}>
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] shrink-0 p-10 border-e border-[var(--border-subtle)]"
           style={{ background: 'var(--bg-surface)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
            <Sparkles size={16} className="text-white" />
          </div>
          <span className="text-base font-bold text-[var(--text-primary)]">User Health</span>
        </div>

        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-[var(--text-primary)] leading-tight mb-3">
              Occupational Health<br />Management Platform
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Manage employee health, lab results, compliance, and medical certifications — all in one place.
            </p>
          </div>
          <div className="space-y-2">
            {[
              'HIPAA-compliant data handling',
              'Real-time lab result notifications',
              'Automated compliance certificates',
              'AI-powered risk assessment',
            ].map(f => (
              <div key={f} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                {f}
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs text-[var(--text-muted)]">© 2026 User Health Platform</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">

          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Sparkles size={14} className="text-white" />
            </div>
            <span className="font-bold text-[var(--text-primary)]">User Health</span>
          </div>

          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-1">{t.welcomeBack}</h1>
          <p className="text-sm text-[var(--text-secondary)] mb-8">{t.signInContinue}</p>

          {error && (
            <div className="flex items-center gap-2.5 p-3 mb-5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-sm text-rose-400">
              <AlertCircle size={15} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.email}</label>
              <div className="relative">
                <Mail size={14} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input type="email" required placeholder="you@company.com"
                  value={email} onChange={e => setEmail(e.target.value)}
                  className="input ps-9" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider">{t.password}</label>
              <div className="relative">
                <Lock size={14} className="absolute start-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                <input type={showPass ? 'text' : 'password'} required placeholder="••••••••"
                  value={password} onChange={e => setPassword(e.target.value)}
                  className="input ps-9 pe-10" />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-secondary)]">
                  {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn btn-primary btn-lg w-full mt-2">
              {loading
                ? <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                : <>{t.signIn} <ChevronRight size={16} /></>}
            </button>
          </form>

          <p className="text-sm text-center text-[var(--text-muted)] mt-5">
            {t.noAccount}{' '}
            <Link to="/auth/register" className="text-blue-400 hover:text-blue-300 font-medium">{t.createAccount}</Link>
          </p>

        </motion.div>
      </div>
    </div>
  );
}
