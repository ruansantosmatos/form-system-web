import type { FormSummary } from '@/src/types'
import { FormThumbnail } from '@/src/components'
import { Button } from '@/src/components/ui/button'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Card, CardContent } from '@/src/components/ui/card'
import { List, FolderOpen, ChevronDown, ArrowDownAZ, FileX2 } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/src/components/ui/tooltip'
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/src/components/ui/dropdown-menu'

interface RecentFormsSectionProps {
  forms: FormSummary[]
  isLoading?: boolean
}

export function RecentFormsSection({ forms, isLoading }: RecentFormsSectionProps) {
  function formatLastOpened(dateStr: string | null, fallback: string): string {
    const date = new Date(dateStr ?? fallback)
    return `Aberto ${date.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' })}`
  }

  return (
    <section className="px-4 py-5 sm:px-10 sm:py-7 lg:px-20">
      <div className="mb-5 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-base font-semibold">Formulários recentes</h2>
        <div className="flex items-center justify-between gap-2 sm:justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="text-muted-foreground h-9 cursor-pointer gap-1 px-2 text-xs sm:px-3 sm:text-sm"
              >
                Pertencem a qualquer pessoa
                <ChevronDown className="size-3.5 shrink-0" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" onCloseAutoFocus={e => e.preventDefault()}>
              <DropdownMenuItem className="cursor-pointer">Qualquer pessoa</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">Somente eu</DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">Não sou o proprietário</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <div className="flex items-center gap-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground size-8 cursor-pointer"
                  aria-label="Visualização em lista"
                >
                  <List className="size-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Visualização em lista</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground size-8 cursor-pointer"
                  aria-label="Ordenar de A a Z"
                >
                  <ArrowDownAZ className="size-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Ordenar de A a Z</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground size-8 cursor-pointer"
                  aria-label="Pastas"
                >
                  <FolderOpen className="size-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Pastas</TooltipContent>
            </Tooltip>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <Card key={i} className="gap-0 overflow-hidden rounded-lg py-0">
              <Skeleton className="aspect-4/3 w-full rounded-none" />
              <CardContent className="flex flex-col gap-2 px-3 py-2.5">
                <Skeleton className="h-3.5 w-4/5" />
                <Skeleton className="h-3 w-3/5" />
              </CardContent>
            </Card>
          ))
        ) : forms.length === 0 ? (
          <div className="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <FileX2 className="text-muted-foreground/30 mb-4 size-12" />
            <p className="text-foreground text-sm font-medium">Nenhum formulário encontrado</p>
          </div>
        ) : (
          forms.map(form => (
            <Card
              key={form.id}
              className="cursor-pointer gap-0 rounded-lg py-0 transition-shadow duration-150 hover:shadow-md"
            >
              <FormThumbnail />
              <CardContent className="px-3 py-2.5">
                <p className="truncate text-xs leading-snug font-medium sm:text-sm">{form.title}</p>
                <div className="mt-1 flex items-center gap-1">
                  <List className="size-3 shrink-0 text-indigo-600 sm:size-3.5" />
                  <p className="text-muted-foreground truncate text-[10px] sm:text-xs">
                    {form.last_opened_at !== null
                      ? formatLastOpened(form.last_opened_at, form.updated_at)
                      : 'Nunca aberto'}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </section>
  )
}
