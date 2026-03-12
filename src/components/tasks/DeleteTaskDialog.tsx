import { Trash2 } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog'
import type { Task } from '@/types'

interface DeleteTaskDialogProps {
  task: Task | null
  onConfirm: (taskId: string) => void
  onCancel: () => void
  isDeleting?: boolean
}

export function DeleteTaskDialog({ task, onConfirm, onCancel, isDeleting }: DeleteTaskDialogProps) {
  return (
    <AlertDialog open={task !== null} onOpenChange={(open) => !open && onCancel()}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
            <Trash2 className="h-5 w-5 text-destructive" />
          </div>
          <AlertDialogTitle className="text-center">Delete Task?</AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            This will permanently delete{' '}
            <strong className="text-foreground">"{task?.title}"</strong>.{' '}
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="mt-2 gap-2 sm:justify-center">
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => task && onConfirm(task.id)}
            disabled={isDeleting}
            className="gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {isDeleting ? 'Deleting…' : 'Delete Task'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
