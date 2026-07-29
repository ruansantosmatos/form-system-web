'use client'
import Link from 'next/link'
import { Form } from '@/src/api/form'
import { useState, useEffect } from 'react'
import { X, TriangleAlert, ClipboardList } from 'lucide-react'
import { FormSearchBar } from '@/src/features/home/FormSearchBar'
import { AccountPopover } from '@/src/features/home/AccountPopover'
import { NewFormSection } from '@/src/features/home/NewFormSection'
import { useAccountSettings } from '@/src/hooks/useAccountSettings'
import { getFormsSortCookie } from '@/src/utils/forms-view-cookies'
import { LinearProgress } from '@/src/components/ui/linear-progress'
import type { Form as FormType, GetAllFormsParams } from '@/src/types'
import { RecentFormsSection } from '@/src/features/home/RecentFormsSection'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'

export default function Home() {
  const { settings } = useAccountSettings()

  const [isLoading, setIsLoading] = useState(true)
  const [forms, setForms] = useState<FormType[]>([])
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [meta, setMeta] = useState({ page: 1, total_pages: 1 })
  const [exception, setException] = useState<string | null>(null)
  const [queryParams, setQueryParams] = useState<GetAllFormsParams>({ status: 'all' })

  useEffect(() => {
    loadInitialForms()
  }, [])

  async function loadInitialForms() {
    const sort = await getFormsSortCookie()
    getForms(sort ? { sort } : undefined)
  }

  function handleSortChange(sort: 'asc' | 'desc' | undefined) {
    getForms({ sort })
  }

  async function fetchForms(nextParams: GetAllFormsParams, { append }: { append: boolean }) {
    setQueryParams(nextParams)
    const result = await Form.getAllForms(nextParams)

    if (!result.success) {
      setException(result.message)
      return false
    }

    setForms(current => (append ? [...current, ...result.data.data] : result.data.data))
    setMeta({ page: result.data.meta.page, total_pages: result.data.meta.total_pages })
    return true
  }

  async function getForms(partial?: Partial<GetAllFormsParams>) {
    const nextParams: GetAllFormsParams = { ...queryParams, ...partial, page: 1 }
    setIsLoading(true)

    const success = await fetchForms(nextParams, { append: false })
    success ? setTimeout(() => setIsLoading(false), 500) : setIsLoading(false)
  }

  async function loadMoreForms() {
    const nextParams: GetAllFormsParams = { ...queryParams, page: meta.page + 1 }
    setIsLoadingMore(true)

    await fetchForms(nextParams, { append: true })
    setIsLoadingMore(false)
  }

  return (
    <>
      <header className="bg-background flex h-14 w-full items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <Link href="/" className="flex shrink-0 items-center gap-1 pl-2 sm:gap-2 sm:pl-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="rounded-lg bg-indigo-600 p-1.5 text-white sm:rounded-xl sm:p-2">
              <ClipboardList className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            </div>
            <span className="hidden text-sm font-semibold tracking-tight sm:inline sm:text-base">Formulários</span>
          </div>
        </Link>
        <div className="mx-3 flex max-w-xs flex-1 sm:mx-6 sm:max-w-lg lg:mx-8">
          <FormSearchBar />
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <AccountPopover />
        </div>
      </header>
      {isLoading && <LinearProgress />}
      {exception && (
        <Alert variant="destructive" className="rounded-none py-3.5">
          <TriangleAlert className="size-5" />
          <AlertTitle>Oops! Tivemos um problema</AlertTitle>
          <AlertDescription>
            {exception}
            <button
              type="button"
              onClick={() => setException(null)}
              aria-label="Fechar alerta"
              className="absolute top-5 right-3 cursor-pointer rounded-sm opacity-70 transition-opacity hover:opacity-100"
            >
              <X className="size-5" />
            </button>
          </AlertDescription>
        </Alert>
      )}
      <main className="flex flex-1 flex-col overflow-y-auto">
        <NewFormSection onError={setException} onSuccess={getForms} hasAiAccess={settings?.has_ai_access} />
        <RecentFormsSection
          forms={forms}
          onSuccess={getForms}
          isLoading={isLoading}
          onError={setException}
          onFilterChange={getForms}
          onLoadMore={loadMoreForms}
          isLoadingMore={isLoadingMore}
          onSortChange={handleSortChange}
          hasNextPage={meta.page < meta.total_pages}
        />
      </main>
    </>
  )
}
