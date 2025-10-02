/*
 * Created Date: July 3rd 2025, 5:25:42 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 27th 2025, 10:59:20 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import clsx from 'clsx'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

interface IProgressNotesCardHeaderProps {
  dayNumber: number
  date: string
  numberOfApprovedNotes: number
  totalNumberOfNotes: number
}

const ForApprovalBadge: React.FC = (): ReactNode => (
  <Badge className="bg-rescheduleYellow text-textPrimary font-normal text-[10px] px-2 py-1 h-5">
    For Approval
  </Badge>
)

const ProgressNotesCardHeader: React.FC<IProgressNotesCardHeaderProps> = ({
  dayNumber,
  date,
  numberOfApprovedNotes,
  totalNumberOfNotes,
}): ReactNode => {
  const formattedDate: string = formatDateTime(
    new Date(date),
    DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
  )
  const isForApproval: boolean = numberOfApprovedNotes !== totalNumberOfNotes

  return (
    <div className="flex justify-between pb-2 border-b border-b-stroke w-full">
      <div className="flex flex-col gap-1 items-start">
        <p className="body-semibold">{`Day #${dayNumber}`}</p>
        <p className="bodysub-regular">
          <span className="text-secondary">{formattedDate} | </span>
          <span className={clsx({ 'text-red-500': isForApproval })}>
            {numberOfApprovedNotes} of {totalNumberOfNotes}
          </span>
        </p>
      </div>
      {isForApproval && <ForApprovalBadge />}
    </div>
  )
}

export default ProgressNotesCardHeader
