/*
 * Created Date: December 26th 2024, 7:55:03 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 11th 2025, 9:28:48 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, useCallback } from 'react'
import clsx from 'clsx'

interface IRadioChipOption {
  value: string
  label: string
}

interface IRadioChipGroupProps {
  options: IRadioChipOption[]
  value?: string
  onChange?: (_value: string) => void
}

const RadioChipGroup: FC<IRadioChipGroupProps> = ({
  options,
  value = '',
  onChange = () => {},
}) => {
  const handleChange = useCallback(
    (newValue: string) => {
      onChange(newValue)
    },
    [onChange],
  )

  return (
    <div className="flex flex-wrap gap-2">
      {options.map(option => {
        const isSelected = value === option.value

        return (
          <div
            key={option.value}
            className={clsx(
              'pl-2.5 pr-4 py-2 rounded-[100px] min-w-[120px] inline-flex items-center gap-2 cursor-pointer transition-all',
              {
                'bg-primary text-white': isSelected,
                'bg-[#e9ecef] text-black/90': !isSelected,
              },
            )}
            onClick={() => handleChange(option.value)}>
            <div className="w-[18px] h-[18px] flex justify-center items-center">
              <div
                className={clsx(
                  'w-[12px] h-[12px] rounded-full flex justify-center items-center',
                  {
                    'bg-white': isSelected,
                    'bg-transparent border border-gray-400': !isSelected,
                  },
                )}>
                {isSelected && (
                  <div className="w-[10px] h-[10px] rounded-full border-2 border-primary" />
                )}
              </div>
            </div>
            <div className="inline-flex flex-grow justify-center items-center text-sm font-normal">
              {option.label}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default RadioChipGroup
