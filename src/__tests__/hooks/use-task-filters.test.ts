import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTaskFilters } from '@/hooks/use-task-filters'
import type { Task } from '@/types'
import { generateId } from '@/lib/utils'

const makeTask = (overrides: Partial<Task>): Task => ({
  id: generateId(),
  title: 'Sample Task',
  description: 'A test task',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '2099-12-31',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  ...overrides,
})

const TASKS: Task[] = [
  makeTask({ title: 'Fix login bug', description: 'Auth issue', priority: 'High', status: 'Pending' }),
  makeTask({ title: 'Write docs', description: 'API documentation', priority: 'Medium', status: 'Completed' }),
  makeTask({ title: 'Design UI', description: 'New dashboard design', priority: 'Low', status: 'In Progress' }),
  makeTask({ title: 'Deploy app', description: 'Production deployment', priority: 'High', status: 'Completed' }),
]

describe('useTaskFilters', () => {
  it('returns all tasks with no filters applied', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    expect(result.current.filtered).toHaveLength(TASKS.length)
  })

  it('filters by search query on title', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.updateFilter('search', 'login'))
    expect(result.current.filtered).toHaveLength(1)
    expect(result.current.filtered[0].title).toContain('login')
  })

  it('filters by search query on description', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.updateFilter('search', 'deployment'))
    expect(result.current.filtered).toHaveLength(1)
  })

  it('is case-insensitive for search', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.updateFilter('search', 'LOGIN'))
    expect(result.current.filtered).toHaveLength(1)
  })

  it('filters by priority', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.updateFilter('priority', 'High'))
    expect(result.current.filtered.every((t) => t.priority === 'High')).toBe(true)
    expect(result.current.filtered).toHaveLength(2)
  })

  it('filters by status', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.updateFilter('status', 'Completed'))
    expect(result.current.filtered.every((t) => t.status === 'Completed')).toBe(true)
    expect(result.current.filtered).toHaveLength(2)
  })

  it('combines multiple filters', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => {
      result.current.updateFilter('priority', 'High')
      result.current.updateFilter('status', 'Completed')
    })
    expect(result.current.filtered).toHaveLength(1)
    expect(result.current.filtered[0].title).toContain('Deploy')
  })

  it('reports hasActiveFilters correctly', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    expect(result.current.hasActiveFilters).toBe(false)
    act(() => result.current.updateFilter('search', 'test'))
    expect(result.current.hasActiveFilters).toBe(true)
  })

  it('clears all filters', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => {
      result.current.updateFilter('search', 'login')
      result.current.updateFilter('priority', 'High')
    })
    act(() => result.current.clearFilters())
    expect(result.current.filtered).toHaveLength(TASKS.length)
    expect(result.current.hasActiveFilters).toBe(false)
  })

  it('toggles sort direction', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => result.current.toggleSort('title'))
    expect(result.current.sort).toEqual({ column: 'title', direction: 'asc' })
    act(() => result.current.toggleSort('title'))
    expect(result.current.sort).toEqual({ column: 'title', direction: 'desc' })
  })

  it('resets to asc when changing sort column', () => {
    const { result } = renderHook(() => useTaskFilters(TASKS))
    act(() => {
      result.current.toggleSort('title')
      result.current.toggleSort('title') // now desc
      result.current.toggleSort('priority') // different column — should reset to asc
    })
    expect(result.current.sort).toEqual({ column: 'priority', direction: 'asc' })
  })
})
