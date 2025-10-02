/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Thursday January 2nd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 2nd 2025, 7:33:55 pm
 * ---------------------------------------------
 */

import React, { FC } from 'react'
import { Calendar as CalendarIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Divider from '@/components/ui/custom/Divider'

interface IScheduleSelectionProps {
  calendarController: React.ReactNode
  timeController: React.ReactNode
  onCancel?: VoidFunctionType
  onSubmit?: VoidFunctionType
}

const ScheduleSelection: FC<IScheduleSelectionProps> = ({
  calendarController,
  timeController,
  onCancel = () => {},
  onSubmit = () => {},
}) => {
  return (
    <div className="w-full p-5 bg-white rounded-lg flex-col justify-start items-start gap-4 inline-flex">
      <div className="self-stretch justify-start items-center gap-2 inline-flex">
        <CalendarIcon size={20} />
        <h4 className="text-[#152536]">Schedule Selection</h4>
      </div>
      <Divider />
      <div className="gap-4 inline-flex">
        <div className="flex-col gap-4 inline-flex pl-2.5 pr-8">
          <div className="flex-col inline-flex">
            <h5 className="text-[#152536] py-[3px]">Select Date</h5>
            <label className="py-[3px]">Select your preferred date</label>
          </div>
          {calendarController}
        </div>
        {timeController}
      </div>
      <Divider />
      <div className="w-full justify-end items-start gap-2.5 inline-flex">
        <Button variant="secondary" onClick={onCancel}>
          CANCEL
        </Button>
        <Button onClick={onSubmit}>SUBMIT</Button>
      </div>
    </div>
  )
}

export default ScheduleSelection
