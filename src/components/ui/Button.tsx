'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'whatsapp';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      loading = false,
      icon,
      iconPosition = 'left',
    fullWidth = false,
    className,
    disabled,
    ...props
  },
  ref
  ) => {
    const baseStyles = `
      inline-flex items-center justify-center font-medium rounded-2xl
      transition-all duration-200 ease-out
      focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2
      disabled:opacity-50 disabled:cursor-not-allowed
      whitespace-nowrap
    `;

    const variants = {
      primary: `
        bg-gradient-to-r from-indigo-600 to-cyan-500 text-white
        hover:from-indigo-700 hover:to-cyan-600
        focus-visible:ring-indigo-500
        shadow-lg shadow-indigo-500/25
        active:scale-[0.98]
      `,
      secondary: `
        bg-slate-800 text-slate-100 border border-slate-700
        hover:bg-slate-700 hover:border-slate-600
        focus-visible:ring-slate-500
        dark:bg-slate-200 dark:text-slate-900 dark:border-slate-300
        dark:hover:bg-slate-300 dark:hover:border-slate-400
      `,
      outline: `
        border-2 border-indigo-500 text-indigo-600
        hover:bg-indigo-500/10
        focus-visible:ring-indigo-500
        dark:text-indigo-400 dark:border-indigo-400
        dark:hover:bg-indigo-400/10
      `,
      ghost: `
        text-slate-600 hover:bg-slate-100
        focus-visible:ring-slate-500
        dark:text-slate-300 dark:hover:bg-slate-800
      `,
      whatsapp: `
        bg-green-500 text-white
        hover:bg-green-600
        focus-visible:ring-green-500
        shadow-lg shadow-green-500/25
        active:scale-[0.98]
      `,
    };

    const sizes = {
      sm: 'px-4 py-2 text-sm gap-2',
      md: 'px-6 py-3 text-base gap-2.5',
      lg: 'px-8 py-4 text-lg gap-3',
      xl: 'px-10 py-5 text-xl gap-3.5',
    };

    const widthStyles = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], widthStyles, className)}
        disabled={disabled || loading}
        aria-busy={loading}
        {...props}
      >
        {loading ? (
          <svg
            className="animate-spin h-5 w-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        ) : icon && iconPosition === 'left' ? (
          <span aria-hidden="true">{icon}</span>
        ) : null}
        {children}
        {icon && iconPosition === 'right' && !loading && (
          <span aria-hidden="true">{icon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = 'Button';