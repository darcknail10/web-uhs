/*
 * Created Date: May 27th 2025, 2:18:27 pm
 * Author: Joshua Ramos (jramos@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { formatAmount } from '@/utils/stringHelper'

import { Checkbox } from '../checkbox'

type BagItemTogglePropsType = {
  value: DxOrderType[]
  onSelectChange?: (_value: DxOrderType[]) => void
}

const DiagnosticBagItemToggle: FC<BagItemTogglePropsType> = ({
  value = [],
  onSelectChange,
}) => {
  const { control } = useForm()

  const handleSelectCartItem = (
    itemCode: string | null,
    isChecked: boolean,
  ) => {
    const updatedItems: DxOrderType[] = value.map(item =>
      item.productCode === itemCode ? { ...item, isSelected: isChecked } : item,
    )
    onSelectChange?.(updatedItems)
  }

  const handleSelectAll = (isChecked: boolean) => {
    const updatedItems: DxOrderType[] = value.map(item => ({
      ...item,
      isSelected: isChecked,
    }))
    onSelectChange?.(updatedItems)
  }

  const isAllSelected: boolean = value.every(item => item.isSelected === true)

  return (
    <div className="space-y-5 mt-5">
      <div className="flex gap-3">
        <Checkbox
          id="Select All"
          className="border border-stroke w-5 h-5"
          checked={isAllSelected}
          onCheckedChange={isChecked => handleSelectAll(isChecked as boolean)}
        />
        <p className="h6 font-semibold text-textPrimary">Select All</p>
      </div>
      {value
        .sort((a, b) => a.description.localeCompare(b.description))
        .map((item, index) => (
          <div className="flex flex-col gap-3" key={item.productCode}>
            <Controller
              key={`${item.productCode}-${index}`}
              control={control}
              name={item.productCode}
              render={() => (
                <div className="flex flex-row items-center gap-3 h-auto w-full">
                  <Checkbox
                    id={item.productCode ?? ''}
                    className="border border-stroke w-5 h-5"
                    checked={item.isSelected}
                    onCheckedChange={isChecked =>
                      handleSelectCartItem(
                        item.productCode,
                        isChecked as boolean,
                      )
                    }
                  />
                  <p className="h6 font-semibold text-textPrimary">
                    {item.description}
                  </p>
                  <p className="h6-regular ml-auto">
                    {formatAmount(item.price)}
                  </p>
                </div>
              )}
            />
          </div>
        ))}
    </div>
  )
}

export default DiagnosticBagItemToggle
