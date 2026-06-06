'use client'

import { useState, useTransition } from 'react'
import { Form } from '@/src/api/form'
import { ColorfulPlus } from '@/src/components'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'
import { FormDialog } from './FormDialog'

interface NewFormSectionProps {
  onSuccess: () => void
  onError: (message: string) => void
}

export function NewFormSection({ onError, onSuccess }: NewFormSectionProps) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  function onSubmit(data: CreateFormValues) {
    startTransition(async () => {
      try {
        await Form.createForm(data)
        setOpen(false)
        onSuccess()
      } catch (error) {
        const exception = (error as Error).message
        onError(exception)
      }
    })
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
      <FormDialog 
        open={open} 
        mode="create" 
        onSubmit={onSubmit} 
        onOpenChange={setOpen} 
        isPending={isPending} 
      />
    </section>
  )
}
