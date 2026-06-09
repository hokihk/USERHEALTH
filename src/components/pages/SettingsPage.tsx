import React, { useState } from 'react';
import DashboardLayout from '@/src/components/DashboardLayout.tsx';
import { Role } from '@/src/types.ts';
import { useStore } from '@/src/store.ts';
import { useT } from '@/src/i18n.ts';
import { Sun, Moon, ChevronRight } from 'lucide-react';

export default function SettingsPage({ role }: { role: string }) {
  const r = role as Role;
  const { theme, setTheme, lang, setLang } = useStore();
  const t = useT();
  const [notifEmail, setNotifEmail]     = useState(true);
  const [notifBrowser, setNotifBrowser] = useState(true);
  const [notifLab, setNotifLab]         = useState(true);
  const [notifAppt, setNotifAppt]       = useState(true);

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button onClick={() => onChange(!value)}
      className={`w-10 h-5 rounded-full transition-colors relative ${value ? 'bg-blue-500' : 'bg-[var(--border-default)]'}`}>
      <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-transform ${value ? 'translate-x-5' : 'translate-x-0.5'}`} />
    </button>
  );

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="card p-5 space-y-4">
      <h3 className="text-sm font-semibold text-[var(--text-primary)] pb-3 border-b border-[var(--border-subtle)]">{title}</h3>
      {children}
    </div>
  );

  const Row = ({ label, sub, children }: { label: string; sub?: string; children: React.ReactNode }) => (
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-[var(--text-primary)]">{label}</p>
        {sub && <p className="text-xs text-[var(--text-muted)] mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  );

  return (
    <DashboardLayout role={r}>
      <div className="max-w-2xl mx-auto space-y-5 animate-fade-up">
        <h1 className="text-2xl font-bold text-[var(--text-primary)]">{t.settings}</h1>

        {/* Appearance */}
        <Section title={t.appearance}>
          <Row label={t.theme}>
            <div className="flex gap-2">
              <button onClick={() => setTheme('dark')}
                className={`btn btn-sm ${theme === 'dark' ? 'btn-primary' : 'btn-secondary'}`}>
                <Moon size={13} /> {t.dark}
              </button>
              <button onClick={() => setTheme('light')}
                className={`btn btn-sm ${theme === 'light' ? 'btn-primary' : 'btn-secondary'}`}>
                <Sun size={13} /> {t.light}
              </button>
            </div>
          </Row>
        </Section>

        {/* Language */}
        <Section title={t.language}>
          <Row label={t.interfaceLanguage}>
            <select value={lang} onChange={e => setLang(e.target.value as 'en' | 'ar')}
              className="input w-auto py-1.5 px-3 text-sm" style={{ width: 'auto' }}>
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </Row>
        </Section>

        {/* Notifications */}
        <Section title={t.notificationsTitle}>
          {[
            { label: t.emailNotifications,   value: notifEmail,   onChange: setNotifEmail },
            { label: t.browserAlerts,        value: notifBrowser, onChange: setNotifBrowser },
            { label: t.labResultAlerts,      value: notifLab,     onChange: setNotifLab },
            { label: t.appointmentReminders, value: notifAppt,    onChange: setNotifAppt },
          ].map(item => (
            <Row key={item.label} label={item.label}>
              <Toggle value={item.value} onChange={item.onChange} />
            </Row>
          ))}
        </Section>

        {/* Security */}
        <Section title={t.security}>
          {[
            { label: t.changePassword, sub: t.changePasswordSub },
            { label: t.twoFactor,      sub: t.twoFactorSub },
            { label: t.activeSessions, sub: t.activeSessionsSub },
          ].map(item => (
            <button key={item.label} className="flex items-center justify-between w-full hover:bg-[var(--bg-elevated)] p-2 -mx-2 rounded-xl transition-colors">
              <div className="text-start">
                <p className="text-sm text-[var(--text-primary)]">{item.label}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.sub}</p>
              </div>
              <ChevronRight size={14} className={`text-[var(--text-muted)] ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </Section>

        {/* Danger zone */}
        <Section title={t.dangerZone}>
          <div className="flex items-center justify-between p-3 rounded-xl border border-rose-500/20 bg-rose-500/5">
            <div>
              <p className="text-sm text-rose-400 font-medium">{t.deleteAccount}</p>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">{t.deleteAccountDesc}</p>
            </div>
            <button className="btn btn-danger btn-sm">{t.delete}</button>
          </div>
        </Section>
      </div>
    </DashboardLayout>
  );
}
