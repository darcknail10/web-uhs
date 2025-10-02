import { ReactNode } from 'react'
import Image from 'next/image'
import check from '@/public/images/green-circle-check.svg'
import pickup from '@/public/images/order-pickup.svg'
import processing from '@/public/images/order-processing.svg'
import submitted from '@/public/images/order-submitted.svg'
import warning from '@/public/images/red-circle-warning.svg'
import calendar from '@/public/images/request-reschedule.svg'
import { getElapsedTime } from '@/utils/datetimeHelper'
import { REMINDER_TYPES } from '@/utils/fixtures'

import { Card, CardContent } from '../card'

const NotificationCard: React.FC<
  UserNotificationResponseType & { onClick: () => void }
> = ({ title, message, type, createdAt, onClick }): ReactNode => {
  const getIcon = (type: string) => {
    return (
      <div>
        {REMINDER_TYPES.APPROVED.includes(type) && (
          <Image src={check} alt="" width={25} height={25} />
        )}
        {REMINDER_TYPES.DISAPPROVED.includes(type) && (
          <Image src={warning} alt="" width={25} height={25} />
        )}
        {REMINDER_TYPES.READY.includes(type) && (
          <Image src={pickup} alt="" width={25} height={25} />
        )}
        {REMINDER_TYPES.PENDING.includes(type) && (
          <Image src={processing} alt="" width={25} height={25} />
        )}
        {REMINDER_TYPES.SUBMITTED.includes(type) && (
          <Image src={submitted} alt="" width={25} height={25} />
        )}
        {REMINDER_TYPES.RESCHEDULED.includes(type) && (
          <Image src={calendar} alt="" width={25} height={25} />
        )}
      </div>
    )
  }
  return (
    <Card onClick={onClick} className="flex">
      <CardContent className="flex p-3 w-full gap-2">
        {getIcon(type)}
        <div className="flex flex-col max-w-[90%]">
          <span
            className={`font-extrabold ${
              REMINDER_TYPES.DISAPPROVED.includes(type)
                ? 'text-red-500'
                : 'text-primary'
            }`}>
            {title}
          </span>
          <span className="text-sm whitespace-pre-line">{message}</span>
          <span className="text-xs text-grey-500">
            {getElapsedTime(new Date(createdAt))}
          </span>
        </div>
      </CardContent>
    </Card>
  )
}

export default NotificationCard
