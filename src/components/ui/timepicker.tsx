/*
 * Created Date: February 12th 2025, 5:57:45 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: March 6th 2025, 11:24:05 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { useState } from 'react'
import clsx from 'clsx'
import { isUndefined } from 'lodash'
import ModalLayout from '@/components/layouts/ModalLayout'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'

import { Button } from './button'

type PropsDataType = {
  onSelected: (_value: number) => void
  selectedTime: number
  selectedDate: string | undefined
  isVisible: boolean
  timeSlots: TimeSlotPickerProps[]
  showConfirmButton?: boolean
  showBackButton?: boolean
  onConfirm?: (_value: number) => void
  onCancel?: () => void
  confirmButtonText?: string
  cancelButtonText?: string
}

const TimePickerModal = ({
  onSelected,
  selectedDate = '-',
  selectedTime,
  isVisible,
  timeSlots,
  showConfirmButton = false,
  showBackButton = false,
  onConfirm,
  onCancel,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Back',
}: PropsDataType): React.ReactNode => {
  const [activeSlot, setActiveSlot] = useState<number>(selectedTime)

  const handleSlotSelect = (slot: number) => {
    setActiveSlot(slot)

    if (!showConfirmButton) {
      onSelected(slot)
    }
  }

  const handleConfirm = () => {
    onSelected(activeSlot)
    onConfirm?.(activeSlot)
  }

  const handleCancel = () => {
    setActiveSlot(0)
    onCancel?.()
  }

  if (!isVisible) {
    return null
  }

  return (
    <ModalLayout className="w-4/12 flex flex-col">
      <div className="h5-bold">Selected Date</div>
      <div className="h5-regular text-primary">
        {!isUndefined(selectedDate) &&
          formatDateTime(new Date(selectedDate), 'MMMM d, yyyy (EEE)')}
      </div>
      <div className="mt-3 h5-bold">Select Time</div>
      <div className="flex flex-wrap justify-between">
        {timeSlots.map(item => (
          <div
            onClick={() => handleSlotSelect(item.timeSlotId)}
            key={item.timeSlotId}
            className="p-2 w-1/2 h-1/3">
            <div
              className={clsx(
                'py-4 rounded-lg border border-primary body-regular flex items-center justify-center p-2 bg-grey-50 hover:bg-light-4 cursor-pointer',
                {
                  '!bg-light-4': item.timeSlotId === activeSlot,
                },
              )}>
              {`${convertMilitaryTimeString(item.startTime)}-${convertMilitaryTimeString(item.endTime)}`}
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-row justify-center mt-4">
        {showBackButton && (
          <Button
            variant="plain"
            className="calendar-button"
            onClick={handleCancel}>
            {cancelButtonText}
          </Button>
        )}
        {showConfirmButton && (
          <Button className="calendar-button" onClick={handleConfirm}>
            {confirmButtonText}
          </Button>
        )}
      </div>
    </ModalLayout>
  )
}

export default TimePickerModal
