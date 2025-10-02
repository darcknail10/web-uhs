/*
 * Created Date: April 10th 2025, 8:45:28 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import Cookies from 'universal-cookie'
import { constants } from '@/lib/constants'
import { fetchAndActivate, getValue, remoteConfig } from '@/lib/firebase-config'
import { logout } from '@/services/authService'
import { MAINTENANCE_MODE, PAGE_URL, UHS_SESSION } from '@/utils/fixtures'

interface RemoteConfigContextType {
  isMaintenanceMode: boolean
  setIsMaintenanceMode: (_isMaintenance: boolean) => void
}

const VISIBILITY_CHANGE_EVENT = 'visibilitychange'

const RemoteConfigContext = createContext<RemoteConfigContextType | undefined>(
  undefined,
)

export const RemoteConfigProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [isMaintenanceMode, setIsMaintenanceMode] = useState<boolean>(false)
  const router = useRouter()

  const fetchConfig = async () => {
    try {
      await fetchAndActivate(remoteConfig)
      const value = getValue(
        remoteConfig,
        constants.MAINTENANCE_MODE_FLAG,
      ).asBoolean()
      setIsMaintenanceMode(value)

      const cookies = new Cookies()
      cookies.set(MAINTENANCE_MODE, value, {
        path: '/',
      })

      const currentPath = window.location.pathname

      if (
        [undefined, 'undefined'].includes(cookies.get(UHS_SESSION)) &&
        !isMaintenanceMode &&
        ![
          PAGE_URL.REGISTER,
          PAGE_URL.RESET_PASSWORD_LINK,
          PAGE_URL.EXPIRED_RESET_PASSWORD_LINK,
          PAGE_URL.DELETE_PROFILE,
        ].includes(currentPath)
      ) {
        router.push(PAGE_URL.LOGIN)
      }
    } catch (error) {
      console.error('Failed to fetch remote config:', error)
    }
  }

  useEffect(() => {
    const forceLogout = async () => {
      const cookies = new Cookies()
      if (cookies.get(UHS_SESSION) != undefined) {
        await logout()
      }
    }

    if (isMaintenanceMode) {
      forceLogout()
    }
  }, [isMaintenanceMode])

  useEffect(() => {
    fetchConfig()

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchConfig()
      }
    }

    document.addEventListener(VISIBILITY_CHANGE_EVENT, handleVisibilityChange)

    return () =>
      document.removeEventListener(
        VISIBILITY_CHANGE_EVENT,
        handleVisibilityChange,
      )
  }, [])

  return (
    <RemoteConfigContext.Provider
      value={{ isMaintenanceMode, setIsMaintenanceMode }}>
      {children}
    </RemoteConfigContext.Provider>
  )
}

export const useRemoteConfig = () => {
  const context = useContext(RemoteConfigContext)
  if (!context) {
    throw new Error(
      'useRemoteConfig must be used within a RemoteConfigProvider',
    )
  }
  return context
}
