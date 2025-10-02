import React, { FC, ReactNode, useState } from 'react'
import clsx from 'clsx'
import { CircleAlert, Loader2 } from 'lucide-react'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface IFormSelectProps {
  id: string
  label?: string
  options: { value: string | number; label: string }[]
  value?: string | number
  onChange?: (_value: string) => void
  placeholder?: string
  isFloatingLabel?: boolean
  required?: boolean
  error?: string
  isDisabled?: boolean
  labelIcon?: ReactNode
  loading?: boolean
}

const FormSelect: FC<IFormSelectProps> = ({
  id,
  label,
  options,
  value,
  onChange,
  placeholder,
  isFloatingLabel = true,
  required = false,
  error,
  isDisabled,
  labelIcon,
  loading = false,
}) => {
  const [focused, setFocused] = useState(false)
  const [open, setOpen] = useState(false)

  const handleOnOpenChange = (isOpen: boolean) => {
    setOpen(isOpen)
    if (isOpen) {
      setFocused(true)
    }
  }

  const handleOnValueChange = (val: string) => {
    onChange?.(val)
    setFocused(false)
  }

  const handleBlur = () => {
    setTimeout(() => {
      if (!open) setFocused(false)
    }, 0)
  }

  const generateLabel = (
    isFloatingLabel: boolean,
    label?: string,
  ): ReactNode | null => {
    if (label && isFloatingLabel) {
      return (
        <Label
          htmlFor={id}
          className={clsx(
            'form-label absolute left-2 top-1/2 -translate-y-1/2 bodysub-bold text-[#6C757D] transition-all px-0 pb-5',
            {
              'top-0 left-0 bg-white text-primary': isActive || value,
              'text-textPrimary': value && !isActive,
              'text-error': error && value && !focused,
            },
          )}>
          <span>{label}</span>
          {labelIcon}
        </Label>
      )
    }

    if (label) {
      return (
        <Label
          htmlFor={id}
          className="form-label bodysub-bold whitespace-nowrap text-neutral-800 mb-1">
          <p>
            <span>{label}</span>
            {required && <span className="text-red-500 pl-0.5">*</span>}
          </p>
          {labelIcon}
        </Label>
      )
    }

    return null
  }

  const isActive = open || focused

  return (
    <div>
      <div className="relative w-full">
        {generateLabel(isFloatingLabel, label)}
        <Select
          name={id}
          value={value + ''}
          onOpenChange={handleOnOpenChange}
          onValueChange={handleOnValueChange}
          disabled={isDisabled}>
          <SelectTrigger
            id={id}
            onFocus={() => setFocused(true)}
            onBlur={handleBlur}
            className={clsx(
              'peer w-full px-3 py-2 body-regular bg-white border rounded-md normal-case mt-2 !text-left',
              {
                'border-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-higlight2 ring-offset-0 ring-1 ring-higlight2 focus:ring-offset-0':
                  isActive,
                'border-gray-300': !isActive,
                'text-formInput ': value,
                'text-muted-foreground': !value,
                'border-2 border-error': error,
              },
            )}>
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>
          <SelectContent
            onPointerDown={() => setFocused(true)} // Ensure focused when interacting with dropdown
          >
            {loading ? (
              <div className="p-2 flex align-center justify-center">
                <Loader2 className="animate-spin" />
              </div>
            ) : (
              options.map(option => (
                <SelectItem
                  key={option.value}
                  value={option.value + ''}
                  className="mr-5">
                  {option.label}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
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

export default FormSelect
