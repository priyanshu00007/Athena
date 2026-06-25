import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
  color?: 'pink' | 'purple' | 'amber' | 'emerald' | 'indigo' | 'violet' | 'cyan' | 'white';
}

const colorMap = {
  pink: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
  purple: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
  indigo: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/20',
  violet: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  white: 'bg-white/5 text-white/70 border-white/10',
};

export default function Badge({ children, className = '', icon, color = 'white' }: BadgeProps) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${colorMap[color]} px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-6 backdrop-blur-sm ${className}`}>
      {icon}
      {children}
    </div>
  );
}
