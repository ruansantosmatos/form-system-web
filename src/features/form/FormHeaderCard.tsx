'use client'
import { useState } from 'react'
import { Form } from '@/src/api/form'
import { useAutoSave } from '@/src/hooks'
import { MoreVertical, ArrowUpDown } from 'lucide-react'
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
  onError?: (message: string) => void
}

export function FormHeaderCard({ formId, title = '', description = '', onReorder, onError }: FormHeaderCardProps) {
  const [values, setValues] = useState({ title, description })
  const { saveStatus, scheduleUpdate } = useAutoSave<typeof values>({ onError })

  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    scheduleUpdate(next => Form.updateForm(formId, next), next)
  }

  return (
    <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
      <div className="relative px-6 py-5 sm:px-8 sm:py-6">
        {onReorder && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="text-muted-foreground hover:text-foreground absolute top-3 right-3 cursor-pointer rounded p-1 transition-colors hover:bg-gray-100"
              >
                <MoreVertical className="size-4" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onCloseAutoFocus={e => e.preventDefault()}>
              <DropdownMenuItem className="cursor-pointer gap-2" onClick={onReorder}>
                <ArrowUpDown className="size-4" />
                Reorganizar seções
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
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
    </div>
  )
}
