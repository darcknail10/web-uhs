/*
 * Created Date: July 25th 2025, 12:12:48 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 31st 2025, 9:31:34 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { differenceInDays } from 'date-fns'
import { Clock4 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import CollapseButton from '@/components/ui/button/CollapseButton'
import { Card, CardHeader } from '@/components/ui/card'
import { useNotification } from '@/context/NotificationProvider'
import { Colors } from '@/fixtures/colors'
import {
  DOCTOR_PORTAL_URL,
  NOTIFICATION_STATUS,
  NOTIFICATION_TYPE,
} from '@/fixtures/doki'
import { markAsReadDokiNotification } from '@/services/notificationService'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

const DokiNotificationCard: React.FC<DokiNotificationDataType> = ({
  _id,
  accountNo,
  messageType,
  message,
  dateTimeSend,
  status,
}: DokiNotificationDataType): ReactNode => {
  const router: NextRouter = useRouter()
  const { refreshNotifications } = useNotification()!
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)

  const formattedMessage: string[] = message.split('\n')

  const getDisplayDate = (): string => {
    const dateDifference: number = differenceInDays(
      new Date(),
      new Date(dateTimeSend),
    )

    if (dateDifference === 1) {
      return 'Yesterday'
    }

    return formatDateTime(
      new Date(dateTimeSend),
      DATETIME_FORMAT.HOUR_12_WITH_LEADING_ZERO,
    )
  }

  const handleRedirect = () => {
    const prefix = getPrefixAccountNo(accountNo)
    const patientDetails =
      prefix == 'IP'
        ? DOCTOR_PORTAL_URL.INPATIENT_DETAILS
        : DOCTOR_PORTAL_URL.ERPATIENT_DETAILS
    switch (messageType) {
      case NOTIFICATION_TYPE.ADMIT:
        router.push(`${patientDetails}/${accountNo}`)
        break
      case NOTIFICATION_TYPE.PF_POST:
      case NOTIFICATION_TYPE.PF:
        router.push(`${patientDetails}/${accountNo}`)
        break
      case NOTIFICATION_TYPE.DX:
        router.push(`${DOCTOR_PORTAL_URL.FINAL_DX_MED_CERT}`)
        break
      case NOTIFICATION_TYPE.APPROVE:
        router.push(`${DOCTOR_PORTAL_URL.DISCHARGE_INSTRUCTIONS}`)
        break
      case NOTIFICATION_TYPE.PROGRESS_NOTES_APPROVAL:
        router.push(`${DOCTOR_PORTAL_URL.PROGRESS_NOTES_HISTORY}`)
        break
      case NOTIFICATION_TYPE.ABSTRACT_APPROVAL:
        router.push(`${DOCTOR_PORTAL_URL.MEDICAL_ABSTRACT}`)
        break
      case NOTIFICATION_TYPE.ER:
        router.push(`${DOCTOR_PORTAL_URL.ERPATIENT}`)
        break
    }
  }

  const handleClick = async () => {
    setIsCollapsed(!isCollapsed)

    // mark notification as "READ" if not yet read
    if (status !== NOTIFICATION_STATUS.READ) {
      await markAsReadDokiNotification(_id)
      await refreshNotifications()
    }
  }

  const getPrefixAccountNo = (code: string) => {
    const match = code.match(/^[A-Z]{2}/)
    return match ? match[0] : ''
  }

  return (
    <Card
      className={clsx({
        'bg-primary-50': status === NOTIFICATION_STATUS.UNREAD,
      })}>
      <CardHeader className="p-4">
        <div className="flex flex-row justify-between items-center border-b border-stroke pb-2">
          <p className="body-semibold text-black">{messageType}</p>
          <div className="flex flex-row gap-2 items-center justify-end">
            <Clock4 fill={Colors.grey} stroke="white" size={14} />
            <p className="bodysub-regular text-secondary">{getDisplayDate()}</p>
            <CollapseButton isCollapsed={isCollapsed} onClick={handleClick} />
          </div>
        </div>
      </CardHeader>

      <div className="flex flex-col bodysub-regular text-secondary px-4 pb-4">
        {isCollapsed ? (
          formattedMessage.map((item: string, index: number) =>
            item ? (
              <p key={`${_id}-${index}`}>{item}</p>
            ) : (
              <br key={`${_id}-${index}`} />
            ),
          )
        ) : (
          <p>
            {message.slice(0, 100)}
            {message.length > 100 && '...'}
          </p>
        )}
        {isCollapsed && (
          <Button
            variant="outline"
            onClick={handleRedirect}
            className="bodysub-bold normal-case w-full mt-4">
            Go to Link
          </Button>
        )}
      </div>
    </Card>
  )
}

export default DokiNotificationCard
