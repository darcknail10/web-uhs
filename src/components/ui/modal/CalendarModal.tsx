/*
 * Created Date: January 30th 2025, 1:11:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 24th 2025, 10:45:22 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import {
  Dispatch,
  FC,
  ReactNode,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from 'react'
import { addYears, isBefore, subYears } from 'date-fns'
import { CalendarView } from '@/components/ui/calendar-picker/CalendarView'
import { currentFullDate } from '@/utils/datetimeHelper'

import MonthView from '../calendar-picker/MonthView'
import YearView from '../calendar-picker/YearView'

interface ICalendarModalProps extends IModalProps {
  setDate: Dispatch<SetStateAction<Date | undefined>>
  date?: Date
  minDate?: Date
  setChange?: () => void
  confirmText?: string
  onTempDateChange?: (_value: Date) => void
  disabledDates?: Date[]
  hasError?: boolean
}

const CalendarModal: FC<ICalendarModalProps> = ({
  isOpen,
  onClose,
  setDate,
  minDate = new Date(),
  date,
  disabledDates,
  onTempDateChange,
  hasError = false,
  setChange = () => {},
  confirmText = 'Confirm',
}): ReactNode | null => {
  const [selectedDate, setSelectedDate] = useState<Date>(date ?? new Date())
  const tempYearRef = useRef<number>(currentFullDate().year)
  const tempMonthRef = useRef<number>(currentFullDate().month)
  const [view, setView] = useState<string>('date')
  useEffect(() => {
    const newDate = new Date(
      tempYearRef.current,
      tempMonthRef.current,
      selectedDate.getDate(),
    )
    if (view === 'date') {
      setSelectedDate(newDate)
      onTempDateChange?.(newDate)
    }
  }, [view])

  useEffect(() => {
    if (isOpen && date) {
      const checkedDate: Date = isNaN(date.getTime()) ? new Date() : date
      setSelectedDate(checkedDate)
    }
    return () => {
      setSelectedDate(new Date())
      tempMonthRef.current = currentFullDate().month
      tempYearRef.current = currentFullDate().year
    }
  }, [isOpen])

  if (!isOpen) {
    return null
  }

  const handleSelectDate = () => {
    if (hasError) return
    setTimeout(() => {
      setChange()
    }, 1000)
    if (selectedDate) {
      setDate(selectedDate)
    }
    handleCancelClick()
  }

  const handleCancelClick = (value?: boolean) => {
    setView('date')
    onClose(value)
  }

  const handleSelectMonth = (month: number) => {
    tempMonthRef.current = month
    setView('date')
  }

  const handleSelectYear = (year: string) => {
    tempYearRef.current = Number(year)
    setView('month')
  }

  const handlePreviousMonth = () => {
    const newDate = subYears(selectedDate, 1)
    setSelectedDate(newDate)
    onTempDateChange?.(newDate)
    tempYearRef.current = newDate.getFullYear()
  }

  const handleNextMonth = () => {
    const newDate = addYears(selectedDate, 1)
    setSelectedDate(newDate)
    onTempDateChange?.(newDate)
    tempYearRef.current = newDate.getFullYear()
  }
  const currentYear = new Date().getFullYear()
  const fromYear = currentYear - 10
  const toYear = currentYear + 30

  const isDateDisabled = (date: Date): boolean => {
    const currentDate = (d: Date) =>
      new Date(d.getFullYear(), d.getMonth(), d.getDate())
    const d = currentDate(date)
    const min = currentDate(minDate)
    return (
      isBefore(d, min) ||
      (disabledDates ?? []).some(
        disabled => currentDate(disabled).toDateString() === d.toDateString(),
      )
    )
  }
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
      <div className="flex flex-col bg-white p-4 rounded-lg">
        <h5 className="capitalize px-2">Select {view}</h5>
        {view === 'date' && (
          <CalendarView
            as="calendar"
            mode="single"
            selected={selectedDate}
            onSelect={date => {
              if (date && !isDateDisabled(date)) {
                setSelectedDate(date)
              }
            }}
            className="border-0"
            captionLayout="dropdown-buttons" // Enables dropdowns for month & year
            fromYear={fromYear} // Define range
            toYear={toYear}
            disabled={
              hasError
                ? () => true
                : [...(disabledDates ?? []), { before: minDate }]
            }
            setView={setView}
            onCancel={() => handleCancelClick(true)}
            onConfirm={() => {
              if (!isDateDisabled(selectedDate)) {
                handleSelectDate()
              }
            }}
            selectedDate={selectedDate}
            month={selectedDate}
            onMonthChange={newDate => {
              setSelectedDate(newDate)
              onTempDateChange?.(newDate)
            }}
            setSelectedDate={setSelectedDate}
            confirmText={confirmText}
          />
        )}
        {view === 'month' && (
          <MonthView
            selectedDate={selectedDate}
            onSelect={handleSelectMonth}
            onCancel={handleCancelClick}
            onPreviousMonth={handlePreviousMonth}
            onNextMonth={handleNextMonth}
          />
        )}
        {view === 'year' && (
          <YearView
            selectedDate={selectedDate}
            onSelect={handleSelectYear}
            onCancel={handleCancelClick}
          />
        )}
      </div>
    </div>
  )
}

export default CalendarModal
