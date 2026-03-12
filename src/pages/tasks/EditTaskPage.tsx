import { useNavigate, useParams } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useTask, useUpdateTask } from '@/hooks/use-tasks'
import { useToast } from '@/hooks/use-toast'
import { TaskForm } from '@/components/tasks/TaskForm'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { PageLoader } from '@/components/common/LoadingSpinner'
import { ToastContainer } from '@/components/common/ToastContainer'
import type { TaskFormValues } from '@/validations/task.schema'

export function EditTaskPage() {
  const navigate = useNavigate()
  const { taskId } = useParams({ from: '/app/tasks/$taskId/edit' })
  const { data: task, isLoading, error } = useTask(taskId)
  const updateTask = useUpdateTask()
  const { toasts, toast, removeToast } = useToast()

  if (isLoading) return <PageLoader />

  if (error || !task) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-medium text-foreground">Task not found</p>
        <p className="mt-1 text-sm text-muted-foreground">The task you're looking for doesn't exist.</p>
        <Button className="mt-4" onClick={() => navigate({ to: '/tasks' })}>
          Back to Tasks
        </Button>
      </div>
    )
  }

  const handleSubmit = async (values: TaskFormValues) => {
    try {
      await updateTask.mutateAsync({ id: taskId, ...values })
      toast.success('Task updated successfully!')
      setTimeout(() => navigate({ to: '/tasks' }), 500)
    } catch {
      toast.error('Failed to update task. Please try again.')
    }
  }

  const defaultValues: TaskFormValues = {
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    dueDate: task.dueDate,
  }

  return (
    <>
      <div className="mx-auto max-w-2xl animate-fade-in">
        <div className="mb-5 flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={() => navigate({ to: '/tasks' })}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground">Edit Task</h2>
            <p className="text-sm text-muted-foreground truncate max-w-md">{task.title}</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Task Details</CardTitle>
            <CardDescription>Update the information below to modify your task.</CardDescription>
          </CardHeader>
          <CardContent>
            <TaskForm
              defaultValues={defaultValues}
              onSubmit={handleSubmit}
              onCancel={() => navigate({ to: '/tasks' })}
              submitLabel="Save Changes"
              isLoading={updateTask.isPending}
            />
          </CardContent>
        </Card>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}
