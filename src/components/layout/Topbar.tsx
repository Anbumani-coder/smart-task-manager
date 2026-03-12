import { useRouterState, Link } from '@tanstack/react-router'
import { Plus, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { User } from '@/types'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/tasks': 'All Tasks',
  '/tasks/create': 'Create Task',
}

interface TopbarProps {
  user: User
  onLogout: () => void
}

export function Topbar({ user }: TopbarProps) {
  const state = useRouterState()
  const pathname = state.location.pathname

  const title =
    PAGE_TITLES[pathname] ??
    (pathname.includes('/edit') ? 'Edit Task' : 'Smart Task Manager')

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-card/80 backdrop-blur-sm px-6">
      <div>
        <h1 className="font-display text-xl font-semibold text-foreground">{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" title="Notifications">
          <Bell className="h-4 w-4" />
        </Button>

        {pathname !== '/tasks/create' && (
          <Link to="/tasks/create">
            <Button size="sm" className="gap-1.5">
              <Plus className="h-3.5 w-3.5" />
              New Task
            </Button>
          </Link>
        )}

        <div className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-bold text-white cursor-pointer">
          {user.avatarInitials}
        </div>
      </div>
    </header>
  )
}
