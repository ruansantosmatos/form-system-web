'use client'
import { useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useForm } from 'react-hook-form'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { MailCheck, ClipboardList, ArrowLeft } from 'lucide-react'
import { forgotPasswordSchema, type ForgotPasswordFormData } from '@/src/schemas/forgot-password.schema'

export default function ForgotPassword() {
  const [serverError, setServerError] = useState<string | null>(null)
  const [sentTo, setSentTo] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  async function onSubmit(data: ForgotPasswordFormData) {
    try {
      const email = data.email.trim()
      setServerError(null)
      await Auth.forgotPassword({ email })
      setSentTo(email)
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
          <p className="text-muted-foreground text-xs sm:text-sm">Recupere o acesso à sua conta</p>
        </div>
        {sentTo ? (
          <div className="border-border space-y-4 rounded-xl border bg-white p-4 text-center shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
              <MailCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="space-y-1.5">
              <h2 className="text-base font-semibold text-gray-900 sm:text-lg">Verifique seu e-mail</h2>
              <p className="text-muted-foreground text-sm">
                Enviamos um link de redefinição de senha para <span className="font-medium text-gray-700">{sentTo}</span>. Verifique
                também a caixa de spam.
              </p>
            </div>
            <a
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Voltar para o login
            </a>
          </div>
        ) : (
          <div className="border-border space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
            <p className="text-muted-foreground text-sm">
              Informe o e-mail associado à sua conta e enviaremos um link para redefinir sua senha.
            </p>
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 sm:space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="email" className="pl-1 text-gray-700">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  autoComplete="email"
                  placeholder="seu@email.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="pl-1 text-xs text-red-500">
                    {errors.email.message}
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
                {isSubmitting ? 'Enviando...' : 'Enviar link de recuperação'}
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
