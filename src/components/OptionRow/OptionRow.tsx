'use client'
import { Label } from '@/src/components/ui/label'
import type { ReactNode } from 'react'

interface OptionRowProps {
  labelClass: string
  indicator: ReactNode
  children: ReactNode
}

export function OptionRow({ labelClass, indicator, children }: OptionRowProps) {
  return (
    <Label className={labelClass}>
      {indicator}
      {children}
    </Label>
  )
}
