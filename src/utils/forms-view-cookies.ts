'use server'
import { cookies } from 'next/headers'

type FormsView = 'list' | 'grid'
type FormsSort = 'asc' | 'desc'

const FORMS_VIEW_COOKIE = 'forms_view'
const FORMS_SORT_COOKIE = 'forms_sort'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

export async function getFormsViewCookie(): Promise<FormsView | null> {
  const cookieStore = await cookies()
  const value = cookieStore.get(FORMS_VIEW_COOKIE)?.value
  return value === 'list' || value === 'grid' ? value : null
}

export async function setFormsViewCookie(value: FormsView): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.set(FORMS_VIEW_COOKIE, value, { path: '/', maxAge: COOKIE_MAX_AGE })
}

export async function getFormsSortCookie(): Promise<FormsSort | null> {
  const cookieStore = await cookies()
  const value = cookieStore.get(FORMS_SORT_COOKIE)?.value
  return value === 'asc' || value === 'desc' ? value : null
}

export async function setFormsSortCookie(value: FormsSort | null): Promise<void> {
  const cookieStore = await cookies()
  if (value === null) {
    cookieStore.delete(FORMS_SORT_COOKIE)
    return
  }
  cookieStore.set(FORMS_SORT_COOKIE, value, { path: '/', maxAge: COOKIE_MAX_AGE })
}
