import { Outlet } from '@tanstack/react-router'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { useAuth } from '@/hooks/use-auth'
import { useTasks } from '@/hooks/use-tasks'

export function AppShell() {
  const { user, logout } = useAuth()
  const { data: tasks = [] } = useTasks()

  if (!user) return null

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        user={user}
        taskCount={tasks.length}
        onLogout={logout}
      />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar user={user} onLogout={logout} />
        <main className="flex-1 overflow-y-auto p-6 animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
