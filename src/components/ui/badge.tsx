import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-destructive/20 bg-destructive/10 text-destructive',
        outline: 'text-foreground',
        // Priority
        low: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
        medium: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
        high: 'border-red-500/20 bg-red-500/10 text-red-400',
        // Status
        pending: 'border-blue-500/20 bg-blue-500/10 text-blue-400',
        'in-progress': 'border-amber-500/20 bg-amber-500/10 text-amber-400',
        completed: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400',
      },
    },
    defaultVariants: { variant: 'default' },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  dot?: boolean
}

function Badge({ className, variant, dot = true, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {dot && (
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-current opacity-80" />
      )}
      {children}
    </div>
  )
}

export { Badge, badgeVariants }
