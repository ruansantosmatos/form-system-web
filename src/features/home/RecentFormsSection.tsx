'use client'
import Link from 'next/link'
import { Form } from '@/src/api/form'
import { FormDialog } from './FormDialog'
import { useRouter } from 'next/navigation'
import { FormThumbnail } from '@/src/components'
import { Button } from '@/src/components/ui/button'
import { Toggle } from '@/src/components/ui/toggle'
import { FormActionsMenu } from './FormActionsMenu'
import { DeleteFormDialog } from './DeleteFormDialog'
import { Skeleton } from '@/src/components/ui/skeleton'
import { useState, useEffect, useTransition } from 'react'
import { Card, CardContent } from '@/src/components/ui/card'
import type { Form as FormType, GetAllFormsParams } from '@/src/types'
import { type CreateFormValues } from '@/src/schemas/create-form.schema'
import { List, ChevronDown, ArrowDownAZ, FileX2, FileIcon } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'
import {
  getFormsSortCookie,
  getFormsViewCookie,
  setFormsSortCookie,
  setFormsViewCookie,
} from '@/src/utils/forms-view-cookies'

type FormsFilter = GetAllFormsParams['status']

const FILTER_LABELS: Record<FormsFilter, string> = {
  all: 'Todos',
  favorite: 'Favoritos',
  published: 'Publicados',
  unpublished: 'Não publicados',
}

interface RecentFormsSectionProps {
  forms: FormType[]
  isLoading?: boolean
  isLoadingMore?: boolean
  hasNextPage?: boolean
  onLoadMore?: () => void
  onSuccess: () => void
  onError: (message: string) => void
  onSortChange: (sort: 'asc' | 'desc' | undefined) => void
  onFilterChange: (params: Pick<GetAllFormsParams, 'status'>) => void
}

export function RecentFormsSection({
  forms,
  isLoading,
  isLoadingMore,
  hasNextPage,
  onLoadMore,
  onSuccess,
  onError,
  onSortChange,
  onFilterChange,
}: RecentFormsSectionProps) {
  const router = useRouter()
  const [editKey, setEditKey] = useState(0)
  const [isListView, setIsListView] = useState(false)
  const [isSortedAZ, setIsSortedAZ] = useState(false)
  const [filter, setFilter] = useState<FormsFilter>('all')
  const [isUpdating, startUpdateTransition] = useTransition()
  const [formToEdit, setFormToEdit] = useState<FormType | null>(null)
  const [formToDelete, setFormToDelete] = useState<FormType | null>(null)

  useEffect(() => {
    loadPreferences()
  }, [])

  function handleFormClick(form: FormType) {
    router.push(`/form/edit/${form.id}`)
  }

  function formatLastOpened(dateStr: string | null, fallback: string): string {
    const date = new Date(dateStr ?? fallback)
    return `Aberto ${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }

  async function loadPreferences() {
    const [view, sort] = await Promise.all([getFormsViewCookie(), getFormsSortCookie()])
    setIsListView(view === 'list')
    setIsSortedAZ(sort === 'desc')
  }

  function handleViewToggle(pressed: boolean) {
    setIsListView(pressed)
    setFormsViewCookie(pressed ? 'list' : 'grid')
  }

  function handleSortToggle(pressed: boolean) {
    setIsSortedAZ(pressed)
    void setFormsSortCookie(pressed ? 'desc' : null)
    onSortChange(pressed ? 'desc' : undefined)
  }

  function handleFilterChange(value: string) {
    const nextFilter = value as FormsFilter
    setFilter(nextFilter)
    onFilterChange({ status: nextFilter })
  }

  function handleEditClick(form: FormType, event: React.MouseEvent) {
    event.stopPropagation()
    setFormToEdit(form)
    setEditKey(k => k + 1)
  }

  function handleDeleteClick(form: FormType, event: React.MouseEvent) {
    event.stopPropagation()
    setFormToDelete(form)
  }

  function handleEditSuccess() {
    setFormToEdit(null)
    onSuccess()
  }

  function onEditSubmit(data: CreateFormValues) {
    if (!formToEdit) return
    startUpdateTransition(() => {
      updateForm(formToEdit.id, data)
    })
  }

  async function updateForm(id: number, data: CreateFormValues) {
    const result = await Form.updateForm(id, data)
    result.success ? handleEditSuccess() : onError(result.message)
  }

  function handleDeleteSuccess() {
    setFormToDelete(null)
    onSuccess()
  }

  function onDeleteConfirm() {
    if (!formToDelete) return
    startUpdateTransition(() => {
      deleteForm(formToDelete.id)
    })
  }

  async function deleteForm(id: number) {
    const result = await Form.deleteForm(id)
    result.success ? handleDeleteSuccess() : onError(result.message)
  }

  return (
    <>
      <section className="flex flex-1 flex-col px-4 py-5 sm:px-10 sm:py-7 lg:px-20">
        <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-semibold">Formulários recentes</h2>
          <div className="flex items-center justify-between gap-2 sm:justify-end">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-muted-foreground h-9 cursor-pointer gap-1 px-2 text-xs sm:px-3 sm:text-sm"
                >
                  {FILTER_LABELS[filter]}
                  <ChevronDown className="size-3.5 shrink-0" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" onCloseAutoFocus={e => e.preventDefault()}>
                <DropdownMenuRadioGroup value={filter} onValueChange={handleFilterChange}>
                  <DropdownMenuRadioItem className="cursor-pointer" value="all">
                    {FILTER_LABELS.all}
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem className="cursor-pointer" value="favorite">
                    {FILTER_LABELS.favorite}
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem className="cursor-pointer" value="published">
                    {FILTER_LABELS.published}
                  </DropdownMenuRadioItem>
                  <DropdownMenuRadioItem className="cursor-pointer" value="unpublished">
                    {FILTER_LABELS.unpublished}
                  </DropdownMenuRadioItem>
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center gap-1">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Toggle
                    size="default"
                    variant="indigo"
                    pressed={isListView}
                    onPressedChange={handleViewToggle}
                    aria-label="Visualização em lista"
                    className="text-muted-foreground size-8 cursor-pointer"
                  >
                    <List className="size-5" />
                  </Toggle>
                </TooltipTrigger>
                <TooltipContent>Visualização em lista</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Toggle
                    size="default"
                    variant="indigo"
                    pressed={isSortedAZ}
                    onPressedChange={handleSortToggle}
                    aria-label="Ordenar de A a Z"
                    className="text-muted-foreground size-8 cursor-pointer"
                  >
                    <ArrowDownAZ className="size-5" />
                  </Toggle>
                </TooltipTrigger>
                <TooltipContent>Ordenar de A a Z</TooltipContent>
              </Tooltip>
            </div>
          </div>
        </div>
        <div
          className={
            !isLoading && forms.length === 0
              ? 'flex flex-col items-center justify-center text-center'
              : isListView
                ? 'flex flex-col divide-y'
                : 'grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6'
          }
        >
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) =>
              isListView ? (
                <div key={i} className="flex items-center gap-4 px-2 py-3">
                  <Skeleton className="size-8 shrink-0 rounded" />
                  <Skeleton className="h-4 flex-1" />
                  <Skeleton className="h-3 w-32 shrink-0" />
                  <Skeleton className="size-8 shrink-0 rounded" />
                </div>
              ) : (
                <Card key={i} className="gap-0 overflow-hidden rounded-lg py-0">
                  <Skeleton className="aspect-4/3 w-full rounded-none" />
                  <CardContent className="flex flex-col gap-2 px-3 py-2.5">
                    <Skeleton className="h-3.5 w-4/5" />
                    <Skeleton className="h-3 w-3/5" />
                  </CardContent>
                </Card>
              ),
            )
          ) : forms.length === 0 ? (
            <>
              <FileX2 className="text-muted-foreground/30 mb-4 size-12" />
              <p className="text-foreground text-sm font-medium">Nenhum formulário encontrado</p>
            </>
          ) : (
            forms.map(form =>
              isListView ? (
                <div
                  key={form.id}
                  onClick={() => handleFormClick(form)}
                  className="group hover:bg-muted/50 flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 transition-colors"
                >
                  <div className="flex size-9 shrink-0 items-center justify-center">
                    <FileIcon className="size-4 text-indigo-600" />
                  </div>
                  <Link
                    href={`/form/edit/${form.id}`}
                    onClick={e => e.stopPropagation()}
                    className="flex-1 truncate text-sm font-medium"
                  >
                    {form.title}
                  </Link>
                  <p className="text-muted-foreground hidden shrink-0 text-xs sm:block">
                    {form.last_opened_at !== null
                      ? formatLastOpened(form.last_opened_at, form.updated_at ?? '')
                      : 'Nunca aberto'}
                  </p>
                  <FormActionsMenu
                    triggerClassName="text-muted-foreground flex cursor-pointer items-center justify-center rounded-sm p-1 transition-colors hover:bg-muted"
                    onEdit={event => handleEditClick(form, event)}
                    onDelete={event => handleDeleteClick(form, event)}
                  />
                </div>
              ) : (
                <Card
                  key={form.id}
                  onClick={() => handleFormClick(form)}
                  className="group cursor-pointer gap-0 rounded-lg py-0 transition-shadow duration-150 hover:shadow-md"
                >
                  <div className="relative">
                    <FormThumbnail />
                    <div className="absolute top-1.5 right-1.5 opacity-100 transition-opacity duration-150 lg:opacity-0 lg:group-hover:opacity-100">
                      <FormActionsMenu
                        triggerClassName="flex cursor-pointer items-center justify-center rounded-sm bg-black/40 p-1 text-white backdrop-blur-sm transition-colors hover:bg-black/60"
                        onEdit={event => handleEditClick(form, event)}
                        onDelete={event => handleDeleteClick(form, event)}
                      />
                    </div>
                  </div>
                  <CardContent className="px-3 py-2.5">
                    <Link
                      href={`/form/edit/${form.id}`}
                      onClick={e => e.stopPropagation()}
                      className="block truncate text-xs leading-snug font-medium sm:text-sm"
                    >
                      {form.title}
                    </Link>
                    <div className="mt-1 flex items-center gap-1">
                      <List className="size-3 shrink-0 text-indigo-600 sm:size-3.5" />
                      <p className="text-muted-foreground truncate text-[10px] sm:text-xs">
                        {form.last_opened_at !== null
                          ? formatLastOpened(form.last_opened_at, form.updated_at ?? '')
                          : 'Nunca aberto'}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ),
            )
          )}
        </div>
        {!isLoading && hasNextPage && (
          <div className="mt-6 flex justify-center">
            <Button
              variant="link"
              onClick={onLoadMore}
              disabled={isLoadingMore}
              className="hover:underline-indigo-500 disabled:text-muted-foreground cursor-pointer text-indigo-500 disabled:cursor-not-allowed"
            >
              {isLoadingMore ? 'Buscando...' : 'Ver mais'}
            </Button>
          </div>
        )}
      </section>
      <FormDialog
        key={editKey}
        mode="edit"
        isPending={isUpdating}
        onSubmit={onEditSubmit}
        open={formToEdit !== null}
        onOpenChange={open => !open && setFormToEdit(null)}
        defaultValues={formToEdit ? { title: formToEdit.title, description: formToEdit.description ?? '' } : undefined}
      />
      <DeleteFormDialog
        onConfirm={onDeleteConfirm}
        open={formToDelete !== null}
        formTitle={formToDelete?.title}
        onOpenChange={open => !open && setFormToDelete(null)}
      />
    </>
  )
}
