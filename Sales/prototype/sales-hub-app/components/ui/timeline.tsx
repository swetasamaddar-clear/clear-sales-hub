import React from 'react';
import { cn } from '@/lib/utils';

interface TimelineProps {
  children: React.ReactNode;
  className?: string;
}

export function Timeline({ children, className }: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      <div className="absolute left-[9px] top-0 bottom-0 w-[2px] bg-slate-200" />
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
}

interface TimelineDotProps {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'primary';
  size?: 'sm' | 'md' | 'lg';
}

export function TimelineDot({ variant = 'default', size = 'md' }: TimelineDotProps) {
  const sizeClasses = {
    sm: 'h-3 w-3',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };

  const variantClasses = {
    default: 'bg-slate-400 border-slate-200',
    success: 'bg-green-500 border-green-200 shadow-[0_0_12px_rgba(34,197,94,0.3)]',
    warning: 'bg-amber-500 border-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.3)]',
    danger: 'bg-red-500 border-red-200 shadow-[0_0_12px_rgba(239,68,68,0.3)]',
    primary: 'bg-brand-600 border-brand-200 shadow-[0_0_12px_rgba(37,99,235,0.3)]',
  };

  return (
    <div
      className={cn(
        'relative z-10 rounded-full border-4 border-white',
        sizeClasses[size],
        variantClasses[variant]
      )}
    />
  );
}

interface TimelineItemProps {
  children: React.ReactNode;
  dot?: React.ReactNode;
  className?: string;
}

export function TimelineItem({ children, dot, className }: TimelineItemProps) {
  return (
    <div className={cn('relative flex gap-4', className)}>
      <div className="flex flex-col items-center">
        {dot || <TimelineDot />}
      </div>
      <div className="flex-1 pb-8">
        {children}
      </div>
    </div>
  );
}

interface TimelineContentProps {
  children: React.ReactNode;
  className?: string;
}

export function TimelineContent({ children, className }: TimelineContentProps) {
  return (
    <div className={cn('rounded-xl border border-slate-200 bg-white p-5 shadow-sm', className)}>
      {children}
    </div>
  );
}
