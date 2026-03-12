import type { Table } from '@tanstack/react-table'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { PAGE_SIZE_OPTIONS } from '@/hooks/use-pagination'
import type { Task } from '@/types'

const PRIORITY_OPTIONS = [
  { value: '', label: 'All Priorities' },
  { value: 'High', label: 'High' },
  { value: 'Medium', label: 'Medium' },
  { value: 'Low', label: 'Low' },
]

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'Pending', label: 'Pending' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' },
]

const PAGE_SIZE_SELECT_OPTIONS = PAGE_SIZE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))

interface TaskTableToolbarProps {
  table: Table<Task>
  globalFilter: string
  onGlobalFilterChange: (value: string) => void
}

export function TaskTableToolbar({ table, globalFilter, onGlobalFilterChange }: TaskTableToolbarProps) {
  const priorityFilter = (table.getColumn('priority')?.getFilterValue() as string) ?? ''
  const statusFilter = (table.getColumn('status')?.getFilterValue() as string) ?? ''
  const hasFilters = globalFilter || priorityFilter || statusFilter

  const clearFilters = () => {
    onGlobalFilterChange('')
    table.getColumn('priority')?.setFilterValue('')
    table.getColumn('status')?.setFilterValue('')
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search tasks…"
          value={globalFilter}
          onChange={(e) => onGlobalFilterChange(e.target.value)}
          className="pl-8 pr-8"
        />
        {globalFilter && (
          <button
            onClick={() => onGlobalFilterChange('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Priority filter */}
      <Select
        value={priorityFilter}
        onChange={(e) => table.getColumn('priority')?.setFilterValue(e.target.value)}
        options={PRIORITY_OPTIONS}
        className="w-36"
      />

      {/* Status filter */}
      <Select
        value={statusFilter}
        onChange={(e) => table.getColumn('status')?.setFilterValue(e.target.value)}
        options={STATUS_OPTIONS}
        className="w-36"
      />

      {/* Clear filters */}
      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1.5">
          <X className="h-3 w-3" />
          Clear
        </Button>
      )}

      {/* Page size */}
      <div className="ml-auto flex items-center gap-2">
        <span className="text-xs text-muted-foreground">Rows per page</span>
        <Select
          value={String(table.getState().pagination.pageSize)}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          options={PAGE_SIZE_SELECT_OPTIONS}
          className="w-16"
        />
      </div>
    </div>
  )
}
