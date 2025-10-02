/*
 * Created Date: December 26th 2024, 4:32:48 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 11th 2025, 9:30:12 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, memo, useState } from 'react'
import clsx from 'clsx'
import { CircleAlert, Eye, EyeOff } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { mergeClassNames } from '@/utils/twHelper'

interface IFormInputProps
  extends Omit<React.ComponentProps<'input'>, 'onChange'> {
  label?: string
  onChange?: (_value: string) => void
  isFloatingLabel?: boolean
  required?: boolean
  isPasswordField?: boolean
  error?: string
  showError?: boolean
  classNameInputContainer?: string
  classNameMainContainer?: string
}

const FormInput: FC<IFormInputProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  className,
  classNameInputContainer,
  classNameMainContainer,
  isFloatingLabel = true,
  required = false,
  isPasswordField = false,
  error,
  showError = true,
  ...props
}) => {
  const [focused, setFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const iconSize = 'h-5 w-5'

  const inputType = isPasswordField
    ? showPassword
      ? 'text'
      : 'password'
    : type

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
            type={inputType}
            value={value}
            onChange={e => onChange?.(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={placeholder}
            className={mergeClassNames(
              clsx(
                'peer w-full px-3 py-2 body-regular text-formInput bg-white border border-gray-300 rounded-md focus-visible:border-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-higlight2 disabled:bg-gray-50 disabled:border-stroke disabled:text-gray-400',
                {
                  'pr-12': isPasswordField,
                  'border-2 border-error': error,
                },
              ),
              className,
            )}
            {...props}
          />
          {isPasswordField && (
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 focus:outline-none"
              aria-label={showPassword ? 'Hide password' : 'Show password'}>
              {showPassword ? (
                <Eye className={iconSize} />
              ) : (
                <EyeOff className={iconSize} />
              )}
            </button>
          )}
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

export default memo(FormInput)
