import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { TaskStats } from '@/types'
import { cn } from '@/lib/utils'

interface ProgressOverviewProps {
  stats: TaskStats
}

interface BarItem {
  label: string
  count: number
  color: string
  bg: string
}

export function ProgressOverview({ stats }: ProgressOverviewProps) {
  const { total, completed, pending, inProgress, completionRate } = stats

  const bars: BarItem[] = [
    { label: 'Completed', count: completed, color: 'bg-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'inProgress', count: inProgress, color: 'bg-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Pending', count: pending, color: 'bg-blue-400', bg: 'bg-blue-500/10' },
  ]

  const maxBar = Math.max(completed, inProgress, pending, 1)

  return (
    <Card>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Progress Overview</CardTitle>
          <span className="text-lg font-bold text-primary">{completionRate}%</span>
        </div>
      </CardHeader>
      <CardContent>
        {/* Overall progress bar */}
        <div>
          <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
            <span>
              {completed} of {total} tasks complete
            </span>
            <span>{total - completed} remaining</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-emerald-400 transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            />
          </div>
        </div>

        {/* Bar chart */}
        <div className="mt-6 flex items-end gap-4 h-24">
          {bars.map((bar) => {
            const heightPct = total > 0 ? (bar.count / maxBar) * 100 : 0
            return (
              <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">{bar.count}</span>
                <div className="w-full flex items-end" style={{ height: '64px' }}>
                  <div
                    className={cn(
                      'w-full rounded-t-md transition-all duration-500',
                      bar.color,
                      'opacity-70',
                    )}
                    style={{ height: `${Math.max(4, heightPct)}%` }}
                  />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground text-center leading-tight">
                  {bar.label.split(' ').map((w, i) => (
                    <span key={i} className="block">
                      {w}
                    </span>
                  ))}
                </span>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
