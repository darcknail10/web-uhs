/*
 * Created Date: April 15th 2025, 9:53:18 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: July 23rd 2025, 11:20:14 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { useEffect } from 'react'
import type { AppProps } from 'next/app'
import Head from 'next/head'
import toast, { Toaster } from 'react-hot-toast'
import RootLayout from '@/components/layout'
import { IdleTimeoutProvider } from '@/context/IdleSessionProvider'
import { NotificationProvider } from '@/context/NotificationProvider'
import {
  RemoteConfigProvider,
  useRemoteConfig,
} from '@/context/RemoteConfigProvider'
import { SessionExpiredProvider } from '@/context/SessionExpireProvider'
import { ToastProvider, useToast } from '@/context/ToastProvider'
import { useNotification } from '@/hooks/useNotification'
import { constants } from '@/lib/constants'
import { redirectByServiceType } from '@/lib/utils'
import {
  startSignalRConnection,
  subscribeToNotifications,
} from '@/services/signalRService'
import { REMINDER_TYPES } from '@/utils/fixtures'
import { getGlobalShowModal } from '@/utils/sessionHelper'

import MaintenancePage from './maintenance'

import '@/styles/globals.css'

type AppPropsWithLayout = AppProps & {
  Component: NextPageWithLayout
}

const AppContent = ({ Component, pageProps }: AppPropsWithLayout) => {
  const getLayout =
    Component.getLayout || (page => <RootLayout>{page}</RootLayout>)

  const { isMaintenanceMode } = useRemoteConfig()

  const { showToast } = useToast()

  useNotification()

  useEffect(() => {
    startSignalRConnection(constants.API_NOTIF_HUB)
    const receivedNotificationUpdate = (data: UserNotificationResponseType) => {
      if (data.id) {
        let toastType
        switch (true) {
          case REMINDER_TYPES.APPROVED.includes(data.type):
            toastType = 'check'
            break
          case REMINDER_TYPES.DISAPPROVED.includes(data.type):
            toastType = 'warning'
            break
          default:
            toastType = 'info'
        }

        showToast(
          data.title, //Toast Title
          data.message, //Toast Message
          toastType as IconType, // Toast Type
          'default', //Toast Background color
          'none', //Toast Action Button
          'bottom-left', //Toast Location
          {}, //Custom Style
          () => redirectByServiceType(data.serviceType, data.requestId),
        )
      }
    }
    const unsubscribe = subscribeToNotifications(receivedNotificationUpdate)
    return () => {
      unsubscribe()
    }
  }, [])

  useEffect(() => {
    if (getGlobalShowModal()) {
      toast.dismiss()
      toast.remove()
    }
  }, [getGlobalShowModal()])

  return (
    <>
      <Head>
        <title>CHi Portal</title>
      </Head>
      {/* Render the page with the custom layout, if it exists */}
      {isMaintenanceMode ? (
        <MaintenancePage />
      ) : (
        getLayout(<Component {...pageProps} />)
      )}
    </>
  )
}

export default function App({
  Component,
  pageProps,
  router,
}: AppPropsWithLayout) {
  return (
    <RemoteConfigProvider>
      <SessionExpiredProvider>
        <IdleTimeoutProvider>
          <NotificationProvider>
            <ToastProvider>
              {/* Add Toaster here for global toast notifications */}
              <Toaster reverseOrder={true} />
              <AppContent
                Component={Component}
                pageProps={pageProps}
                router={router}
              />
            </ToastProvider>
          </NotificationProvider>
        </IdleTimeoutProvider>
      </SessionExpiredProvider>
    </RemoteConfigProvider>
  )
}
