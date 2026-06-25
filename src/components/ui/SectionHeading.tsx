import type { ReactNode } from 'react';

interface SectionHeadingProps {
  badge?: ReactNode;
  title: ReactNode;
  subtitle?: string | ReactNode;
  className?: string;
}

export default function SectionHeading({ badge, title, subtitle, className = '' }: SectionHeadingProps) {
  return (
    <div className={`text-center mb-20 reveal ${className}`}>
      {badge}
      <h2 className="text-4xl sm:text-6xl font-black tracking-tight text-white mb-6">
        {title}
      </h2>
      {subtitle && (
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
