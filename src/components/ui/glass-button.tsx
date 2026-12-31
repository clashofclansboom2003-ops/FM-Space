import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import Link from 'next/link';

function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(' ');
}

const glassButtonVariants = cva('glass-button-control', {
  variants: {
    size: {
      default: 'glass-button-size-default',
      sm: 'glass-button-size-sm',
      lg: 'glass-button-size-lg',
      icon: 'glass-button-size-icon',
    },
  },
  defaultVariants: { size: 'default' },
});

const glassButtonTextVariants = cva('glass-button-text', {
  variants: {
    size: {
      default: 'glass-button-label-default',
      sm: 'glass-button-label-sm',
      lg: 'glass-button-label-lg',
      icon: 'glass-button-label-icon',
    },
  },
  defaultVariants: { size: 'default' },
});

export interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof glassButtonVariants> {
  contentClassName?: string;
}

const GlassButton = React.forwardRef<HTMLButtonElement, GlassButtonProps>(
  ({ className, children, size, contentClassName, ...props }, ref) => (
    <div className={cn('glass-button-wrap', className)}>
      <button className={cn('glass-button', glassButtonVariants({ size }))} ref={ref} {...props}>
        <span className={cn(glassButtonTextVariants({ size }), contentClassName)}>{children}</span>
      </button>
      <div className="glass-button-shadow" aria-hidden="true" />
    </div>
  ),
);

GlassButton.displayName = 'GlassButton';

export type GlassButtonLinkProps = Omit<React.ComponentPropsWithoutRef<typeof Link>, 'className' | 'children'> &
  VariantProps<typeof glassButtonVariants> & {
    className?: string;
    contentClassName?: string;
    children: React.ReactNode;
  };

const GlassButtonLink = React.forwardRef<HTMLAnchorElement, GlassButtonLinkProps>(
  ({ className, children, size, contentClassName, ...props }, ref) => (
    <div className={cn('glass-button-wrap', className)}>
      <Link className={cn('glass-button', 'glass-button-link', glassButtonVariants({ size }))} ref={ref} {...props}>
        <span className={cn(glassButtonTextVariants({ size }), contentClassName)}>{children}</span>
      </Link>
      <div className="glass-button-shadow" aria-hidden="true" />
    </div>
  ),
);

GlassButtonLink.displayName = 'GlassButtonLink';

export { GlassButton, GlassButtonLink, glassButtonVariants };
export default GlassButton;
