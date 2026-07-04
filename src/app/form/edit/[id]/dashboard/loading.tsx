import { Skeleton } from '@/src/components/ui/skeleton'

function RespondentRowSkeleton() {
  return (
    <div className="flex items-center gap-3 py-4">
      <Skeleton className="size-8 shrink-0 rounded-full" />
      <div className="min-w-0 flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-3 w-56" />
      </div>
      <Skeleton className="h-3 w-20 shrink-0" />
    </div>
  )
}

export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      <div className="mx-auto max-w-3xl space-y-4">
        <div className="overflow-hidden rounded-lg bg-white shadow-sm">
          <div className="flex items-center gap-2.5 border-b border-gray-100 px-6 py-4">
            <Skeleton className="size-4 rounded" />
            <Skeleton className="h-4 w-28" />
          </div>
          <div className="divide-y divide-gray-100 px-6">
            {Array.from({ length: 5 }).map((_, i) => (
              <RespondentRowSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
