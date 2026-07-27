'use client'
import { useState } from 'react'
import { Ia } from '@/src/api/ia'
import { cn } from '@/src/lib/utils'
import { Check, Sparkles } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { FormError } from '@/src/components/FormError'
import type { AiModelCatalogItem } from '@/src/types'

const tokenFormatter = new Intl.NumberFormat('pt-BR')
const costFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'USD' })

interface AiModelListProps {
  models: AiModelCatalogItem[]
  canActivate: boolean
  onChange: () => void
}

export function AiModelList({ models, canActivate, onChange }: AiModelListProps) {
  const [pendingId, setPendingId] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function handleActivate(modelId: number) {
    setError(null)
    setPendingId(modelId)

    const result = await Ia.activateModel(modelId)
    result.success ? onChange() : setError(result.message)

    setPendingId(null)
  }

  async function handleDeactivate(modelId: number) {
    setError(null)
    setPendingId(modelId)

    const result = await Ia.deactivateModel()
    result.success ? onChange() : setError(result.message)

    setPendingId(null)
  }

  if (models.length === 0) {
    return <p className="text-muted-foreground py-4 text-xs">Nenhum modelo disponível para este provedor.</p>
  }

  return (
    <div className="space-y-3 py-4">
      <div className="flex items-center gap-1.5">
        <Sparkles className="size-3.5 text-indigo-600" aria-hidden="true" />
        <h3 className="text-sm font-medium">Modelos disponíveis</h3>
        <span className="text-muted-foreground text-xs">({models.length})</span>
      </div>
      {!canActivate && (
        <p className="text-muted-foreground text-xs">
          Cadastre a chave de API deste provedor para poder usar um destes modelos.
        </p>
      )}
      <ul className="space-y-2">
        {models.map(model => (
          <li
            key={model.id}
            className={cn(
              'flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between',
              model.is_in_use ? 'border-indigo-300 bg-indigo-50/60' : 'border-gray-200',
            )}
          >
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-sm font-medium text-gray-900">{model.name}</span>
                {model.is_default && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-600">
                    Padrão
                  </span>
                )}
                {model.is_in_use && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                    <Check className="size-3" aria-hidden="true" />
                    Em uso
                  </span>
                )}
              </div>
              {model.description && <p className="text-muted-foreground text-xs">{model.description}</p>}
              <p className="text-muted-foreground text-[11px]">
                {tokenFormatter.format(model.context_window)} tokens de contexto ·{' '}
                {tokenFormatter.format(model.max_output_tokens)} de saída ·{' '}
                {costFormatter.format(model.input_cost_per_million)} entrada /{' '}
                {costFormatter.format(model.output_cost_per_million)} saída por 1M tokens
              </p>
            </div>
            {model.is_in_use ? (
              <Button
                type="button"
                disabled={pendingId !== null}
                onClick={() => handleDeactivate(model.id)}
                className="shrink-0 cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
              >
                {pendingId === model.id ? 'Desativando...' : 'Desativar'}
              </Button>
            ) : (
              <Button
                type="button"
                disabled={!canActivate || pendingId !== null}
                onClick={() => handleActivate(model.id)}
                className="shrink-0 cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              >
                {pendingId === model.id ? 'Ativando...' : 'Usar este modelo'}
              </Button>
            )}
          </li>
        ))}
      </ul>
      <FormError message={error} />
    </div>
  )
}
