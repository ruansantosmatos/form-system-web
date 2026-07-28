'use client'
import { Form } from '@/src/api/form'
import { FormDialog } from './FormDialog'
import { Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { ColorfulPlus } from '@/src/components'
import { useState, useTransition } from 'react'
import { GenerateFormDialog } from './GenerateFormDialog'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'
import { type GenerateFormValues } from '@/src/schemas/generate-form.schema'
import { AiAccessRequiredDialog } from './AiAccessRequiredDialog'

interface NewFormSectionProps {
  hasAiAccess?: boolean
  onSuccess: () => void
  onError: (message: string) => void
}

export function NewFormSection({ onError, onSuccess, hasAiAccess }: NewFormSectionProps) {
  const router = useRouter()

  const [open, setOpen] = useState(false)
  const [isPending, startTransition] = useTransition()

  const [aiOpen, setAiOpen] = useState(false)
  const [aiError, setAiError] = useState<string | null>(null)
  const [isGenerating, startGenerating] = useTransition()
  const [aiAccessDialogOpen, setAiAccessDialogOpen] = useState(false)

  function handleCreateSuccess() {
    setOpen(false)
    onSuccess()
  }

  function onSubmit(data: CreateFormValues) {
    startTransition(() => {
      createForm(data)
    })
  }

  async function createForm(data: CreateFormValues) {
    const result = await Form.createForm(data)
    result.success ? handleCreateSuccess() : onError(result.message)
  }

  function handleOpenAiDialog() {
    if (!hasAiAccess) {
      setAiAccessDialogOpen(true)
      return
    }

    setAiError(null)
    setAiOpen(true)
  }

  function onGenerateSubmit(data: GenerateFormValues) {
    setAiError(null)
    startGenerating(() => {
      generateForm(data)
    })
  }

  async function generateForm(data: GenerateFormValues) {
    const result = await Form.generateForm(data)

    if (!result.success) {
      setAiError(result.message)
      return
    }

    setAiOpen(false)
    router.push(`/form/edit/${result.data.id}`)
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
        <button
          type="button"
          onClick={handleOpenAiDialog}
          aria-label="Gerar formulário com IA"
          className="border-border bg-card group flex aspect-3/4 w-28 shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 transition-all duration-150 hover:border-indigo-400 hover:shadow-md sm:w-32 md:w-36"
        >
          <div className="flex size-11 items-center justify-center rounded-full bg-indigo-50 transition-colors group-hover:bg-indigo-100 dark:bg-indigo-950/50">
            <Sparkles className="size-5 text-indigo-600" aria-hidden="true" />
          </div>
          <span className="text-foreground px-2 text-center text-xs font-medium">Gerar com IA</span>
        </button>
      </div>
      <FormDialog open={open} mode="create" onSubmit={onSubmit} onOpenChange={setOpen} isPending={isPending} />
      <GenerateFormDialog
        open={aiOpen}
        serverError={aiError}
        isPending={isGenerating}
        onOpenChange={setAiOpen}
        onSubmit={onGenerateSubmit}
      />
      <AiAccessRequiredDialog open={aiAccessDialogOpen} onOpenChange={setAiAccessDialogOpen} />
    </section>
  )
}
