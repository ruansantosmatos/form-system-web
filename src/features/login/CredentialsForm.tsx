'use client'
import { useState } from 'react'
import { Auth } from '@/src/api/auth'
import { useForm } from 'react-hook-form'
import { AuthCard } from '@/src/components/AuthCard'
import { FormError } from '@/src/components/FormError'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { PasswordInput } from '@/src/components/PasswordInput'
import { useRouter, useSearchParams } from 'next/navigation'
import { loginSchema, type LoginFormData } from '@/src/schemas/login.schema'
import { SocialAuthButtons } from '@/src/components/SocialAuthButtons'

interface CredentialsFormProps {
  initialError?: string | null
  onChallenge: (challengeToken: string) => void
}

export function CredentialsForm({ initialError, onChallenge }: CredentialsFormProps) {
  const route = useRouter()
  const searchParams = useSearchParams()
  const [serverError, setServerError] = useState<string | null>(initialError ?? null)

  const redirect = searchParams.get('redirect')

  const oauthErrorParams = searchParams.get('error')
  const oauthError = oauthErrorParams ? 'Ocorreu um erro ao realizar o login social' : null

  const displayError = serverError ?? oauthError

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { remember: false },
  })

  async function onSubmit(data: LoginFormData) {
    const email = data.email.trim()
    const password = data.password.trim()

    setServerError(null)
    const remember_me = data.remember
    const result = await Auth.login({ email, password, remember_me })

    if (!result.success) {
      setServerError(result.message)
      return
    }

    if ('requires_2fa' in result.data) {
      onChallenge(result.data.challenge_token)
      return
    }

    route.push(redirect ?? '/home')
  }

  return (
    <AuthCard>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 sm:space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email" className="pl-1 text-gray-700">
            E-mail
          </Label>
          <Input
            id="email"
            type="email"
            {...register('email')}
            autoComplete="username"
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
          <PasswordInput
            id="password"
            {...register('password')}
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'password-error' : undefined}
            className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
          />
          {errors.password ? (
            <p id="password-error" role="alert" className="pl-1 text-xs text-red-500">
              {errors.password.message}
            </p>
          ) : (
            <div className="flex justify-end">
              <a href="/forgot" className="text-sm text-indigo-600 hover:text-indigo-700 hover:underline">
                Esqueceu sua senha?
              </a>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <input
            id="remember-me"
            type="checkbox"
            className="h-4 w-4 cursor-pointer rounded border-gray-300 accent-indigo-600"
            {...register('remember')}
          />
          <Label htmlFor="remember-me" className="cursor-pointer font-normal text-gray-600">
            Lembrar de mim
          </Label>
        </div>
        <FormError message={displayError} />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 w-full cursor-pointer bg-indigo-600 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10"
        >
          {isSubmitting ? 'Entrando..' : 'Entrar'}
        </Button>
        <p className="text-muted-foreground text-center text-xs leading-relaxed">
          Ao fazer login, você aceita os{' '}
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
        Ainda não tem uma conta?{' '}
        <a
          href={`/register${redirect ? `?redirect=${redirect}` : ''}`}
          className="font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
        >
          Registre-se agora
        </a>
      </p>
      <div role="separator" className="flex items-center gap-3">
        <div className="bg-border h-px flex-1" aria-hidden="true" />
        <span className="text-muted-foreground text-xs whitespace-nowrap">ou continue com</span>
        <div className="bg-border h-px flex-1" aria-hidden="true" />
      </div>
      <SocialAuthButtons 
        redirect={redirect} 
        label="Login com redes sociais" 
      />
    </AuthCard>
  )
}
