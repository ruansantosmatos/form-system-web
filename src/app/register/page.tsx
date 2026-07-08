'use client'
import { Suspense, useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useForm } from 'react-hook-form'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff, ClipboardList } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { registerSchema, type RegisterFormData } from '@/src/schemas/register.schema'

export default function Register() {
  return (
    <Suspense>
      <RegisterForm />
    </Suspense>
  )
}

function RegisterForm() {
  const route = useRouter()
  const searchParams = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const redirect = searchParams.get('redirect')

  const oauthErrorParams = searchParams.get('error')

  const oauthError = oauthErrorParams ? 'Ocorreu um erro ao realizar o cadastro social' : null

  const displayError = serverError ?? oauthError

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  async function onSubmit(data: RegisterFormData) {
    try {
      const name = data.name.trim()
      const email = data.email.trim()
      const password = data.password.trim()

      await Auth.register({ name, email, password })
      route.push(redirect ?? '/home')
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
          <p className="text-muted-foreground text-xs sm:text-sm">Crie sua conta para começar</p>
        </div>
        <div className="border-border space-y-4 rounded-xl border bg-white p-4 shadow-sm sm:space-y-5 sm:rounded-2xl sm:p-6">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 sm:space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="name" className="pl-1 text-gray-700">
                Nome
              </Label>
              <Input
                id="name"
                type="text"
                {...register('name')}
                autoComplete="name"
                placeholder="Seu nome completo"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
              />
              {errors.name && (
                <p id="name-error" role="alert" className="pl-1 text-xs text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>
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
            <div className="space-y-1.5">
              <Label htmlFor="password" className="pl-1 text-gray-700">
                Senha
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
            {displayError && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-center text-sm text-red-600">
                {displayError}
              </p>
            )}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="h-9 w-full cursor-pointer bg-indigo-600 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10"
            >
              {isSubmitting ? 'Criando conta...' : 'Criar conta'}
            </Button>
            <p className="text-muted-foreground text-center text-xs leading-relaxed">
              Ao se registrar, você aceita os{' '}
              <a href="/terms" className="text-indigo-600 hover:underline">
                Termos de Uso
              </a>{' '}
              e reconhece a{' '}
              <a href="/privacy" className="text-indigo-600 hover:underline">
                Política de Privacidade
              </a>
            </p>
          </form>
          <p className="text-muted-foreground text-center text-sm">
            Já tem uma conta?{' '}
            <a
              href={`/login${redirect ? `?redirect=${redirect}` : ''}`}
              className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
            >
              Entrar agora
            </a>
          </p>
          <div role="separator" className="flex items-center gap-3">
            <div className="bg-border h-px flex-1" aria-hidden="true" />
            <span className="text-muted-foreground text-xs whitespace-nowrap">ou continue com</span>
            <div className="bg-border h-px flex-1" aria-hidden="true" />
          </div>
          <section aria-label="Registro com redes sociais" className="space-y-3">
            <a
              href={`${process.env.NEXT_PUBLIC_API_URL}/auth/google?remember_me=true${redirect ? `&redirect=${redirect}` : ''}`}
              className="border-input flex h-9 w-full cursor-pointer items-center justify-center gap-3 rounded-md border bg-white text-sm transition-colors hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 sm:h-10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              Continuar com Google
            </a>
            <a
              href={`${process.env.NEXT_PUBLIC_API_URL}/auth/github?remember_me=true${redirect ? `&redirect=${redirect}` : ''}`}
              className="border-input flex h-9 w-full cursor-pointer items-center justify-center gap-3 rounded-md border bg-white text-sm transition-colors hover:border-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 sm:h-10"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.084-.729.084-.729 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              Continuar com GitHub
            </a>
          </section>
        </div>
      </div>
    </main>
  )
}
