'use client'
import { Ia } from '@/src/api/ia'
import { useForm } from 'react-hook-form'
import { useMemo, useState } from 'react'
import { AiModelList } from './AiModelList'
import { Input } from '@/src/components/ui/input'
import { Label } from '@/src/components/ui/label'
import { Button } from '@/src/components/ui/button'
import { zodResolver } from '@hookform/resolvers/zod'
import { BrainCircuit, KeyRound } from 'lucide-react'
import { FormError } from '@/src/components/FormError'
import { SettingRow } from '@/src/components/SettingRow'
import type { AiProviderCatalogItem } from '@/src/types'
import { SectionCard } from '@/src/components/SectionCard'
import { PasswordInput } from '@/src/components/PasswordInput'
import { aiCredentialSchema, type AiCredentialFormData } from '@/src/schemas/ai-credential.schema'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select'

interface AiProviderCardProps {
  providers: AiProviderCatalogItem[]
  onChange: () => void
}

export function AiProviderCard({ providers, onChange }: AiProviderCardProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [isEditingKey, setIsEditingKey] = useState(false)
  const [isConfirmingRemoval, setIsConfirmingRemoval] = useState(false)
  const [isRemoving, setIsRemoving] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AiCredentialFormData>({
    resolver: zodResolver(aiCredentialSchema),
  })

  const fallbackId = useMemo(() => {
    const inUse = providers.find(provider => provider.models.some(model => model.is_in_use))
    const withCredential = providers.find(provider => provider.credential)
    return inUse?.id ?? withCredential?.id ?? providers[0]?.id ?? null
  }, [providers])

  const provider = providers.find(item => item.id === (selectedId ?? fallbackId)) ?? null
  const credential = provider?.credential ?? null
  const showKeyForm = !credential || isEditingKey

  function resetState() {
    reset({ api_key: '', label: '' })
    setServerError(null)
    
    setIsEditingKey(false)
    setIsConfirmingRemoval(false)
  }

  function handleProviderChange(value: string) {
    setSelectedId(Number(value))
    resetState()
  }

  async function onSubmit(data: AiCredentialFormData) {
    if (!provider) return
    setServerError(null)

    const label = data.label?.trim()
    const result = await Ia.upsertCredential(provider.id, {
      api_key: data.api_key.trim(),
      ...(label ? { label } : {}),
    })

    if (!result.success) {
      setServerError(result.message)
      return
    }

    resetState()
    onChange()
  }

  async function handleRemove() {
    if (!provider) return
    setServerError(null)

    setIsRemoving(true)
    const result = await Ia.deleteCredential(provider.id)
    setIsRemoving(false)

    if (!result.success) {
      setServerError(result.message)
      return
    }

    resetState()
    onChange()
  }

  if (!provider) {
    return (
      <SectionCard icon={<BrainCircuit className="size-4 text-indigo-600" />} title="Provedor de IA">
        <p className="text-muted-foreground py-4 text-sm">Nenhum provedor de IA disponível no momento.</p>
      </SectionCard>
    )
  }

  return (
    <SectionCard icon={<BrainCircuit className="size-4 text-indigo-600" />} title="Provedor de IA">
      <SettingRow
        stackOnMobile
        htmlFor="ai-provider"
        label="Provedor"
        description={provider.description ?? 'Escolha o provedor que você quer usar nos recursos de IA.'}
      >
        <Select value={provider.id.toString()} onValueChange={handleProviderChange}>
          <SelectTrigger id="ai-provider" className="w-full sm:w-56">
            <SelectValue placeholder="Selecione o provedor" />
          </SelectTrigger>
          <SelectContent>
            {providers.map(item => (
              <SelectItem key={item.id} value={item.id.toString()}>
                <span className="min-w-0 flex-1 truncate">{item.name}</span>
                {item.credential && <span className="ml-2 shrink-0 text-xs text-indigo-600">conectado</span>}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </SettingRow>

      {showKeyForm ? (
        <div className="py-4">
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="ai-api-key" className="text-sm font-medium">
                {credential ? `Nova chave de API da ${provider.name}` : `Chave de API da ${provider.name}`}
              </Label>
              <PasswordInput
                id="ai-api-key"
                autoComplete="off"
                {...register('api_key')}
                aria-invalid={!!errors.api_key}
                aria-describedby={errors.api_key ? 'ai-api-key-error' : undefined}
                className="h-9 border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
              />
              {errors.api_key && (
                <p id="ai-api-key-error" role="alert" className="text-xs text-red-500">
                  {errors.api_key.message}
                </p>
              )}
              {provider.website_url && (
                <p className="text-muted-foreground text-xs">
                  Gere sua chave em{' '}
                  <a
                    target="_blank"
                    rel="noreferrer"
                    href={provider.website_url}
                    className="text-indigo-600 hover:underline"
                  >
                    {provider.website_url}
                  </a>
                  . Ela fica salva de forma criptografada e nunca é exibida por completo.
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ai-key-label" className="text-sm font-medium">
                Identificação <span className="text-muted-foreground font-normal">(opcional)</span>
              </Label>
              <Input
                id="ai-key-label"
                type="text"
                autoComplete="off"
                {...register('label')}
                placeholder="Ex.: chave pessoal"
                aria-invalid={!!errors.label}
                aria-describedby={errors.label ? 'ai-key-label-error' : undefined}
                className="h-9 max-w-xs border-transparent bg-[#f0f4f9] focus-visible:border-indigo-300 focus-visible:ring-1 focus-visible:ring-indigo-200/70 sm:h-10"
              />
              {errors.label && (
                <p id="ai-key-label-error" role="alert" className="text-xs text-red-500">
                  {errors.label.message}
                </p>
              )}
            </div>
            <FormError message={serverError} />
            <div className="flex gap-2">
              <Button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
              >
                {isSubmitting ? 'Salvando...' : 'Salvar chave'}
              </Button>
              {credential && (
                <Button
                  type="button"
                  onClick={resetState}
                  className="cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
                >
                  Cancelar
                </Button>
              )}
            </div>
          </form>
        </div>
      ) : (
        <SettingRow
          stackOnMobile
          label={credential.label ?? `Chave da ${provider.name}`}
          description={`${credential.masked_api_key} · conectada`}
        >
          <div className="flex shrink-0 items-center gap-2">
            {isConfirmingRemoval ? (
              <>
                <Button
                  type="button"
                  disabled={isRemoving}
                  onClick={handleRemove}
                  className="cursor-pointer bg-red-600 text-white hover:bg-red-700"
                >
                  {isRemoving ? 'Removendo...' : 'Confirmar'}
                </Button>
                <Button
                  type="button"
                  disabled={isRemoving}
                  onClick={() => setIsConfirmingRemoval(false)}
                  className="cursor-pointer border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  onClick={() => setIsEditingKey(true)}
                  className="cursor-pointer border border-indigo-600 bg-white text-indigo-600 hover:bg-indigo-50"
                >
                  <KeyRound className="size-3.5" aria-hidden="true" />
                  Alterar
                </Button>
                <Button
                  type="button"
                  onClick={() => setIsConfirmingRemoval(true)}
                  className="cursor-pointer border border-red-200 bg-white text-red-600 hover:bg-red-50"
                >
                  Remover
                </Button>
              </>
            )}
          </div>
        </SettingRow>
      )}

      {!showKeyForm && <FormError message={serverError} />}

      <AiModelList models={provider.models} canActivate={!!credential} onChange={onChange} />
    </SectionCard>
  )
}
