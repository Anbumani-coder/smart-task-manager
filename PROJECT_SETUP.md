# Smart Task Manager — Full Project Setup Guide

This document explains how to scaffold the full production React/TypeScript project
with the complete tech stack. The `index.html` file in this folder is the self-contained
prototype. Follow these steps to create the full Vite project.

---

## 1. Scaffold the project

```bash
npm create vite@latest smart-task-manager -- --template react-ts
cd smart-task-manager
```

---

## 2. Install all dependencies

```bash
# Core routing, querying, table, form
npm install @tanstack/react-router @tanstack/react-query @tanstack/react-table @tanstack/react-form

# Validation
npm install zod

# UI components
npm install @radix-ui/react-dialog @radix-ui/react-select @radix-ui/react-dropdown-menu
npm install @radix-ui/react-toast @radix-ui/react-badge @radix-ui/react-separator

# ShadCN UI (init separately)
npx shadcn@latest init

# Styling
npm install tailwindcss @tailwindcss/vite

# Testing
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

---

## 3. Project Structure

```
src/
├── main.tsx                    # App entry point
├── App.tsx                     # Root with TanStack Router provider
├── router.tsx                  # Route definitions (TanStack Router)
│
├── lib/
│   ├── storage.ts              # LocalStorage helpers
│   ├── validations.ts          # Zod schemas
│   └── utils.ts                # formatDate, genId, etc.
│
├── types/
│   └── task.ts                 # Task, User TypeScript interfaces
│
├── store/
│   └── tasks.ts                # Task CRUD functions (used by React Query)
│
├── hooks/
│   ├── useTasks.ts             # useQuery / useMutation for tasks
│   └── useToast.ts             # Toast notification hook
│
├── pages/
│   ├── LoginPage.tsx           # /login
│   ├── DashboardPage.tsx       # /dashboard
│   ├── TaskListPage.tsx        # /tasks
│   ├── CreateTaskPage.tsx      # /tasks/create
│   └── EditTaskPage.tsx        # /tasks/:id/edit
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Topbar.tsx
│   │   └── AppShell.tsx
│   │
│   ├── tasks/
│   │   ├── TaskTable.tsx       # TanStack Table implementation
│   │   ├── TaskForm.tsx        # TanStack Form + Zod
│   │   ├── TaskFilters.tsx     # Search, priority, status filters
│   │   └── DeleteConfirm.tsx   # Radix Dialog confirm
│   │
│   ├── dashboard/
│   │   ├── StatCard.tsx
│   │   ├── ProgressChart.tsx
│   │   └── RecentTasks.tsx
│   │
│   └── ui/                     # ShadCN generated components
│       ├── button.tsx
│       ├── input.tsx
│       ├── select.tsx
│       └── ...
│
└── __tests__/
    ├── LoginPage.test.tsx
    ├── TaskForm.test.tsx
    ├── TaskTable.test.tsx
    └── validations.test.ts
```

---

## 4. Key Implementation Details

### Zod Schemas (`src/lib/validations.ts`)

```typescript
import { z } from 'zod';

const today = () => {
  const d = new Date(); d.setHours(0,0,0,0); return d;
};

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const taskSchema = z.object({
  title: z.string()
    .min(1, 'Title is required')
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title cannot exceed 100 characters'),
  description: z.string().max(500).optional(),
  priority: z.enum(['Low', 'Medium', 'High']),
  status: z.enum(['Pending', 'In Progress', 'Completed']),
  dueDate: z.string().refine(d => {
    const date = new Date(d); date.setHours(0,0,0,0);
    return date >= today();
  }, 'Due date cannot be in the past'),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
```

### TanStack Router (`src/router.tsx`)

```typescript
import { createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import AppShell from './components/layout/AppShell';
import DashboardPage from './pages/DashboardPage';
import TaskListPage from './pages/TaskListPage';
import CreateTaskPage from './pages/CreateTaskPage';
import EditTaskPage from './pages/EditTaskPage';

const rootRoute = createRootRoute({ component: AppShell });

export const router = createRouter({
  routeTree: rootRoute.addChildren([
    createRoute({ getParentRoute: () => rootRoute, path: '/dashboard', component: DashboardPage }),
    createRoute({ getParentRoute: () => rootRoute, path: '/tasks', component: TaskListPage }),
    createRoute({ getParentRoute: () => rootRoute, path: '/tasks/create', component: CreateTaskPage }),
    createRoute({ getParentRoute: () => rootRoute, path: '/tasks/$taskId/edit', component: EditTaskPage }),
  ]),
});
```

### TanStack Table (`src/components/tasks/TaskTable.tsx`)

```typescript
import { useReactTable, getCoreRowModel, getSortedRowModel,
  getPaginationRowModel, getFilteredRowModel, ColumnDef } from '@tanstack/react-table';
import type { Task } from '../../types/task';

export function TaskTable({ tasks, onEdit, onDelete }) {
  const columns: ColumnDef<Task>[] = [
    { accessorKey: 'title', header: 'Task Title', ... },
    { accessorKey: 'priority', header: 'Priority', cell: ({ row }) => <PriorityBadge priority={row.original.priority} /> },
    { accessorKey: 'status', header: 'Status', cell: ({ row }) => <StatusBadge status={row.original.status} /> },
    { accessorKey: 'dueDate', header: 'Due Date', cell: ({ row }) => <DueDate date={row.original.dueDate} /> },
    { id: 'actions', header: 'Actions', cell: ({ row }) => <TaskActions task={row.original} onEdit={onEdit} onDelete={onDelete} /> },
  ];

  const table = useReactTable({
    data: tasks,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    initialState: { pagination: { pageSize: 10 } },
  });
  // ... render
}
```

### TanStack Form + Zod (`src/components/tasks/TaskForm.tsx`)

```typescript
import { useForm } from '@tanstack/react-form';
import { zodValidator } from '@tanstack/zod-form-adapter';
import { taskSchema } from '../../lib/validations';

export function TaskForm({ defaultValues, onSubmit }) {
  const form = useForm({
    defaultValues,
    validatorAdapter: zodValidator(),
    onSubmit: async ({ value }) => onSubmit(value),
  });
  // ...
}
```

### TanStack Query (`src/hooks/useTasks.ts`)

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTasks, createTask, updateTask, deleteTask } from '../store/tasks';

export function useTasks() {
  return useQuery({ queryKey: ['tasks'], queryFn: getTasks });
}

export function useCreateTask() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tasks'] }),
  });
}
```

---

## 5. Testing (`src/__tests__/`)

```typescript
// validations.test.ts
import { describe, it, expect } from 'vitest';
import { loginSchema, taskSchema } from '../lib/validations';

describe('loginSchema', () => {
  it('rejects invalid email', () => {
    const r = loginSchema.safeParse({ email: 'bad', password: 'secret123' });
    expect(r.success).toBe(false);
  });
  it('rejects short password', () => {
    const r = loginSchema.safeParse({ email: 'a@b.com', password: '12' });
    expect(r.success).toBe(false);
  });
});

describe('taskSchema', () => {
  it('rejects past due dates', () => {
    const r = taskSchema.safeParse({ title: 'Test', priority: 'Low', status: 'Pending', dueDate: '2020-01-01' });
    expect(r.success).toBe(false);
  });
  it('rejects short title', () => {
    const r = taskSchema.safeParse({ title: 'Hi', priority: 'Low', status: 'Pending', dueDate: '2099-01-01' });
    expect(r.success).toBe(false);
  });
});
```

Run tests:
```bash
npx vitest run
```

---

## 6. Features Summary

| Feature | Implementation |
|---|---|
| Login with validation | TanStack Form + Zod |
| Route protection | TanStack Router beforeLoad guard |
| Task CRUD | localStorage + React Query mutations |
| Table (sort/filter/paginate) | TanStack Table |
| Task form validation | TanStack Form + Zod |
| UI components | ShadCN UI + Radix UI primitives |
| Styling | Tailwind CSS |
| Toast notifications | Radix Toast |
| Tests | Vitest + React Testing Library |
| Build | Vite |
