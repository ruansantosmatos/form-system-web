'use client'
import { Auth } from '@/src/api/auth'
import { useState, useEffect } from 'react'
import type { SessionUser } from '@/src/types'
import { getUserFromCookies } from '@/src/utils/get-user-from-cookies'

export function useUser() {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getUser()
  }, [])

  async function getUser() {
    await Auth.getMe()
    const user = await getUserFromCookies()
    setUser(user)
    setIsLoading(false)
  }

  return { user, isLoading }
}
