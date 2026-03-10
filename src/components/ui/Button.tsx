import { ButtonHTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          // Base styles
          'relative font-game font-bold rounded-game transition-all duration-200',
          'active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed',
          'shadow-game hover:shadow-game-lg',

          // Variants
          {
            'bg-gradient-to-br from-amber-400 to-orange-600 text-white hover:from-amber-500 hover:to-orange-700':
              variant === 'primary',
            'bg-gradient-to-br from-stone-500 to-stone-700 text-white hover:from-stone-400 hover:to-stone-600':
              variant === 'secondary',
            'bg-gradient-to-br from-red-400 to-red-600 text-white hover:from-red-500 hover:to-red-700':
              variant === 'danger',
          },

          // Sizes
          {
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },

          className
        )}
        disabled={disabled}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';