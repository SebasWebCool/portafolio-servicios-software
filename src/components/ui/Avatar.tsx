'use client';

import { forwardRef, HTMLAttributes, useState } from 'react';
import { cn } from '@/lib/utils';

interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  shape?: 'circle' | 'square';
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, fallback, size = 'md', shape = 'circle', className, ...props }, ref) => {
    const sizes = {
      xs: 'w-6 h-6 text-xs',
      sm: 'w-8 h-8 text-sm',
      md: 'w-10 h-10 text-base',
      lg: 'w-12 h-12 text-lg',
      xl: 'w-16 h-16 text-xl',
      '2xl': 'w-24 h-24 text-2xl',
    };

    const shapes = {
      circle: 'rounded-full',
      square: 'rounded-xl',
    };

    const [imageError, setImageError] = useState(false);

    if (src && !imageError) {
      return (
        <div
          ref={ref}
          className={cn('relative overflow-hidden bg-slate-800/50', sizes[size], shapes[shape], className)}
          {...props}
        >
          <img
            src={src}
            alt={alt || ''}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-opacity duration-300"
            loading="lazy"
          />
        </div>
      );
    }

    const initials = fallback
      ? fallback
          .split(' ')
          .map((n) => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2)
      : 'SD';

    return (
      <div
        ref={ref}
        className={cn(
          'flex items-center justify-center font-bold bg-gradient-to-br from-indigo-600 to-cyan-500 text-white',
          sizes[size],
          shapes[shape],
          className
        )}
        {...props}
        aria-label={alt || fallback || 'Avatar'}
      >
        {initials}
      </div>
    );
  }
);
Avatar.displayName = 'Avatar';