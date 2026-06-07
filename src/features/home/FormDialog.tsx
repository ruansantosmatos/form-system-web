'use client'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { Textarea } from '@/src/components/ui/textarea'
import { createFormSchema, MAX_FORM_DESC, type CreateFormValues } from '@/src/schemas/create-form.schema'
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/src/components/ui/dialog'

interface FormDialogProps {
  open: boolean
  isPending?: boolean
  mode: 'create' | 'edit'
  defaultValues?: CreateFormValues
  onOpenChange: (open: boolean) => void
  onSubmit: (data: CreateFormValues) => void | Promise<void>
}

export function FormDialog({ open, onOpenChange, mode, defaultValues, onSubmit, isPending }: FormDialogProps) {
  const form = useForm<CreateFormValues>({
    resolver: zodResolver(createFormSchema),
    defaultValues: defaultValues ?? { title: '', description: '' },
  })

  useEffect(() => {
    if (open) form.reset(defaultValues ?? { title: '', description: '' })
  }, [open])

  const descLength = form.watch('description').length

  const isEdit = mode === 'edit'

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent showCloseButton={false} className="w-[90vw] max-w-lg rounded-xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Editar formulário' : 'Novo formulário'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="flex flex-col gap-4 py-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="form-dialog-title" className="text-sm font-medium">
                Título <span className="text-destructive">*</span>
              </label>
              <Input
                id="form-dialog-title"
                {...form.register('title')}
                placeholder="Ex: Pesquisa de satisfação"
                className={
                  form.formState.errors.title
                    ? 'bg-destructive/5 border-destructive focus-visible:ring-destructive/30 border focus-visible:ring-1'
                    : 'border-0 bg-[#f0f4f9] focus-visible:ring-1 focus-visible:ring-indigo-400/60'
                }
              />
              {form.formState.errors.title && (
                <p className="text-destructive text-xs">{form.formState.errors.title.message}</p>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="form-dialog-desc" className="text-sm font-medium">
                Descrição <span className="text-muted-foreground font-normal">(opcional)</span>
              </label>
              <Textarea
                rows={5}
                id="form-dialog-desc"
                maxLength={MAX_FORM_DESC}
                {...form.register('description')}
                placeholder="Descreva brevemente o objetivo deste formulário.."
                className="field-sizing-fixed resize-none overflow-x-hidden border-0 bg-[#f0f4f9] wrap-break-word focus-visible:ring-1 focus-visible:ring-indigo-400/60"
              />
              <p className="text-muted-foreground text-right text-xs">
                {descLength}/{MAX_FORM_DESC}
              </p>
            </div>
          </div>
          <DialogFooter className="mt-2 gap-2 sm:gap-2">
            <DialogClose asChild>
              <Button
                type="button"
                variant="ghost"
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
              {isEdit ? (isPending ? 'Salvando..' : 'Salvar alterações') : isPending ? 'Criando..' : 'Criar formulário'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
