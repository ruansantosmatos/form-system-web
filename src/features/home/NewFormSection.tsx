'use client'
import { Form } from '@/src/api/form'
import { useForm } from 'react-hook-form'
import { ColorfulPlus } from '@/src/components'
import { useState, useTransition } from 'react'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { Textarea } from '@/src/components/ui/textarea'
import { createFormSchema, MAX_FORM_DESC, type CreateFormValues } from '@/src/schemas/create-form.schema'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/src/components/ui/dialog'

interface NewFormSectionProps {
  onSuccess: () => void
  onError: (message: string) => void
}

export function NewFormSection({ onError, onSuccess }: NewFormSectionProps) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const {
    watch,
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateFormValues>({
    resolver: zodResolver(createFormSchema),
    defaultValues: { title: '', description: '' },
  })

  const descLength = watch('description').length

  function onSubmit(data: CreateFormValues) {
    startTransition(async () => {
      await createForm(data)
    })
  }

  function handleOpenChange(isOpen: boolean) {
    setOpen(isOpen)
    if (!isOpen) reset()
  }

  async function createForm(data: CreateFormValues) {
    try {
      await Form.createForm(data)
      setOpen(false)

      reset()
      onSuccess()
    } catch (error) {
      onError((error as Error).message)
    }
  }

  return (
    <section className="bg-muted/20 border-b px-4 py-5 sm:px-10 sm:py-7 lg:px-20">
      <h2 className="text-foreground mb-4 text-sm font-medium">Iniciar um novo formulário</h2>
      <div className="flex gap-4 overflow-x-auto pb-1 sm:overflow-visible">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Novo formulário em branco"
          className="border-border bg-card flex aspect-3/4 w-28 shrink-0 cursor-pointer items-center justify-center rounded-lg border-2 transition-all duration-150 hover:border-indigo-400 hover:shadow-md sm:w-32 md:w-36"
        >
          <ColorfulPlus />
        </button>
      </div>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent showCloseButton={false} className="w-[90vw] max-w-lg rounded-xl sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Novo formulário</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col gap-4 py-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-title" className="text-sm font-medium">
                  Título <span className="text-destructive">*</span>
                </label>
                <Input
                  id="form-title"
                  {...register('title')}
                  placeholder="Ex: Pesquisa de satisfação"
                  className={
                    errors.title
                      ? 'bg-destructive/5 border-destructive focus-visible:ring-destructive/30 border focus-visible:ring-1'
                      : 'border-0 bg-[#f0f4f9] focus-visible:ring-1 focus-visible:ring-indigo-400/60'
                  }
                />
                {errors.title && <p className="text-destructive text-xs">{errors.title.message}</p>}
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-desc" className="text-sm font-medium">
                  Descrição <span className="text-muted-foreground font-normal">(opcional)</span>
                </label>
                <Textarea
                  rows={5}
                  id="form-desc"
                  maxLength={MAX_FORM_DESC}
                  {...register('description')}
                  placeholder="Descreva brevemente o objetivo deste formulário.."
                  className="field-sizing-fixed resize-none overflow-x-hidden border-0 bg-[#f0f4f9] wrap-break-word focus-visible:ring-1 focus-visible:ring-indigo-400/60"
                />
                <p className="text-muted-foreground text-right text-xs transition-colors">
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
                {isPending ? 'Criando...' : 'Criar formulário'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
