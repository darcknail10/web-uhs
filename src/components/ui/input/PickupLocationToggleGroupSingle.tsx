/*
 * Created Date: February 3rd 2025, 11:04:54 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import LocationMapPin from '@/public/images/self-services/pickup-location-icon.png'

import { ToggleGroup, ToggleGroupItem } from '../toggle-group'

type PickupLocationToggleGroupSingleProps = {
  options: {
    name: string
    value: string
    fullAddress: string
    operatingHours: string
  }[]
  value?: string
  onChange?: (value: string) => void
}

const PickupLocationToggleGroupSingle: FC<
  PickupLocationToggleGroupSingleProps
> = ({ options, value, onChange }) => {
  return (
    <ToggleGroup
      type={'single'}
      className="flex-col gap-2"
      value={value}
      onValueChange={onChange}>
      {options.map(option => (
        <ToggleGroupItem
          key={`${option.name}-${value}`}
          className="flex h-auto border-2 border-stroke rounded-lg w-full data-[state=on]:!bg-secondary data-[state=on]:!border-primary"
          value={option.value}>
          <div className="flex flex-row items-start gap-x-3">
            <Image
              src={LocationMapPin}
              alt="location-map-pin-icon"
              className="rounded-lg flex-grow"
              objectFit="cover"
              height={48}
              width={48}
            />
            <div className="flex flex-col gap-0 text-left">
              <p className="body-bold text-textPrimary text-sm">
                {option.name}
              </p>
              <p className="body-regular capitalize text-sm text-textPrimary">
                {option.fullAddress}
              </p>
              <p className="body-regular capitalize text-sm text-gray-500">
                Store Hours: {option.operatingHours}
              </p>
            </div>
            <div
              className={clsx(
                'w-4 aspect-square border-2 inset-4 border-stroke rounded-full self-center',
                { '!border-primary border-4': option.value === value },
              )}></div>
          </div>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export default PickupLocationToggleGroupSingle
