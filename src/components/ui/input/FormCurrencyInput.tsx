/*
 * Created Date: December 26th 2024, 4:32:48 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 11th 2025, 9:30:12 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, memo, useState } from 'react'
import clsx from 'clsx'
import { CircleAlert } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { formatCurrencyInput } from '@/utils/stringHelper'
import { mergeClassNames } from '@/utils/twHelper'

interface IFormCurrencyInputProps
  extends Omit<React.ComponentProps<'input'>, 'onChange'> {
  label?: string
  onChange?: (_value: string) => void
  isFloatingLabel?: boolean
  required?: boolean
  error?: string
  showError?: boolean
  classNameInputContainer?: string
  classNameMainContainer?: string
}

const FormCurrencyInput: FC<IFormCurrencyInputProps> = ({
  id,
  label,
  value,
  onChange,
  placeholder = '',
  className,
  classNameInputContainer,
  classNameMainContainer,
  isFloatingLabel = true,
  required = false,
  error,
  showError = true,
  ...props
}) => {
  const [focused, setFocused] = useState<boolean>(false)

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    formatCurrencyInput(e, onChange)
  }

  return (
    <div>
      <div className={clsx('relative w-full', classNameMainContainer)}>
        {isFloatingLabel ? (
          <Label
            htmlFor={id}
            className={clsx(
              'absolute left-2 top-1/2 -translate-y-1/2 bodysub-bold text-[#6C757D] transition-all px-1 z-[2]',
              {
                'top-0 left-2 bg-white text-primary': focused || value,
                'text-[#6C757D]': value && !focused,
                'text-error': error && value && !focused,
              },
            )}>
            {label}
          </Label>
        ) : (
          <Label
            htmlFor={id}
            className={clsx(
              'bodysub-bold whitespace-nowrap text-textPrimary mb-1',
            )}>
            {label}
            {required && (
              <span className="bodysub-bold text-error-500 pl-0.5">*</span>
            )}
          </Label>
        )}
        <div className={clsx('relative w-full', classNameInputContainer)}>
          <Input
            id={id}
            type="text"
            value={value}
            inputMode="decimal"
            onChange={handleOnChange}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            className={mergeClassNames(
              clsx(
                'peer w-full px-3 py-2 body-regular text-formInput bg-white border border-gray-300 rounded-md focus-visible:border-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-higlight2 disabled:bg-gray-50 disabled:border-stroke disabled:text-gray-400',
                {
                  'border-2 border-error': error,
                },
              ),
              className,
            )}
            {...props}
          />
        </div>
      </div>
      {error && showError ? (
        <div className="flex gap-1.5 text-error text-xs mt-2">
          <CircleAlert size={16} />
          {error}
        </div>
      ) : null}
    </div>
  )
}

export default memo(FormCurrencyInput)
