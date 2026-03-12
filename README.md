# Smart Task Manager

A production-grade task management application built with React 18, TypeScript, TanStack ecosystem, ShadCN UI components, and Tailwind CSS.

---

## Tech Stack

| Category | Library | Version |
|---|---|---|
| Framework | React | 18.x |
| Language | TypeScript | 5.x |
| Build Tool | Vite | 5.x |
| Styling | Tailwind CSS | 3.x |
| Routing | TanStack Router | 1.x |
| Data Fetching | TanStack Query | 5.x |
| Table | TanStack Table | 8.x |
| Forms | TanStack Form | 0.28.x |
| Validation | Zod | 3.x |
| UI Primitives | Radix UI | Latest |
| UI Components | ShadCN-style | Custom |
| Icons | Lucide React | Latest |
| Testing | Vitest + RTL | 2.x |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone and install
npm install

# Start development server
npm run dev

# Run tests
npm run test

# Run tests with coverage
npm run test:coverage

# Type check
npm run type-check

# Build for production
npm run build
```

---

## Project Structure

```
smart-task-manager/
├── index.html                          # Vite HTML entry
├── vite.config.ts                      # Vite + Vitest config
├── tailwind.config.js                  # Tailwind with custom tokens
├── tsconfig.json
│
└── src/
    ├── main.tsx                        # App entry — React + QueryClient + Router
    ├── index.css                       # Global CSS, design tokens, Tailwind directives
    │
    ├── types/                          # Domain TypeScript interfaces
    │   ├── task.ts                     # Task, Priority, TaskStatus, TaskStats, etc.
    │   ├── auth.ts                     # User, AuthState, LoginCredentials
    │   └── index.ts                    # Barrel export
    │
    ├── validations/                    # Zod schemas
    │   ├── auth.schema.ts              # loginSchema — email + password validation
    │   ├── task.schema.ts              # taskSchema — title, priority, status, dueDate
    │   └── index.ts                    # Barrel export
    │
    ├── lib/                            # Pure utilities
    │   ├── utils.ts                    # cn(), generateId(), date helpers, stat computers
    │   ├── storage.ts                  # Typed localStorage abstraction
    │   ├── query-client.ts             # TanStack Query client singleton
    │   ├── seed-data.ts                # Demo tasks for first-run
    │   └── index.ts                    # Barrel export
    │
    ├── store/                          # Data access layer (LocalStorage CRUD)
    │   ├── task.store.ts               # getAll, getById, create, update, delete, reset
    │   ├── auth.store.ts               # login, logout, getUser, isAuthenticated
    │   └── index.ts
    │
    ├── hooks/                          # React hooks
    │   ├── use-tasks.ts                # useTasks, useTask, useCreateTask, useUpdateTask, useDeleteTask
    │   ├── use-auth.ts                 # useAuth — user, login, logout, isAuthenticated
    │   ├── use-task-filters.ts         # Filter/search/sort state for task list
    │   ├── use-toast.ts                # Toast notification system
    │   ├── use-pagination.ts           # Generic pagination logic
    │   └── index.ts
    │
    ├── router/
    │   └── index.ts                    # TanStack Router — routes, guards, redirect logic
    │
    ├── components/
    │   ├── ui/                         # Primitive UI components (ShadCN pattern)
    │   │   ├── button.tsx              # CVA-based Button with variants
    │   │   ├── input.tsx               # Controlled Input
    │   │   ├── label.tsx               # Radix Label with required indicator
    │   │   ├── textarea.tsx            # Textarea
    │   │   ├── select.tsx              # Native select with chevron icon
    │   │   ├── card.tsx                # Card, CardHeader, CardTitle, CardContent, CardFooter
    │   │   ├── badge.tsx               # CVA Badge — priority/status/default variants
    │   │   ├── dialog.tsx              # Radix Dialog with animations
    │   │   ├── alert-dialog.tsx        # Radix AlertDialog for destructive confirmations
    │   │   ├── separator.tsx           # Radix Separator
    │   │   └── index.ts
    │   │
    │   ├── layout/                     # App shell components
    │   │   ├── RootLayout.tsx          # Router root with ToastContainer
    │   │   ├── AppShell.tsx            # Sidebar + Topbar + Outlet
    │   │   ├── Sidebar.tsx             # Nav links, user card, logout
    │   │   ├── Topbar.tsx              # Page title, New Task CTA, avatar
    │   │   └── index.ts
    │   │
    │   ├── common/                     # Shared utility components
    │   │   ├── ToastContainer.tsx      # Slide-in toast notifications
    │   │   ├── EmptyState.tsx          # Reusable empty state with icon + action
    │   │   ├── LoadingSpinner.tsx      # Spinner + PageLoader
    │   │   ├── FieldError.tsx          # Form field error display
    │   │   └── index.ts
    │   │
    │   ├── tasks/                      # Task feature components
    │   │   ├── TaskForm.tsx            # TanStack Form + Zod — create/edit
    │   │   ├── TaskTable.tsx           # TanStack Table — full-featured data table
    │   │   ├── TaskTableToolbar.tsx    # Search + filters + page size
    │   │   ├── TaskTablePagination.tsx # Page controls
    │   │   ├── DeleteTaskDialog.tsx    # Radix AlertDialog confirm
    │   │   └── index.ts
    │   │
    │   └── dashboard/                  # Dashboard widgets
    │       ├── StatCard.tsx            # Metric card with accent bar
    │       ├── ProgressOverview.tsx    # Progress bar + bar chart
    │       ├── RecentTasks.tsx         # Latest 6 tasks
    │       ├── HighPriorityTasks.tsx   # Urgent/high priority quick view
    │       └── index.ts
    │
    ├── pages/                          # Route-level page components
    │   ├── auth/
    │   │   └── LoginPage.tsx           # Login with TanStack Form + Zod
    │   ├── dashboard/
    │   │   └── DashboardPage.tsx       # Stats, charts, recent + high priority
    │   ├── tasks/
    │   │   ├── TaskListPage.tsx        # Full TanStack Table with CRUD
    │   │   ├── CreateTaskPage.tsx      # Task creation form page
    │   │   └── EditTaskPage.tsx        # Task edit form page
    │   └── NotFoundPage.tsx            # 404 fallback
    │
    └── __tests__/                      # Vitest test suite
        ├── setup.ts                    # Global test setup, mocks
        ├── lib/
        │   ├── validations.test.ts     # 20+ Zod schema tests
        │   ├── utils.test.ts           # Utility function tests
        │   └── storage.test.ts         # Storage abstraction tests
        ├── hooks/
        │   ├── use-task-filters.test.ts # Filter/sort hook tests
        │   └── use-pagination.test.ts  # Pagination hook tests
        └── store/
            └── task.store.test.ts      # CRUD store tests
```

---

## Features

### Authentication
- Email + password login with Zod validation
- Route guards via `beforeLoad` on TanStack Router
- Auth state persisted in localStorage

### Dashboard
- 4 live stat cards (Total / Completed / In Progress / Pending)
- Completion rate progress bar
- Bar chart breakdown
- High priority tasks panel
- Recent tasks feed

### Task List
- **TanStack Table** with sorting, global search, column filters, pagination
- Filter by Priority (Low/Medium/High) and Status
- Configurable page size (5/10/20/50)
- Edit navigates to `/tasks/:id/edit`
- Delete with Radix AlertDialog confirmation

### Create / Edit Task
- **TanStack Form** with `zodValidator()` adapter
- Per-field live validation after touch
- Title: required, 3–100 chars
- Description: optional, max 500 chars
- Priority: Low / Medium / High
- Status: Pending / In Progress / Completed
- Due date: required, cannot be past

### Validation Rules (Zod)
- Email: valid format required
- Password: 6+ chars required
- Title: required, 3–100 chars, trimmed
- Description: max 500 chars
- Priority/Status: strict enum
- Due date: ISO date, cannot be past

---

## Testing

```bash
npm run test            # run all tests once
npm run test:watch      # watch mode
npm run test:coverage   # with V8 coverage report
```

Test coverage includes:
- `validations.test.ts` — 15+ Zod schema tests
- `utils.test.ts` — cn, generateId, date helpers, sortTasks, computeStats
- `storage.test.ts` — get/set/remove/clear
- `use-task-filters.test.ts` — search, priority/status filter, sort, clear
- `use-pagination.test.ts` — page navigation, range, page size change
- `task.store.test.ts` — full CRUD lifecycle

---

## Design System

Dark theme by default with CSS custom properties:

- `--background` / `--foreground` — page level
- `--card` / `--card-foreground` — surface level
- `--primary` — emerald green accent
- `--muted` / `--muted-foreground` — subtle text
- `--border` — component borders
- `--destructive` — red for delete/errors
- Priority: emerald (Low) / amber (Medium) / red (High)
- Status: blue (Pending) / amber (In Progress) / emerald (Completed)
