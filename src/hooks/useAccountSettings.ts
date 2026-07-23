'use client'
import { useState, useEffect, useCallback } from 'react'
import { Account } from '@/src/api/account'
import type { AccountSettings } from '@/src/types'

export function useAccountSettings(initialSettings?: AccountSettings | null) {
  const [settings, setSettings] = useState<AccountSettings | null>(initialSettings ?? null)
  const [isLoading, setIsLoading] = useState(!initialSettings)
  const [error, setError] = useState<string | null>(null)

  const refetch = useCallback(async () => {
    setIsLoading(true)
    const result = await Account.getSettings()

    if (result.success) {
      setSettings(result.data)
      setError(null)
    } else {
      setError(result.message)
    }

    setIsLoading(false)
  }, [])

  useEffect(() => {
    if (!initialSettings) refetch()
  }, [])

  return { settings, isLoading, error, refetch }
}
