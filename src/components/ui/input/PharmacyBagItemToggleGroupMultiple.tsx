/*
 * Created Date: February 4th 2025, 7:30:54 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import PlaceholderImage from '@/public/images/placeholder.svg'
import { formatAmount } from '@/utils/stringHelper'

import { Checkbox } from '../checkbox'

import QuantityStepper from './QuantityStepper'

type BagItemToggleGroupMultipleProps = {
  value?: BagItemType[]
  onSelectChange?: (_value: BagItemType[]) => void
}

const BagItemToggleGroupMultiple: FC<BagItemToggleGroupMultipleProps> = ({
  value = [],
  onSelectChange,
}) => {
  const { control } = useForm()

  const handleChangeQuantity = (itemCode: string, quantity: number) => {
    const updatedItems = value.map(item =>
      item.productCode === itemCode ? { ...item, quantity } : item,
    )
    onSelectChange?.(updatedItems)
  }
  const handleSelectCartItem = (itemCode: string, isChecked: boolean) => {
    const updatedItems = value.map(item =>
      item.productCode === itemCode ? { ...item, isSelected: isChecked } : item,
    )
    onSelectChange?.(updatedItems)
  }
  return (
    <>
      {value.map((item, index) => (
        <div key={`${item.productCode}-${index}`}>
          <Controller
            control={control}
            name={item.productCode!}
            render={({ field: { value } }) => (
              <div className="flex flex-row items-center gap-3 h-auto w-full">
                <Checkbox
                  id={item.productCode}
                  className="border border-stroke w-5 h-5"
                  checked={value?.includes(item.isSelected)}
                  onCheckedChange={isChecked =>
                    handleSelectCartItem(
                      item.productCode!,
                      isChecked as boolean,
                    )
                  }
                />
                <Image
                  src={item.imageUrl || PlaceholderImage}
                  alt="placeholder"
                  width={80}
                  height={80}
                  className="w-[80px] aspect-square rounded-md object-cover object-center"
                />
                <div className="flex flex-col text-left w-full">
                  <p className="body-bold text-textPrimary !text-sm">
                    {item.brandName} {item.genericName}
                  </p>
                  <p className="body-regular capitalize !text-xs text-gray-500">
                    {item.description}
                  </p>
                  <p className="body-semibold capitalize !text-sm text-textPrimary mt-1">
                    {formatAmount(item.price ?? 0)}
                  </p>

                  <div className="flex flex-row justify-between items-center mt-2">
                    <QuantityStepper
                      value={item.quantity}
                      onChange={value =>
                        handleChangeQuantity(item.productCode!, value)
                      }
                      step={1}
                      incrementButtonVariant="ghost"
                      minValue={1}
                    />
                    <p className="h6 font-bold">
                      {formatAmount(item.subTotal ?? 0)}
                    </p>
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      ))}
    </>
  )
}

export default BagItemToggleGroupMultiple
