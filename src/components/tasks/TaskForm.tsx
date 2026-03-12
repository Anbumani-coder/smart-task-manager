import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { CalendarDays } from 'lucide-react'
import { taskSchema, PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/validations/task.schema'
import type { TaskFormValues } from '@/validations/task.schema'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/common/FieldError'
import { getTodayString } from '@/lib/utils'

interface TaskFormProps {
  defaultValues?: Partial<TaskFormValues>
  onSubmit: (values: TaskFormValues) => Promise<void> | void
  onCancel?: () => void
  submitLabel?: string
  isLoading?: boolean
}

const PRIORITY_SELECT_OPTIONS = PRIORITY_OPTIONS.map((p) => ({ value: p, label: p }))
const STATUS_SELECT_OPTIONS = STATUS_OPTIONS.map((s) => ({ value: s, label: s }))

const DEFAULT_VALUES: TaskFormValues = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'Pending',
  dueDate: '',
}

export function TaskForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = 'Create Task',
  isLoading = false,
}: TaskFormProps) {
  const form = useForm({
    defaultValues: { ...DEFAULT_VALUES, ...defaultValues },
    validatorAdapter: zodValidator(),
    validators: { onChange: taskSchema },
    onSubmit: async ({ value }) => {
      await onSubmit(value as TaskFormValues)
    },
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
      noValidate
    >
      <div className="grid gap-5">
        {/* Title */}
        <form.Field
          name="title"
          validators={{ onChange: taskSchema.shape.title }}
        >
          {(field) => (
            <div className="space-y-1.5">
              <Label htmlFor={field.name} required>Task Title</Label>
              <Input
                id={field.name}
                placeholder="Enter a clear, descriptive task title…"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                maxLength={100}
              />
              <div className="flex items-center justify-between">
                {field.state.meta.isTouched && <FieldError message={field.state.meta.errors[0]} />}
                <span className="ml-auto text-xs text-muted-foreground">
                  {field.state.value.length}/100
                </span>
              </div>
            </div>
          )}
        </form.Field>

        {/* Description */}
        <form.Field name="description">
          {(field) => (
            <div className="space-y-1.5">
              <Label htmlFor={field.name}>Description</Label>
              <Textarea
                id={field.name}
                placeholder="Add details, context, or notes for this task…"
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
                onBlur={field.handleBlur}
                rows={3}
                maxLength={500}
              />
              <p className="text-right text-xs text-muted-foreground">
                {field.state.value.length}/500
              </p>
            </div>
          )}
        </form.Field>

        {/* Priority & Status */}
        <div className="grid grid-cols-2 gap-4">
          <form.Field
            name="priority"
            validators={{ onChange: taskSchema.shape.priority }}
          >
            {(field) => (
              <div className="space-y-1.5">
                <Label htmlFor={field.name} required>Priority</Label>
                <Select
                  id={field.name}
                  placeholder="Select priority…"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value as typeof field.state.value)}
                  onBlur={field.handleBlur}
                  options={PRIORITY_SELECT_OPTIONS}
                  error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                />
                {field.state.meta.isTouched && <FieldError message={field.state.meta.errors[0]} />}
              </div>
            )}
          </form.Field>

          <form.Field
            name="status"
            validators={{ onChange: taskSchema.shape.status }}
          >
            {(field) => (
              <div className="space-y-1.5">
                <Label htmlFor={field.name} required>Status</Label>
                <Select
                  id={field.name}
                  placeholder="Select status…"
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value as typeof field.state.value)}
                  onBlur={field.handleBlur}
                  options={STATUS_SELECT_OPTIONS}
                  error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                />
                {field.state.meta.isTouched && <FieldError message={field.state.meta.errors[0]} />}
              </div>
            )}
          </form.Field>
        </div>

        {/* Due Date */}
        <form.Field
          name="dueDate"
          validators={{ onChange: taskSchema.shape.dueDate }}
        >
          {(field) => (
            <div className="space-y-1.5">
              <Label htmlFor={field.name} required>Due Date</Label>
              <div className="relative">
                <CalendarDays className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id={field.name}
                  type="date"
                  min={getTodayString()}
                  value={field.state.value}
                  onChange={(e) => field.handleChange(e.target.value)}
                  onBlur={field.handleBlur}
                  error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                  className="pl-9"
                />
              </div>
              {field.state.meta.isTouched
                ? <FieldError message={field.state.meta.errors[0]} />
                : <p className="text-xs text-muted-foreground">Cannot be a past date</p>
              }
            </div>
          )}
        </form.Field>

        {/* Actions */}
        <div className="flex justify-end gap-3 border-t border-border pt-5">
          {onCancel && (
            <Button type="button" variant="ghost" onClick={onCancel} disabled={isLoading}>
              Cancel
            </Button>
          )}
          <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting]}>
            {([canSubmit, isSubmitting]) => (
              <Button
                type="submit"
                disabled={!canSubmit}
                loading={isSubmitting || isLoading}
              >
                {submitLabel}
              </Button>
            )}
          </form.Subscribe>
        </div>
      </div>
    </form>
  )
}
