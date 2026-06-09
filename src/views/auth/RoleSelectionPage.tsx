import React from 'react';
import { motion } from 'motion/react';
import { useStore } from '@/src/store.ts';
import { useNavigate } from 'react-router-dom';
import { Role } from '@/src/types.ts';
import { Shield, Stethoscope, FlaskConical, Scale, User, ArrowRight, Sparkles } from 'lucide-react';

const roles: { role: Role; label: string; icon: React.ElementType; desc: string; color: string; gradient: string }[] = [
  {
    role: 'admin', label: 'Administrator', icon: Shield,
    desc: 'Full system oversight, workforce management, compliance tracking.',
    color: 'text-blue-400', gradient: 'from-blue-500/20 to-indigo-500/10',
  },
  {
    role: 'doctor', label: 'Clinical Doctor', icon: Stethoscope,
    desc: 'Manage patients, examinations, lab orders and medical certifications.',
    color: 'text-cyan-400', gradient: 'from-cyan-500/20 to-teal-500/10',
  },
  {
    role: 'lab', label: 'Lab Technician', icon: FlaskConical,
    desc: 'Process lab requests, upload analysis results and manage samples.',
    color: 'text-violet-400', gradient: 'from-violet-500/20 to-purple-500/10',
  },
  {
    role: 'lawyer', label: 'Legal Counsel', icon: Scale,
    desc: 'Handle employee legal cases, compliance review and case files.',
    color: 'text-amber-400', gradient: 'from-amber-500/20 to-orange-500/10',
  },
  {
    role: 'employee', label: 'Employee', icon: User,
    desc: 'View your health status, appointments, documents and reports.',
    color: 'text-emerald-400', gradient: 'from-emerald-500/20 to-green-500/10',
  },
];

export default function RoleSelectionPage() {
  const navigate = useNavigate();
  React.useEffect(() => { navigate('/auth/login', { replace: true }); }, []);
  return null;
}
