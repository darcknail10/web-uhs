/*
 * Created Date: January 17th 2025, 4:51:49 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 9th 2025, 3:42:57 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC } from 'react'
import { APPOINTMENT_STATUS, BADGE_STATUS_COLOR } from '@/utils/fixtures'

const formatStatus = (input: string): string => {
  const hasSpaces = /[A-Z]\s+[A-Z]/.test(input)

  if (hasSpaces) {
    return input
  }

  if (input === APPOINTMENT_STATUS.PENDING_CONFIRMATION) {
    return input.replace(/^Pending \(|\)$/g, '')
  }

  return input.replace(/([a-z])([A-Z])/g, '$1 $2')
}

const getStatusColor = (status: string) => {
  switch (status) {
    case APPOINTMENT_STATUS.PENDING:
    case APPOINTMENT_STATUS.ORDER_SUBMITTED:
    case APPOINTMENT_STATUS.ORDER_PROCESSING:
      return BADGE_STATUS_COLOR.ORANGE
    case APPOINTMENT_STATUS.RESCHEDULED:
    case APPOINTMENT_STATUS.RESERVED:
      return BADGE_STATUS_COLOR.YELLOW
    case APPOINTMENT_STATUS.COMPLETED:
    case APPOINTMENT_STATUS.ORDER_COMPLETED:
    case APPOINTMENT_STATUS.PAYMENT_SUCCESS:
      return BADGE_STATUS_COLOR.TEAL
    case APPOINTMENT_STATUS.CANCELLED:
    case APPOINTMENT_STATUS.ORDER_CANCELLED:
    case APPOINTMENT_STATUS.PAYMENT_FAILED:
      return BADGE_STATUS_COLOR.GRAY
    case APPOINTMENT_STATUS.ORDER_READY_FOR_PICKUP:
    case APPOINTMENT_STATUS.PENDING_CONFIRMATION:
    case APPOINTMENT_STATUS.PENDING_CONFIRMATION.replace(
      /^Pending \(|\)$/g,
      '',
    ):
    case APPOINTMENT_STATUS.PENDING_PAYMENT:
    case APPOINTMENT_STATUS.APPROVED:
    case APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT:
    case APPOINTMENT_STATUS.PROCESSING:
      return BADGE_STATUS_COLOR.BLUE
    case APPOINTMENT_STATUS.DISAPPROVED:
      return BADGE_STATUS_COLOR.BLACK
    default:
      return BADGE_STATUS_COLOR.ORANGE
  }
}

const AppointmentStatusBadge: FC<IAppointmentStatusBadgeProps> = ({
  status,
}) => {
  const appointmentStatus = formatStatus(status)
  const backgroundColor = getStatusColor(appointmentStatus)

  return (
    <span
      className="px-2 py-1 caption-regular text-white rounded-lg max-h-6"
      style={{ backgroundColor }}>
      {appointmentStatus}
    </span>
  )
}

export default AppointmentStatusBadge
