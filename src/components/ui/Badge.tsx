'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, variant = 'default', size = 'md', dot = false, className, ...props }, ref) => {
    const variants = {
      default: 'bg-slate-800 text-slate-200 border border-slate-700 dark:bg-slate-200 dark:text-slate-800 dark:border-slate-300',
      primary: 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/20',
      success: 'bg-green-500/20 text-green-300 border border-green-500/30 dark:bg-green-500/10 dark:text-green-400 dark:border-green-500/20',
      warning: 'bg-amber-500/20 text-amber-300 border border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20',
      danger: 'bg-red-500/20 text-red-300 border border-red-500/30 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20',
      outline: 'bg-transparent text-slate-300 border border-slate-600 dark:text-slate-500 dark:border-slate-400',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs gap-1',
      md: 'px-2.5 py-1 text-sm gap-1.5',
      lg: 'px-3 py-1.5 text-base gap-2',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              'w-1.5 h-1.5 rounded-full',
              variant === 'primary' && 'bg-indigo-400',
              variant === 'success' && 'bg-green-400',
              variant === 'warning' && 'bg-amber-400',
              variant === 'danger' && 'bg-red-400',
              variant === 'default' && 'bg-slate-400',
              variant === 'outline' && 'bg-slate-400'
            )}
            aria-hidden="true"
          />
        )}
        {children}
      </span>
    );
  }
);
Badge.displayName = 'Badge';