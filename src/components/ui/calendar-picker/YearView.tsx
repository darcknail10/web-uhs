/*
 * Created Date: February 27th 2025, 1:05:38 am
 * Author: Cathrina Esquejo (cesquejo@yondu.com)
 * Last Modified: February 27th 2025, 1:54:16 pm
 * Modified By: Cathrina Esquejo (cesquejo@yondu.com)
 */
import React, { useMemo, useState } from 'react'
import { addYears } from 'date-fns'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import { Button } from '../button'

export type YearViewProps = {
  selectedDate: Date
  onCancel: () => void
  onSelect: (_value: string) => void
}

export type YearItem = {
  item: string
  index: number
}

const YearView = ({ selectedDate, onCancel, onSelect }: YearViewProps) => {
  const [selectedYear, setSelectedYear] = useState<Date>(
    selectedDate ?? new Date(),
  )
  const headerYear = selectedDate.getFullYear()
  const endYear = addYears(new Date(), 10)
  const lastYear = endYear.getFullYear()

  const yearsArray = useMemo(() => {
    const yearList: string[] = []
    const currentDate = new Date()
    let startYear = currentDate.getFullYear()
    const endYear = addYears(currentDate, 10).getFullYear()
    while (startYear <= endYear) {
      yearList.push((startYear++).toString())
    }
    yearList.push(''.toString())
    return yearList
  }, [])

  const handleYearClick = (year: string) => {
    const newDate = new Date(selectedYear.setFullYear(Number(year)))
    setSelectedYear(newDate)
  }

  const handleSelectYear = () => {
    if (selectedYear) onSelect(selectedYear.getFullYear().toString())
  }

  const renderYear = ({ item, index }: YearItem) => {
    const isSelected = selectedYear.getFullYear().toString() === item
    return (
      <Button
        variant="plain"
        key={`year${index}`}
        className={`hover:no-underline capitalize hover:cursor-pointer body-regular rounded-lg text-center text-black ${isSelected && 'bg-primary text-white'}`}
        onClick={() => handleYearClick(item)}>
        {item}
      </Button>
    )
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-row items-center justify-between my-3 px-4">
        <ChevronLeft className="!h-5 !w-5" color="#E0E2E9" />
        <div>
          {headerYear}-{lastYear}
        </div>
        <ChevronRight className="!h-5 !w-5" color="#E0E2E9" />
      </div>

      <div className="grid grid-cols-3 gap-y-3 gap-x-1 px-3">
        {yearsArray.map((item, index) => renderYear({ item, index }))}
      </div>

      <div className="flex flex-row justify-center mt-2">
        <Button variant="plain" className="calendar-button" onClick={onCancel}>
          Cancel
        </Button>
        <Button className="calendar-button" onClick={handleSelectYear}>
          Select
        </Button>
      </div>
    </div>
  )
}

export default YearView
