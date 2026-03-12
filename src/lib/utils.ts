import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Priority, TaskStatus, Task, TaskStats } from '@/types'

// ── Tailwind class merger ──────────────────────────────────────────────────────

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ── ID generation ─────────────────────────────────────────────────────────────

export function generateId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`
}

// ── Date utilities ────────────────────────────────────────────────────────────

export function getTodayString(): string {
  return new Date().toISOString().split('T')[0]
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatDateTime(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getDueDateStatus(dueDateStr: string): 'overdue' | 'due-today' | 'due-soon' | 'ok' {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDateStr)
  due.setHours(0, 0, 0, 0)
  const diffDays = Math.ceil((due.getTime() - today.getTime()) / 86_400_000)

  if (diffDays < 0) return 'overdue'
  if (diffDays === 0) return 'due-today'
  if (diffDays <= 2) return 'due-soon'
  return 'ok'
}

export function getDueDateLabel(dueDateStr: string): string {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dueDateStr)
  due.setHours(0, 0, 0, 0)
  const diffDays = Math.ceil((due.getTime() - today.getTime()) / 86_400_000)

  if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  return formatDate(dueDateStr)
}

// ── Task utilities ────────────────────────────────────────────────────────────

export function computeTaskStats(tasks: Task[]): TaskStats {
  const total = tasks.length
  const completed = tasks.filter((t) => t.status === 'Completed').length
  const pending = tasks.filter((t) => t.status === 'Pending').length
  const inProgress = tasks.filter((t) => t.status === 'In Progress').length
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0
  const overdueCount = tasks.filter(
    (t) => t.status !== 'Completed' && getDueDateStatus(t.dueDate) === 'overdue',
  ).length

  return { total, completed, pending, inProgress, completionRate, overdueCount }
}

// ── Badge variant helpers ─────────────────────────────────────────────────────

export function getPriorityVariant(priority: Priority): string {
  const map: Record<Priority, string> = {
    Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    High: 'bg-red-500/10 text-red-400 border-red-500/20',
  }
  return map[priority]
}

export function getStatusVariant(status: TaskStatus): string {
  const map: Record<TaskStatus, string> = {
    Pending: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    'In Progress': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  }
  return map[status]
}

export function getPriorityDot(priority: Priority): string {
  const map: Record<Priority, string> = {
    Low: 'bg-emerald-400',
    Medium: 'bg-amber-400',
    High: 'bg-red-400',
  }
  return map[priority]
}

export function getStatusDot(status: TaskStatus): string {
  const map: Record<TaskStatus, string> = {
    Pending: 'bg-blue-400',
    'In Progress': 'bg-amber-400',
    Completed: 'bg-emerald-400',
  }
  return map[status]
}

// ── Avatar ────────────────────────────────────────────────────────────────────

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

// ── Sorting ───────────────────────────────────────────────────────────────────

export function sortTasks(tasks: Task[], column: keyof Task, direction: 'asc' | 'desc'): Task[] {
  return [...tasks].sort((a, b) => {
    const av = a[column] ?? ''
    const bv = b[column] ?? ''
    const mult = direction === 'asc' ? 1 : -1
    if (av < bv) return -1 * mult
    if (av > bv) return 1 * mult
    return 0
  })
}
