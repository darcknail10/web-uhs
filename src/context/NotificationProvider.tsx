/*
 * Created Date: July 25th 2025, 11:56:54 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 28th 2025, 11:37:12 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { createContext, useContext, useEffect, useState } from 'react'
import { NOTIFICATION_STATUS } from '@/fixtures/doki'
import { getNotifications } from '@/services/notificationService'
import useAuthStore from '@/state/useAuthStore'

type NotificationContextType = {
  hasUnread: boolean
  setHasUnread: React.Dispatch<React.SetStateAction<boolean>>
  notificationList:
    | UserNotificationResponseType[]
    | DokiNotificationResponseType[]
  setNotificationList: React.Dispatch<
    React.SetStateAction<
      UserNotificationResponseType[] | DokiNotificationResponseType[]
    >
  >
  refreshNotifications: () => Promise<void>
  unreadCount: number
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>
}
const NotificationContext = createContext<NotificationContextType | null>(null)

export const NotificationProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [hasUnread, setHasUnread] = useState<boolean>(false)
  const [unreadCount, setUnreadCount] = useState<number>(0)
  const [notificationList, setNotificationList] = useState<
    UserNotificationResponseType[] | DokiNotificationResponseType[]
  >([])
  const { user } = useAuthStore()

  const fetchNotification = async () => {
    if (!user?.patientId) return
    try {
      const { patientId, doctorCode } = user
      const data:
        | UserNotificationResponseType[]
        | DokiNotificationResponseType[] = await getNotifications(
        patientId,
        doctorCode,
      )

      if (doctorCode) {
        const callbackFunction = (item: DokiNotificationResponseType) =>
          (item as DokiNotificationResponseType).status ===
          NOTIFICATION_STATUS.UNREAD

        setHasUnread(
          (data as DokiNotificationResponseType[]).some(callbackFunction),
        )
        setUnreadCount(
          (data as DokiNotificationResponseType[]).filter(callbackFunction)
            .length,
        )
      } else {
        setHasUnread(
          data.some(a => !(a as UserNotificationResponseType).isRead),
        )
      }

      setNotificationList(data)
    } catch (error) {
      console.error('Error fetching notifications:', error)
      setNotificationList([])
    }
  }

  useEffect(() => {
    fetchNotification()
  }, [user?.patientId])

  return (
    <NotificationContext.Provider
      value={{
        hasUnread,
        setHasUnread,
        notificationList,
        setNotificationList,
        refreshNotifications: fetchNotification,
        unreadCount,
        setUnreadCount,
      }}>
      {children}
    </NotificationContext.Provider>
  )
}

export const useNotification = () => useContext(NotificationContext)
