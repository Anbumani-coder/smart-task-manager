import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FieldErrorProps {
  message?: string
  className?: string
}

export function FieldError({ message, className }: FieldErrorProps) {
  if (!message) return null
  return (
    <p className={cn('flex items-center gap-1 text-xs text-destructive', className)}>
      <AlertCircle className="h-3 w-3 shrink-0" />
      {message}
    </p>
  )
}
