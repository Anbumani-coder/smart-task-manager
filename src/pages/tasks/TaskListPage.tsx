import { Link, useNavigate } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import { useTasks, useDeleteTask, useUpdateTask } from '@/hooks/use-tasks'
import { useToast } from '@/hooks/use-toast'
import { TaskTable } from '@/components/tasks/TaskTable'
import { Button } from '@/components/ui/button'
import { PageLoader } from '@/components/common/LoadingSpinner'
import { ToastContainer } from '@/components/common/ToastContainer'
import type { Task } from '@/types'

export function TaskListPage() {
  const navigate = useNavigate()
  const { data: tasks = [], isLoading } = useTasks()
  const deleteMutation = useDeleteTask()
  const { toasts, toast, removeToast } = useToast()

  const handleEdit = (task: Task) => {
    navigate({ to: '/tasks/$taskId/edit', params: { taskId: task.id } })
  }

  const handleDelete = async (taskId: string) => {
    try {
      await deleteMutation.mutateAsync(taskId)
      toast.success('Task deleted successfully.')
    } catch {
      toast.error('Failed to delete task. Please try again.')
    }
  }

  if (isLoading) return <PageLoader />

  return (
    <>
      <div className="space-y-5 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground">All Tasks</h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {tasks.length} task{tasks.length !== 1 ? 's' : ''} total
            </p>
          </div>
          <Link to="/tasks/create">
            <Button className="gap-1.5">
              <Plus className="h-4 w-4" />
              New Task
            </Button>
          </Link>
        </div>

        <TaskTable
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isDeleting={deleteMutation.isPending}
        />
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}
