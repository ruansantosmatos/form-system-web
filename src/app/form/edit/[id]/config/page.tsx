'use client'
import { cn } from '@/src/lib/utils'
import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import type { FormConfig } from '@/src/types'
import { Form as FormApi } from '@/src/api/form'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { Switch } from '@/src/components/ui/switch'
import { SettingRow } from '@/src/features/config/SettingRow'
import { SectionCard } from '@/src/features/config/SectionCard'
import { Users, Hash, CalendarRange, Loader2, X, TriangleAlert } from 'lucide-react'

type DateErrors = { starts_at?: string; expires_at?: string }

function today(): Date {
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  return d
}

function validateDates(startsAt?: string | null, expiresAt?: string | null): DateErrors {
  const errors: DateErrors = {}

  if (startsAt) {
    const starts = new Date(startsAt)
    if (isNaN(starts.getTime())) {
      errors.starts_at = 'Data de início inválida.'
    } else if (starts < today()) {
      errors.starts_at = 'A data de início não pode ser anterior ao dia atual.'
    }
  }

  if (expiresAt) {
    const expires = new Date(expiresAt)
    if (isNaN(expires.getTime())) {
      errors.expires_at = 'Data de encerramento inválida.'
    } else if (expires < today()) {
      errors.expires_at = 'A data de encerramento deve ser no futuro.'
    }
  }

  if (startsAt && expiresAt) {
    const starts = new Date(startsAt)
    const expires = new Date(expiresAt)
    if (!isNaN(starts.getTime()) && !isNaN(expires.getTime()) && expires <= starts) {
      errors.expires_at = 'A data de encerramento deve ser após a data de início.'
    }
  }

  return errors
}

export default function ConfigPage() {
  const { id } = useParams<{ id: string }>()
  const formId = Number(id)

  const [config, setConfig] = useState<Partial<FormConfig>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchConfig()
  }, [formId])

  function toDateInput(value: string | null | undefined): string {
    if (!value) return ''
    const d = new Date(value)
    return isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10)
  }

  function fromDateInput(value: string): string | null {
    if (!value) return null
    const d = new Date(value)
    return isNaN(d.getTime()) ? null : d.toISOString()
  }

  function update<K extends keyof FormConfig>(key: K, value: FormConfig[K]) {
    setConfig(prev => (prev ? { ...prev, [key]: value } : prev))
    setDirty(true)
  }

  async function fetchConfig() {
    try {
      const data = await FormApi.getFormConfig(formId)
      if (!data) throw new Error('Configurações não encontradas.')
      setConfig(data)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }

  async function handleSave() {
    if (!config) return
    setSaving(true)
    setError(null)
    try {
      const saved = await FormApi.updateFormConfig(formId, config)
      setConfig(saved)
      setDirty(false)
      await fetchConfig()
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setSaving(false)
    }
  }

  const dateErrors = validateDates(config.starts_at, config.expires_at)
  const hasDateErrors = Object.keys(dateErrors).length > 0

  if (loading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Loader2 className="text-muted-foreground size-5 animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      <div className="mx-auto max-w-2xl space-y-4">
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
            <p className="flex-1 text-sm text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => setError(null)}
              className="cursor-pointer text-red-400 hover:text-red-600"
            >
              <X className="size-4" />
            </button>
          </div>
        )}
        <SectionCard icon={<Users className="size-4 text-indigo-600" />} title="Respostas">
          <SettingRow
            htmlFor="allow_anonymous"
            label="Aceitar respostas anônimas"
            description="Pessoas sem autenticação podem enviar respostas"
          >
            <Switch
              id="allow_anonymous"
              checked={config.allow_anonymous}
              onCheckedChange={v => update('allow_anonymous', v)}
            />
          </SettingRow>
          <SettingRow
            htmlFor="single_response"
            label="Limitar a uma resposta por usuário"
            description="Cada pessoa pode enviar apenas uma resposta"
          >
            <Switch
              id="single_response"
              checked={config.single_response_per_user}
              onCheckedChange={v => update('single_response_per_user', v)}
            />
          </SettingRow>
          <SettingRow
            htmlFor="allow_edit"
            label="Permitir editar resposta após envio"
            description="Respondentes podem alterar suas respostas depois de enviadas"
          >
            <Switch
              id="allow_edit"
              checked={config.allow_edit_response}
              onCheckedChange={v => update('allow_edit_response', v)}
            />
          </SettingRow>
        </SectionCard>
        <SectionCard icon={<Hash className="size-4 text-indigo-600" />} title="Limites">
          <SettingRow
            label="Limite máximo de respostas"
            description="Encerrar automaticamente o formulário ao atingir o número definido"
          >
            <div className="flex items-center gap-2">
              {config.max_responses !== null && (
                <Input
                  type="number"
                  min={1}
                  value={config.max_responses}
                  onChange={e => update('max_responses', e.target.value ? Number(e.target.value) : null)}
                  className="w-24 text-sm"
                />
              )}
              <Switch
                checked={config.max_responses !== null}
                onCheckedChange={v => update('max_responses', v ? 10 : null)}
              />
            </div>
          </SettingRow>
        </SectionCard>
        <SectionCard icon={<CalendarRange className="size-4 text-indigo-600" />} title="Período de coleta">
          <div>
            <SettingRow
              htmlFor="starts_at"
              label="Data de início"
              description="Antes desta data o formulário não aceita respostas"
              stackOnMobile
            >
              <div className="flex items-center gap-1.5">
                <Input
                  id="starts_at"
                  type="date"
                  value={toDateInput(config.starts_at)}
                  onChange={e => update('starts_at', fromDateInput(e.target.value))}
                  className={cn('text-sm sm:w-44', dateErrors.starts_at && 'border-red-400 focus-visible:ring-red-300')}
                />
                {config.starts_at && (
                  <button
                    type="button"
                    onClick={() => update('starts_at', null)}
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1 transition-colors hover:bg-gray-100"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
            </SettingRow>
            {dateErrors.starts_at && (
              <p className="flex items-center gap-1 pb-3 text-xs text-red-500">
                <TriangleAlert className="size-3 shrink-0" />
                {dateErrors.starts_at}
              </p>
            )}
          </div>
          <div>
            <SettingRow
              htmlFor="expires_at"
              label="Data de encerramento"
              description="Após esta data o formulário não aceita mais respostas"
              stackOnMobile
            >
              <div className="flex items-center gap-1.5">
                <Input
                  id="expires_at"
                  type="date"
                  value={toDateInput(config.expires_at)}
                  onChange={e => update('expires_at', fromDateInput(e.target.value))}
                  className={cn(
                    'text-sm sm:w-44',
                    dateErrors.expires_at && 'border-red-400 focus-visible:ring-red-300',
                  )}
                />
                {config.expires_at && (
                  <button
                    type="button"
                    onClick={() => update('expires_at', null)}
                    className="text-muted-foreground hover:text-foreground cursor-pointer rounded p-1 transition-colors hover:bg-gray-100"
                  >
                    <X className="size-3.5" />
                  </button>
                )}
              </div>
            </SettingRow>
            {dateErrors.expires_at && (
              <p className="flex items-center gap-1 pb-3 text-xs text-red-500">
                <TriangleAlert className="size-3 shrink-0" />
                {dateErrors.expires_at}
              </p>
            )}
          </div>
        </SectionCard>
        <div className="flex justify-end">
          <Button
            onClick={handleSave}
            disabled={!dirty || saving || hasDateErrors}
            className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
          >
            {saving && <Loader2 className="mr-1.5 size-4 animate-spin" />}
            {saving ? 'Salvando…' : 'Salvar alterações'}
          </Button>
        </div>
      </div>
    </div>
  )
}
