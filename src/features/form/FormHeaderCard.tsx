'use client'
import { toPromise } from '@/src/utils/to-promise'
import { useEffect, useState } from 'react'
import { Form } from '@/src/api/form'
import { useAutoSave, useFormTitle } from '@/src/hooks'
import { MoreVertical, ArrowUpDown, Spline, CirclePlus, Rows2 } from 'lucide-react'
import { AutoResizeTextarea } from '@/src/components'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'

interface FormHeaderCardProps {
  formId: number
  title?: string
  description?: string
  onReorder?: () => void
  onMergeSections?: () => void
  onError?: (message: string) => void
  onAddQuestion?: () => void
  onAddSection?: () => void
}

export function FormHeaderCard({
  formId,
  title = '',
  description = '',
  onReorder,
  onMergeSections,
  onError,
  onAddQuestion,
  onAddSection,
}: FormHeaderCardProps) {
  const [values, setValues] = useState({ title, description })
  const { saveStatus, scheduleUpdate } = useAutoSave<typeof values>({ onError })
  const { setTitle } = useFormTitle()

  useEffect(() => {
    setTitle(title)
  }, [title])

  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    if (field === 'title') setTitle(value)
    scheduleUpdate(next => toPromise(Form.updateForm(formId, next)), next)
  }

  return (
    <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
      <div className="relative px-6 py-5 sm:px-8 sm:py-6">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="text-muted-foreground hover:text-foreground absolute top-3 right-3 cursor-pointer rounded p-1 transition-colors hover:bg-gray-100"
            >
              <MoreVertical className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" onCloseAutoFocus={e => e.preventDefault()} className="w-44">
            <DropdownMenuItem className="cursor-pointer gap-2" onClick={onReorder}>
              <ArrowUpDown className="size-4" />
              Reorganizar seções
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer gap-2" onClick={onMergeSections}>
              <Spline className="size-4" />
              Mesclar seções
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <AutoResizeTextarea
          value={values.title}
          onChange={e => handleChange('title', e.target.value)}
          placeholder="Título do formulário"
          className="border-b border-b-gray-400 pb-2 text-2xl transition-colors outline-none focus:border-b-gray-400"
        />
        <AutoResizeTextarea
          maxLength={200}
          value={values.description}
          onChange={e => handleChange('description', e.target.value)}
          placeholder="Descrição do formulário"
          className="text-muted-foreground mt-3 border-b border-b-gray-400 pb-1 text-sm transition-colors outline-none focus:border-b-gray-400"
        />
        {saveStatus !== 'idle' && (
          <p className="text-muted-foreground mt-3 text-right text-xs">
            {saveStatus === 'saving' ? 'Salvando…' : 'Alterações salvas'}
          </p>
        )}
      </div>
      <div className="hidden items-center gap-1 border-t border-gray-100 px-4 py-2 sm:flex">
        <button
          type="button"
          onClick={onAddQuestion}
          className="text-muted-foreground hover:text-foreground flex flex-1 cursor-pointer items-center justify-center gap-2 rounded py-1.5 text-sm transition-colors hover:bg-gray-50"
        >
          <CirclePlus className="size-4" />
          Adicionar pergunta
        </button>
        <button
          type="button"
          onClick={onAddSection}
          className="text-muted-foreground hover:text-foreground flex flex-1 cursor-pointer items-center justify-center gap-2 rounded py-1.5 text-sm transition-colors hover:bg-gray-50"
        >
          <Rows2 className="size-4" />
          Adicionar seção
        </button>
      </div>
    </div>
  )
}
