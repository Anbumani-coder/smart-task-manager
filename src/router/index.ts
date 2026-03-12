import { createRouter, createRoute, createRootRoute, redirect } from '@tanstack/react-router'
import { authStore } from '@/store/auth.store'
import { RootLayout } from '@/components/layout/RootLayout'
import { AppShell } from '@/components/layout/AppShell'
import { LoginPage } from '@/pages/auth/LoginPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { TaskListPage } from '@/pages/tasks/TaskListPage'
import { CreateTaskPage } from '@/pages/tasks/CreateTaskPage'
import { EditTaskPage } from '@/pages/tasks/EditTaskPage'
import { NotFoundPage } from '@/pages/NotFoundPage'

// ── Route guards ──────────────────────────────────────────────────────────────

function requireAuth() {
  if (!authStore.isAuthenticated()) {
    throw redirect({ to: '/login' })
  }
}

function requireGuest() {
  if (authStore.isAuthenticated()) {
    throw redirect({ to: '/dashboard' })
  }
}

// ── Routes ────────────────────────────────────────────────────────────────────

const rootRoute = createRootRoute({ component: RootLayout, notFoundComponent: NotFoundPage })

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  beforeLoad: requireGuest,
  component: LoginPage,
})

const appRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  beforeLoad: requireAuth,
  component: AppShell,
})

const indexRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/',
  beforeLoad: () => { throw redirect({ to: '/dashboard' }) },
})

const dashboardRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/dashboard',
  component: DashboardPage,
})

const tasksRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/tasks',
  component: TaskListPage,
})

const createTaskRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/tasks/create',
  component: CreateTaskPage,
})

const editTaskRoute = createRoute({
  getParentRoute: () => appRoute,
  path: '/tasks/$taskId/edit',
  component: EditTaskPage,
})

// ── Router ────────────────────────────────────────────────────────────────────

const routeTree = rootRoute.addChildren([
  loginRoute,
  appRoute.addChildren([
    indexRoute,
    dashboardRoute,
    tasksRoute,
    createTaskRoute,
    editTaskRoute,
  ]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
