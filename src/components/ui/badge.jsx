
    import React from 'react';
    import { cva } from 'class-variance-authority';
    import { cn } from '@/lib/utils';

    const badgeVariants = cva(
      'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      {
        variants: {
          variant: {
            default:
              'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
            secondary:
              'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
            destructive:
              'border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80',
            outline: 'text-foreground',
            hot: 'border-transparent bg-red-500 text-white hover:bg-red-500/80',
            deal: 'border-transparent bg-accent-yellow text-black hover:bg-accent-yellow/80',
            monsoon: 'border-transparent bg-sky-blue text-white hover:bg-sky-blue/80',
          },
        },
        defaultVariants: {
          variant: 'default',
        },
      }
    );

    function Badge({ className, variant, ...props }) {
      return (
        <div className={cn(badgeVariants({ variant }), className)} {...props} />
      );
    }

    export { Badge, badgeVariants };
  