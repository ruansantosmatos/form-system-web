'use client'
import { Input } from '@/src/components/ui/input'
import { OptionRow } from '@/src/components/OptionRow'
import type { FieldOptionsProps } from '@/src/types'
import { splitOtherOption } from '@/src/utils/split-other-option'
import { RadioGroup, RadioGroupItem } from '@/src/components/ui/radio-group'
import { UNDERLINE_INPUT_CLASS, RADIO_ITEM_CLASS, optionLabelClass } from '@/src/utils/field-input-styles'

export function MultipleChoiceField({ options, value, optionIds, readOnly = false, onChange }: FieldOptionsProps) {
  const { otherOption, regularOptions } = splitOtherOption(options)
  const isOtherSelected = otherOption ? optionIds[0] === otherOption.id : false
  const labelClass = optionLabelClass(readOnly)

  return (
    <RadioGroup
      className="gap-2.5"
      value={String(optionIds[0] ?? '')}
      onValueChange={v => onChange?.(undefined, [Number(v)])}
    >
      {regularOptions.map(opt => (
        <OptionRow
          key={opt.id}
          labelClass={labelClass}
          indicator={<RadioGroupItem disabled={readOnly} value={String(opt.id)} className={RADIO_ITEM_CLASS} />}
        >
          {opt.label}
        </OptionRow>
      ))}
      {otherOption && (
        <OptionRow
          key={otherOption.id}
          labelClass={labelClass}
          indicator={<RadioGroupItem disabled={readOnly} value={String(otherOption.id)} className={RADIO_ITEM_CLASS} />}
        >
          Outro:
          <Input
            disabled={readOnly}
            placeholder="Sua resposta"
            value={isOtherSelected ? value : ''}
            className={`${UNDERLINE_INPUT_CLASS} h-7 flex-1`}
            onChange={e => onChange?.(e.target.value, [otherOption.id])}
            onFocus={() => !isOtherSelected && onChange?.(value, [otherOption.id])}
          />
        </OptionRow>
      )}
    </RadioGroup>
  )
}
