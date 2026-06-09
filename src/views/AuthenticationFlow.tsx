import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Mail, Lock, ShieldCheck, Activity, Bell, AlertCircle, Sparkles, Eye, EyeOff, User, Briefcase, Stethoscope, Scale, FlaskConical, UserCog } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


type AuthState = 'login' | 'register-role' | 'register-details' | 'forgot' | 'otp';
type Role = 'admin' | 'employee' | 'doctor' | 'lawyer' | 'lab';

const roles: { id: Role; label: string; icon: React.ElementType }[] = [
  { id: 'admin', label: 'Company Admin', icon: UserCog },
  { id: 'employee', label: 'Employee', icon: User },
  { id: 'doctor', label: 'Medical Doctor', icon: Stethoscope },
  { id: 'lawyer', label: 'Legal Counsel', icon: Scale },
  { id: 'lab', label: 'Laboratory Staff', icon: FlaskConical },
];

export default function AuthenticationFlow() {
  const [state, setState] = useState<AuthState>('login');
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleAuth = () => {
    if (state === 'login') {
        if (selectedRole === 'admin') navigate('/admin/dashboard');
        else if (selectedRole === 'doctor') navigate('/doctor/dashboard');
        else if (selectedRole === 'lab') navigate('/lab/dashboard');
        else if (selectedRole === 'lawyer') navigate('/lawyer/dashboard');
        else navigate('/employee/dashboard');
    }
    else if (state === 'register-role') setState('register-details');
    else if (state === 'register-details') setState('otp');
    else if (state === 'forgot') setState('login');
    else if (state === 'otp') {
        // After successful registration/otp, redirect to login as per request
        setState('login');
    }
  };

  const renderForm = () => {
    const inputClass = "w-full px-4 py-4 rounded-xl bg-slate-900/10 border border-slate-200 dark:border-white/10 dark:bg-slate-900/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all";
    
    switch (state) {
      case 'login': return (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold tracking-tighter">Welcome back</h2>
            <p className="text-slate-500">Sign in to User Health</p>
          </div>
          <input type="email" placeholder="Corporate email" className={inputClass} />
          <div className="relative">
            <input type={showPassword ? "text" : "password"} placeholder="Password" className={inputClass} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <button onClick={() => setState('forgot')} className="text-sm text-blue-500 font-medium hover:underline">Forgot password?</button>
          <button onClick={handleAuth} className="w-full bg-slate-950 dark:bg-blue-600 text-white p-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all">
            Sign In <ArrowRight size={18} />
          </button>
          <div className="text-center text-sm text-slate-500">Don't have an account? <button onClick={() => setState('register-role')} className="text-blue-500 font-semibold hover:underline">Register</button></div>
        </div>
      );
      case 'register-role': return (
        <div className="space-y-6">
            <h2 className="text-3xl font-extrabold tracking-tighter">Choose your role</h2>
            <div className="grid grid-cols-1 gap-4">
                {roles.map(role => (
                    <button key={role.id} onClick={() => { setSelectedRole(role.id); setState('register-details'); }} className={`p-4 rounded-2xl border flex items-center gap-4 transition-all ${selectedRole === role.id ? 'bg-blue-600/10 border-blue-500' : 'bg-white/50 dark:bg-slate-800/50 border-white/10'}`}>
                        <div className="p-3 rounded-full bg-blue-100 dark:bg-slate-700 text-blue-500"><role.icon size={20}/></div>
                        <span className="font-semibold">{role.label}</span>
                    </button>
                ))}
            </div>
        </div>
      );
      case 'register-details': return (
        <div className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-extrabold tracking-tighter">Account details</h2>
            <p className="text-slate-500">Secure access to User Health</p>
          </div>
          <input type="text" placeholder="Full name" className={inputClass} />
          <input type="email" placeholder="Corporate email" className={inputClass} />
          <div className="relative">
            <input type={showPassword ? "text" : "password"} placeholder="Password" className={inputClass} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
           <div className="relative">
            <input type={showPassword ? "text" : "password"} placeholder="Confirm password" className={inputClass} />
          </div>
          <button onClick={handleAuth} className="w-full bg-slate-950 dark:bg-blue-600 text-white p-4 rounded-xl font-bold">Create Account</button>
          <div className="text-center text-sm text-slate-500">Have an account? <button onClick={() => setState('login')} className="text-blue-500 font-semibold hover:underline">Login</button></div>
        </div>
      );
      case 'otp': return (
        <div className="space-y-6 text-center">
            <div className="space-y-2">
              <h2 className="text-4xl font-extrabold tracking-tighter">Verify identity</h2>
              <p className="text-slate-500">Enter the code sent to your email</p>
            </div>
            <input type="text" className="w-full p-4 text-center text-2xl tracking-[1em] rounded-xl bg-slate-900/10 border border-slate-200 dark:border-white/10 dark:bg-slate-900/50" maxLength={6} />
            <button onClick={handleAuth} className="w-full bg-emerald-600 text-white p-4 rounded-xl font-bold">Verify & Continue</button>
        </div>
      );
      case 'forgot': return (
        <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-4xl font-extrabold tracking-tighter">Reset password</h2>
              <p className="text-slate-500">Enter your email for instructions</p>
            </div>
            <input type="email" placeholder="Corporate email" className={inputClass} />
            <button onClick={handleAuth} className="w-full bg-slate-950 dark:bg-blue-600 text-white p-4 rounded-xl font-bold">Send Reset Link</button>
            <button onClick={() => setState('login')} className="w-full text-slate-500 text-sm">Cancel</button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex lg:flex-row flex-col text-slate-900 dark:text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px]" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-[128px]" />
      </div>

      {/* Left Panel - Presentation */}
      <div className="hidden lg:flex flex-1 p-12 flex-col justify-between z-10">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <div className="w-8 h-8 rounded-xl bg-blue-600" /> User Health
        </div>
        <div className="space-y-6 max-w-lg">
          <h1 className="text-6xl font-extrabold tracking-tighter">The future of <br/> Enterprise Health.</h1>
          <p className="text-xl text-slate-500">Unified occupational safety, legal health protection, and laboratory compliance, orchestrated for modern scalability.</p>
        </div>
        <div className="flex gap-4 p-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl">
          <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500"><ShieldCheck size={32} /></div>
          <div>
            <h4 className="font-bold">Enterprise Grade Security</h4>
            <p className="text-sm text-slate-500">SOC2 Type II, GDPR, HIPAA Compliant</p>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth */}
      <div className="flex-1 flex items-center justify-center p-6 z-10 relative">
        {/* Floating Widgets */}
        <motion.div animate={{y: [0, -10, 0]}} transition={{repeat: Infinity, duration: 5}} className="absolute top-20 right-10 p-4 bg-white/50 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-full text-emerald-500"><ShieldCheck size={16}/></div>
            <span className="text-xs font-semibold">Compliance Active</span>
        </motion.div>
        
        <motion.div animate={{y: [0, 10, 0]}} transition={{repeat: Infinity, duration: 6, delay: 1}} className="absolute bottom-20 left-10 p-4 bg-white/50 backdrop-blur-xl border border-white/20 rounded-2xl flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 rounded-full text-amber-500"><Bell size={16}/></div>
            <span className="text-xs font-semibold">2 New Notifications</span>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md bg-white/50 dark:bg-slate-900/50 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-[3rem] shadow-2xl p-10 relative overflow-hidden">
          {/* Subtle Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 via-transparent to-cyan-500/5 pointer-events-none" />
           <AnimatePresence mode="wait">
            <motion.div key={state} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="relative z-10">
                {renderForm()}
            </motion.div>
        </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

