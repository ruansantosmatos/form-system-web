interface SectionCardProps {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}

export function SectionCard({ icon, title, children }: SectionCardProps) {
  return (
    <div className="overflow-hidden rounded-lg bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-gray-100 px-4 py-3.5 sm:gap-2.5 sm:px-6 sm:py-4">
        <span className="shrink-0">{icon}</span>
        <h2 className="text-sm leading-snug font-semibold">{title}</h2>
      </div>
      <div className="divide-y divide-gray-100 px-4 sm:px-6">{children}</div>
    </div>
  )
}
