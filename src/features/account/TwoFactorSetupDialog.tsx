'use client'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Account } from '@/src/api/account'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from '@/src/components/FormError'
import type { TwoFactorSetupResponse } from '@/src/types'
import { Copy, Check, Download, ShieldCheck } from 'lucide-react'
import { twoFactorConfirmSchema, type TwoFactorConfirmFormData } from '@/src/schemas/two-factor.schema'
import { Dialog, DialogTitle, DialogHeader, DialogContent, DialogDescription } from '@/src/components/ui/dialog'

interface TwoFactorSetupDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function TwoFactorSetupDialog({ open, onOpenChange, onSuccess }: TwoFactorSetupDialogProps) {
  const [step, setStep] = useState<'qr' | 'backup-codes'>('qr')
  const [isLoadingSetup, setIsLoadingSetup] = useState(true)
  const [setupData, setSetupData] = useState<TwoFactorSetupResponse | null>(null)
  const [backupCodes, setBackupCodes] = useState<string[]>([])
  const [copied, setCopied] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TwoFactorConfirmFormData>({
    resolver: zodResolver(twoFactorConfirmSchema),
  })

  useEffect(() => {
    if (!open) return
    setStep('qr')

    setServerError(null)
    setBackupCodes([])

    reset()
    loadSetup()
  }, [open])

  async function loadSetup() {
    setIsLoadingSetup(true)
    setSetupData(null)

    const result = await Account.setupTwoFactor()
    result.success ? setSetupData(result.data) : setServerError(result.message)
    setIsLoadingSetup(false)
  }

  async function handleCopySecret() {
    if (!setupData) return
    await navigator.clipboard.writeText(setupData.secret)

    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  async function onConfirm(data: TwoFactorConfirmFormData) {
    setServerError(null)
    const result = await Account.confirmTwoFactor({ code: data.code })

    if (!result.success) {
      setServerError(result.message)
      return
    }

    setBackupCodes(result.data.backup_codes)
    setStep('backup-codes')
  }

  function handleDownloadCodes() {
    const blob = new Blob([backupCodes.join('\n')], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url

    link.download = 'formsystem-codigos-de-backup.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  function handleFinish() {
    onOpenChange(false)
    onSuccess()
  }

  return (
    <Dialog open={open} onOpenChange={next => step !== 'backup-codes' && onOpenChange(next)}>
      <DialogContent showCloseButton={step !== 'backup-codes'} className="sm:max-w-md">
        {step === 'qr' ? (
          <>
            <DialogHeader>
              <DialogTitle>Ativar autenticação em duas etapas</DialogTitle>
              <DialogDescription>
                Escaneie o código abaixo com seu aplicativo autenticador (Google Authenticator, Authy, etc.) e digite o
                código gerado para confirmar.
              </DialogDescription>
            </DialogHeader>
            {isLoadingSetup ? (
              <p className="text-muted-foreground py-6 text-center text-sm">Gerando código...</p>
            ) : setupData ? (
              <div className="space-y-4">
                <div className="flex justify-center">
                  <img
                    src={setupData.qr_code_data_uri}
                    alt="QR code para configurar a autenticação em duas etapas"
                    className="border-border size-40 rounded-lg border"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="pl-1 text-gray-700">Não conseguiu escanear? Digite o código manualmente</Label>
                  <div className="flex items-center gap-2">
                    <code className="border-input bg-muted/50 flex-1 truncate rounded-lg border px-2.5 py-1.5 text-xs">
                      {setupData.secret}
                    </code>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="cursor-pointer"
                      onClick={handleCopySecret}
                      aria-label="Copiar código"
                    >
                      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                    </Button>
                  </div>
                  <button
                    type="button"
                    onClick={loadSetup}
                    className="cursor-pointer pl-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Não consegui escanear, gerar novo código
                  </button>
                </div>
                <form onSubmit={handleSubmit(onConfirm)} noValidate className="space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="two-factor-code" className="pl-1 text-gray-700">
                      Código do aplicativo
                    </Label>
                    <Input
                      id="two-factor-code"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      {...register('code')}
                      placeholder="123456"
                      aria-invalid={!!errors.code}
                      aria-describedby={errors.code ? 'two-factor-code-error' : undefined}
                    />
                    {errors.code && (
                      <p id="two-factor-code-error" role="alert" className="pl-1 text-xs text-red-500">
                        {errors.code.message}
                      </p>
                    )}
                  </div>
                  <FormError message={serverError} />
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    {isSubmitting ? 'Confirmando...' : 'Confirmar e ativar'}
                  </Button>
                </form>
              </div>
            ) : (
              <FormError message={serverError} />
            )}
          </>
        ) : (
          <>
            <DialogHeader className="items-center text-center">
              <div className="mb-1 flex size-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                <ShieldCheck className="size-5 text-green-600 dark:text-green-400" />
              </div>
              <DialogTitle>Guarde seus códigos de backup</DialogTitle>
              <DialogDescription>
                Estes códigos só aparecem agora. Guarde-os em um lugar seguro — cada um pode ser usado uma única vez
                para entrar na sua conta caso você perca acesso ao aplicativo autenticador.
              </DialogDescription>
            </DialogHeader>
            <div className="border-border bg-muted/50 grid grid-cols-2 gap-2 rounded-lg border p-3 font-mono text-sm">
              {backupCodes.map(code => (
                <span key={code}>{code}</span>
              ))}
            </div>
            <Button variant="outline" className="w-full cursor-pointer" onClick={handleDownloadCodes}>
              <Download className="size-4" />
              Baixar códigos
            </Button>
            <Button
              className="w-full cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              onClick={handleFinish}
            >
              Concluí, já salvei meus códigos
            </Button>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}
