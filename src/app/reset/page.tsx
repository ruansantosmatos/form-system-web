'use client'
import { Suspense, useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useForm } from 'react-hook-form'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter, useSearchParams } from 'next/navigation'
import { Eye, EyeOff, ClipboardList, CheckCircle2, ShieldAlert } from 'lucide-react'
import { resetPasswordSchema, type ResetPasswordFormData } from '@/src/schemas/reset-password.schema'

export default function ResetPassword() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  )
}

function ResetPasswordForm() {
  const route = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
  })

  async function onSubmit(data: ResetPasswordFormData) {
    if (!token) return

    try {
      setServerError(null)
      const password = data.password.trim()

      await Auth.resetPassword({ token, password })
      setIsSuccess(true)
    } catch (error) {
      const exception = (error as Error).message
      setServerError(exception)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center overflow-y-auto bg-indigo-50 px-3 py-6 sm:px-6 sm:py-10 md:px-8 md:py-12">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-sm">
        <div className="mb-6 flex flex-col items-center gap-2 sm:mb-8 sm:gap-3">
          <div className="rounded-xl bg-indigo-600 p-2.5 text-white shadow-md sm:rounded-2xl sm:p-3">
            <ClipboardList className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden="true" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">FormSystem</h1>
          <p className="text-muted-foreground text-xs sm:text-sm">Defina sua nova senha</p>
        </div>
        {!token ? (
          <div className="border-border space-y-4 rounded-xl border bg-white p-4 text-center shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
              <ShieldAlert className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-gray-900 sm:text-lg">Link inválido</h2>
              <p className="text-muted-foreground text-sm">
                Este link de redefinição de senha é inválido ou está incompleto. Solicite um novo link para continuar.
              </p>
            </div>
            <a
              href="/forgot"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Solicitar novo link
            </a>
          </div>
        ) : isSuccess ? (
          <div className="border-border space-y-4 rounded-xl border bg-white p-4 text-center shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-gray-900 sm:text-lg">Senha redefinida</h2>
              <p className="text-muted-foreground text-sm">
                Sua senha foi alterada com sucesso. Você já pode entrar na sua conta com a nova senha.
              </p>
            </div>
            <Button
              type="button"
              onClick={() => route.push('/login')}
              className="h-9 w-full cursor-pointer bg-indigo-600 font-semibold text-white transition-colors hover:bg-indigo-700 sm:h-10"
            >
              Ir para o login
            </Button>
          </div>
        ) : (
          <div className="border-border space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
            <p className="text-muted-foreground text-sm">Escolha uma nova senha para acessar sua conta.</p>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="password" className="pl-1 text-gray-700">
                  Nova senha
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    placeholder="••••••••"
                    {...register('password')}
                    autoComplete="new-password"
                    aria-invalid={!!errors.password}
                    type={showPassword ? 'text' : 'password'}
                    aria-describedby={errors.password ? 'password-error' : undefined}
                    className="h-9 border-transparent bg-[#f0f4f9] pr-10 focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden"
                  />
                  <button
                    type="button"
                    aria-controls="password"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-gray-400 transition-colors hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.password && (
                  <p id="password-error" role="alert" className="pl-1 text-xs text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="confirmPassword" className="pl-1 text-gray-700">
                  Confirmar nova senha
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    placeholder="••••••••"
                    {...register('confirmPassword')}
                    autoComplete="new-password"
                    aria-invalid={!!errors.confirmPassword}
                    type={showConfirmPassword ? 'text' : 'password'}
                    aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined}
                    className="h-9 border-transparent bg-[#f0f4f9] pr-10 focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10 [&::-ms-clear]:hidden [&::-ms-reveal]:hidden [&::-webkit-credentials-auto-fill-button]:hidden"
                  />
                  <button
                    type="button"
                    aria-controls="confirmPassword"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'}
                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-gray-400 transition-colors hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p id="confirmPassword-error" role="alert" className="pl-1 text-xs text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
              {serverError && (
                <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-600">
                  {serverError}
                </p>
              )}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-9 w-full cursor-pointer bg-indigo-600 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10"
              >
                {isSubmitting ? 'Salvando...' : 'Redefinir senha'}
              </Button>
            </form>
            <p className="text-muted-foreground text-center text-sm">
              Lembrou sua senha?{' '}
              <a href="/login" className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline">
                Voltar para o login
              </a>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
