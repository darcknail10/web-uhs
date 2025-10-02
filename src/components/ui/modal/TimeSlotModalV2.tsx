/*
 * Created Date: January 30th 2025, 1:11:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 21st 2025, 12:44:49 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { FC, ReactNode, useState } from 'react'
import clsx from 'clsx'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

interface ITimeSlotModalProps extends IModalProps {
  setTime: (_value: Option) => void
  selectedDate: Date
  timeSlots?: Option[]
  onTimeSlotConfirmed?: () => void
  onCancel?: () => void
  isLoading?: boolean
}

const TimeSlotModal: FC<ITimeSlotModalProps> = ({
  isOpen,
  onClose,
  setTime,
  selectedDate,
  timeSlots,
  onTimeSlotConfirmed,
  onCancel,
  isLoading,
}): ReactNode | null => {
  const [selectedTime, setSelectedTime] = useState<Option>({
    label: '',
    value: '',
  })

  if (!isOpen) {
    return null
  }

  const handleSelectTime = () => {
    if (selectedTime?.value) {
      setTime(selectedTime)
      onClose()
      onTimeSlotConfirmed?.()
    }
  }

  const handleBackClick = () => {
    onCancel?.()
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
        <div className="py-4">
          <h5 className="mb-3">Select Time</h5>
          {isLoading ? (
            <div className="self-center mt-4 w-full h-full flex justify-center items-center">
              <Loader2 className="animate-spin" />
            </div>
          ) : (
            <div className="group cursor-auto">
              {timeSlots?.length === 0 ? (
                <div className="flex text-center w-full bg-red p-2 rounded-md">
                  <p className="w-full text-gray-500">No available slot</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 w-full h-full overflow-y-auto">
                  {timeSlots?.map(item => (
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
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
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
