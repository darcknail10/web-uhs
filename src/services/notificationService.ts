import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.NOTIFICATION)
const apiNotif: AxiosInstance = apiConnector.api

const dokiNotifApiConnector: ApiConnector = new ApiConnector(API_MODE.BASE)
const dokiNotifApi: AxiosInstance = dokiNotifApiConnector.api

export const getNotifications = async (
  userId: string,
  doctorCode?: string,
): Promise<UserNotificationResponseType[] | DokiNotificationResponseType[]> => {
  try {
    // user is logged-in in DOKi
    if (doctorCode) {
      const { data } = await dokiNotifApi.get(
        `${ENDPOINT.NOTIFICATION}/${doctorCode}`,
      )
      return data.data || []
    }

    const { data } = await apiNotif.get(`${endpoints.NOTIFICATION}/${userId}`)
    return data
  } catch (error) {
    console.error('Get Notification Services error: ', error)
    return []
  }
}

export const markAsRead = async (notificationId: number) => {
  try {
    const result = await apiNotif.post(
      endpoints.READ_NOTIFICATION,
      notificationId,
    )
    return result
  } catch (error) {
    console.error('Mark as Read Notification service error:', error)
    return null
  }
}

export const markAsReadDokiNotification = async (
  notificationId: string,
): Promise<DokiNotificationDataType | null> => {
  try {
    const { data } = await dokiNotifApi.patch(
      `${ENDPOINT.NOTIFICATION_READ}/${notificationId}`,
    )
    return data
  } catch (error) {
    console.error('Mark as Read DOKi Notification error:', error)
    return null
  }
}
