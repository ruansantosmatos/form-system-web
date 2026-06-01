import { cookies } from 'next/headers'

export async function deleteAllCookies(cookiesNames: readonly string[]) {
  const cookieStore = await cookies()
  cookiesNames.forEach(cookieName => {
    cookieStore.delete(cookieName)
  })
}
