import { HTMLAttributes, forwardRef } from 'react';
import { clsx } from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'bordered' | 'error';
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'rounded-game-lg p-6 backdrop-blur-sm',
          {
            'bg-game-panel/90 shadow-game-lg': variant === 'default',
            'bg-game-panel/90 border-2 border-game-border shadow-game-lg': variant === 'bordered',
            'bg-game-panel/90 border-2 border-red-500/50 shadow-[0_4px_6px_-1px_rgba(239,68,68,0.15)]': variant === 'error',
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

Card.displayName = 'Card';