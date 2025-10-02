/*
 * Created Date: February 7th 2025, 10:39:04 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: July 25th 2025, 12:13:16 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import React, { useEffect, useMemo, useState } from 'react'
import ContentContainer from '@/components/layouts/ContentContainer'
import NotificationList from '@/components/layouts/notifications/NotificationList'
import FilterSelection from '@/components/ui/tab/FilterSelection'
import { useNotification } from '@/context/NotificationProvider'
import { subscribeToNotifications } from '@/services/signalRService'
import {
  NOTIF_TYPE_LIST,
  NOTIFICATION_TYPES,
  notifTypes,
} from '@/utils/fixtures'

const Notifications = () => {
  const [selectedTab, setSelectedTab] = useState<string>(notifTypes.ALL)
  const { notificationList, setNotificationList, refreshNotifications } =
    useNotification()!

  useEffect(() => {
    refreshNotifications()
    const receivedNotificationUpdate = (data: UserNotificationResponseType) => {
      if (data.id) {
        setNotificationList((prev: UserNotificationResponseType[]) => [
          ...prev,
          data,
        ])
      }
    }
    const unsubscribe = subscribeToNotifications(receivedNotificationUpdate)
    return () => {
      unsubscribe()
    }
  }, [])

  const filteredNotifications = useMemo(() => {
    return notificationList
      .filter(item => {
        if (selectedTab === notifTypes.REMINDER) {
          return !NOTIFICATION_TYPES.includes(item.type)
        } else if (selectedTab === notifTypes.ANNOUNCEMENT) {
          return NOTIFICATION_TYPES.includes(item.type)
        }
        return true
      })
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
  }, [notificationList, selectedTab])

  return (
    <ContentContainer
      title="Notifications"
      hasTitleButton={false}
      className="w-[560px]">
      <FilterSelection
        selectionOptions={NOTIF_TYPE_LIST}
        activeSelection={selectedTab}
        onSelect={setSelectedTab}
      />
      <NotificationList
        hasNotification={filteredNotifications.length > 0}
        notification={filteredNotifications}
      />
    </ContentContainer>
  )
}

export default Notifications
