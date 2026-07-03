import { Skeleton } from '@/src/components/ui/skeleton'

export default function FormEditLoading() {
  return (
    <div className="min-h-screen bg-gray-100/70 px-4 pt-8 pb-24">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="overflow-hidden rounded-lg border-t-8 border-t-indigo-600 bg-white shadow-sm">
          <div className="px-6 py-5 sm:px-8 sm:py-6">
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="mt-3 h-3.5 w-3/4" />
          </div>
        </div>
        <div className="space-y-4">
          <div className="overflow-hidden rounded-lg border-t-6 border-t-indigo-600 bg-white shadow-sm">
            <div className="px-6 py-5 sm:px-8 sm:py-6">
              <Skeleton className="h-5 w-1/3" />
              <Skeleton className="mt-2.5 h-3.5 w-1/2" />
            </div>
          </div>
          <div className="rounded-lg bg-white px-6 py-5 shadow-sm sm:px-8 sm:py-6">
            <Skeleton className="mb-3 h-4 w-2/3" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
