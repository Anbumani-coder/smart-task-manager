import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
} from '@tanstack/react-table'
import { useState } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown, Pencil, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { EmptyState } from '@/components/common/EmptyState'
import { TaskTableToolbar } from './TaskTableToolbar'
import { TaskTablePagination } from './TaskTablePagination'
import { DeleteTaskDialog } from './DeleteTaskDialog'
import type { Task } from '@/types'
import { getDueDateLabel, getDueDateStatus, cn } from '@/lib/utils'

interface TaskTableProps {
  tasks: Task[]
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  isDeleting?: boolean
}

function SortIcon({ isSorted }: { isSorted: false | 'asc' | 'desc' }) {
  if (!isSorted) return <ArrowUpDown className="ml-1.5 h-3 w-3 text-muted-foreground/50" />
  if (isSorted === 'asc') return <ArrowUp className="ml-1.5 h-3 w-3 text-primary" />
  return <ArrowDown className="ml-1.5 h-3 w-3 text-primary" />
}

export function TaskTable({ tasks, onEdit, onDelete, isDeleting }: TaskTableProps) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'createdAt', desc: true }])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null)

  const columns: ColumnDef<Task>[] = [
    {
      accessorKey: 'title',
      header: ({ column }) => (
        <button
          className="flex items-center text-left font-semibold hover:text-foreground transition-colors"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Task Title
          <SortIcon isSorted={column.getIsSorted()} />
        </button>
      ),
      cell: ({ row }) => (
        <div className="min-w-0">
          <p className="font-medium text-foreground truncate max-w-xs">{row.original.title}</p>
          {row.original.description && (
            <p className="mt-0.5 text-xs text-muted-foreground truncate max-w-xs">
              {row.original.description}
            </p>
          )}
        </div>
      ),
    },
    {
      accessorKey: 'priority',
      header: ({ column }) => (
        <button
          className="flex items-center font-semibold hover:text-foreground transition-colors"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Priority
          <SortIcon isSorted={column.getIsSorted()} />
        </button>
      ),
      cell: ({ row }) => {
        const p = row.original.priority
        const variant = p === 'High' ? 'high' : p === 'Medium' ? 'medium' : 'low'
        return <Badge variant={variant}>{p}</Badge>
      },
      filterFn: (row, _, value) => !value || row.original.priority === value,
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <button
          className="flex items-center font-semibold hover:text-foreground transition-colors"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Status
          <SortIcon isSorted={column.getIsSorted()} />
        </button>
      ),
      cell: ({ row }) => {
        const s = row.original.status
        const variant = s === 'Completed' ? 'completed' : s === 'In Progress' ? 'in-progress' : 'pending'
        return <Badge variant={variant}>{s}</Badge>
      },
      filterFn: (row, _, value) => !value || row.original.status === value,
    },
    {
      accessorKey: 'dueDate',
      header: ({ column }) => (
        <button
          className="flex items-center font-semibold hover:text-foreground transition-colors"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Due Date
          <SortIcon isSorted={column.getIsSorted()} />
        </button>
      ),
      cell: ({ row }) => {
        const status = getDueDateStatus(row.original.dueDate)
        const label = getDueDateLabel(row.original.dueDate)
        return (
          <span className={cn(
            'text-sm',
            status === 'overdue' && row.original.status !== 'Completed' ? 'text-red-400 font-medium' : '',
            status === 'due-today' || status === 'due-soon' ? 'text-amber-400' : '',
            status === 'ok' || row.original.status === 'Completed' ? 'text-muted-foreground' : '',
          )}>
            {label}
          </span>
        )
      },
    },
    {
      id: 'actions',
      header: () => <span className="font-semibold">Actions</span>,
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => onEdit(row.original)}
            title="Edit task"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setDeleteTarget(row.original)}
            title="Delete task"
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      ),
      enableSorting: false,
    },
  ]

  const table = useReactTable({
    data: tasks,
    columns,
    state: { sorting, columnFilters, globalFilter },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  })

  return (
    <div className="space-y-3">
      <TaskTableToolbar
        table={table}
        globalFilter={globalFilter}
        onGlobalFilterChange={setGlobalFilter}
      />

      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              {table.getHeaderGroups().map((hg) => (
                <tr key={hg.id} className="border-b border-border bg-secondary/30">
                  {hg.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length}>
                    <EmptyState
                      icon="📋"
                      title={tasks.length === 0 ? 'No tasks yet' : 'No tasks match your filters'}
                      description={
                        tasks.length === 0
                          ? 'Create your first task to get started.'
                          : 'Try adjusting your search or filter criteria.'
                      }
                    />
                  </td>
                </tr>
              ) : (
                table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-border/50 last:border-0 hover:bg-secondary/30 transition-colors"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="px-4 py-3.5">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {table.getFilteredRowModel().rows.length > 0 && (
        <TaskTablePagination table={table} totalItems={tasks.length} />
      )}

      <DeleteTaskDialog
        task={deleteTarget}
        onConfirm={(id) => {
          onDelete(id)
          setDeleteTarget(null)
        }}
        onCancel={() => setDeleteTarget(null)}
        isDeleting={isDeleting}
      />
    </div>
  )
}
