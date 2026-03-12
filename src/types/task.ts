export type Priority = 'Low' | 'Medium' | 'High'
export type TaskStatus = 'Pending' | 'In Progress' | 'Completed'

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  status: TaskStatus
  dueDate: string        // ISO date string YYYY-MM-DD
  createdAt: string      // ISO datetime string
  updatedAt: string      // ISO datetime string
}

export type CreateTaskInput = Omit<Task, 'id' | 'createdAt' | 'updatedAt'>
export type UpdateTaskInput = Partial<CreateTaskInput> & { id: string }

export interface TaskFilters {
  search: string
  priority: Priority | ''
  status: TaskStatus | ''
}

export interface TaskStats {
  total: number
  completed: number
  pending: number
  inProgress: number
  completionRate: number
  overdueCount: number
}

export interface SortConfig {
  column: keyof Task
  direction: 'asc' | 'desc'
}
