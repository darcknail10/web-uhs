/*
 * Created Date: July 2nd 2025, 2:11:55 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { ReactNode, useEffect, useState } from 'react'
import clsx from 'clsx'
import { isUndefined } from 'lodash'
import { Card, CardContent, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

type SelectionType = 'single' | 'multiple'

type ISelectionListCardProps = {
  title?: string
  disabled?: boolean
  options: Option[]
  selectionType: SelectionType
  value?: (string | undefined) | string[]
  onChange: (value: string | string[]) => void
}

const CustomRadioButton: React.FC<ICustomRadioButtonProps> = ({
  isSelected,
  disabled,
}: ICustomRadioButtonProps): ReactNode => (
  <div className="relative w-5 h-5 flex items-center justify-center">
    <div
      className={clsx(
        'w-full h-full rounded-full flex items-center justify-center transition-all duration-200 border bg-none',
        isSelected || !disabled ? 'border-primary' : ' border-gray-400',
      )}>
      {isSelected && (
        <div className="h-2 aspect-square bg-primary rounded-full"></div>
      )}
    </div>
  </div>
)

const SelectionListCard: React.FC<ISelectionListCardProps> = ({
  title = '',
  disabled = false,
  options,
  selectionType,
  value,
  onChange,
}) => {
  const [selected, setSelected] = useState<(string | undefined) | string[]>(
    value ?? (selectionType === 'multiple' ? [] : ''),
  )

  useEffect(() => {
    if (selectionType === 'single') {
      onChange(selected ?? '')
    } else {
      onChange((selected as string[]) ?? [])
    }
  }, [selected])

  useEffect(() => {
    if (isUndefined(value) && disabled && selectionType === 'single') {
      setSelected(undefined)
    }
  }, [disabled, value])

  const handleCheckboxChange = (checked: boolean, val: string) => {
    if (selectionType === 'multiple') {
      const newSelected = checked
        ? [...(selected as string[]), val]
        : (selected as string[]).filter(v => v !== val)
      setSelected(newSelected)
    }
  }

  const handleRadioChange = (val: string) => {
    if (selectionType === 'single') {
      setSelected(val)
    }
  }

  return (
    <Card className="!p-4 !pb-0 space-y-4">
      {title && <CardTitle>{title}</CardTitle>}
      <CardContent className="px-0">
        {selectionType === 'multiple' ? (
          <div className="space-y-3">
            {options.map(opt => {
              const isSelected: boolean = (selected as string[]).includes(
                opt.value,
              )
              return (
                <Label
                  key={opt.value}
                  htmlFor={opt.value}
                  className={clsx(
                    'flex items-center justify-between rounded-xl border-2 p-4 gap-3 cursor-pointer transition',
                    isSelected ? 'border-primary' : 'border-gray-300',
                    disabled
                      ? 'text-gray-300 cursor-not-allowed'
                      : 'text-primary',
                  )}>
                  <p>{opt.label}</p>

                  <Checkbox
                    id={opt.value}
                    checked={(selected as string[]).includes(opt.value)}
                    disabled={disabled}
                    onCheckedChange={checked =>
                      handleCheckboxChange(!!checked, opt.value)
                    }
                  />
                </Label>
              )
            })}
          </div>
        ) : (
          <RadioGroup
            value={selected as string | undefined}
            disabled={disabled}
            onValueChange={handleRadioChange}
            className="space-y-2">
            {options.map(opt => {
              const isSelected: boolean =
                (selected as string) === opt.value.toString()
              return (
                <Label
                  key={opt.value}
                  htmlFor={opt.value}
                  className={clsx(
                    'flex items-center justify-between rounded-xl border-2 p-4 gap-3 cursor-pointer transition',
                    isSelected ? 'border-primary' : 'border-gray-300',
                    disabled
                      ? 'text-gray-300 !cursor-not-allowed'
                      : 'text-primary',
                  )}>
                  <p>{opt.label}</p>
                  <div key={opt.value} className="flex items-center space-x-2">
                    <RadioGroupItem
                      value={opt.value}
                      id={opt.value}
                      className="peer hidden"
                    />
                    <CustomRadioButton
                      isSelected={isSelected}
                      disabled={disabled}
                    />
                  </div>
                </Label>
              )
            })}
          </RadioGroup>
        )}
      </CardContent>
    </Card>
  )
}

export default SelectionListCard
