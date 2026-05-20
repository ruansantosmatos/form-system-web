import { Tokens } from '../types'
import { cookies } from 'next/headers'

export async function getTokens(): Promise<Tokens> {
  const cookieStore = await cookies()
  const access_token = cookieStore.get('access_token')?.value ?? null
  
  const refresh_token = cookieStore.get('refresh_token')?.value ?? null
  const id_session = cookieStore.get('id_session')?.value ?? null

  return { access_token, refresh_token, id_session }
}
