'use client'
import { useState } from 'react'
import { Button } from '@/src/components/ui/button'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Submission } from '@/src/api/submission'
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar'
import type { SubmissionListResult, SubmissionRespondent } from '@/src/types'
import { SubmissionDetailDialog } from './SubmissionDetailDialog'
import { Users, User, ChevronLeft, ChevronRight, ChevronRightIcon, TriangleAlert } from 'lucide-react'

const PAGE_LIMIT = 10

interface SubmissionsDashboardProps {
  formId: number
  initialResult: SubmissionListResult
}

type SelectedSubmission = { id: number; respondent: SubmissionRespondent | null }

export function SubmissionsDashboard({ formId, initialResult }: SubmissionsDashboardProps) {
  const [result, setResult] = useState<SubmissionListResult>(initialResult)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [selected, setSelected] = useState<SelectedSubmission | null>(null)

  const { data, meta } = result

  function formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  function getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part[0])
      .join('')
      .toUpperCase()
  }

  async function goToPage(page: number) {
    try {
      setLoading(true)
      setError(null)
      const next = await Submission.getAllSubmissions(formId, { page, limit: PAGE_LIMIT })
      setResult(next)
    } catch (e) {
      const exception = (e as Error).message
      setError(exception)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      <div className="mx-auto max-w-3xl space-y-4">
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
            <p className="text-base text-red-700">{error}</p>
          </div>
        )}
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-gray-100 px-6 py-4">
            <Users className="size-4 text-indigo-600" />
            <h2 className="text-sm font-semibold">Respondentes</h2>
            <span className="text-muted-foreground ml-auto text-sm">
              {meta.total} {meta.total === 1 ? 'resposta' : 'respostas'}
            </span>
          </div>
          {loading ? (
            <div className="divide-y divide-gray-100 px-6">
              {Array.from({ length: PAGE_LIMIT }).map((_, i) => (
                <div key={i} className="flex items-center gap-3 py-4">
                  <Skeleton className="size-8 shrink-0 rounded-full" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-40" />
                    <Skeleton className="h-3 w-56" />
                  </div>
                  <Skeleton className="h-3 w-20 shrink-0" />
                </div>
              ))}
            </div>
          ) : data.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Users className="text-muted-foreground/30 mb-4 size-12" />
              <p className="text-foreground text-sm font-medium">Nenhuma resposta recebida ainda</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {data.map(submission => (
                <button
                  type="button"
                  key={submission.id}
                  onClick={() => setSelected({ id: submission.id, respondent: submission.respondent })}
                  className="hover:bg-muted/50 flex w-full cursor-pointer items-center gap-3 rounded-md px-4 py-4 text-left transition-colors sm:gap-4 sm:px-8 sm:py-5"
                >
                  <Avatar className="shrink-0">
                    <AvatarFallback>
                      {submission.respondent ? getInitials(submission.respondent.name) : <User className="size-4" />}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {submission.respondent?.name ?? 'Respondente anônimo'}
                      </p>
                      <p className="text-muted-foreground truncate text-sm">
                        {submission.respondent?.email ?? 'Envio anônimo'}
                      </p>
                    </div>
                    <div className="shrink-0 sm:text-right">
                      <p className="text-sm font-medium">
                        {submission.answer_count} {submission.answer_count === 1 ? 'resposta' : 'respostas'}
                      </p>
                      <p className="text-muted-foreground text-sm">{formatDate(submission.submitted_at)}</p>
                    </div>
                  </div>
                  <ChevronRightIcon className="text-muted-foreground/50 hidden size-4 shrink-0 sm:block" />
                </button>
              ))}
            </div>
          )}
        </div>
        {meta.total_pages > 1 && (
          <div className="flex items-center justify-between px-2.5">
            <p className="text-muted-foreground text-sm">
              Página {meta.page} de {meta.total_pages}
            </p>
            <div className="flex items-center gap-1.5">
              <Button
                variant="outline"
                size="icon-sm"
                disabled={meta.page <= 1 || loading}
                onClick={() => goToPage(meta.page - 1)}
                className="cursor-pointer"
              >
                <ChevronLeft className="size-4" />
              </Button>
              <Button
                variant="outline"
                size="icon-sm"
                disabled={meta.page >= meta.total_pages || loading}
                onClick={() => goToPage(meta.page + 1)}
                className="cursor-pointer"
              >
                <ChevronRight className="size-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
      <SubmissionDetailDialog
        formId={formId}
        open={selected !== null}
        submissionId={selected?.id ?? null}
        respondent={selected?.respondent ?? null}
        onOpenChange={open => !open && setSelected(null)}
      />
    </div>
  )
}
