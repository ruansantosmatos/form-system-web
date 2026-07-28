'use client'
import { useEffect, useState } from 'react'
import { User, TriangleAlert } from 'lucide-react'
import { Button } from '@/src/components/ui/button'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Submission } from '@/src/api/submission'
import { Avatar, AvatarFallback } from '@/src/components/ui/avatar'
import { OTHER_OPTION_VALUE } from '@/src/utils/other-option-const'
import type {
  SubmissionAnswer,
  SubmissionAnswerOption,
  SubmissionRespondent,
  SubmissionDetailResult,
} from '@/src/types'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog'

interface SubmissionDetailDialogProps {
  open: boolean
  formId: number
  submissionId: number | null
  respondent: SubmissionRespondent | null
  onOpenChange: (open: boolean) => void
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

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function optionLabel(opt: SubmissionAnswerOption, value: string | null): string {
  if (opt.value !== OTHER_OPTION_VALUE) return opt.label
  const otherText = value?.trim()
  return otherText ? `Outro: ${otherText}` : opt.label
}

function AnswerBlock({ answer }: { answer: SubmissionAnswer }) {
  const hasOptions = answer.options.length > 0
  const hasValue = answer.value !== null && answer.value.trim() !== ''

  return (
    <div className="py-4">
      <p className="text-sm font-medium">{answer.field_label}</p>
      {hasOptions ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {answer.options.map(opt => (
            <span
              key={opt.option_id}
              className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700"
            >
              {optionLabel(opt, answer.value)}
            </span>
          ))}
        </div>
      ) : hasValue ? (
        <p className="mt-1 text-sm whitespace-pre-wrap text-gray-700">{answer.value}</p>
      ) : (
        <p className="text-muted-foreground mt-1 text-sm italic">Não respondido</p>
      )}
    </div>
  )
}

export function SubmissionDetailDialog({
  open,
  formId,
  submissionId,
  respondent,
  onOpenChange,
}: SubmissionDetailDialogProps) {
  const [submission, setSubmission] = useState<SubmissionDetailResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!open || submissionId === null) return

    async function fetchSubmission(id: number) {
      setSubmission(null)
      setError(null)
      setLoading(true)

      const result = await Submission.getSubmission(formId, id)
      result.success ? setSubmission(result.data) : setError(result.message)

      setLoading(false)
    }

    fetchSubmission(submissionId)
  }, [open, formId, submissionId])

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <Avatar size="lg">
              <AvatarFallback>{respondent ? getInitials(respondent.name) : <User className="size-5" />}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <DialogTitle className="truncate">{respondent?.name ?? 'Respondente anônimo'}</DialogTitle>
              <DialogDescription className="truncate">{respondent?.email ?? 'Envio anônimo'}</DialogDescription>
            </div>
          </div>
        </DialogHeader>
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}
        {loading ? (
          <div className="max-h-[55dvh] space-y-0 divide-y divide-gray-100 overflow-y-auto">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2 py-4">
                <Skeleton className="h-3.5 w-40" />
                <Skeleton className="h-3.5 w-3/4" />
              </div>
            ))}
          </div>
        ) : submission ? (
          <>
            <p className="text-muted-foreground -mt-2 text-xs">Enviado em {formatDate(submission.submitted_at)}</p>
            <div className="max-h-[50dvh] divide-y divide-gray-100 overflow-y-auto">
              {submission.answers.map(answer => (
                <AnswerBlock key={answer.id} answer={answer} />
              ))}
            </div>
          </>
        ) : null}
        <DialogFooter>
          <Button variant="outline" className="cursor-pointer" onClick={() => onOpenChange(false)}>
            Fechar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
