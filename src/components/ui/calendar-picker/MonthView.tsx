/*
 * Created Date: February 27th 2025, 1:03:24 am
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: February 27th 2025, 1:55:48 pm
 * Modified By: Joshua Ramos (jramos@yondu.com)
 */

/*
 * Bug Fix Note:
 * Fixed an issue where the default selected month was always returning incorrect month
 * when no month was clicked before pressing "Select".
 * The issue was caused by mutating the Date object using setMonth, which updated the original object.
 * Refactored the component to track selected month using index (selectedMonthIndex)
 * to preserve the correct default selection logic.
 */
import React, { useMemo, useState } from 'react'
import { addYears, isSameYear } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '../button'

export type MonthViewProps = {
  selectedDate: Date
  onCancel: () => void
  onSelect: (_value: number) => void
  onPreviousMonth: () => void
  onNextMonth: () => void
}

export type MonthItem = {
  item: string
  index: number
}

const MonthView = ({
  selectedDate,
  onCancel,
  onSelect,
  onPreviousMonth,
  onNextMonth,
}: MonthViewProps) => {
  const [selectedMonthIndex, setSelectedMonthIndex] = useState<number>(
    selectedDate.getMonth(),
  )

  const months = [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ]

  const handleMonthClick = (month: number) => {
    setSelectedMonthIndex(month)
  }

  const handleSelectMonth = () => {
    onSelect(selectedMonthIndex)
  }

  const previousDisabledState = useMemo(() => {
    return isSameYear(selectedDate, new Date())
  }, [selectedDate])

  const nextDisabledState = useMemo(() => {
    const endYear = addYears(new Date(), 10)
    return isSameYear(selectedDate, endYear)
  }, [selectedDate])

  const renderMonth = ({ item, index }: MonthItem) => {
    const isSelected: boolean = selectedMonthIndex === index
    const itemDate: Date = new Date(selectedDate.getFullYear(), index)
    const comparedDate: Date = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
    )
    const isDisabled: boolean = itemDate < comparedDate

    return (
      <Button
        variant="plain"
        key={`month${index}`}
        className={`hover:no-underline capitalize hover:cursor-pointer body-regular rounded-lg text-center ${isSelected ? 'bg-primary text-white' : isDisabled ? 'text-grey-500' : 'text-black'}`}
        disabled={isDisabled}
        onClick={() => handleMonthClick(index)}>
        {item}
      </Button>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row items-center justify-between my-3 px-4">
        <Button
          variant="link"
          size="sm"
          className="bg-transparent hover:bg-transparent hover:no-underline"
          disabled={previousDisabledState}
          onClick={onPreviousMonth}>
          <ChevronLeft
            className={`!h-5 !w-5 ${previousDisabledState ? 'stroke-slate-500' : 'stroke-black'}`}
          />
        </Button>
        <div>{selectedDate.getFullYear()}</div>
        <Button
          variant="link"
          size="sm"
          className="bg-transparent hover:bg-transparent hover:no-underline"
          disabled={nextDisabledState}
          onClick={onNextMonth}>
          <ChevronRight
            className={`!h-5 !w-5 ${nextDisabledState ? 'stroke-slate-500' : 'stroke-black'}`}
          />
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-y-3 gap-x-1 px-3">
        {months.map((item, index) => renderMonth({ item, index }))}
      </div>

      <div className="flex flex-row justify-center mt-2">
        <Button variant="plain" className="calendar-button" onClick={onCancel}>
          Cancel
        </Button>
        <Button className="calendar-button" onClick={handleSelectMonth}>
          Select
        </Button>
      </div>
    </div>
  )
}

export default MonthView
