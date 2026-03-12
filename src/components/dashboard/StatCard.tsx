import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: number | string
  icon: ReactNode
  description?: string
  accentColor?: 'blue' | 'emerald' | 'amber' | 'red'
  onClick?: () => void
}

const ACCENT_STYLES = {
  blue: {
    bar: 'from-blue-500 to-blue-600',
    icon: 'bg-blue-500/10 text-blue-400',
    value: 'text-blue-400',
  },
  emerald: {
    bar: 'from-emerald-500 to-emerald-600',
    icon: 'bg-emerald-500/10 text-emerald-400',
    value: 'text-emerald-400',
  },
  amber: {
    bar: 'from-amber-500 to-amber-600',
    icon: 'bg-amber-500/10 text-amber-400',
    value: 'text-amber-400',
  },
  red: {
    bar: 'from-red-500 to-red-600',
    icon: 'bg-red-500/10 text-red-400',
    value: 'text-red-400',
  },
}

export function StatCard({
  title,
  value,
  icon,
  description,
  accentColor = 'blue',
  onClick,
}: StatCardProps) {
  const styles = ACCENT_STYLES[accentColor]

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-border bg-card p-5',
        'transition-all duration-200',
        onClick && 'cursor-pointer hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20 hover:border-border/80',
      )}
      onClick={onClick}
    >
      {/* Top accent bar */}
      <div className={cn('absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r', styles.bar)} />

      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{title}</p>
          <p className={cn('mt-2 font-display text-4xl font-semibold leading-none', styles.value)}>
            {value}
          </p>
          {description && (
            <p className="mt-1.5 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        <div className={cn('rounded-lg p-2.5', styles.icon)}>
          {icon}
        </div>
      </div>
    </div>
  )
}
