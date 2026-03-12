import { useNavigate } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { useCreateTask } from '@/hooks/use-tasks'
import { useToast } from '@/hooks/use-toast'
import { TaskForm } from '@/components/tasks/TaskForm'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { ToastContainer } from '@/components/common/ToastContainer'
import type { TaskFormValues } from '@/validations/task.schema'

export function CreateTaskPage() {
  const navigate = useNavigate()
  const createTask = useCreateTask()
  const { toasts, toast, removeToast } = useToast()

  const handleSubmit = async (values: TaskFormValues) => {
    try {
      await createTask.mutateAsync(values)
      toast.success('Task created successfully!')
      setTimeout(() => navigate({ to: '/tasks' }), 500)
    } catch {
      toast.error('Failed to create task. Please try again.')
    }
  }

  return (
    <>
      <div className="mx-auto max-w-2xl animate-fade-in">
        <div className="mb-5 flex items-center gap-3">
          <Button variant="ghost" size="icon-sm" onClick={() => navigate({ to: '/tasks' })}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground">Create Task</h2>
            <p className="text-sm text-muted-foreground">Add a new task to your workspace</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Task Details</CardTitle>
            <CardDescription>Fill in the information below to create your task.</CardDescription>
          </CardHeader>
          <CardContent>
            <TaskForm
              onSubmit={handleSubmit}
              onCancel={() => navigate({ to: '/tasks' })}
              submitLabel="Create Task"
              isLoading={createTask.isPending}
            />
          </CardContent>
        </Card>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}
