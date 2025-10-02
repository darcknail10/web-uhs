/*
 * Created Date: January 30th 2025, 1:11:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 27th 2025, 2:32:16 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC, ReactNode, useState } from 'react'
import clsx from 'clsx'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

import SkeletonTimePickerModal from '../loader/SkeletonTimePickerModal'

interface ITimeSlotModalProps extends IModalProps {
  setTime: (_value: Option) => void
  selectedDate: Date
  timeSlots?: Option[]
  loading?: boolean
}

const TimeSlotModal: FC<ITimeSlotModalProps> = ({
  isOpen,
  onClose,
  setTime,
  selectedDate,
  timeSlots,
  loading = false,
}): ReactNode | null => {
  const [selectedTime, setSelectedTime] = useState<Option>({
    label: '',
    value: '',
  })

  if (!isOpen) {
    return null
  }

  const handleSelectTime = () => {
    setTime(selectedTime)
    onClose()
  }

  const handleBackClick = () => {
    onClose()
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-10">
      <div className="flex flex-col bg-background p-4 rounded-md">
        <h5 className="text-textPrimary mb-2">Selected Date</h5>
        <div className="h5-regular text-primaryIcon">
          {formatDateTime(
            selectedDate,
            `${DATETIME_FORMAT.MONTHNAME_DAY_YEAR} (E)`,
          )}
        </div>
        {loading ? (
          <SkeletonTimePickerModal />
        ) : (
          <div className="py-4">
            <h5 className="mb-3">Select Time</h5>
            <div className="group cursor-auto">
              <div className="grid grid-cols-2 gap-2 w-full h-full overflow-y-auto">
                {timeSlots?.map(item => {
                  return (
                    <button
                      key={item.label}
                      onClick={() => setSelectedTime(item)}
                      className={clsx(
                        'border body-regular bg-grey-50 h-[50px] border-grey-500 text-[#444C66] rounded-md justify-center items-center py-2 px-2',
                        {
                          'bg-secondary border-2 border-primaryIcon':
                            item.value === selectedTime?.value,
                        },
                      )}>
                      {item.label}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-row justify-center mt-4">
          <Button
            variant="plain"
            className="calendar-button"
            onClick={handleBackClick}>
            Back
          </Button>
          <Button className="calendar-button" onClick={handleSelectTime}>
            Confirm
          </Button>
        </div>
      </div>
    </div>
  )
}

export default TimeSlotModal
