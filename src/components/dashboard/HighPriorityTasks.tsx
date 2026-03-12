import { Link } from '@tanstack/react-router'
import { AlertTriangle, Plus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getDueDateLabel, getDueDateStatus, cn } from '@/lib/utils'
import type { Task } from '@/types'

interface HighPriorityTasksProps {
  tasks: Task[]
}

export function HighPriorityTasks({ tasks }: HighPriorityTasksProps) {
  const highPriority = tasks
    .filter((t) => t.priority === 'High' && t.status !== 'Completed')
    .slice(0, 5)

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-red-400" />
            High Priority
          </CardTitle>
          <span className="text-xs text-muted-foreground">{highPriority.length} pending</span>
        </div>
      </CardHeader>
      <CardContent>
        {highPriority.length === 0 ? (
          <div className="py-6 text-center">
            <p className="text-sm text-muted-foreground">🎉 No high priority tasks!</p>
          </div>
        ) : (
          <div className="space-y-2">
            {highPriority.map((task) => {
              const dueDateStatus = getDueDateStatus(task.dueDate)
              const statusVariant = task.status === 'In Progress' ? 'in-progress' : 'pending'
              return (
                <div
                  key={task.id}
                  className="flex items-center gap-2.5 rounded-lg bg-secondary/50 px-3 py-2.5"
                >
                  <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                  <p className="flex-1 truncate text-sm font-medium text-foreground">{task.title}</p>
                  <Badge variant={statusVariant} dot={false} className="text-[10px] shrink-0">
                    {task.status}
                  </Badge>
                  <span className={cn(
                    'shrink-0 text-xs',
                    dueDateStatus === 'overdue' ? 'text-red-400 font-medium' :
                    dueDateStatus === 'due-today' || dueDateStatus === 'due-soon' ? 'text-amber-400' :
                    'text-muted-foreground',
                  )}>
                    {getDueDateLabel(task.dueDate)}
                  </span>
                </div>
              )
            })}
          </div>
        )}
        <Link to="/tasks/create">
          <Button variant="outline" size="sm" className="mt-4 w-full gap-1.5">
            <Plus className="h-3.5 w-3.5" />
            New Task
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
