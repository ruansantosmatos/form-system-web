'use client'
import { useEffect, useRef, useState } from 'react'
import { Image as ImageApi } from '@/src/api/image'
import { Skeleton } from '@/src/components/ui/skeleton'
import { Section as SectionApi } from '@/src/api/section'

interface SectionImageViewProps {
  formId: number
  sectionId: number
}

export function SectionImageView({ formId, sectionId }: SectionImageViewProps) {
  const activeRef = useRef(true)
  const [checking, setChecking] = useState(true)
  const [imageUrl, setImageUrl] = useState<string | null>(null)

  useEffect(() => {
    activeRef.current = true
    loadImage()
    return () => {
      activeRef.current = false
    }
  }, [formId, sectionId])

  async function loadImage() {
    setChecking(true)

    const result = await SectionApi.getSectionImage(formId, sectionId)
    if (!activeRef.current) return

    if (!result.success || !result.data) {
      setChecking(false)
      return setImageUrl(null)
    }

    const fetched = await ImageApi.getImageFromSignedUrl(result.data.url)
    if (!activeRef.current) return

    setChecking(false)
    setImageUrl(fetched.success ? fetched.data : null)
  }

  if (checking) return <Skeleton className="mt-3 aspect-21/9 w-full rounded-lg sm:aspect-3/1" />

  if (!imageUrl) return null

  return (
    <div className="mt-3 w-full overflow-hidden rounded-lg">
      <div className="aspect-21/9 w-full sm:aspect-3/1">
        <img src={imageUrl} alt="Imagem da seção" className="size-full object-cover" />
      </div>
    </div>
  )
}
