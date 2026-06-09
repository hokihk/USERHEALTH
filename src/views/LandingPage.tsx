import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight, Sun, Moon, Shield, Bell, Activity, Users, FlaskConical,
  Stethoscope, FileText, Award, Brain, CheckCircle2, ChevronDown,
  Play, Lock, Globe, BarChart3, ClipboardList, Star,
  UserCheck, ShieldCheck, Heart,
  Building2, Languages, Sparkles, ChevronRight, Menu, X,
} from 'lucide-react';
import { Language } from '@/src/types.ts';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import ScrollToTop from '@/src/components/landing/ScrollToTop.tsx';

/* ─────────────────────────────── helpers ─────────────────────────────── */

function useCountUp(target: number, duration = 2000, active = false) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const id = setInterval(() => {
      start += step;
      if (start >= target) { setVal(target); clearInterval(id); }
      else setVal(Math.floor(start));
    }, 16);
    return () => clearInterval(id);
  }, [active, target, duration]);
  return val;
}

/* ─────────────────────────────── static icon/color arrays ───────────────── */

const featureMeta = [
  { icon: Stethoscope, color: 'from-cyan-500 to-blue-500',     glow: 'shadow-cyan-500/20'    },
  { icon: FlaskConical, color: 'from-violet-500 to-purple-600', glow: 'shadow-violet-500/20'  },
  { icon: Award,        color: 'from-emerald-500 to-teal-500',  glow: 'shadow-emerald-500/20' },
  { icon: Brain,        color: 'from-rose-500 to-pink-600',     glow: 'shadow-rose-500/20'    },
  { icon: Shield,       color: 'from-amber-500 to-orange-500',  glow: 'shadow-amber-500/20'   },
  { icon: Bell,         color: 'from-blue-500 to-indigo-600',   glow: 'shadow-blue-500/20'    },
];

const stepIcons = [Building2, Users, ClipboardList, FlaskConical, Award];

const testimonialMeta = [
  { avatar: 'SJ', color: 'from-blue-500 to-cyan-500'     },
  { avatar: 'DR', color: 'from-cyan-500 to-teal-500'     },
  { avatar: 'EK', color: 'from-violet-500 to-purple-600' },
];

const roleMeta = [
  { icon: BarChart3,    color: 'from-blue-500 to-indigo-600',   bg: 'bg-blue-500/8 border-blue-500/15'     },
  { icon: Stethoscope,  color: 'from-cyan-500 to-teal-600',     bg: 'bg-cyan-500/8 border-cyan-500/15'     },
  { icon: FlaskConical, color: 'from-violet-500 to-purple-600', bg: 'bg-violet-500/8 border-violet-500/15' },
  { icon: Shield,       color: 'from-amber-500 to-orange-600',  bg: 'bg-amber-500/8 border-amber-500/15'   },
  { icon: Users,        color: 'from-emerald-500 to-green-600', bg: 'bg-emerald-500/8 border-emerald-500/15'},
];


/* ─────────────────────────────── components ─────────────────────────────── */

function StatCard({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const count = useCountUp(value, 1800, active);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-black text-white tabular-nums">
        {count.toLocaleString()}<span className="text-blue-400">{suffix}</span>
      </div>
      <div className="text-sm text-slate-400 mt-1 font-medium">{label}</div>
    </div>
  );
}

function DashboardMockupNew() {
  return (
    <div className="relative w-full max-w-5xl mx-auto mt-20 select-none">
      {/* Glow under */}
      <div className="absolute inset-0 bg-blue-600/20 blur-3xl rounded-3xl" />

      {/* Floating badges */}
      <motion.div animate={{ y: [0,-12,0] }} transition={{ repeat:Infinity,duration:4,ease:'easeInOut' }}
        className="absolute -top-6 -left-6 z-20 flex items-center gap-2.5 px-4 py-2.5 bg-[#0d1117]/90 backdrop-blur-xl rounded-2xl border border-emerald-500/30 shadow-xl shadow-emerald-500/10">
        <div className="w-7 h-7 rounded-lg bg-emerald-500/15 flex items-center justify-center"><UserCheck size={14} className="text-emerald-400" /></div>
        <div><p className="text-[11px] font-bold text-white">Compliance</p><p className="text-[10px] text-emerald-400 font-semibold">98.3% — High</p></div>
      </motion.div>

      <motion.div animate={{ y: [0,12,0] }} transition={{ repeat:Infinity,duration:5,ease:'easeInOut',delay:1 }}
        className="absolute -bottom-6 -right-6 z-20 flex items-center gap-2.5 px-4 py-2.5 bg-[#0d1117]/90 backdrop-blur-xl rounded-2xl border border-amber-500/30 shadow-xl shadow-amber-500/10">
        <div className="w-7 h-7 rounded-lg bg-amber-500/15 flex items-center justify-center"><Bell size={14} className="text-amber-400" /></div>
        <div><p className="text-[11px] font-bold text-white">Alert</p><p className="text-[10px] text-amber-400 font-semibold">Lab result ready</p></div>
      </motion.div>

      <motion.div animate={{ y: [0,-8,0] }} transition={{ repeat:Infinity,duration:6,ease:'easeInOut',delay:0.5 }}
        className="absolute top-1/3 -right-10 z-20 flex items-center gap-2 px-3 py-2 bg-[#0d1117]/90 backdrop-blur-xl rounded-xl border border-blue-500/30 shadow-lg">
        <Brain size={12} className="text-blue-400" /><p className="text-[10px] font-semibold text-blue-300">AI Risk Scan Active</p>
      </motion.div>

      {/* Main mockup frame */}
      <motion.div animate={{ y:[0,-4,0] }} transition={{ repeat:Infinity,duration:7,ease:'easeInOut' }}
        className="relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl"
        style={{ background: 'linear-gradient(135deg, #0d1117 0%, #111827 100%)' }}>

        {/* Window bar */}
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="w-3 h-3 rounded-full bg-rose-500/70" />
          <div className="w-3 h-3 rounded-full bg-amber-500/70" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
          <div className="mx-auto flex items-center gap-2 px-4 py-1 rounded-full text-[11px] text-slate-500 border border-white/5" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" /><span>app.userhealth.io / admin / dashboard</span>
          </div>
        </div>

        <div className="flex">
          {/* Mini sidebar */}
          <div className="w-14 flex flex-col items-center gap-4 py-5 border-r border-white/5" style={{ background: 'rgba(255,255,255,0.01)' }}>
            {[Activity, Users, ClipboardList, FlaskConical, Award, Bell].map((Icon, i) => (
              <div key={i} className={`w-8 h-8 rounded-lg flex items-center justify-center ${i === 0 ? 'bg-blue-500/20 text-blue-400' : 'text-slate-600 hover:text-slate-400'}`}>
                <Icon size={14} />
              </div>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-5 space-y-4">
            {/* Header row */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] text-slate-500 font-medium">Admin Dashboard</p>
                <p className="text-sm font-bold text-white">Health Operations Center</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[10px] font-semibold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                </div>
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] text-white font-bold">A</div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label:'Total Employees', val:'2,847', color:'text-blue-400', bg:'bg-blue-500/10' },
                { label:'Compliance',      val:'98.3%', color:'text-emerald-400', bg:'bg-emerald-500/10' },
                { label:'Pending Exams',   val:'23',    color:'text-amber-400', bg:'bg-amber-500/10' },
                { label:'Certificates',    val:'1,204', color:'text-violet-400', bg:'bg-violet-500/10' },
              ].map((s,i) => (
                <div key={i} className={`${s.bg} rounded-xl p-3 border border-white/5`}>
                  <p className="text-[9px] text-slate-500 mb-1">{s.label}</p>
                  <p className={`text-base font-black ${s.color}`}>{s.val}</p>
                </div>
              ))}
            </div>

            {/* Chart + table */}
            <div className="grid grid-cols-5 gap-3">
              <div className="col-span-3 rounded-xl border border-white/5 p-3" style={{ background:'rgba(255,255,255,0.02)' }}>
                <p className="text-[10px] text-slate-500 mb-3">Compliance Trend — Last 6 months</p>
                <div className="flex items-end gap-1.5 h-16">
                  {[62,71,78,85,91,98].map((h,i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height:`${h}%`, background:`rgba(59,130,246,${0.2+i*0.12})` }} />
                  ))}
                </div>
              </div>
              <div className="col-span-2 rounded-xl border border-white/5 p-3 space-y-2" style={{ background:'rgba(255,255,255,0.02)' }}>
                <p className="text-[10px] text-slate-500">Recent Activity</p>
                {[
                  { dot:'bg-emerald-400', text:'Certificate issued — A. Johnson' },
                  { dot:'bg-amber-400',   text:'Lab result uploaded — D. Miller' },
                  { dot:'bg-blue-400',    text:'Exam scheduled — E. Rostova' },
                ].map((r,i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${r.dot}`} />
                    <p className="text-[9px] text-slate-400 truncate">{r.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─────────────────────────────── main ─────────────────────────────────── */

export default function LandingPage({ lang, setLang, theme, setTheme }: { lang: Language; setLang: (l: Language) => void; theme: 'light'|'dark'; setTheme: (t: 'light'|'dark') => void }) {
  const navigate = useNavigate();
  const { setLang: storeLang } = useStore();
  const tr = useT();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number|null>(0);
  const statsRef = useRef<HTMLDivElement>(null);
  const statsInView = useInView(statsRef, { once: true, margin: '-100px' });

  const handleSetLang = (l: Language) => { setLang(l); storeLang(l); };

  const navLinks = [
    { label: tr.landingNavFeatures, href: '#features' },
    { label: tr.landingNavWorkflow,  href: '#workflow' },
    { label: tr.landingNavSecurity,  href: '#security' },
    { label: tr.landingNavFaq,       href: '#faq' },
  ];

  const stats = [
    { value: 12400, suffix: '+', label: tr.landingStatsEmp },
    { value: 98,    suffix: '%', label: tr.landingStatsComp },
    { value: 540,   suffix: '+', label: tr.landingStatsPartners },
    { value: 24,    suffix: 'h', label: tr.landingStatsResponse },
  ];

  const features = featureMeta.map((m, i) => ({
    ...m,
    title: tr[`feat${i+1}Title` as keyof typeof tr] as string,
    desc:  tr[`feat${i+1}Desc`  as keyof typeof tr] as string,
  }));

  const steps = stepIcons.map((icon, i) => ({
    icon,
    title: tr[`step${i+1}Title` as keyof typeof tr] as string,
    desc:  tr[`step${i+1}Desc`  as keyof typeof tr] as string,
  }));

  const testimonials = testimonialMeta.map((m, i) => ({
    ...m,
    text:    tr[`test${i+1}`    as keyof typeof tr] as string,
    name:    tr[`test${i+1}Name` as keyof typeof tr] as string,
    role:    tr[`test${i+1}Role` as keyof typeof tr] as string,
    company: tr[`test${i+1}Co`   as keyof typeof tr] as string,
    stars: 5,
  }));

  const faqs = [1,2,3,4].map(i => ({
    q: tr[`faq${i}Q` as keyof typeof tr] as string,
    a: tr[`faq${i}A` as keyof typeof tr] as string,
  }));

  const roles = roleMeta.map((m, i) => ({
    ...m,
    role: [tr.admin, tr.doctor, tr.lab, tr.lawyer, tr.employee][i],
    desc: [tr.roleAdminDesc, tr.roleDoctorDesc, tr.roleLabDesc, tr.roleLawyerDesc, tr.roleEmpDesc][i],
  }));

  const secItems = [
    { icon: Lock,     label: tr.sec1 },
    { icon: Shield,   label: tr.sec2 },
    { icon: FileText, label: tr.sec3 },
    { icon: Globe,    label: tr.sec4 },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#060B18', color: '#f1f5f9' }}>
      <ScrollToTop />

      {/* ── Background ── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-indigo-600/8 rounded-full blur-[100px]" />
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.015]"
          style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize: '80px 80px' }} />
      </div>

      {/* ══════════════════ NAVBAR ══════════════════ */}
      <nav className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-2xl" style={{ background: 'rgba(6,11,24,0.85)' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
              <Heart size={14} className="text-white" fill="white" />
            </div>
            <span className="text-base font-black tracking-tight text-white">User<span className="text-blue-400">Health</span></span>
          </div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(l => (
              <a key={l.label} href={l.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors">{l.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Lang */}
            <button onClick={() => handleSetLang(lang === 'en' ? 'ar' : 'en')}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all">
              <Languages size={13} />
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
            {/* Theme */}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white border border-white/10 hover:border-white/20 transition-all">
              {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            </button>
            <button onClick={() => navigate('/auth/login')}
              className="hidden md:block px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors">{tr.landingLogin}</button>
            <button onClick={() => navigate('/auth/login')}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', boxShadow: '0 4px 20px rgba(37,99,235,0.35)' }}>
              {tr.landingGetStarted}
            </button>
            <button className="md:hidden w-8 h-8 flex items-center justify-center text-slate-400" onClick={() => setMobileMenuOpen(v => !v)}>
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ height:0,opacity:0 }} animate={{ height:'auto',opacity:1 }} exit={{ height:0,opacity:0 }}
              className="md:hidden overflow-hidden border-t border-white/5" style={{ background:'rgba(6,11,24,0.97)' }}>
              <div className="px-6 py-4 space-y-3">
                {navLinks.map(l => <a key={l.label} href={l.href} onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm text-slate-400 hover:text-white py-1.5">{l.label}</a>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7 }}>
          {/* Badge */}
          <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.2 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full text-xs font-semibold text-blue-300 border border-blue-500/20"
            style={{ background: 'rgba(37,99,235,0.08)' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            {tr.landingBadge}
            <Sparkles size={12} />
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.92] mb-6">
            <span className="text-white">{tr.landingHero1}</span>
            <br />
            <span style={{ background: 'linear-gradient(135deg, #60a5fa 0%, #06b6d4 50%, #818cf8 100%)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              {tr.landingHero2}
            </span>
          </h1>

          {/* Subhead */}
          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            {tr.landingHeroSub}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <button onClick={() => navigate('/auth/login')}
              className="group flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-bold text-white transition-all hover:scale-105 active:scale-95"
              style={{ background:'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)', boxShadow:'0 8px 30px rgba(37,99,235,0.4)' }}>
              {tr.landingCta1}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => navigate('/auth/login')}
              className="flex items-center gap-2.5 px-7 py-3.5 rounded-2xl text-sm font-semibold text-slate-300 border border-white/10 hover:border-white/20 hover:text-white hover:bg-white/5 transition-all">
              <Play size={14} className="text-blue-400" fill="currentColor" />
              {tr.landingCta2}
            </button>
          </div>

          {/* Trust strip */}
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-500">
            {[tr.landingTrust1, tr.landingTrust2, tr.landingTrust3].map(txt => (
              <div key={txt} className="flex items-center gap-1.5">
                <CheckCircle2 size={12} className="text-emerald-500" />
                {txt}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Dashboard mockup */}
        <DashboardMockupNew />
      </section>

      {/* ══════════════════ STATS ══════════════════ */}
      <section ref={statsRef} className="relative border-y border-white/5 py-16" style={{ background:'rgba(255,255,255,0.02)' }}>
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s,i) => <StatCard key={i} {...s} active={statsInView} />)}
        </div>
      </section>

      {/* ══════════════════ FEATURES ══════════════════ */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-28">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">{tr.landingFeaturesLabel}</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">
            {tr.landingFeaturesTitle1}<br />
            <span style={{ background:'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)', WebkitBackgroundClip:'text', backgroundClip:'text', WebkitTextFillColor:'transparent' }}>{tr.landingFeaturesTitle2}</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">{tr.landingFeaturesSub}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
              transition={{ delay:i*0.08 }}
              whileHover={{ y:-6, scale:1.02 }}
              className={`group relative p-7 rounded-2xl border border-white/5 hover:border-white/10 cursor-default transition-all duration-300 overflow-hidden shadow-xl ${f.glow} hover:shadow-2xl`}
              style={{ background:'linear-gradient(135deg, rgba(13,17,23,1) 0%, rgba(22,27,39,1) 100%)' }}>
              {/* Gradient orb */}
              <div className={`absolute -top-8 -right-8 w-24 h-24 rounded-full bg-gradient-to-br ${f.color} opacity-10 group-hover:opacity-20 blur-xl transition-opacity`} />
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-5 shadow-lg`}>
                <f.icon size={20} className="text-white" />
              </div>
              <h3 className="font-bold text-base text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════ WORKFLOW ══════════════════ */}
      <section id="workflow" className="relative py-28 border-y border-white/5" style={{ background:'rgba(255,255,255,0.015)' }}>
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
            className="text-center mb-20">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3">{tr.landingWorkflowLabel}</p>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">{tr.landingWorkflowTitle}</h2>
            <p className="text-slate-400 max-w-lg mx-auto text-sm">{tr.landingWorkflowSub}</p>
          </motion.div>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

            <div className="grid md:grid-cols-5 gap-8">
              {steps.map((step, i) => (
                <motion.div key={i}
                  initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
                  transition={{ delay:i*0.1 }}
                  className="flex flex-col items-center text-center group">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/50 transition-colors"
                      style={{ background:'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(79,70,229,0.1) 100%)' }}>
                      <step.icon size={28} className="text-blue-400 group-hover:text-blue-300 transition-colors" />
                    </div>
                    <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center text-[11px] font-black text-white shadow-lg">
                      {i+1}
                    </div>
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════ ROLES STRIP ══════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="text-center mb-14">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-400 mb-3">{tr.landingRolesLabel}</p>
          <h2 className="text-4xl font-black tracking-tight text-white">{tr.landingRolesTitle}</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {roles.map((r, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }}
              whileHover={{ y:-5, scale:1.03 }}
              className={`p-6 rounded-2xl border ${r.bg} transition-all cursor-default`}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center mb-4 shadow-lg`}>
                <r.icon size={18} className="text-white" />
              </div>
              <p className="font-bold text-sm text-white mb-2">{r.role}</p>
              <p className="text-xs text-slate-500 leading-relaxed">{r.desc}</p>
              <button onClick={() => navigate('/auth/login')}
                className="mt-4 flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group">
                {tr.landingExplore} <ChevronRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════ SECURITY ══════════════════ */}
      <section id="security" className="relative border-y border-white/5 py-24 overflow-hidden" style={{ background:'rgba(255,255,255,0.015)' }}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}>
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-3">{tr.landingSecurityLabel}</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-5 leading-tight">
                {tr.landingSecurityTitle1}<br />{tr.landingSecurityTitle2}
              </h2>
              <p className="text-slate-400 leading-relaxed mb-8 text-sm">{tr.landingSecuritySub}</p>
              <div className="space-y-4">
                {secItems.map((item,i) => (
                  <motion.div key={i} initial={{ opacity:0, x:-20 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ delay:i*0.08 }}
                    className="flex items-center gap-3.5 p-4 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-colors"
                    style={{ background:'rgba(255,255,255,0.02)' }}>
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center shrink-0">
                      <item.icon size={16} className="text-emerald-400" />
                    </div>
                    <span className="text-sm text-slate-300">{item.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Visual */}
            <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              className="relative">
              <div className="aspect-square max-w-sm mx-auto relative">
                {/* Rings */}
                {[0,1,2].map(i => (
                  <div key={i} className="absolute inset-0 rounded-full border border-emerald-500/10 m-auto"
                    style={{ width:`${(i+1)*33}%`, height:`${(i+1)*33}%` }} />
                ))}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                    <ShieldCheck size={40} className="text-white" />
                  </div>
                </div>
                {/* Orbiting dots */}
                {[{label:'HIPAA',deg:0},{label:'AES-256',deg:72},{label:'RBAC',deg:144},{label:'GDPR',deg:216},{label:'TLS 1.3',deg:288}].map((d,i) => {
                  const rad = (d.deg - 90) * Math.PI / 180;
                  const r = 42;
                  return (
                    <div key={i} className="absolute text-[10px] font-bold text-emerald-400/80 bg-emerald-500/10 px-2 py-1 rounded-full border border-emerald-500/20"
                      style={{ left:`${50 + r*Math.cos(rad)}%`, top:`${50 + r*Math.sin(rad)}%`, transform:'translate(-50%,-50%)' }}>
                      {d.label}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════ TESTIMONIALS ══════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-28">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3">{tr.landingTestimonialsLabel}</p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white mb-4">{tr.landingTestimonialsTitle}</h2>
          <p className="text-slate-400 max-w-lg mx-auto text-sm">{tr.landingTestimonialsSub}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }}
              whileHover={{ y:-6 }}
              className="relative p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all overflow-hidden"
              style={{ background:'linear-gradient(135deg, rgba(13,17,23,1) 0%, rgba(22,27,39,1) 100%)' }}>
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {Array(t.stars).fill(0).map((_,s) => <Star key={s} size={13} className="text-amber-400" fill="currentColor" />)}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-7 italic">{t.text}</p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-xs font-bold text-white shadow-lg`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.role} · {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════ FAQ ══════════════════ */}
      <section id="faq" className="relative border-t border-white/5 py-24" style={{ background:'rgba(255,255,255,0.015)' }}>
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
            className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">{tr.landingFaqLabel}</p>
            <h2 className="text-4xl font-black tracking-tight text-white">{tr.landingFaqTitle}</h2>
          </motion.div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} initial={{ opacity:0, y:15 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.07 }}
                className="rounded-xl border border-white/5 overflow-hidden"
                style={{ background:'rgba(255,255,255,0.025)' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-white/5 transition-colors">
                  <span className="text-sm font-semibold text-white">{faq.q}</span>
                  <ChevronDown size={15} className={`text-slate-400 transition-transform shrink-0 ms-4 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height:0,opacity:0 }} animate={{ height:'auto',opacity:1 }} exit={{ height:0,opacity:0 }} transition={{ duration:0.22 }}
                      className="overflow-hidden">
                      <div className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-4">{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════ CTA ══════════════════ */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          className="relative overflow-hidden rounded-3xl p-14 text-center"
          style={{ background:'linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 40%, #0e7490 100%)' }}>
          {/* Background decoration */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-400/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage:'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)', backgroundSize:'40px 40px' }} />

          <div className="relative z-10">
            <p className="text-blue-200 text-xs font-bold uppercase tracking-widest mb-3">{tr.landingCtaLabel}</p>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
              {tr.landingCtaTitle1}<br />{tr.landingCtaTitle2}
            </h2>
            <p className="text-blue-100/80 max-w-lg mx-auto mb-10 text-sm leading-relaxed">{tr.landingCtaSub}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={() => navigate('/auth/login')}
                className="group flex items-center gap-2.5 px-8 py-4 rounded-2xl text-sm font-bold text-slate-900 bg-white hover:scale-105 active:scale-95 transition-all shadow-2xl">
                {tr.landingCta1}
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => navigate('/auth/login')}
                className="px-8 py-4 rounded-2xl text-sm font-semibold text-white border border-white/20 hover:bg-white/10 transition-all">
                {tr.landingCtaDemo}
              </button>
            </div>
            <p className="text-blue-200/60 text-xs mt-6">{tr.ctaFooterNote}</p>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════ FOOTER ══════════════════ */}
      <footer className="border-t border-white/5 py-14" style={{ background:'rgba(6,11,24,0.8)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                  <Heart size={12} className="text-white" fill="white" />
                </div>
                <span className="font-black text-sm text-white">User<span className="text-blue-400">Health</span></span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{tr.landingFooterDesc}</p>
            </div>
            {[
              { title: tr.landingFooterPlatform, links:['Features','How It Works','Security','Pricing'] },
              { title: tr.landingFooterCompany,  links:['About','Blog','Careers','Contact'] },
              { title: tr.landingFooterLegal,    links:['Privacy Policy','Terms of Service','GDPR','HIPAA'] },
            ].map((col,i) => (
              <div key={i}>
                <p className="text-xs font-bold text-white uppercase tracking-wider mb-4">{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map(l => <li key={l}><a href="#" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
            <p className="text-xs text-slate-600">© 2026 User Health Platform. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-600">{tr.landingFooterLang}:</span>
              {(['en','ar'] as Language[]).map(l => (
                <button key={l} onClick={() => handleSetLang(l)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${lang===l ? 'bg-blue-600 text-white' : 'text-slate-500 hover:text-slate-300 border border-white/5 hover:border-white/10'}`}>
                  {l === 'en' ? 'English' : 'العربية'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
