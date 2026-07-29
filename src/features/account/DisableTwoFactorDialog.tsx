'use client'
import { useForm } from 'react-hook-form'
import { useEffect, useState } from 'react'
import { ShieldOff } from 'lucide-react'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Account } from '@/src/api/account'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormError } from '@/src/components/FormError'
import { twoFactorCodeSchema, type TwoFactorCodeFormData } from '@/src/schemas/two-factor.schema'
import {
  Dialog,
  DialogTitle,
  DialogFooter,
  DialogHeader,
  DialogContent,
  DialogDescription,
} from '@/src/components/ui/dialog'

interface DisableTwoFactorDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSuccess: () => void
}

export function DisableTwoFactorDialog({ open, onOpenChange, onSuccess }: DisableTwoFactorDialogProps) {
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TwoFactorCodeFormData>({
    resolver: zodResolver(twoFactorCodeSchema),
  })

  useEffect(() => {
    if (!open) return
    setServerError(null)
    reset()
  }, [open])

  async function onSubmit(data: TwoFactorCodeFormData) {
    setServerError(null)
    const result = await Account.disableTwoFactor({ code: data.code })
    result.success ? onSuccess() : setServerError(result.message)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="sm:max-w-sm">
        <DialogHeader className="items-center text-center">
          <div className="bg-destructive/10 mb-1 flex size-12 items-center justify-center rounded-full">
            <ShieldOff className="text-destructive size-5" />
          </div>
          <DialogTitle>Desativar autenticação em duas etapas?</DialogTitle>
          <DialogDescription>
            Qualquer pessoa com acesso ao seu segundo fator (aplicativo autenticador ou um código de backup) pode
            desativar a verificação em duas etapas sozinha — a senha da conta não é pedida. Confirme com um código para
            continuar.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
          <div className="space-y-1.5">
            <Label htmlFor="disable-code" className="pl-1 text-gray-700">
              Código de verificação
            </Label>
            <Input
              id="disable-code"
              type="text"
              autoComplete="one-time-code"
              {...register('code')}
              placeholder="Código do app ou de backup"
              aria-invalid={!!errors.code}
              aria-describedby={errors.code ? 'disable-code-error' : undefined}
            />
            {errors.code && (
              <p id="disable-code-error" role="alert" className="pl-1 text-xs text-red-500">
                {errors.code.message}
              </p>
            )}
          </div>
          <FormError message={serverError} />
          <DialogFooter className="mt-0">
            <Button type="button" variant="outline" className="cursor-pointer" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-destructive hover:bg-destructive/85 focus-visible:ring-destructive/30 cursor-pointer text-white"
            >
              <ShieldOff className="size-4" />
              {isSubmitting ? 'Desativando...' : 'Sim, desativar'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
