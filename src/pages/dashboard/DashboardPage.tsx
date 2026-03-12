import { useNavigate } from '@tanstack/react-router'
import { LayoutDashboard, ListTodo, CheckCircle2, Clock, Loader2, AlertTriangle } from 'lucide-react'
import { useTasks } from '@/hooks/use-tasks'
import { computeTaskStats } from '@/lib/utils'
import { StatCard } from '@/components/dashboard/StatCard'
import { ProgressOverview } from '@/components/dashboard/ProgressOverview'
import { RecentTasks } from '@/components/dashboard/RecentTasks'
import { HighPriorityTasks } from '@/components/dashboard/HighPriorityTasks'
import { PageLoader } from '@/components/common/LoadingSpinner'

export function DashboardPage() {
  const navigate = useNavigate()
  const { data: tasks = [], isLoading } = useTasks()

  if (isLoading) return <PageLoader />

  const stats = computeTaskStats(tasks)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome */}
      <div>
        <h2 className="font-display text-2xl font-semibold text-foreground">Overview</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Track your progress and manage your tasks efficiently.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          icon={<LayoutDashboard className="h-4 w-4" />}
          description="All tasks"
          accentColor="blue"
          onClick={() => navigate({ to: '/tasks' })}
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          icon={<CheckCircle2 className="h-4 w-4" />}
          description={`${stats.completionRate}% completion rate`}
          accentColor="emerald"
          onClick={() => navigate({ to: '/tasks' })}
        />
        <StatCard
          title="In Progress"
          value={stats.inProgress}
          icon={<Loader2 className="h-4 w-4" />}
          description="Actively working"
          accentColor="amber"
          onClick={() => navigate({ to: '/tasks' })}
        />
        <StatCard
          title="Pending"
          value={stats.pending}
          icon={<Clock className="h-4 w-4" />}
          description={stats.overdueCount > 0 ? `${stats.overdueCount} overdue` : 'Awaiting start'}
          accentColor={stats.overdueCount > 0 ? 'red' : 'blue'}
          onClick={() => navigate({ to: '/tasks' })}
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ProgressOverview stats={stats} />
        </div>
        <div className="lg:col-span-1">
          <HighPriorityTasks tasks={tasks} />
        </div>
        <div className="lg:col-span-1">
          <RecentTasks tasks={tasks} />
        </div>
      </div>
    </div>
  )
}
