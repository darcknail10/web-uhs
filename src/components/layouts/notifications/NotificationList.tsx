import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import NotificationCard from '@/components/ui/card/NotificationCard'
import NotificationEmptyState from '@/components/ui/placeholder/NotificationEmptyState'
import { useNotification } from '@/context/NotificationProvider'
import { redirectByServiceType } from '@/lib/utils'
import { markAsRead } from '@/services/notificationService'

interface INotificationCard {
  hasNotification: boolean
  notification: UserNotificationResponseType[]
}

const NotificationList: React.FC<INotificationCard> = ({
  hasNotification,
  notification,
}): ReactNode => {
  const router: NextRouter = useRouter()

  const { refreshNotifications } = useNotification()!
  const onHandleNotifClick = async (order: UserNotificationResponseType) => {
    try {
      await markAsRead(order.id)
      await refreshNotifications()

      const redirectPath: string = redirectByServiceType(
        order.serviceType,
        order.requestId,
      )
      if (redirectPath) {
        router.push({ pathname: redirectPath })
      }
    } catch (error) {
      console.error('Failed to mark as read:', error)
    }
  }

  return (
    <div className="w-full">
      {hasNotification ? (
        <div className="flex flex-col gap-2">
          {notification.map(notif => (
            <NotificationCard
              onClick={() => onHandleNotifClick(notif)}
              key={notif.id}
              {...notif}></NotificationCard>
          ))}
        </div>
      ) : (
        <div className="w-full p-5 flex flex-col text-center justify-center">
          <NotificationEmptyState />
        </div>
      )}
    </div>
  )
}

export default NotificationList
