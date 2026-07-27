'use client'
import Link from 'next/link'
import { useAccountSettings, useAiProviders } from '@/src/hooks'
import { ArrowLeft, TriangleAlert } from 'lucide-react'
import { Skeleton } from '@/src/components/ui/skeleton'
import { TwoFactorCard } from '@/src/features/account/TwoFactorCard'
import { AccountPopover } from '@/src/features/home/AccountPopover'
import { AiProviderCard } from '@/src/features/account/AiProviderCard'
import { RecoveryEmailCard } from '@/src/features/account/RecoveryEmailCard'
import type { AccountSettings, AiProviderCatalogItem } from '@/src/types'

interface AccountViewProps {
  initialSettings: AccountSettings | null
  initialProviders: AiProviderCatalogItem[] | null
}

export function AccountView({ initialSettings, initialProviders }: AccountViewProps) {
  const { 
    settings, 
    isLoading, 
    error, 
    refetch 
  } = useAccountSettings(initialSettings)
  
  const {
    providers,
    isLoading: isLoadingProviders,
    error: providersError,
    refetch: refetchProviders,
  } = useAiProviders(initialProviders)

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden">
      <header className="bg-background flex h-14 w-full shrink-0 items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <div className="flex items-center gap-2.5">
          <Link
            href={`/home`}
            className="text-muted-foreground hover:text-foreground flex items-center gap-1.5 text-sm transition-colors"
          >
            <ArrowLeft className="size-4" />
            <span>Página inicial</span>
          </Link>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <AccountPopover />
        </div>
      </header>
      <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100/70 px-4 pt-8 pb-24">
        <div className="mx-auto max-w-2xl space-y-8">
          {error && (
            <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
              <p className="flex-1 text-sm text-red-700">{error}</p>
              <button
                type="button"
                onClick={refetch}
                className="cursor-pointer text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
              >
                Tentar novamente
              </button>
            </div>
          )}
          {providersError && (
            <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
              <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
              <p className="flex-1 text-sm text-red-700">{providersError}</p>
              <button
                type="button"
                onClick={refetchProviders}
                className="cursor-pointer text-sm font-medium text-red-600 hover:text-red-700 hover:underline"
              >
                Tentar novamente
              </button>
            </div>
          )}
          {isLoading ? (
            <div className="space-y-4">
              <Skeleton className="h-32 w-full rounded-lg" />
              <Skeleton className="h-32 w-full rounded-lg" />
            </div>
          ) : settings ? (
            <section className="space-y-4">
              <div>
                <h2 className="text-base font-semibold text-gray-900">Segurança</h2>
                <p className="text-muted-foreground text-sm">Proteja o acesso à sua conta.</p>
              </div>
              <div className="space-y-4">
                <TwoFactorCard settings={settings} onChange={refetch} />
                <RecoveryEmailCard settings={settings} onChange={refetch} />
              </div>
            </section>
          ) : null}
          <section className="space-y-4">
            <div>
              <h2 className="text-base font-semibold text-gray-900">Inteligência artificial</h2>
              <p className="text-muted-foreground text-sm">
                Conecte sua própria chave de API e escolha o modelo usado nos recursos de IA.
              </p>
            </div>
            {isLoadingProviders ? (
              <Skeleton className="h-64 w-full rounded-lg" />
            ) : (
              <AiProviderCard 
                providers={providers} 
                onChange={refetchProviders} 
              />
            )}
          </section>
        </div>
      </main>
    </div>
  )
}
