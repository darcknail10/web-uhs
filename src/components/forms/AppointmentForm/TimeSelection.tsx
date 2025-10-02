/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 2nd 2025, 3:30:05 pm
 * ---------------------------------------------
 */

import React, { FC } from 'react'
import RadioChipGroup from '@/components/ui/input/RadioChipGroup'

interface ITimeSelectionProps {
  value?: string
  onChange?: (_value: string) => void
}

const TimeSelection: FC<ITimeSelectionProps> = ({ value, onChange }) => {
  const morningTimeOptions = [
    { value: '07:00 AM', label: '07:00 AM' },
    { value: '08:00 AM', label: '08:00 AM' },
    { value: '09:00 AM', label: '09:00 AM' },
    { value: '10:00 AM', label: '10:00 AM' },
    { value: '11:00 AM', label: '11:00 AM' },
  ]

  const afternoonTimeOptions = [
    { value: '12:00 PM', label: '12:00 PM' },
    { value: '01:00 PM', label: '01:00 PM' },
    { value: '02:00 PM', label: '02:00 PM' },
    { value: '03:00 PM', label: '03:00 PM' },
    { value: '04:00 PM', label: '04:00 PM' },
  ]

  return (
    <div className="flex-col gap-4 inline-flex px-2.5">
      <div className="flex-col inline-flex">
        <h5 className="text-[#152536] py-[3px]">Select Time</h5>
        <label className="py-[3px]">Select your preferred time</label>
      </div>
      <div className="flex-col gap-2.5 inline-flex">
        <h5 className="text-[#152536] py-[3px]">Morning</h5>
        <div className="flex-row inline-flex gap-1">
          <RadioChipGroup
            options={morningTimeOptions}
            value={value}
            onChange={onChange}
          />
        </div>
      </div>
      <div className="flex-col gap-2.5 inline-flex">
        <h5 className="text-[#152536] py-[3px]">Afternoon</h5>
        <div className="flex-row inline-flex gap-1">
          <RadioChipGroup
            options={afternoonTimeOptions}
            value={value}
            onChange={onChange}
          />
        </div>
      </div>
    </div>
  )
}

export default TimeSelection
