/*
 * Created Date: January 13th 2025, 8:58:22 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 19th 2025, 7:29:53 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import Image from 'next/image'
import { countries } from '@/fixtures/countries'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import { cn } from '@/lib/utils'
import PHFlag from '@/public/images/ph-flag.svg'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../select'

interface ICountryCodeProps {
  id: string
  value?: string
  onChange?: (_value: string) => void
  disabled?: boolean
  className?: string
}

export const CountryCode: FC<ICountryCodeProps> = ({
  id,
  value,
  onChange,
  disabled,
  className,
}) => {
  // const country = countries.find(country => country.callingCode === value)

  return (
    <Select
      name={id}
      value={value}
      onValueChange={onChange}
      disabled={disabled}>
      <Image
        alt="Philippines"
        src={PHFlag}
        className="ml-5 max-w-[25px]"
        width={18}
        height={18}
      />

      <SelectTrigger
        id={id}
        className={cn(
          'flex-1 shrink max-w-[100px] px-3 py-2 text-sm bg-white border-y-0 border-l-0 border-r border-disabled rounded-r-none normal-case text-black disabled-select',
          className,
        )}>
        <SelectValue placeholder={''}>
          {value}
          {/* {country?.flag} {value} */}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {countries
          .filter(country => country.callingCode === PH_COUNTRY_CODE)
          .map(country => (
            <SelectItem
              key={country.cca2}
              value={`${country.flag} ${country.callingCode}`}
              className="pr-8">
              {country.flag} {country.callingCode} ({country.name.en})
            </SelectItem>
          ))}
      </SelectContent>
    </Select>
  )
}
