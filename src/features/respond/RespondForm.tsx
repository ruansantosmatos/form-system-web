'use client'
import { SubmittedCard } from './SubmittedCard'
import { Submission } from '@/src/api/submission'
import { Button } from '@/src/components/ui/button'
import { Loader2, TriangleAlert } from 'lucide-react'
import { AuthRequiredCard } from './AuthRequiredCard'
import { RespondQuestionCard } from './RespondQuestionCard'
import { Fragment, useEffect, useMemo, useState } from 'react'
import { SectionHeader } from '@/src/features/preview/SectionHeader'
import { BLOCK_RULES, BlockContext, CUSTOM_BLOCK_RULES } from '@/src/utils/block-rules-const'
import type {
  FormField,
  FieldOption,
  SectionWithFields,
  GetFormByIdResponse,
  PublicationConfigStatus,
  GetSubmissionResponse,
} from '@/src/types'

type AnswerMap = Record<number, AnswerEntry>

type AnswerEntry = { value?: string; optionIds?: number[] }

interface RespondFormProps {
  formId: number
  formFields: FormField[]
  isAuthenticated: boolean
  form: GetFormByIdResponse
  sections: SectionWithFields[]
  typeMap: Record<number, string>
  optionsMap: Record<number, FieldOption[]>
  configStatus: PublicationConfigStatus
}

export function RespondForm({
  formId,
  form,
  sections,
  formFields,
  typeMap,
  optionsMap,
  configStatus,
  isAuthenticated,
}: RespondFormProps) {
  const [answers, setAnswers] = useState<AnswerMap>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [attemptedSubmit, setAttemptedSubmit] = useState(false)
  const [editingSubmissionId, setEditingSubmissionId] = useState<number | null>(null)

  useEffect(() => {
    if (!isAuthenticated) return
    getExistingSubmission()
  }, [formId, isAuthenticated])

  const defaultBlockMessage = getBlockMessage(configStatus)
  const customBlockMessage = getCustomBlockMessage({ configStatus, isAuthenticated, editingSubmissionId })
  const effectiveBlockMessage = defaultBlockMessage ?? customBlockMessage

  const errorFieldIds = useMemo(
    () => (attemptedSubmit ? new Set(getEmptyRequiredIds(sections, formFields, answers)) : new Set<number>()),
    [attemptedSubmit, answers, sections, formFields],
  )

  function getBlockMessage(status: PublicationConfigStatus): string | null {
    return BLOCK_RULES.find(([check]) => check(status))?.[1] ?? null
  }

  function getCustomBlockMessage(ctx: BlockContext): string | null {
    return CUSTOM_BLOCK_RULES.find(([check]) => check(ctx))?.[1] ?? null
  }

  function getAllFields(sections: SectionWithFields[], formFields: FormField[]) {
    const sectionFields = sections.slice().flatMap(s => s.fields.slice().sort((a, b) => a.order - b.order))
    const standalone = formFields.slice().sort((a, b) => a.order - b.order)
    return [...sectionFields, ...standalone]
  }

  function getEmptyRequiredIds(sections: SectionWithFields[], formFields: FormField[], answers: AnswerMap) {
    return getAllFields(sections, formFields)
      .filter(f => f.required && !answers[f.id]?.value && !answers[f.id]?.optionIds?.length)
      .map(f => f.id)
  }

  function handleChange(fieldId: number, value?: string, optionIds?: number[]) {
    setAnswers(prev => ({ ...prev, [fieldId]: { value, optionIds } }))
  }

  function handleClear() {
    setAnswers({})
    setError(null)

    setAttemptedSubmit(false)
    setEditingSubmissionId(null)
  }

  function buildAnswerMap(submission: GetSubmissionResponse): AnswerMap {
    return Object.fromEntries(
      submission.answers.map(a => [
        a.field_id,
        {
          value: a.value ?? undefined,
          optionIds: a.options.map(o => o.option_id),
        },
      ]),
    )
  }

  async function getExistingSubmission() {
    try {
      const submission = await Submission.getUserSubmission(formId)
      if (!submission) return

      setEditingSubmissionId(submission.id)
      setAnswers(buildAnswerMap(submission))
    } catch (e) {
      const exception = (e as Error).message
      setError(exception)
    }
  }

  async function handleEditResponse() {
    try {
      await getExistingSubmission()
      setSubmitted(false)
    } catch (e) {
      const exception = (e as Error).message
      setError(exception)
    }
  }

  async function handleSubmit() {
    try {
      setAttemptedSubmit(true)
      const emptyIds = getEmptyRequiredIds(sections, formFields, answers)

      if (emptyIds.length > 0) return

      setSubmitting(true)
      setError(null)

      const payload = Object.entries(answers).map(([fieldId, ans]) => ({
        field_id: Number(fieldId),
        ...(ans.value !== undefined && { value: ans.value }),
        ...(ans.optionIds?.length && { option_ids: ans.optionIds }),
      }))

      editingSubmissionId
        ? await Submission.updateSubmission(formId, editingSubmissionId, { answers: payload })
        : await Submission.submitForm(formId, { answers: payload })

      setSubmitted(true)
    } catch (e) {
      const exception = (e as Error).message
      setError(exception)
    } finally {
      setSubmitting(false)
    }
  }

  if (configStatus.auth_required && !isAuthenticated) {
    return <AuthRequiredCard />
  }

  if (submitted) {
    return <SubmittedCard onEdit={handleEditResponse} allowEditResponse={configStatus.allow_edit_response} />
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-indigo-50/60">
      <div className="mx-auto max-w-2xl space-y-4 px-4 py-8 pb-24">
        <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
          <div className="px-6 py-5 sm:px-8 sm:py-6">
            <h1 className="text-2xl font-normal">{form.title}</h1>
            {form.description && <p className="text-muted-foreground mt-2 text-sm">{form.description}</p>}
            <p className="mt-4 text-right text-xs text-gray-400">
              <span className="text-red-500">*</span> Campos obrigatórios
            </p>
          </div>
        </div>
        {effectiveBlockMessage && (
          <div className="flex items-start gap-3 rounded-lg bg-white px-6 py-5 shadow-sm">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />
            <p className="text-sm text-gray-700">{effectiveBlockMessage}</p>
          </div>
        )}
        {sections.slice().map(section => (
          <Fragment key={section.id}>
            <SectionHeader section={section} />
            {section.fields.slice().map(field => (
              <RespondQuestionCard
                key={field.id}
                field={field}
                options={optionsMap[field.id]}
                value={answers[field.id]?.value}
                typeName={typeMap[field.type_id]}
                hasError={errorFieldIds.has(field.id)}
                optionIds={answers[field.id]?.optionIds}
                onChange={(v, ids) => handleChange(field.id, v, ids)}
              />
            ))}
          </Fragment>
        ))}
        {formFields.slice().map(field => (
          <RespondQuestionCard
            key={field.id}
            field={field}
            options={optionsMap[field.id]}
            value={answers[field.id]?.value}
            typeName={typeMap[field.type_id]}
            hasError={errorFieldIds.has(field.id)}
            optionIds={answers[field.id]?.optionIds}
            onChange={(v, ids) => handleChange(field.id, v, ids)}
          />
        ))}
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-3">
            <TriangleAlert className="mt-0.5 size-4 shrink-0 text-red-500" />
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}
        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <Button
            onClick={handleSubmit}
            disabled={submitting || !!effectiveBlockMessage}
            className="cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {submitting && <Loader2 className="mr-1.5 size-4 animate-spin" />}
            {submitting ? 'Enviando…' : 'Enviar'}
          </Button>
          <button
            type="button"
            onClick={handleClear}
            className="text-muted-foreground hover:text-foreground cursor-pointer text-sm transition-colors"
          >
            Limpar formulário
          </button>
        </div>
      </div>
    </main>
  )
}
