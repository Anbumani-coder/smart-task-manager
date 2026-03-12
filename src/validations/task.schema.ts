import { z } from 'zod'

const PRIORITY_OPTIONS = ['Low', 'Medium', 'High'] as const
const STATUS_OPTIONS = ['Pending', 'In Progress', 'Completed'] as const

const getTodayString = () => {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d.toISOString().split('T')[0]
}

export const taskSchema = z.object({
  title: z
    .string()
    .min(1, 'Task title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title cannot exceed 100 characters')
    .transform((val) => val.trim()),

  description: z
    .string()
    .max(500, 'Description cannot exceed 500 characters')
    .transform((val) => val.trim())
    .default(''),

  priority: z.enum(PRIORITY_OPTIONS, {
    errorMap: () => ({ message: 'Please select a priority' }),
  }),

  status: z.enum(STATUS_OPTIONS, {
    errorMap: () => ({ message: 'Please select a status' }),
  }),

  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine((date) => {
      const today = getTodayString()
      return date >= today
    }, 'Due date cannot be in the past'),
})

export const createTaskSchema = taskSchema

export const updateTaskSchema = taskSchema.partial().extend({
  id: z.string().min(1),
})

export type TaskFormValues = z.infer<typeof taskSchema>
export type UpdateTaskFormValues = z.infer<typeof updateTaskSchema>

export { PRIORITY_OPTIONS, STATUS_OPTIONS }
