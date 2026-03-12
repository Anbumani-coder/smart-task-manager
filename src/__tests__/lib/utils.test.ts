import { describe, it, expect } from 'vitest'
import {
  cn,
  generateId,
  getTodayString,
  getDueDateStatus,
  getDueDateLabel,
  computeTaskStats,
  getInitials,
  sortTasks,
} from '@/lib/utils'
import type { Task } from '@/types'

// ── cn ────────────────────────────────────────────────────────────────────────

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('handles conditional classes', () => {
    expect(cn('foo', false && 'bar', 'baz')).toBe('foo baz')
  })

  it('deduplicates tailwind classes', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })
})

// ── generateId ────────────────────────────────────────────────────────────────

describe('generateId', () => {
  it('generates a non-empty string', () => {
    expect(typeof generateId()).toBe('string')
    expect(generateId().length).toBeGreaterThan(0)
  })

  it('generates unique IDs', () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()))
    expect(ids.size).toBe(100)
  })
})

// ── getTodayString ────────────────────────────────────────────────────────────

describe('getTodayString', () => {
  it('returns a YYYY-MM-DD formatted string', () => {
    const result = getTodayString()
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

// ── getDueDateStatus ──────────────────────────────────────────────────────────

describe('getDueDateStatus', () => {
  const dayOffset = (n: number) => {
    const d = new Date()
    d.setDate(d.getDate() + n)
    return d.toISOString().split('T')[0]
  }

  it('returns "overdue" for past dates', () => {
    expect(getDueDateStatus('2020-01-01')).toBe('overdue')
  })

  it('returns "due-today" for today', () => {
    expect(getDueDateStatus(getTodayString())).toBe('due-today')
  })

  it('returns "due-soon" for dates within 2 days', () => {
    expect(getDueDateStatus(dayOffset(1))).toBe('due-soon')
    expect(getDueDateStatus(dayOffset(2))).toBe('due-soon')
  })

  it('returns "ok" for dates more than 2 days away', () => {
    expect(getDueDateStatus(dayOffset(7))).toBe('ok')
  })
})

// ── getDueDateLabel ───────────────────────────────────────────────────────────

describe('getDueDateLabel', () => {
  it('returns "Today" for today', () => {
    expect(getDueDateLabel(getTodayString())).toBe('Today')
  })

  it('returns "Tomorrow" for tomorrow', () => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    expect(getDueDateLabel(tomorrow.toISOString().split('T')[0])).toBe('Tomorrow')
  })

  it('includes "overdue" text for past dates', () => {
    expect(getDueDateLabel('2020-01-01')).toContain('overdue')
  })
})

// ── getInitials ───────────────────────────────────────────────────────────────

describe('getInitials', () => {
  it('extracts initials from a full name', () => {
    expect(getInitials('John Doe')).toBe('JD')
  })

  it('handles single names', () => {
    expect(getInitials('Alice')).toBe('AL')
  })

  it('limits to 2 characters', () => {
    expect(getInitials('John Michael Doe').length).toBeLessThanOrEqual(2)
  })
})

// ── computeTaskStats ──────────────────────────────────────────────────────────

describe('computeTaskStats', () => {
  const makeTask = (overrides: Partial<Task>): Task => ({
    id: generateId(),
    title: 'Test Task',
    description: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: '2099-12-31',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...overrides,
  })

  it('returns zeroes for empty array', () => {
    const stats = computeTaskStats([])
    expect(stats).toEqual({
      total: 0,
      completed: 0,
      pending: 0,
      inProgress: 0,
      completionRate: 0,
      overdueCount: 0,
    })
  })

  it('counts tasks by status correctly', () => {
    const tasks = [
      makeTask({ status: 'Pending' }),
      makeTask({ status: 'In Progress' }),
      makeTask({ status: 'Completed' }),
      makeTask({ status: 'Completed' }),
    ]
    const stats = computeTaskStats(tasks)
    expect(stats.total).toBe(4)
    expect(stats.pending).toBe(1)
    expect(stats.inProgress).toBe(1)
    expect(stats.completed).toBe(2)
    expect(stats.completionRate).toBe(50)
  })

  it('counts overdue non-completed tasks', () => {
    const tasks = [
      makeTask({ status: 'Pending', dueDate: '2020-01-01' }),
      makeTask({ status: 'Completed', dueDate: '2020-01-01' }), // not overdue in stats
    ]
    const stats = computeTaskStats(tasks)
    expect(stats.overdueCount).toBe(1)
  })
})

// ── sortTasks ─────────────────────────────────────────────────────────────────

describe('sortTasks', () => {
  const makeTask = (title: string, priority: Task['priority']): Task => ({
    id: generateId(),
    title,
    description: '',
    priority,
    status: 'Pending',
    dueDate: '2099-12-31',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  })

  const tasks = [
    makeTask('Banana', 'Medium'),
    makeTask('Apple', 'High'),
    makeTask('Cherry', 'Low'),
  ]

  it('sorts by title asc', () => {
    const sorted = sortTasks(tasks, 'title', 'asc')
    expect(sorted.map((t) => t.title)).toEqual(['Apple', 'Banana', 'Cherry'])
  })

  it('sorts by title desc', () => {
    const sorted = sortTasks(tasks, 'title', 'desc')
    expect(sorted.map((t) => t.title)).toEqual(['Cherry', 'Banana', 'Apple'])
  })

  it('does not mutate the original array', () => {
    const original = [...tasks]
    sortTasks(tasks, 'title', 'asc')
    expect(tasks).toEqual(original)
  })
})
