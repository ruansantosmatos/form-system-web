'use client'
import Link from 'next/link'
import { Form } from '@/src/api/form'
import { useDebouncedValue } from '@/src/hooks'
import { useEffect, useState } from 'react'
import type { Form as FormType } from '@/src/types'
import { Input } from '@/src/components/ui/input'
import { Button } from '@/src/components/ui/button'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Search, FileIcon, FileX2 } from 'lucide-react'
import { Popover, PopoverAnchor, PopoverContent } from '@/src/components/ui/popover'

const SEARCH_LIMIT = 5

function formatLastOpened(dateStr: string | null, fallback: string): string {
  const date = new Date(dateStr ?? fallback)
  return `Aberto ${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}`
}

function ResultRowSkeleton() {
  return (
    <div className="flex items-center gap-3 px-2.5 py-2">
      <Skeleton className="size-9 shrink-0 rounded-md" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-3/5" />
        <Skeleton className="h-3 w-2/5" />
      </div>
    </div>
  )
}

export function FormSearchBar() {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<FormType[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [meta, setMeta] = useState({ page: 1, total: 0, total_pages: 1 })

  const debouncedQuery = useDebouncedValue(query.trim(), 350)

  useEffect(() => {
    if (!debouncedQuery) return

    let cancelled = false

    async function search() {
      setIsSearching(true)
      const result = await Form.getAllForms({ status: 'all', search: debouncedQuery, page: 1, limit: SEARCH_LIMIT })
      if (cancelled) return

      if (result.success) {
        setResults(result.data.data)
        setMeta({
          page: result.data.meta.page,
          total: result.data.meta.total,
          total_pages: result.data.meta.total_pages,
        })
      }

      setIsSearching(false)
    }

    search()
    return () => {
      cancelled = true
    }
  }, [debouncedQuery])

  async function handleLoadMore() {
    setIsLoadingMore(true)
    const result = await Form.getAllForms({
      status: 'all',
      search: debouncedQuery,
      page: meta.page + 1,
      limit: SEARCH_LIMIT,
    })

    if (result.success) {
      setResults(current => [...current, ...result.data.data])
      setMeta({ page: result.data.meta.page, total: result.data.meta.total, total_pages: result.data.meta.total_pages })
    }

    setIsLoadingMore(false)
  }

  function handleQueryChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = event.target.value
    setQuery(value)
    if (!value.trim()) {
      setResults([])
      setMeta({ page: 1, total: 0, total_pages: 1 })
    }
  }

  const showDropdown = isOpen && query.trim().length > 0

  return (
    <Popover open={showDropdown} onOpenChange={next => !next && setIsOpen(false)}>
      <PopoverAnchor asChild>
        <div className="relative w-full">
          <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={handleQueryChange}
            placeholder="Pesquisa"
            className="h-9 rounded-full border-0 bg-[#f0f4f9] pl-9 focus-visible:ring-1 sm:h-10"
          />
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        onOpenAutoFocus={e => e.preventDefault()}
        className="w-(--radix-popper-anchor-width) flex-col gap-0 overflow-hidden p-0"
      >
        {isSearching ? (
          <div className="space-y-0.5 p-1.5">
            {Array.from({ length: 3 }).map((_, i) => (
              <ResultRowSkeleton key={i} />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-1 px-4 py-10 text-center">
            <FileX2 className="text-muted-foreground/30 mb-2 size-10" />
            <p className="text-foreground text-sm font-medium">Nenhum formulário encontrado</p>
            <p className="text-muted-foreground text-xs">Não encontramos nada para &quot;{debouncedQuery}&quot;</p>
          </div>
        ) : (
          <>
            <p className="text-muted-foreground px-3 pt-2.5 pb-1 text-xs font-medium">
              {meta.total} {meta.total === 1 ? 'formulário encontrado' : 'formulários encontrados'}
            </p>
            <div className="max-h-80 space-y-0.5 overflow-y-auto p-1.5 pt-0">
              {results.map(form => (
                <Link
                  key={form.id}
                  href={`/form/edit/${form.id}`}
                  onClick={() => setIsOpen(false)}
                  className="hover:bg-muted/70 group flex items-center gap-3 rounded-md px-1.5 py-1.5 transition-colors"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center">
                    <FileIcon className="size-4 text-indigo-600" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{form.title}</p>
                    <p className="text-muted-foreground truncate text-xs">
                      {form.last_opened_at !== null
                        ? formatLastOpened(form.last_opened_at, form.updated_at ?? '')
                        : 'Nunca aberto'}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
            {meta.page < meta.total_pages && (
              <div className="border-t p-1.5">
                <Button
                  variant="ghost"
                  disabled={isLoadingMore}
                  onClick={handleLoadMore}
                  className="text-muted-foreground w-full cursor-pointer justify-center text-xs"
                >
                  {isLoadingMore ? 'Buscando…' : 'Ver mais'}
                </Button>
              </div>
            )}
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}
