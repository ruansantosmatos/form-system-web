'use client'
import { Form } from '@/src/api/form'
import { FormDialog } from './FormDialog'
import { useState, useTransition } from 'react'
import { ColorfulPlus } from '@/src/components'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'

interface NewFormSectionProps {
  onSuccess: () => void
  onError: (message: string) => void
}

export function NewFormSection({ onError, onSuccess }: NewFormSectionProps) {
  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  function handleCreateSuccess() {
    setOpen(false)
    onSuccess()
  }

  function onSubmit(data: CreateFormValues) {
    startTransition(() => { createForm(data) })
  }

  async function createForm(data: CreateFormValues) {
    const result = await Form.createForm(data)
    result.success ? handleCreateSuccess() : onError(result.message)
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
