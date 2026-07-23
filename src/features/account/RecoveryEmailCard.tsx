'use client'
import { cn } from '@/src/lib/utils'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { Mail, RotateCw } from 'lucide-react'
import { Account } from '@/src/api/account'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import type { AccountSettings } from '@/src/types'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from '@/src/components/FormError'
import { SectionCard } from '@/src/components/SectionCard'
import { SettingRow } from '@/src/components/SettingRow'
import {
  recoveryEmailSchema,
  type RecoveryEmailFormData,
  recoveryEmailVerifySchema,
  type RecoveryEmailVerifyFormData,
} from '@/src/schemas/recovery-email.schema'

const RESEND_COOLDOWN_SECONDS = 20

interface RecoveryEmailCardProps {
  settings: AccountSettings
  onChange: () => void
}

export function RecoveryEmailCard({ settings, onChange }: RecoveryEmailCardProps) {
  const [showForm, setShowForm] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [isResending, setIsResending] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)

  const isPending = !!settings.recovery_email_pending
  const isVerified = settings.recovery_email_verified && !!settings.recovery_email

  const {
    register: registerEmail,
    handleSubmit: handleEmailSubmit,
    formState: { errors: emailErrors, isSubmitting: isSubmittingEmail },
  } = useForm<RecoveryEmailFormData>({
    resolver: zodResolver(recoveryEmailSchema),
  })

  const {
    register: registerCode,
    handleSubmit: handleCodeSubmit,
    formState: { errors: codeErrors, isSubmitting: isSubmittingCode },
  } = useForm<RecoveryEmailVerifyFormData>({
    resolver: zodResolver(recoveryEmailVerifySchema),
  })

  useEffect(() => {
    if (resendCooldown === 0) return

    const timer = setInterval(() => {
      setResendCooldown(seconds => Math.max(seconds - 1, 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [resendCooldown])

  async function onSubmitEmail(data: RecoveryEmailFormData) {
    setServerError(null)
    const result = await Account.updateRecoveryEmail({ recovery_email: data.recovery_email.trim() })

    if (!result.success) {
      setServerError(result.message)
      return
    }

    setShowForm(false)
    setResendCooldown(RESEND_COOLDOWN_SECONDS)
    onChange()
  }

  async function onSubmitCode(data: RecoveryEmailVerifyFormData) {
    setServerError(null)
    const result = await Account.verifyRecoveryEmail({ code: data.code })
    result.success ? onChange() : setServerError(result.message)
  }

  async function handleResend() {
    if (!settings.recovery_email_pending) return
    setServerError(null)

    setIsResending(true)
    const result = await Account.updateRecoveryEmail({ recovery_email: settings.recovery_email_pending })

    if (result.success) {
      setResendCooldown(RESEND_COOLDOWN_SECONDS)
    } else {
      setServerError(result.message)
    }

    setIsResending(false)
  }

  function toggleForm() {
    setServerError(null)
    setShowForm(value => !value)
  }

  return (
    <SectionCard icon={<Mail className="size-4 text-indigo-600" />} title="Email de recuperação">
      <SettingRow
        stackOnMobile
        label={isVerified ? settings.recovery_email! : 'Nenhum email de recuperação definido'}
        description={
          isPending
            ? `Aguardando confirmação em ${settings.recovery_email_pending}`
            : 'Use um segundo e-mail para recuperar o acesso à sua conta se precisar.'
        }
      >
        {!isPending && (
          <Button
            className="cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
            onClick={toggleForm}
          >
            {isVerified ? 'Alterar' : 'Definir'}
          </Button>
        )}
      </SettingRow>
      {isPending ? (
        <div className="py-4">
          <form onSubmit={handleCodeSubmit(onSubmitCode)} noValidate className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="recovery-code" className="text-sm font-medium">
                Código de confirmação
              </Label>
              <Input
                id="recovery-code"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                {...registerCode('code')}
                placeholder="123456"
                aria-invalid={!!codeErrors.code}
                aria-describedby={codeErrors.code ? 'recovery-code-error' : undefined}
                className="max-w-40"
              />
              {codeErrors.code && (
                <p id="recovery-code-error" role="alert" className="text-xs text-red-500">
                  {codeErrors.code.message}
                </p>
              )}
            </div>
            <FormError message={serverError} />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                disabled={isSubmittingCode}
                className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              >
                {isSubmittingCode ? 'Confirmando...' : 'Confirmar código'}
              </Button>
              <button
                type="button"
                onClick={handleResend}
                disabled={isResending || resendCooldown > 0}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 hover:underline disabled:pointer-events-none disabled:text-muted-foreground disabled:no-underline"
              >
                <RotateCw className={cn('size-3.5', isResending && 'animate-spin')} aria-hidden="true" />
                {isResending
                  ? 'Reenviando...'
                  : resendCooldown > 0
                    ? `Reenviar código (${resendCooldown}s)`
                    : 'Reenviar código'}
              </button>
            </div>
          </form>
        </div>
      ) : showForm ? (
        <div className="py-4">
          <form onSubmit={handleEmailSubmit(onSubmitEmail)} noValidate className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="recovery-email" className="text-sm font-medium">
                Novo e-mail de recuperação
              </Label>
              <Input
                id="recovery-email"
                type="email"
                autoComplete="email"
                {...registerEmail('recovery_email')}
                placeholder="outro@email.com"
                aria-invalid={!!emailErrors.recovery_email}
                aria-describedby={emailErrors.recovery_email ? 'recovery-email-error' : undefined}
                className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
              />
              {emailErrors.recovery_email && (
                <p id="recovery-email-error" role="alert" className="text-xs text-red-500">
                  {emailErrors.recovery_email.message}
                </p>
              )}
            </div>
            <FormError message={serverError} />
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={isSubmittingEmail}
                className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              >
                {isSubmittingEmail ? 'Enviando...' : 'Enviar código de confirmação'}
              </Button>
              <Button
                type="button"
                className="cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
                onClick={toggleForm}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      ) : null}
    </SectionCard>
  )
}
