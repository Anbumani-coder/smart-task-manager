import { describe, it, expect } from 'vitest'
import { loginSchema } from '@/validations/auth.schema'
import { taskSchema } from '@/validations/task.schema'

// ── loginSchema ───────────────────────────────────────────────────────────────

describe('loginSchema', () => {
  const validLogin = { email: 'user@example.com', password: 'secret123' }

  it('accepts valid credentials', () => {
    const result = loginSchema.safeParse(validLogin)
    expect(result.success).toBe(true)
  })

  it('rejects missing email', () => {
    const result = loginSchema.safeParse({ ...validLogin, email: '' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toBe('Email is required')
    }
  })

  it('rejects invalid email format', () => {
    const result = loginSchema.safeParse({ ...validLogin, email: 'notanemail' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/valid email/)
    }
  })

  it('rejects missing password', () => {
    const result = loginSchema.safeParse({ ...validLogin, password: '' })
    expect(result.success).toBe(false)
  })

  it('rejects short password', () => {
    const result = loginSchema.safeParse({ ...validLogin, password: '123' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/6 characters/)
    }
  })

  it('rejects password exceeding max length', () => {
    const result = loginSchema.safeParse({ ...validLogin, password: 'a'.repeat(101) })
    expect(result.success).toBe(false)
  })
})

// ── taskSchema ────────────────────────────────────────────────────────────────

describe('taskSchema', () => {
  const futureDate = new Date(Date.now() + 7 * 86_400_000).toISOString().split('T')[0]
  const pastDate = '2020-01-01'

  const validTask = {
    title: 'Fix authentication bug',
    description: 'Resolve OAuth token expiry issue',
    priority: 'High' as const,
    status: 'Pending' as const,
    dueDate: futureDate,
  }

  it('accepts a valid task', () => {
    const result = taskSchema.safeParse(validTask)
    expect(result.success).toBe(true)
  })

  it('trims title whitespace', () => {
    const result = taskSchema.safeParse({ ...validTask, title: '  My Task  ' })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.title).toBe('My Task')
    }
  })

  it('rejects empty title', () => {
    const result = taskSchema.safeParse({ ...validTask, title: '' })
    expect(result.success).toBe(false)
  })

  it('rejects title shorter than 3 chars', () => {
    const result = taskSchema.safeParse({ ...validTask, title: 'Hi' })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/3 characters/)
    }
  })

  it('rejects title exceeding 100 chars', () => {
    const result = taskSchema.safeParse({ ...validTask, title: 'a'.repeat(101) })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/100 characters/)
    }
  })

  it('rejects past due date', () => {
    const result = taskSchema.safeParse({ ...validTask, dueDate: pastDate })
    expect(result.success).toBe(false)
    if (!result.success) {
      expect(result.error.issues[0].message).toMatch(/past/)
    }
  })

  it('rejects missing due date', () => {
    const result = taskSchema.safeParse({ ...validTask, dueDate: '' })
    expect(result.success).toBe(false)
  })

  it('rejects invalid priority', () => {
    const result = taskSchema.safeParse({ ...validTask, priority: 'Critical' })
    expect(result.success).toBe(false)
  })

  it('rejects invalid status', () => {
    const result = taskSchema.safeParse({ ...validTask, status: 'Done' })
    expect(result.success).toBe(false)
  })

  it('accepts description as optional', () => {
    const { description: _, ...withoutDesc } = validTask
    const result = taskSchema.safeParse(withoutDesc)
    expect(result.success).toBe(true)
  })

  it('rejects description over 500 chars', () => {
    const result = taskSchema.safeParse({ ...validTask, description: 'a'.repeat(501) })
    expect(result.success).toBe(false)
  })

  it('accepts all valid priority values', () => {
    for (const priority of ['Low', 'Medium', 'High'] as const) {
      expect(taskSchema.safeParse({ ...validTask, priority }).success).toBe(true)
    }
  })

  it('accepts all valid status values', () => {
    for (const status of ['Pending', 'In Progress', 'Completed'] as const) {
      expect(taskSchema.safeParse({ ...validTask, status }).success).toBe(true)
    }
  })
})
