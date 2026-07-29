'use client'
import { Ia } from '@/src/api/ia'
import { useState, useEffect, useCallback } from 'react'
import type { AiProviderCatalogItem } from '@/src/types'

export function useAiProviders(initialProviders?: AiProviderCatalogItem[] | null) {
  const [providers, setProviders] = useState<AiProviderCatalogItem[]>(initialProviders ?? [])
  const [isLoading, setIsLoading] = useState(!initialProviders)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setIsLoading(true)
    const result = await Ia.getProviders()

    if (result.success) {
      setProviders(result.data)
      setError(null)
    } else {
      setError(result.message)
    }

    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!initialProviders) refetch()
  }, [])

  return { providers, isLoading, error, refetch }
}
