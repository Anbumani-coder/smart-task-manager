import { CheckCircle2, XCircle, Info, AlertTriangle, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Toast } from '@/hooks/use-toast'

interface ToastContainerProps {
  toasts: Toast[]
  onRemove: (id: string) => void
}

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
  warning: AlertTriangle,
}

const STYLES = {
  success: 'border-l-emerald-500 bg-emerald-500/5',
  error: 'border-l-red-500 bg-red-500/5',
  info: 'border-l-blue-500 bg-blue-500/5',
  warning: 'border-l-amber-500 bg-amber-500/5',
}

const ICON_STYLES = {
  success: 'text-emerald-400',
  error: 'text-red-400',
  info: 'text-blue-400',
  warning: 'text-amber-400',
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed right-4 top-4 z-[999] flex flex-col gap-2">
      {toasts.map((toast) => {
        const Icon = ICONS[toast.type]
        return (
          <div
            key={toast.id}
            className={cn(
              'flex items-start gap-3 rounded-lg border border-border border-l-4 bg-card p-3.5 shadow-lg shadow-black/20',
              'min-w-[280px] max-w-[360px]',
              'animate-slide-in',
              STYLES[toast.type],
            )}
          >
            <Icon className={cn('h-4 w-4 shrink-0 mt-0.5', ICON_STYLES[toast.type])} />
            <p className="flex-1 text-sm text-foreground">{toast.message}</p>
            <button
              onClick={() => onRemove(toast.id)}
              className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
