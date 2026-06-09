import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard, Users, Stethoscope, FlaskConical, FileText, Shield,
  Calendar, Bell, LogOut, Settings, User, Menu,
  Activity, ClipboardList, ShieldCheck, Brain, Award,
  MessageSquare, Folder, BarChart3, Sun, Moon, Search,
  CheckCircle2, Sparkles, ChevronRight, Languages,
} from 'lucide-react';
import { useStore } from '@/src/store.ts';
import { Role } from '@/src/types.ts';
import { useT } from '@/src/i18n.ts';
import ToastContainer from '@/src/components/ToastContainer.tsx';

type NavItem = { label: string; path: string; icon: React.ElementType; badge?: string };
type NavGroup = { title?: string; items: NavItem[] };

function getNavGroups(role: Role, t: ReturnType<typeof useT>): NavGroup[] {
  switch (role) {
    case 'admin':
      return [
        { title: t.commandCenter, items: [
          { label: t.dashboard,    path: '/admin/dashboard',    icon: LayoutDashboard },
          { label: t.aiAnalytics,  path: '/admin/ai-risk',      icon: Brain },
        ]},
        { title: t.workforce, items: [
          { label: t.employees,    path: '/admin/workforce',    icon: Users },
          { label: t.doctors,      path: '/admin/doctors',      icon: Stethoscope },
          { label: t.laboratories, path: '/admin/laboratories', icon: FlaskConical },
        ]},
        { title: t.compliance, items: [
          { label: t.complianceNav,path: '/admin/compliance',   icon: ShieldCheck },
          { label: t.certificates, path: '/admin/certificates', icon: Award },
        ]},
        { title: t.account, items: [
          { label: t.notifications,path: '/admin/notifications',icon: Bell },
          { label: t.activityLog,  path: '/admin/activity',     icon: Activity },
          { label: t.profile,      path: '/admin/profile',      icon: User },
          { label: t.settings,     path: '/admin/settings',     icon: Settings },
        ]},
      ];
    case 'doctor':
      return [
        { title: t.overview, items: [
          { label: t.dashboard,    path: '/doctor/dashboard',            icon: LayoutDashboard },
        ]},
        { title: t.clinical, items: [
          { label: t.patients,     path: '/doctor/patients',             icon: Users },
          { label: t.examinations, path: '/doctor/medical-examinations', icon: ClipboardList },
          { label: t.appointments, path: '/doctor/appointments',         icon: Calendar },
          { label: t.labRequests,  path: '/doctor/lab-requests',         icon: FlaskConical },
          { label: t.labResults,   path: '/doctor/lab-results',          icon: BarChart3 },
          { label: t.decisions,    path: '/doctor/medical-decisions',    icon: CheckCircle2 },
          { label: t.certificates, path: '/doctor/health-certificates',  icon: Award },
        ]},
        { title: t.management, items: [
          { label: t.reports,      path: '/doctor/reports',              icon: FileText },
          { label: t.documents,    path: '/doctor/documents',            icon: Folder },
          { label: t.notifications,path: '/doctor/notifications',        icon: Bell },
          { label: t.activityLog,  path: '/doctor/activity-log',         icon: Activity },
        ]},
        { title: t.account, items: [
          { label: t.profile,      path: '/doctor/profile',              icon: User },
          { label: t.settings,     path: '/doctor/settings',             icon: Settings },
        ]},
      ];
    case 'lab':
      return [
        { items: [
          { label: t.dashboard,    path: '/lab/dashboard',    icon: LayoutDashboard },
          { label: t.requests,     path: '/lab/requests',     icon: ClipboardList },
          { label: t.results,      path: '/lab/results',      icon: BarChart3 },
          { label: t.notifications,path: '/lab/notifications',icon: Bell },
          { label: t.profile,      path: '/lab/profile',      icon: User },
          { label: t.settings,     path: '/lab/settings',     icon: Settings },
        ]},
      ];
    case 'lawyer':
      return [
        { items: [
          { label: t.dashboard,     path: '/lawyer/dashboard',     icon: LayoutDashboard },
          { label: t.cases,         path: '/lawyer/consultations', icon: Shield },
          { label: t.consultations, path: '/lawyer/consultations', icon: MessageSquare },
          { label: t.files,         path: '/lawyer/files',         icon: Folder },
          { label: t.notifications, path: '/lawyer/notifications', icon: Bell },
          { label: t.profile,       path: '/lawyer/profile',       icon: User },
          { label: t.settings,      path: '/lawyer/settings',      icon: Settings },
        ]},
      ];
    case 'employee':
    default:
      return [
        { items: [
          { label: t.dashboard,    path: '/employee/dashboard',    icon: LayoutDashboard },
          { label: t.appointments, path: '/employee/appointments', icon: Calendar },
          { label: t.documents,    path: '/employee/documents',    icon: Folder },
          { label: t.notifications,path: '/employee/notifications',icon: Bell },
          { label: t.profile,      path: '/employee/profile',      icon: User },
          { label: t.settings,     path: '/employee/settings',     icon: Settings },
        ]},
      ];
  }
}

const roleLabels = (t: ReturnType<typeof useT>): Record<Role, string> => ({
  admin: t.administrator, doctor: t.clinicalDoctor,
  lab: t.labTechnician, lawyer: t.legalCounsel, employee: t.employee,
});

const roleColors: Record<Role, string> = {
  admin: 'from-blue-500 to-indigo-600', doctor: 'from-cyan-500 to-teal-600',
  lab: 'from-violet-500 to-purple-600', lawyer: 'from-amber-500 to-orange-600',
  employee: 'from-emerald-500 to-green-600',
};

export default function DashboardLayout({ children, role }: { children: React.ReactNode; role: Role }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications, markAllRead, logout, theme, setTheme, lang, setLang, currentUser } = useStore();
  const t = useT();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const unread = notifications.filter(n => !n.read).length;
  const navGroups = getNavGroups(role, t);
  const labels = roleLabels(t);
  const isRtl = lang === 'ar';

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); };
  const isActive = (path: string) => location.pathname === path;

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-4 border-b border-[var(--sidebar-border)]">
        <div className="flex items-center gap-3">
          <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${roleColors[role]} flex items-center justify-center shadow-lg shrink-0`}>
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)] leading-none">User Health</p>
            <p className="text-[10px] text-[var(--text-muted)] mt-0.5 truncate max-w-[120px]" title={currentUser?.name ?? labels[role]}>
              {currentUser?.name ?? labels[role]}
            </p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-0.5">
        {navGroups.map((group, gi) => (
          <div key={gi} className={gi > 0 ? 'mt-3' : ''}>
            {group.title && <p className="section-label mb-1">{group.title}</p>}
            {group.items.map(item => (
              <button
                key={item.path + item.label}
                onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                className={`nav-link w-full text-left ${isActive(item.path) ? 'active' : ''}`}
              >
                <item.icon size={15} />
                <span>{item.label}</span>
                {item.badge && (
                  <span className="ms-auto text-[10px] bg-blue-500/20 text-blue-400 px-1.5 py-0.5 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-2.5 py-3 border-t border-[var(--sidebar-border)]">
        <button onClick={handleLogout}
          className="nav-link w-full text-left text-rose-400 hover:bg-rose-500/10 hover:text-rose-400">
          <LogOut size={15} />
          <span>{t.logout}</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: 'var(--bg-base)' }}>
      <ToastContainer />

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 border-e border-[var(--sidebar-border)]"
             style={{ background: 'var(--sidebar-bg)' }}>
        <SidebarContent />
      </aside>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
              onClick={() => setSidebarOpen(false)} />
            <motion.aside
              initial={{ x: isRtl ? 224 : -224 }} animate={{ x: 0 }} exit={{ x: isRtl ? 224 : -224 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className={`fixed ${isRtl ? 'right-0' : 'left-0'} top-0 bottom-0 z-50 w-56 border-e border-[var(--sidebar-border)] lg:hidden`}
              style={{ background: 'var(--sidebar-bg)' }}>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Header */}
        <header className="shrink-0 h-14 flex items-center justify-between px-5 border-b border-[var(--border-subtle)] backdrop-blur-xl z-30"
                style={{ background: 'var(--header-bg)' }}>

          <div className="flex items-center gap-3">
            <button className="lg:hidden btn btn-ghost btn-sm p-1.5" onClick={() => setSidebarOpen(true)}>
              <Menu size={18} />
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
              <span className="capitalize font-medium">{labels[role]}</span>
              <ChevronRight size={11} className={isRtl ? 'rotate-180' : ''} />
              <span className="text-[var(--text-secondary)] capitalize">
                {location.pathname.split('/').pop()?.replace(/-/g, ' ') || t.dashboard}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Search hint */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-[var(--text-muted)] border border-[var(--border-subtle)] cursor-pointer hover:border-[var(--border-default)] transition-colors"
                 style={{ background: 'var(--bg-elevated)' }}>
              <Search size={12} />
              <span>{t.searchHint}</span>
            </div>

            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="btn btn-ghost btn-sm px-2 rounded-lg flex items-center gap-1 text-xs font-semibold"
              title="تغيير اللغة / Change Language"
            >
              <Languages size={14} />
              <span>{lang === 'en' ? 'ع' : 'EN'}</span>
            </button>

            {/* Theme */}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="btn btn-ghost btn-sm p-2 rounded-lg">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button onClick={() => { setNotifOpen(v => !v); if (!notifOpen) markAllRead(); }}
                className="btn btn-ghost btn-sm p-2 rounded-lg relative">
                <Bell size={15} />
                {unread > 0 && (
                  <span className="absolute top-1 end-1 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-[var(--bg-base)]" />
                )}
              </button>

              <AnimatePresence>
                {notifOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.14 }}
                    className="absolute end-0 top-full mt-2 w-80 card shadow-2xl z-50 overflow-hidden"
                    style={{ background: 'var(--bg-elevated)' }}>
                    <div className="px-4 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between">
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{t.notifications}</p>
                      <span className="text-[10px] text-[var(--text-muted)]">{notifications.length} {t.notifTotal}</span>
                    </div>
                    <div className="max-h-72 overflow-y-auto divide-y divide-[var(--border-subtle)]">
                      {notifications.length === 0
                        ? <p className="text-xs text-[var(--text-muted)] text-center py-6">{t.notificationsEmpty}</p>
                        : notifications.slice(0, 8).map(n => (
                          <div key={n.id} className={`px-4 py-3 hover:bg-white/[0.02] transition-colors ${!n.read ? 'bg-blue-500/5' : ''}`}>
                            <p className="text-xs font-semibold text-[var(--text-primary)]">{n.title}</p>
                            <p className="text-[11px] text-[var(--text-muted)] mt-0.5 leading-relaxed">{n.message}</p>
                            <p className="text-[10px] text-[var(--text-muted)] mt-1 font-mono">{new Date(n.timestamp).toLocaleString()}</p>
                          </div>
                        ))}
                    </div>
                    <div className="px-4 py-2.5 border-t border-[var(--border-subtle)]">
                      <button onClick={() => { navigate(`/${role}/notifications`); setNotifOpen(false); }}
                        className="text-xs text-blue-400 hover:text-blue-300 font-medium">
                        {t.viewAll}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Avatar */}
            <button onClick={() => navigate(`/${role}/profile`)}
              className={`w-8 h-8 rounded-full bg-gradient-to-br ${roleColors[role]} flex items-center justify-center text-white text-xs font-bold shadow ring-2 ring-[var(--border-subtle)] hover:ring-blue-500/40 transition-all`}
              title={currentUser?.name ?? labels[role]}>
              {currentUser?.name?.charAt(0).toUpperCase() ?? labels[role].charAt(0)}
            </button>
          </div>
        </header>

        {/* Page */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
