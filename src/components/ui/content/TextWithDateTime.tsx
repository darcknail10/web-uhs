/*
 * Created Date: January 17th 2025, 12:11:12 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: August 6th 2025, 3:11:03 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { FC, JSX } from 'react'
import { APPOINTMENT_STATUS, TRANSACTION_SERVICE_TYPE } from '@/utils/fixtures'

type ShouldDisplayTimeParams = {
  serviceType?: number
  time: string
  status?: string
}

const shouldDisplayTime = ({
  serviceType,
  time,
  status,
}: ShouldDisplayTimeParams): boolean => {
  if (
    [
      TRANSACTION_SERVICE_TYPE.MedicalRecords,
      TRANSACTION_SERVICE_TYPE.PharmacyOrder,
    ].includes(serviceType!)
  ) {
    return false
  }

  if (
    serviceType === TRANSACTION_SERVICE_TYPE.DTRAdmission &&
    status === APPOINTMENT_STATUS.PENDING
  ) {
    return false
  }

  if (!time) {
    return false
  }

  return true
}

const TextWithDateTime: FC<ITextWithDateTimeProps> = ({
  date,
  time,
  additionalSchedules,
  schedulePosBottom,
  serviceType,
  status,
}) => {
  const schedulesCount: JSX.Element | null =
    additionalSchedules > 0 ? (
      <p className="text-gray-500 text-xs">{`+ ${additionalSchedules} schedules`}</p>
    ) : null

  return (
    <div className="flex flex-col">
      <p className="flex items-center gap-1 min-h-[14px] bodysub-regular text-textPrimary">
        <span>{date}</span>
        {shouldDisplayTime({ serviceType, time, status }) && (
          <>
            <span>·</span>
            <span>{time}</span>
          </>
        )}
        {!schedulePosBottom && schedulesCount}
      </p>
      {schedulePosBottom && schedulesCount}
    </div>
  )
}

export default TextWithDateTime
