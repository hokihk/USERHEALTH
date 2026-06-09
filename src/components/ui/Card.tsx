import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  elevated?: boolean;
  hover?: boolean;
  accentColor?: 'blue' | 'cyan' | 'green' | 'amber' | 'rose' | 'purple';
  onClick?: () => void;
}

const accentMap = {
  blue:   'stat-card-blue',
  cyan:   'stat-card-cyan',
  green:  'stat-card-green',
  amber:  'stat-card-amber',
  rose:   'stat-card-rose',
  purple: 'stat-card-purple',
};

export function Card({ children, className = '', elevated, hover, accentColor, onClick }: CardProps) {
  const base = elevated ? 'card-elevated' : 'card';
  const hoverCls = hover ? 'transition-transform duration-200 hover:-translate-y-1 cursor-pointer' : '';
  const accent = accentColor ? accentMap[accentColor] : '';

  return (
    <div className={`${base} ${hoverCls} ${accent} ${className}`} onClick={onClick}>
      {children}
    </div>
  );
}

interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  trend?: string;
  trendUp?: boolean;
  accentColor?: CardProps['accentColor'];
  subtitle?: string;
}

export function StatCard({ label, value, icon: Icon, trend, trendUp, accentColor = 'blue', subtitle }: StatCardProps) {
  const iconColorMap = {
    blue:   'text-blue-400 bg-blue-500/10',
    cyan:   'text-cyan-400 bg-cyan-500/10',
    green:  'text-emerald-400 bg-emerald-500/10',
    amber:  'text-amber-400 bg-amber-500/10',
    rose:   'text-rose-400 bg-rose-500/10',
    purple: 'text-purple-400 bg-purple-500/10',
  };

  return (
    <Card accentColor={accentColor} hover className="p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-2.5 rounded-xl ${iconColorMap[accentColor]}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="text-2xl font-bold text-[var(--text-primary)] tracking-tight mb-1">{value}</p>
      <p className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wider">{label}</p>
      {trend && (
        <p className={`text-xs mt-2 flex items-center gap-1 font-medium ${trendUp ? 'text-emerald-400' : 'text-rose-400'}`}>
          {trend}
        </p>
      )}
      {subtitle && <p className="text-xs text-[var(--text-muted)] mt-1">{subtitle}</p>}
    </Card>
  );
}
