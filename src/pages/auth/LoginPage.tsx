import { useNavigate } from '@tanstack/react-router'
import { useForm } from '@tanstack/react-form'
import { zodValidator } from '@tanstack/zod-form-adapter'
import { Sparkles, Mail, Lock } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { useToast } from '@/hooks/use-toast'
import { loginSchema } from '@/validations/auth.schema'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { FieldError } from '@/components/common/FieldError'
import { ToastContainer } from '@/components/common/ToastContainer'

export function LoginPage() {
  const navigate = useNavigate()
  const { login, isLoggingIn } = useAuth()
  const { toasts, toast, removeToast } = useToast()

  const form = useForm({
    defaultValues: { email: '', password: '' },
    validatorAdapter: zodValidator(),
    validators: { onChange: loginSchema },
    onSubmit: async ({ value }) => {
      try {
        await login(value)
        navigate({ to: '/dashboard' })
      } catch {
        toast.error('Sign in failed. Please try again.')
      }
    },
  })

  return (
    <>
      <div className="relative flex min-h-screen items-center justify-center bg-background px-4 overflow-hidden">
        {/* Background orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-blue-500/5 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-3xl" />
        </div>

        <div className="relative w-full max-w-sm animate-scale-in">
          {/* Header */}
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 ring-1 ring-primary/20">
              <Sparkles className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-foreground">Smart Task Manager</h1>
            <p className="mt-1.5 text-sm text-muted-foreground">Sign in to manage your tasks</p>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-border bg-card p-6 shadow-xl shadow-black/20">
            <form
              onSubmit={(e) => { e.preventDefault(); form.handleSubmit() }}
              noValidate
              className="space-y-4"
            >
              {/* Email */}
              <form.Field name="email" validators={{ onChange: loginSchema.shape.email }}>
                {(field) => (
                  <div className="space-y-1.5">
                    <Label htmlFor="email" required>Email</Label>
                    <div className="relative">
                      <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                        className="pl-9"
                        autoComplete="email"
                        autoFocus
                      />
                    </div>
                    {field.state.meta.isTouched && (
                      <FieldError message={field.state.meta.errors[0]} />
                    )}
                  </div>
                )}
              </form.Field>

              {/* Password */}
              <form.Field name="password" validators={{ onChange: loginSchema.shape.password }}>
                {(field) => (
                  <div className="space-y-1.5">
                    <Label htmlFor="password" required>Password</Label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="password"
                        type="password"
                        placeholder="Min. 6 characters"
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                        onBlur={field.handleBlur}
                        error={field.state.meta.errors.length > 0 && field.state.meta.isTouched}
                        className="pl-9"
                        autoComplete="current-password"
                      />
                    </div>
                    {field.state.meta.isTouched && (
                      <FieldError message={field.state.meta.errors[0]} />
                    )}
                  </div>
                )}
              </form.Field>

              <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting]}>
                {([canSubmit, isSubmitting]) => (
                  <Button
                    type="submit"
                    className="mt-2 w-full"
                    disabled={!canSubmit}
                    loading={isSubmitting || isLoggingIn}
                    size="lg"
                  >
                    Sign In
                  </Button>
                )}
              </form.Subscribe>
            </form>

            <div className="mt-4 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3">
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-primary">Demo:</span>{' '}
                Enter any valid email and a password with 6+ characters.
              </p>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Your tasks are stored locally in your browser.
          </p>
        </div>
      </div>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </>
  )
}
