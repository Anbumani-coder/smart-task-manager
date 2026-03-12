import { useState, useMemo } from 'react'
import type { Task, TaskFilters, SortConfig } from '@/types'
import { sortTasks } from '@/lib/utils'

const DEFAULT_FILTERS: TaskFilters = {
  search: '',
  priority: '',
  status: '',
}

const DEFAULT_SORT: SortConfig = {
  column: 'createdAt',
  direction: 'desc',
}

export function useTaskFilters(tasks: Task[]) {
  const [filters, setFilters] = useState<TaskFilters>(DEFAULT_FILTERS)
  const [sort, setSort] = useState<SortConfig>(DEFAULT_SORT)

  const filtered = useMemo(() => {
    let result = tasks

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase().trim()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q),
      )
    }

    if (filters.priority) {
      result = result.filter((t) => t.priority === filters.priority)
    }

    if (filters.status) {
      result = result.filter((t) => t.status === filters.status)
    }

    return sortTasks(result, sort.column, sort.direction)
  }, [tasks, filters, sort])

  const toggleSort = (column: keyof Task) => {
    setSort((prev) =>
      prev.column === column
        ? { column, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { column, direction: 'asc' },
    )
  }

  const updateFilter = <K extends keyof TaskFilters>(key: K, value: TaskFilters[K]) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const clearFilters = () => setFilters(DEFAULT_FILTERS)

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.priority !== '' ||
    filters.status !== ''

  return {
    filters,
    sort,
    filtered,
    updateFilter,
    clearFilters,
    toggleSort,
    hasActiveFilters,
  }
}
