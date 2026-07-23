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
import { useRouter, useSearchParams } from 'next/navigation'
import { twoFactorCodeSchema, type TwoFactorCodeFormData } from '@/src/schemas/two-factor.schema'

interface TwoFactorChallengeFormProps {
  challengeToken: string
  onExpire: (message: string) => void
  onBack: () => void
}

export function TwoFactorChallengeForm({ challengeToken, onExpire, onBack }: TwoFactorChallengeFormProps) {
  const route = useRouter()
  const searchParams = useSearchParams()
  const [serverError, setServerError] = useState<string | null>(null)

  const redirect = searchParams.get('redirect')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<TwoFactorCodeFormData>({
    resolver: zodResolver(twoFactorCodeSchema),
  })

  async function onSubmit(data: TwoFactorCodeFormData) {
    setServerError(null)
    const result = await Auth.verifyTwoFactor({ challenge_token: challengeToken, code: data.code })

    if (result.success) {
      route.push(redirect ?? '/home')
      return
    }

    if (result.statusCode === 401) {
      onExpire('Sua verificação expirou. Faça login novamente.')
      return
    }

    setServerError(result.message)
  }

  return (
    <AuthCard>
      <p className="text-muted-foreground text-sm">
        Digite o código de 6 dígitos do seu aplicativo autenticador ou um dos seus códigos de backup.
      </p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3 sm:space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="code" className="pl-1 text-gray-700">
            Código de verificação
          </Label>
          <Input
            id="code"
            type="text"
            inputMode="text"
            autoComplete="one-time-code"
            {...register('code')}
            placeholder="123456"
            aria-invalid={!!errors.code}
            aria-describedby={errors.code ? 'code-error' : undefined}
            className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
          />
          {errors.code && (
            <p id="code-error" role="alert" className="pl-1 text-xs text-red-500">
              {errors.code.message}
            </p>
          )}
        </div>
        <FormError message={serverError} />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9 w-full cursor-pointer bg-indigo-600 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10"
        >
          {isSubmitting ? 'Verificando...' : 'Verificar'}
        </Button>
      </form>
      <p className="text-muted-foreground text-center text-sm">
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
        >
          Voltar para o login
        </button>
      </p>
    </AuthCard>
  )
}
