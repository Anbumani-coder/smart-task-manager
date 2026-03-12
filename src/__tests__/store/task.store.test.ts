import { describe, it, expect, beforeEach } from 'vitest'
import { taskStore } from '@/store/task.store'

const futureDate = new Date(Date.now() + 7 * 86_400_000).toISOString().split('T')[0]

const SAMPLE_INPUT = {
  title: 'Test Task',
  description: 'A test description',
  priority: 'High' as const,
  status: 'Pending' as const,
  dueDate: futureDate,
}

describe('taskStore', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('getAll', () => {
    it('initializes with seed data on first call', () => {
      const tasks = taskStore.getAll()
      expect(tasks.length).toBeGreaterThan(0)
    })
  })

  describe('create', () => {
    it('creates a task with correct fields', () => {
      localStorage.clear()
      const task = taskStore.create(SAMPLE_INPUT)
      expect(task.id).toBeTruthy()
      expect(task.title).toBe(SAMPLE_INPUT.title)
      expect(task.priority).toBe(SAMPLE_INPUT.priority)
      expect(task.status).toBe(SAMPLE_INPUT.status)
      expect(task.dueDate).toBe(SAMPLE_INPUT.dueDate)
      expect(task.createdAt).toBeTruthy()
      expect(task.updatedAt).toBeTruthy()
    })

    it('prepends new task to the list', () => {
      taskStore.reset()
      const task = taskStore.create(SAMPLE_INPUT)
      const all = taskStore.getAll()
      expect(all[0].id).toBe(task.id)
    })
  })

  describe('getById', () => {
    it('returns the correct task', () => {
      taskStore.reset()
      const created = taskStore.create(SAMPLE_INPUT)
      const found = taskStore.getById(created.id)
      expect(found?.id).toBe(created.id)
    })

    it('returns undefined for non-existent id', () => {
      taskStore.reset()
      expect(taskStore.getById('nonexistent-id')).toBeUndefined()
    })
  })

  describe('update', () => {
    it('updates fields correctly', () => {
      taskStore.reset()
      const created = taskStore.create(SAMPLE_INPUT)
      const updated = taskStore.update({ id: created.id, status: 'Completed', title: 'Updated' })
      expect(updated.status).toBe('Completed')
      expect(updated.title).toBe('Updated')
      expect(updated.id).toBe(created.id)
    })

    it('updates the updatedAt timestamp', () => {
      taskStore.reset()
      const created = taskStore.create(SAMPLE_INPUT)
      const before = created.updatedAt
      const updated = taskStore.update({ id: created.id, status: 'Completed' })
      expect(updated.updatedAt).not.toBe(before)
    })

    it('throws for non-existent id', () => {
      taskStore.reset()
      expect(() => taskStore.update({ id: 'fake-id', title: 'x' })).toThrow()
    })
  })

  describe('delete', () => {
    it('removes the task', () => {
      taskStore.reset()
      const created = taskStore.create(SAMPLE_INPUT)
      taskStore.delete(created.id)
      expect(taskStore.getById(created.id)).toBeUndefined()
    })

    it('does not remove other tasks', () => {
      taskStore.reset()
      const a = taskStore.create(SAMPLE_INPUT)
      const b = taskStore.create({ ...SAMPLE_INPUT, title: 'Task B' })
      taskStore.delete(a.id)
      expect(taskStore.getById(b.id)).toBeDefined()
    })
  })

  describe('reset', () => {
    it('restores seed data', () => {
      taskStore.reset()
      taskStore.create(SAMPLE_INPUT)
      taskStore.reset()
      // After reset, none of our custom tasks should exist
      const all = taskStore.getAll()
      expect(all.find((t) => t.title === SAMPLE_INPUT.title)).toBeUndefined()
    })
  })
})
