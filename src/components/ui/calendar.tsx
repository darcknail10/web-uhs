import * as React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DayPicker } from 'react-day-picker'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { WEEKDAY_NAMES } from '@/utils/fixtures'

export type CalendarProps = React.ComponentProps<typeof DayPicker> & {
  as: 'date-picker' | 'calendar'
}

function Calendar({
  as = 'date-picker',
  className,
  classNames,
  showOutsideDays = false,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        root: `${as === 'calendar' ? 'border border-primary rounded-none' : ''} bg-white`,
        months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
        month: 'space-y-4',
        caption_dropdowns: 'flex flex-row justify-center items-center gap-3',
        dropdown:
          'text-center text-black text-base font-bold tracking-wide custom-select focus-visible:outline-none',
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
        head_row: 'flex',
        head_cell:
          'text-black/40 flex justify-center items-center rounded-md h-9 w-9 font-normal text-[0.8rem]',
        row: 'flex w-full',
        cell: 'h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
        day: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-9 w-9 p-0 font-normal aria-selected:opacity-100',
        ),
        day_range_end: 'day-range-end',
        day_selected:
          'bg-primary text-white hover:bg-primary hover:text-white focus:bg-primary focus:text-primary-foreground',
        day_today: 'bg-accent text-accent-foreground',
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
      components={{
        IconLeft: ({ className, ...props }) => (
          <ChevronLeft className={cn('!h-5 !w-5', className)} {...props} />
        ),
        IconRight: ({ className, ...props }) => (
          <ChevronRight className={cn('!h-5 !w-5', className)} {...props} />
        ),
      }}
      {...props}
    />
  )
}
Calendar.displayName = 'Calendar'

export { Calendar }
