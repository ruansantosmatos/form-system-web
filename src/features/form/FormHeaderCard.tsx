'use client'
import { useState } from 'react'
import { Form } from '@/src/api/form'
import { useAutoSave } from '@/src/hooks'
import { AutoResizeTextarea } from '@/src/components'

interface FormHeaderCardProps {
  formId: number
  title?: string
  description?: string
  onError?: (message: string) => void
}

export function FormHeaderCard({ formId, title = '', description = '', onError }: FormHeaderCardProps) {
  const [values, setValues] = useState({ title, description })
  const { saveStatus, scheduleUpdate } = useAutoSave<typeof values>({ onError })

  function handleChange(field: 'title' | 'description', value: string) {
    const next = { ...values, [field]: value }
    setValues(next)
    scheduleUpdate(next => Form.updateForm(formId, next), next)
  }

  return (
    <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
      <div className="px-6 py-5 sm:px-8 sm:py-6">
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
