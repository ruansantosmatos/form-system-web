'use client'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { Textarea } from '@/src/components/ui/textarea'
import { FormError } from '@/src/components/FormError'
import { generateFormSchema, MAX_GENERATE_PROMPT, type GenerateFormValues } from '@/src/schemas/generate-form.schema'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

interface GenerateFormDialogProps {
  open: boolean
  isPending?: boolean
  serverError?: string | null
  onOpenChange: (open: boolean) => void
  onSubmit: (data: GenerateFormValues) => void | Promise<void>
}

export function GenerateFormDialog({ open, onOpenChange, onSubmit, isPending, serverError }: GenerateFormDialogProps) {
  const form = useForm<GenerateFormValues>({
    resolver: zodResolver(generateFormSchema),
    defaultValues: { prompt: '' },
  })

  useEffect(() => {
    if (open) form.reset({ prompt: '' })
  }, [open])

  const promptLength = form.watch('prompt').length

  return (
    <Dialog open={open} onOpenChange={next => !isPending && onOpenChange(next)}>
      <DialogContent showCloseButton={false} className="w-[90vw] max-w-lg rounded-xl sm:max-w-xl">
        <DialogHeader>
          <div className="mb-1 flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-indigo-50 dark:bg-indigo-950/50">
              <Sparkles className="size-4 text-indigo-600" aria-hidden="true" />
            </div>
            <DialogTitle>Gerar formulário com IA</DialogTitle>
          </div>
          <DialogDescription>
            Descreva o objetivo do formulário e a IA monta as seções e perguntas para você.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="flex flex-col gap-1.5 py-2">
            <label htmlFor="generate-form-prompt" className="text-sm font-medium">
              O que você precisa? <span className="text-destructive">*</span>
            </label>
            <Textarea
              rows={6}
              autoFocus
              disabled={isPending}
              id="generate-form-prompt"
              maxLength={MAX_GENERATE_PROMPT}
              {...form.register('prompt')}
              placeholder="Ex: Crie uma pesquisa de satisfação pós-atendimento, com nota de 1 a 5, um campo de múltipla escolha para o motivo do contato e um espaço aberto para comentários."
              className={
                form.formState.errors.prompt
                  ? 'bg-destructive/5 border-destructive focus-visible:ring-destructive/30 field-sizing-fixed resize-none overflow-x-hidden border wrap-break-word focus-visible:ring-1'
                  : 'field-sizing-fixed resize-none overflow-x-hidden border-0 bg-[#f0f4f9] wrap-break-word focus-visible:ring-1 focus-visible:ring-indigo-400/60'
              }
            />
            <div className="flex items-center justify-between">
              {form.formState.errors.prompt ? (
                <p className="text-destructive text-xs">{form.formState.errors.prompt.message}</p>
              ) : (
                <span />
              )}
              <p className="text-muted-foreground text-right text-xs">
                {promptLength}/{MAX_GENERATE_PROMPT}
              </p>
            </div>
            <FormError message={serverError} />
            {isPending && (
              <p className="text-muted-foreground flex items-center gap-1.5 text-xs">
                <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                Isso pode levar alguns instantes...
              </p>
            )}
          </div>
          <DialogFooter className="mt-2 gap-2 sm:gap-2">
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
                disabled={isPending}
                className="text-muted-foreground cursor-pointer hover:bg-indigo-50 hover:text-indigo-600"
              >
                Cancelar
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={isPending}
              className="cursor-pointer bg-indigo-600 text-white shadow-none hover:bg-indigo-700 disabled:opacity-60"
            >
              {isPending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
              {isPending ? 'Gerando...' : 'Gerar formulário'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
