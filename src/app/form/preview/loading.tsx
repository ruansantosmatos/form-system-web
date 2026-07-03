import { Skeleton } from '@/src/components/ui/skeleton'

function QuestionCardSkeleton() {
  return (
    <div className="rounded-lg bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6">
      <Skeleton className="mb-3 h-4 w-2/3" />
      <Skeleton className="h-8 w-full" />
    </div>
  )
}

function SectionSkeleton() {
  return (
    <>
      <div className="overflow-hidden rounded-lg border-t-6 border-t-indigo-600 bg-white shadow-sm">
        <div className="px-6 py-5 sm:px-8 sm:py-6">
          <Skeleton className="h-5 w-1/3" />
          <Skeleton className="mt-2 h-3.5 w-1/2" />
        </div>
      </div>
      <QuestionCardSkeleton />
      <QuestionCardSkeleton />
    </>
  )
}

export default function FormPreviewLoading() {
  return (
    <div className="fixed inset-0 z-60 flex flex-col overflow-hidden bg-indigo-50/60">
      <header className="z-10 flex h-14 shrink-0 items-center justify-between border-b bg-white px-4 shadow-sm">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-24" />
      </header>
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-2xl space-y-4 px-4 py-8 pb-24">
          <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
            <div className="px-6 py-5 sm:px-8 sm:py-6">
              <Skeleton className="h-7 w-1/2" />
              <Skeleton className="mt-3 h-3.5 w-3/4" />
            </div>
          </div>
          <SectionSkeleton />
          <div className="pt-1">
            <Skeleton className="h-9 w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}
