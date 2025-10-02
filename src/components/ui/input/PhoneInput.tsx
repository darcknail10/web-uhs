/*
 * Created Date: January 13th 2025, 9:14:54 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 11th 2025, 9:30:12 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react'
import clsx from 'clsx'
import { CircleAlert } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { countries } from '@/fixtures/countries'

import { Label } from '../label'

import { CountryCode } from './CountryCode'

interface IPhoneInputProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'onChange'> {
  defaultCountry?: string
  label: string
  value?: MobileNumberType
  onChange?: (_value: MobileNumberType) => void
  required?: boolean
  error?: string
  disabledCountryCode?: boolean
  ccClassName?: string
}

export const PhoneInput: React.FC<IPhoneInputProps> = ({
  id,
  label = 'Mobile Number',
  defaultCountry = 'PH',
  value,
  onChange,
  required,
  error,
  disabledCountryCode = true,
  ccClassName = 'country-code-select max-w-[70px]',
  ...inputProps
}) => {
  const foundCountry = useMemo(
    () => countries.find(country => country.cca2 === defaultCountry),
    [defaultCountry],
  )
  const defaultCountryCode = foundCountry
    ? `${foundCountry.callingCode}`
    : '+63'

  const [focused, setFocused] = useState<boolean>(false)
  const [phoneData, setPhoneData] = useState<MobileNumberType>({
    countryCode: value?.countryCode || defaultCountryCode,
    number: value?.number ?? '',
  })

  useEffect(() => {
    if (value) {
      setPhoneData({
        ...phoneData,
        number: value.number,
      })
    }
  }, [value])

  const handlePhoneChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const numericValue = event.target.value.replace(/\D/g, '')
      const updatedPhoneData = { ...phoneData, number: numericValue }
      setPhoneData(updatedPhoneData)
      onChange?.(updatedPhoneData)
    },
    [onChange, phoneData],
  )

  const handleCountryChange = useCallback(
    (newCountryCode: string) => {
      const updatedPhoneData = { ...phoneData, countryCode: newCountryCode }
      setPhoneData(updatedPhoneData)
      onChange?.(updatedPhoneData)
    },
    [onChange, phoneData],
  )

  return (
    <div>
      <div className="flex flex-col items-start relative w-full">
        <Label
          htmlFor={id}
          className="bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
          {label}
          {required && <span className="text-red-500 pl-0.5">*</span>}
        </Label>
        <div
          className={clsx(
            'flex flex-row w-full text-sm bg-white rounded-lg border-solid',
            {
              'border border-primary ring-offset-0 ring-1 ring-higlight2':
                focused,
              'border border-gray-300': !error && !focused,
              'border-2 border-error': error,
            },
          )}>
          <CountryCode
            id="countryCode"
            value={phoneData.countryCode}
            onChange={handleCountryChange}
            disabled={disabledCountryCode}
            className={ccClassName}
          />
          <Input
            {...inputProps}
            id={id}
            type="text"
            value={phoneData.number}
            onChange={handlePhoneChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="flex-1 grow w-auto bg-white border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
            placeholder="Enter your mobile number"
            aria-label="Enter your mobile number"
          />
        </div>
      </div>
      {error && (
        <div className="flex gap-1.5 text-error text-xs mt-2">
          <CircleAlert size={16} />
          {error}
        </div>
      )}
    </div>
  )
}
