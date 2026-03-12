import type { Task } from '@/types'
import { generateId } from './utils'

function daysFromNow(n: number): string {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return d.toISOString().split('T')[0]
}

function daysAgo(n: number): string {
  return new Date(Date.now() - n * 86_400_000).toISOString()
}

export const SEED_TASKS: Task[] = [
  {
    id: generateId(),
    title: 'Design new onboarding flow',
    description: 'Create wireframes and prototypes for the revamped user onboarding experience with improved UX.',
    priority: 'High',
    status: 'In Progress',
    dueDate: daysFromNow(3),
    createdAt: daysAgo(2),
    updatedAt: daysAgo(1),
  },
  {
    id: generateId(),
    title: 'Fix login authentication bug',
    description: 'Resolve the issue with OAuth token expiry not being handled correctly on mobile devices.',
    priority: 'High',
    status: 'Pending',
    dueDate: daysFromNow(1),
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
  },
  {
    id: generateId(),
    title: 'Write API documentation',
    description: 'Document all REST endpoints with request/response examples and authentication schemas.',
    priority: 'Medium',
    status: 'Pending',
    dueDate: daysFromNow(7),
    createdAt: daysAgo(3),
    updatedAt: daysAgo(3),
  },
  {
    id: generateId(),
    title: 'Set up CI/CD pipeline',
    description: 'Configure GitHub Actions for automated testing, linting, and deployment to staging and production.',
    priority: 'Medium',
    status: 'Completed',
    dueDate: daysFromNow(2),
    createdAt: daysAgo(5),
    updatedAt: daysAgo(1),
  },
  {
    id: generateId(),
    title: 'Performance audit & optimization',
    description: 'Run Lighthouse audit, identify bottlenecks, and optimize Core Web Vitals to hit 90+ scores.',
    priority: 'Low',
    status: 'Completed',
    dueDate: daysFromNow(4),
    createdAt: daysAgo(6),
    updatedAt: daysAgo(2),
  },
  {
    id: generateId(),
    title: 'Database migration script',
    description: 'Write and test the migration for adding user preferences table with proper rollback support.',
    priority: 'Medium',
    status: 'In Progress',
    dueDate: daysFromNow(5),
    createdAt: daysAgo(1),
    updatedAt: daysAgo(0),
  },
  {
    id: generateId(),
    title: 'Update npm dependencies',
    description: 'Bump all packages to latest stable versions, resolve breaking changes, and run full test suite.',
    priority: 'Low',
    status: 'Pending',
    dueDate: daysFromNow(14),
    createdAt: daysAgo(4),
    updatedAt: daysAgo(4),
  },
  {
    id: generateId(),
    title: 'Add comprehensive unit tests',
    description: 'Increase test coverage from 45% to 80%+ for the core business logic and API layer.',
    priority: 'High',
    status: 'Pending',
    dueDate: daysFromNow(10),
    createdAt: daysAgo(2),
    updatedAt: daysAgo(2),
  },
]
