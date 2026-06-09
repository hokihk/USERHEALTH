import React from 'react';

type Variant = 'fit' | 'unfit' | 'pending' | 'info' | 'low' | 'medium' | 'high' | 'emergency' | 'default';

interface BadgeProps {
  variant?: Variant;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

const variantMap: Record<Variant, string> = {
  fit:       'badge-fit',
  unfit:     'badge-unfit',
  pending:   'badge-pending',
  info:      'badge-info',
  low:       'badge-low',
  medium:    'badge-medium',
  high:      'badge-high',
  emergency: 'badge-emergency',
  default:   'bg-white/5 text-slate-400 border border-white/10',
};

export function Badge({ variant = 'default', children, dot, className = '' }: BadgeProps) {
  return (
    <span className={`badge ${variantMap[variant]} ${className}`}>
      {dot && <span className="w-1.5 h-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function statusToBadge(status: string): Variant {
  const s = status.toLowerCase();
  if (s === 'fit') return 'fit';
  if (s === 'unfit') return 'unfit';
  if (s.includes('pending') || s.includes('waiting') || s.includes('progress') || s.includes('reviewing')) return 'pending';
  if (s === 'completed' || s === 'approved' || s === 'active' || s === 'result uploaded') return 'fit';
  if (s === 'declined' || s === 'revoked' || s === 'expired') return 'unfit';
  if (s === 'low') return 'low';
  if (s === 'medium') return 'medium';
  if (s === 'high') return 'high';
  if (s === 'emergency') return 'emergency';
  return 'default';
}
