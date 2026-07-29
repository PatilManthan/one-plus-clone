import { HTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface OnePlusBadgeProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'new' | 'default';
}

const OnePlusBadge = forwardRef<HTMLDivElement, OnePlusBadgeProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center text-xs font-medium',
          {
            'px-2 py-0.5 rounded-full bg-[#FF3E30] text-white': variant === 'new',
            'px-3 py-1 rounded-md bg-muted text-muted-foreground': variant === 'default',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

OnePlusBadge.displayName = 'OnePlusBadge';

export { OnePlusBadge as Badge };
