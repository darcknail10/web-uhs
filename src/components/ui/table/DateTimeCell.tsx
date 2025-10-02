/*
 * Created Date: September 11th 2025, 4:59:04 pm
 * Author: Paolo Manlangit (pmanlangit@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

interface DateTimeCellProps {
  value?: string | Date
}

const DateTimeCell: React.FC<DateTimeCellProps> = ({ value }) => {
  const date = value ? new Date(value) : undefined
  return (
    <div className="text-textPrimary">
      <p>{date ? formatDateTime(date, DATETIME_FORMAT.SHORTMONTHNAME) : ''}</p>
      <p>{date ? formatDateTime(date, DATETIME_FORMAT.HOUR_12) : ''}</p>
    </div>
  )
}

export default DateTimeCell
