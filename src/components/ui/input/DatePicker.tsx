import React, { FC, memo, useState } from 'react'
import Image from 'next/image'
import { format } from 'date-fns'
import { CircleAlert } from 'lucide-react'
import { SelectSingleEventHandler } from 'react-day-picker'
import { Button } from '@/components/ui/button'
import { Calendar, CalendarProps } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import CalendarIcon from '@/public/icons/calendar.svg'

type DatePickerProps = Omit<CalendarProps, 'as' | 'mode'> & {
  id: string
  label?: string
  placeholder?: string
  value: Date | undefined
  onChange: SelectSingleEventHandler
  dateFormat?: string
  isFloatingLabel?: boolean
  required?: boolean
  error?: string
  isDisabled?: boolean
}

const DatePicker: FC<DatePickerProps> = ({
  id,
  label,
  placeholder,
  value,
  onChange,
  dateFormat = 'MM/dd/yyyy',
  isFloatingLabel = true,
  required = false,
  error,
  isDisabled,
  ...calendarProps
}) => {
  const [isCalendarOpen, setCalendarOpen] = useState(false)

  const handleChange: SelectSingleEventHandler = (
    selectedDate,
    selectedDay,
    activeModifiers,
    e,
  ) => {
    if (selectedDate) {
      onChange?.(selectedDate, selectedDay, activeModifiers, e)
      setCalendarOpen(false)
    }
  }

  const handleOpenChange = (open: boolean) => {
    if (!isDisabled) {
      setCalendarOpen(open)
    }
  }

  return (
    <div>
      <div className="relative w-full">
        {isFloatingLabel ? (
          <Label
            className={cn(
              'absolute left-2 top-1/2 -translate-y-1/2 bodysub-bold text-[#6C757D] transition-all px-1',
              {
                'top-0 left-2 bg-white text-primary': isCalendarOpen || value,
                'text-[#6C757D]': value && !isCalendarOpen,
              },
            )}>
            {label}
          </Label>
        ) : (
          <Label className="bodysub-bold whitespace-nowrap text-neutral-800 text-textPrimary mb-1">
            {label}
            {required && <span className="text-red-500 pl-0.5">*</span>}
          </Label>
        )}
        <Popover open={isCalendarOpen} onOpenChange={handleOpenChange}>
          <PopoverTrigger asChild>
            <Button
              id={id}
              variant={'secondary'}
              className={cn(
                'w-full pl-3 pr-2 text-left body-regular normal-case border bg-white',
                {
                  'text-black/40': !value,
                  'border-primary focus-visible:ring-offset-0 focus-visible:ring-1 focus-visible:ring-higlight2 ring-offset-0 ring-1 ring-higlight2':
                    isCalendarOpen || !isDisabled,
                  'border-gray-300 ring-0': !isCalendarOpen,
                  'border-2 border-error': error,
                  'hover:bg-white': !isDisabled,
                  'bg-gray-50 border-stroke text-gray-400 hover:bg-gray-50':
                    isDisabled,
                },
              )}>
              {value ? format(value, dateFormat) : placeholder}
              <Image
                src={CalendarIcon}
                alt="calendar-icon"
                width={16}
                height={16}
                className="ml-auto"
              />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              {...calendarProps}
              as="date-picker"
              mode="single"
              selected={value}
              onSelect={handleChange}
              initialFocus
            />
          </PopoverContent>
        </Popover>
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

export default memo(DatePicker)
