'use client'
import { Form } from '@/src/api/form'
import { useUser } from '@/src/hooks'
import { useState, useEffect } from 'react'
import type { Form as FormType, GetAllFormsParams } from '@/src/types'
import { Input } from '@/src/components/ui/input'
import { Blocks, Search, X, TriangleAlert } from 'lucide-react'
import { AccountPopover } from '@/src/features/home/AccountPopover'
import { NewFormSection } from '@/src/features/home/NewFormSection'
import { LinearProgress } from '@/src/components/ui/linear-progress'
import { RecentFormsSection } from '@/src/features/home/RecentFormsSection'
import { Alert, AlertTitle, AlertDescription } from '@/src/components/ui/alert'
import { getFormsSortCookie } from '@/src/utils/forms-view-cookies'

export default function Home() {
  const { user } = useUser()
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [forms, setForms] = useState<FormType[]>([])
  const [exception, setException] = useState<string | null>(null)
  const [queryParams, setQueryParams] = useState<GetAllFormsParams>({ status: 'all' })
  const [meta, setMeta] = useState({ page: 1, total_pages: 1 })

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

  async function getForms(partial?: Partial<GetAllFormsParams>) {
    const nextParams: GetAllFormsParams = { ...queryParams, ...partial, page: 1 }
    setQueryParams(nextParams)
    try {
      setIsLoading(true)
      const response = await Form.getAllForms(nextParams)

      setForms(response.data)
      setMeta({ page: response.meta.page, total_pages: response.meta.total_pages })
      setTimeout(() => setIsLoading(false), 1000)
    } catch (err) {
      const exception = (err as Error).message
      setException(exception)
      setIsLoading(false)
    }
  }

  async function loadMoreForms() {
    const nextParams: GetAllFormsParams = { ...queryParams, page: meta.page + 1 }
    setQueryParams(nextParams)
    try {
      setIsLoadingMore(true)
      const response = await Form.getAllForms(nextParams)

      setForms(current => [...current, ...response.data])
      setMeta({ page: response.meta.page, total_pages: response.meta.total_pages })
    } catch (err) {
      const exception = (err as Error).message
      setException(exception)
    } finally {
      setIsLoadingMore(false)
    }
  }

  return (
    <>
      <header className="bg-background flex h-14 w-full items-center justify-between border-b px-2 shadow-sm sm:h-16 sm:px-4">
        <div className="flex shrink-0 items-center gap-1 pl-2 sm:gap-2 sm:pl-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Blocks className="size-5 shrink-0 text-indigo-500 sm:size-6" />
            <span className="hidden text-sm font-semibold tracking-tight sm:inline sm:text-base">Formulários</span>
          </div>
        </div>
        <div className="mx-3 flex max-w-xs flex-1 sm:mx-6 sm:max-w-lg lg:mx-8">
          <div className="relative w-full">
            <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
            <Input
              className="h-9 rounded-full border-0 bg-[#f0f4f9] pl-9 focus-visible:ring-1 sm:h-10"
              placeholder="Pesquisa"
            />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <AccountPopover user={user} />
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
        <NewFormSection onError={setException} onSuccess={getForms} />
        <RecentFormsSection
          forms={forms}
          onSuccess={getForms}
          isLoading={isLoading}
          onError={setException}
          onFilterChange={getForms}
          onSortChange={handleSortChange}
          onLoadMore={loadMoreForms}
          isLoadingMore={isLoadingMore}
          hasNextPage={meta.page < meta.total_pages}
        />
      </main>
    </>
  )
}
