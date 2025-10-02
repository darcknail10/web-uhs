import { useEffect, useRef } from 'react'
import { useToast } from '@/context/ToastProvider'

import useOnlineStatus from './useOnlineStatus'

export const useNotification = () => {
  const isOnline = useOnlineStatus()
  const { showToast } = useToast()
  const isFirstLoad = useRef(true)

  /* Show notification toast for user's network status change*/
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }

    if (!isOnline) {
      showToast(
        'No Internet Connection',
        'Please check your network connection.',
        'warning',
        'error',
        'refresh',
        'bottom-left',
      )
    } else {
      showToast(
        'Connected to the Internet',
        '',
        'check',
        'success',
        'none',
        'bottom-left',
      )
    }
  }, [isOnline, showToast])

  useEffect(() => {
    /* Don't show notifications if offline */
    if (!isOnline) return
  }, [isOnline, showToast])
}
