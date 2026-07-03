'use client'
import { X } from 'lucide-react'
import { useAutoSave } from '@/src/hooks'
import { useEffect, useState } from 'react'
import type { CreateFieldOptionData, FieldOption } from '@/src/types'

type OptionEntry = {
  key: string
  label: string
  value: string
}

interface OptionsEditorProps {
  typeName?: string
  options?: FieldOption[]
  onError?: (message: string) => void
  onLoadOptions?: () => Promise<FieldOption[]>
  onDeleteOption?: (optionId: number) => Promise<void>
  onCreateOption?: (data: CreateFieldOptionData) => Promise<FieldOption>
  onUpdateOption?: (optionId: number, data: { label: string; value: string }) => Promise<void>
}

function Indicator({ checkbox, className }: { checkbox: boolean; className?: string }) {
  const base = `size-4 shrink-0 border border-gray-300 ${className ?? ''}`
  return <div className={checkbox ? `${base} rounded` : `${base} rounded-full`} />
}

export function OptionsEditor({
  typeName,
  options: initialOptions = [],
  onCreateOption,
  onDeleteOption,
  onUpdateOption,
  onLoadOptions,
  onError,
}: OptionsEditorProps) {
  const delayUpdate = 500
  const isCheckbox = typeName === 'Caixa de Seleção'
  const [options, setOptions] = useState<OptionEntry[]>(() => initialOptions.map(toEntry))
  const { scheduleUpdate } = useAutoSave<OptionEntry>({ onError, delay: delayUpdate })

  useEffect(() => {
    setOptions(initialOptions.map(toEntry))
  }, [initialOptions])

  function toEntry(option: FieldOption): OptionEntry {
    return { key: String(option.id), label: option.label, value: option.value }
  }

  function handleChange(key: string, label: string) {
    const entry = { key, label, value: label }
    setOptions(prev => prev.map(o => (o.key === key ? entry : o)))
    if (onUpdateOption) {
      scheduleUpdate(({ key, label }) => onUpdateOption(Number(key), { label, value: label }), entry)
    }
  }

  async function handleRemove(key: string) {
    if (!onDeleteOption) return
    try {
      await onDeleteOption(Number(key))
      const updated = await onLoadOptions?.()
      if (updated) setOptions(updated.map(toEntry))
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  async function handleAdd() {
    if (!onCreateOption) return
    try {
      await onCreateOption({ label: 'Nova opção', value: 'Nova opção' })
      const updated = await onLoadOptions?.()
      if (updated) setOptions(updated.map(toEntry))
    } catch (error) {
      const exception = (error as Error).message
      onError?.(exception)
    }
  }

  return (
    <div className="space-2">
      {options.map(entry => (
        <div key={entry.key} className="group flex items-center gap-2.5 py-1.5">
          <Indicator checkbox={isCheckbox} />
          <input
            type="text"
            value={entry.label}
            onChange={e => handleChange(entry.key, e.target.value)}
            className="min-w-0 flex-1 border-b border-transparent bg-transparent py-1 text-sm transition-colors outline-none focus:border-indigo-500"
          />
          <button
            type="button"
            onClick={() => handleRemove(entry.key)}
            className="size-5 shrink-0 cursor-pointer text-gray-400 transition-colors group-hover:visible hover:text-gray-600 2xl:invisible"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
      <div className="flex items-center gap-2.5 py-2">
        <Indicator checkbox={isCheckbox} className="opacity-40" />
        <button
          type="button"
          onClick={handleAdd}
          className="cursor-pointer text-sm text-indigo-600 transition-colors hover:text-indigo-700"
        >
          Adicionar opção
        </button>
      </div>
    </div>
  )
}
