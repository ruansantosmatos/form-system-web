'use client'
import { Input } from '@/src/components/ui/input'
import { OptionRow } from '@/src/components/OptionRow'
import type { FieldOptionsProps } from '@/src/types'
import { Checkbox } from '@/src/components/ui/checkbox'
import { splitOtherOption } from '@/src/utils/split-other-option'
import { UNDERLINE_INPUT_CLASS, CHECKBOX_ITEM_CLASS, optionLabelClass } from '@/src/utils/field-input-styles'

export function CheckboxField({ options, value, optionIds, readOnly = false, onChange }: FieldOptionsProps) {
  const { otherOption, regularOptions } = splitOtherOption(options)
  const isOtherChecked = otherOption ? optionIds.includes(otherOption.id) : false
  const labelClass = optionLabelClass(readOnly)

  function handleOptionToggle(checked: boolean, optionId: number) {
    const next = checked ? [...optionIds, optionId] : optionIds.filter(id => id !== optionId)
    onChange?.(value, next)
  }

  function handleOtherToggle(checked: boolean) {
    if (!otherOption) return
    const next = checked ? [...optionIds, otherOption.id] : optionIds.filter(id => id !== otherOption.id)
    onChange?.(checked ? value : undefined, next)
  }

  return (
    <div className="grid gap-2.5">
      {regularOptions.map(opt => (
        <OptionRow
          key={opt.id}
          labelClass={labelClass}
          indicator={
            <Checkbox
              disabled={readOnly}
              className={CHECKBOX_ITEM_CLASS}
              checked={optionIds.includes(opt.id)}
              onCheckedChange={checked => handleOptionToggle(checked === true, opt.id)}
            />
          }
        >
          {opt.label}
        </OptionRow>
      ))}
      {otherOption && (
        <OptionRow
          key={otherOption.id}
          labelClass={labelClass}
          indicator={
            <Checkbox
              disabled={readOnly}
              checked={isOtherChecked}
              className={CHECKBOX_ITEM_CLASS}
              onCheckedChange={checked => handleOtherToggle(checked === true)}
            />
          }
        >
          Outro:
          <Input
            disabled={readOnly}
            placeholder="Sua resposta"
            value={isOtherChecked ? value : ''}
            className={`${UNDERLINE_INPUT_CLASS} h-7 flex-1`}
            onFocus={() => !isOtherChecked && onChange?.(value, [...optionIds, otherOption.id])}
            onChange={e => onChange?.(e.target.value, isOtherChecked ? optionIds : [...optionIds, otherOption.id])}
          />
        </OptionRow>
      )}
    </div>
  )
}
