/*
 * Created Date: February 27th 2025, 1:02:11 am
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: July 11th 2025, 9:28:48 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */
import React from 'react'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { WEEKDAY_NAMES } from '@/utils/fixtures'

export type CalendarViewProps = React.ComponentProps<typeof DayPicker> & {
  as: 'date-picker' | 'calendar'
  selectedDate: Date
  setSelectedDate: (_value: Date) => void
  setView: (_value: string) => void
  onCancel: () => void
  onConfirm: () => void
  confirmText?: string
}

function CalendarView({
  as = 'date-picker',
  className,
  classNames,
  showOutsideDays = false,
  selectedDate,
  setSelectedDate,
  setView,
  onCancel,
  onConfirm,
  confirmText = 'Confirm',
  ...props
}: CalendarViewProps) {
  const monthHeader = selectedDate.toLocaleString('default', { month: 'long' })
  const headerYear = selectedDate.getFullYear()

  return (
    <>
      <DayPicker
        showOutsideDays={showOutsideDays}
        className={cn('p-3', className)}
        classNames={{
          root: `${as === 'calendar' ? 'border border-primary rounded-none' : ''} bg-white`,
          months:
            'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
          month: 'space-y-4',
          caption_dropdowns: 'flex flex-row justify-center items-center gap-3',
          dropdown: 'focus-visible:outline-none',
          caption: 'flex justify-center pt-1 relative items-center',
          caption_label:
            props.captionLayout === 'buttons'
              ? 'text-black text-base font-bold tracking-wide'
              : 'hidden',
          nav: 'space-x-1 flex items-center',
          nav_button: cn(
            buttonVariants({ variant: 'ghost' }),
            'h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100',
          ),
          nav_button_previous: 'absolute left-0 border-0',
          nav_button_next: 'absolute right-0 border-0',
          table: 'w-full border-collapse space-y-1 !mt-0',
          tbody: '!mt-0',
          head_row: 'flex calendar-row',
          head_cell:
            'text-black/40 flex justify-center items-center rounded-md h-9 w-9 font-normal text-[0.8rem]',
          row: 'flex w-full calendar-row',
          cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
          day: cn(
            buttonVariants({ variant: 'ghost' }),
            'h-8 w-8 p-0 font-normal aria-selected:opacity-100',
          ),
          day_range_end: 'day-range-end',
          day_selected:
            '!rounded-lg bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-primary-foreground',
          day_today: '!font-bold text-primary',
          day_outside:
            'day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground',
          day_disabled: 'text-muted-foreground opacity-50',
          day_range_middle:
            'aria-selected:bg-accent aria-selected:text-accent-foreground',
          day_hidden: 'invisible',
          button: '!rounded-full text-xs h-8 w-8',
          ...classNames,
        }}
        formatters={{
          formatWeekdayName: day => {
            return WEEKDAY_NAMES[day.getDay()].substring(0, 3)
          },
        }}
        month={selectedDate}
        onMonthChange={setSelectedDate}
        components={{
          Dropdown: ({ ...props }) => {
            return (
              <div>
                {props['aria-label'] === 'Month: ' ? (
                  <div
                    className="flex flex-row items-center"
                    onClick={() => setView('month')}>
                    <div className="font-medium">{monthHeader}</div>
                    <ChevronDown className="h-4 w-5" color="#8D919F" />
                  </div>
                ) : (
                  <div
                    className="flex flex-row items-center"
                    onClick={() => setView('year')}>
                    <div className="font-medium">{headerYear}</div>
                    <ChevronDown className="h-4 w-5" color="#8D919F" />
                  </div>
                )}
              </div>
            )
          },
          IconLeft: ({ className, ...props }) => (
            <ChevronLeft className={cn('!h-5 !w-5', className)} {...props} />
          ),
          IconRight: ({ className, ...props }) => (
            <ChevronRight className={cn('!h-5 !w-5', className)} {...props} />
          ),
        }}
        {...props}
      />

      <div className="flex flex-row justify-center">
        <Button variant="plain" className="calendar-button" onClick={onCancel}>
          Cancel
        </Button>
        <Button className="calendar-button" onClick={onConfirm}>
          {confirmText}
        </Button>
      </div>
    </>
  )
}
CalendarView.displayName = 'CalendarView'

export { CalendarView }
