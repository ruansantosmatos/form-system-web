import { OTHER_OPTION_VALUE } from './other-option-const'
import type { PublicFieldOption } from '@/src/types'

export function splitOtherOption(options: PublicFieldOption[]) {
  return {
    otherOption: options.find(opt => opt.value === OTHER_OPTION_VALUE),
    regularOptions: options.filter(opt => opt.value !== OTHER_OPTION_VALUE),
  }
}
