import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export interface OnePlusButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'red' | 'text';
  size?: 'sm' | 'md' | 'lg';
}

const OnePlusButton = forwardRef<HTMLButtonElement, OnePlusButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-medium transition-all duration-200',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          'disabled:pointer-events-none disabled:opacity-50',
          {
            'rounded-full bg-[#1C1C1C] text-white hover:bg-[#2C2C2C]': variant === 'primary',
            'rounded-full bg-[#FF3E30] text-white hover:bg-[#E63526]': variant === 'red',
            'px-0 py-0 text-[#1C1C1C] hover:text-[#FF3E30] underline underline-offset-4': variant === 'text',
            'text-[#1C1C1C] hover:text-[#FF3E30]': variant === 'secondary',
          },
          {
            'text-xs px-4 py-2': size === 'sm',
            'text-sm px-6 py-2.5': size === 'md',
            'text-base px-8 py-3': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

OnePlusButton.displayName = 'OnePlusButton';

export { OnePlusButton as Button };
