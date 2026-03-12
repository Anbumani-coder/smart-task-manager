import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getDueDateLabel, getDueDateStatus, cn } from '@/lib/utils'
import type { Task } from '@/types'

interface RecentTasksProps {
  tasks: Task[]
}

export function RecentTasks({ tasks }: RecentTasksProps) {
  const recent = [...tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 6)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle>Recent Tasks</CardTitle>
          <Link to="/tasks">
            <Button variant="ghost" size="sm" className="gap-1 text-xs">
              View all
              <ArrowRight className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent className="space-y-1.5">
        {recent.length === 0 ? (
          <p className="py-6 text-center text-sm text-muted-foreground">No tasks yet</p>
        ) : (
          recent.map((task) => {
            const statusVariant =
              task.status === 'Completed' ? 'completed' :
              task.status === 'In Progress' ? 'in-progress' : 'pending'
            const dueDateStatus = getDueDateStatus(task.dueDate)
            const dotColor =
              task.status === 'Completed' ? 'bg-emerald-400' :
              task.status === 'In Progress' ? 'bg-amber-400' : 'bg-blue-400'

            return (
              <div
                key={task.id}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-secondary/50 transition-colors"
              >
                <div className={cn('h-2 w-2 shrink-0 rounded-full', dotColor)} />
                <p className="flex-1 truncate text-sm font-medium text-foreground">{task.title}</p>
                <Badge variant={statusVariant} dot={false} className="text-[10px]">
                  {task.status}
                </Badge>
                <span className={cn(
                  'shrink-0 text-xs',
                  dueDateStatus === 'overdue' && task.status !== 'Completed' ? 'text-red-400' :
                  dueDateStatus === 'due-soon' || dueDateStatus === 'due-today' ? 'text-amber-400' :
                  'text-muted-foreground',
                )}>
                  {getDueDateLabel(task.dueDate)}
                </span>
              </div>
            )
          })
        )}
      </CardContent>
    </Card>
  )
}
