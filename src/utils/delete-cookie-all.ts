import { cookies } from 'next/headers'

export async function deleteAllCookies(cookiesNames: readonly string[]) {
  const cookieStore = await cookies()
  const domain = process.env.COOKIE_DOMAIN

  cookiesNames.forEach(cookieName => {
    cookieStore.delete({ name: cookieName, path: '/', ...(domain ? { domain } : {}) })
  })
}
