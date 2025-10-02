/*
 * Created Date: January 30th 2025, 11:12:21 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 11th 2025, 9:28:48 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC, memo, ReactNode, useState } from 'react'
import clsx from 'clsx'
import { CircleAlert } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

interface IFormTextAreaProps
  extends Omit<React.ComponentProps<'textarea'>, 'onChange'> {
  label?: string
  onChange?: (_value: string) => void
  isFloatingLabel?: boolean
  error?: string
  showError?: boolean
  placeholder?: string
  showCounter?: boolean
}

const FormTextArea: FC<IFormTextAreaProps> = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  isFloatingLabel = true,
  required = false,
  error,
  showError = true,
  showCounter = false,
  ...props
}: IFormTextAreaProps): ReactNode => {
  const [focused, setFocused] = useState<boolean>(false)

  return (
    <div>
      <div className="relative w-full">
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
            className="bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
            {label}
            {required && <span className="text-red-500 pl-0.5">*</span>}
          </Label>
        )}
        <div className="relative w-full">
          <Textarea
            id={id}
            value={value}
            placeholder={placeholder}
            onChange={e => onChange?.(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            {...props}
          />
          {showCounter && (
            <div className="absolute bottom-1 right-[1.50rem]">
              <span className="caption-regular text-[#6E6E7C]">
                {value?.toString().length}
              </span>
              <span className="caption-regular text-[#C6C6CB]">{` / ${props.maxLength}`}</span>
            </div>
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

export default memo(FormTextArea)
