import { Outlet } from '@tanstack/react-router'
import { ToastContainer } from '@/components/common/ToastContainer'
import { useToast } from '@/hooks/use-toast'

export function RootLayout() {
  const { toasts, removeToast } = useToast()

  return (
    <>
      <Outlet />
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}
