/*
 * Created Date: July 23rd 2025, 9:05:32 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useCallback, useEffect, useState } from 'react'
import router from 'next/router'
import Cookies from 'universal-cookie'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import ErrorHandlingModal from '@/components/ui/modal/ErrorHandlingModal'
import { logout } from '@/services/authService'
import useAuthStore from '@/state/useAuthStore'
import { LAST_ACTIVE_TIME, PAGE_URL, USER_ROLES } from '@/utils/fixtures'

const INACTIVITY_DETECT_TIME_MS: number = 5000 // 5 seconds
const WARNING_TIMEOUT_MS: number = 5 * 60 * 1000 // 5 minutes
const IDLE_TIMEOUT_MS: number = 10 * 60 * 1000 // 10 minutes

const PROFILES_WITH_TIMEOUT: string[] = [USER_ROLES.DOCTOR]

export const IdleTimeoutProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const user: UserType | null = useAuthStore(state => state.user)
  const cookies: Cookies = new Cookies()

  const [isWarningModalOpen, setIsWarningModalOpen] = useState<boolean>(false)
  const [isSessionEndedModalOpen, setIsSessionEndedModalOpen] =
    useState<boolean>(false)

  const handleLogout = async () => {
    setIsSessionEndedModalOpen(false)
    await logout()
    router.replace(PAGE_URL.LOGIN)
    window?.location?.reload()
  }

  const logInactivity = useCallback(() => {
    cookies.set(LAST_ACTIVE_TIME, Date.now().toString(), { path: '/' })
  }, [])

  const handleActivity = () => {
    logInactivity()
  }

  const handleStay = useCallback(() => {
    setIsWarningModalOpen(false)
    cookies.remove(LAST_ACTIVE_TIME, { path: '/' })
    handleActivity()
  }, [handleActivity])

  useEffect(() => {
    const isTimerActive: boolean | null =
      user && PROFILES_WITH_TIMEOUT.includes(user?.role || '')

    if (!isTimerActive) {
      return
    }

    let lastActivityTimestamp: string = cookies.get(LAST_ACTIVE_TIME)
    cookies.set(LAST_ACTIVE_TIME, Date.now().toString(), { path: '/' })
    lastActivityTimestamp = Date.now().toString()

    if (lastActivityTimestamp) {
      const elapsed: number = Date.now() - Number(lastActivityTimestamp)

      if (elapsed >= IDLE_TIMEOUT_MS) {
        setIsSessionEndedModalOpen(true)

        return
      }
      if (elapsed >= WARNING_TIMEOUT_MS) {
        setIsWarningModalOpen(true)
      }
    }

    const events: string[] = [
      'mousemove',
      'keydown',
      'mousedown',
      'touchstart',
      'scroll',
    ]

    events.forEach(event =>
      (event === 'keydown' ? document : window).addEventListener(
        event,
        handleActivity,
        { passive: true },
      ),
    )

    logInactivity()

    const intervalId = setInterval(() => {
      const lastActivityTimestamp: Date = cookies.get(LAST_ACTIVE_TIME)
      const elapsed: number = Date.now() - Number(lastActivityTimestamp || '0')

      if (isSessionEndedModalOpen) return

      if (elapsed >= IDLE_TIMEOUT_MS) {
        setIsWarningModalOpen(false)
        setIsSessionEndedModalOpen(true)
      } else if (elapsed >= WARNING_TIMEOUT_MS) {
        setIsWarningModalOpen(true)
      }
    }, INACTIVITY_DETECT_TIME_MS)

    return () => {
      events.forEach(event => window.removeEventListener(event, handleActivity))
      clearInterval(intervalId)
    }
  }, [user, logInactivity, isSessionEndedModalOpen])

  return (
    <>
      {children}

      <ConfirmationModal
        className="gap-5"
        confirmMessage={
          <div className="flex flex-col gap-3">
            <p className="body-bold">Dok, are you still there?</p>
            <p className="body-bold">
              We understand you&apos;re busy. For you and your patients&apos;
              security, we&apos;ll automatically log you out in a few minutes.
            </p>
          </div>
        }
        open={isWarningModalOpen}
        buttonsClassName="flex-row-reverse gap-2"
        onOpenChange={(isOpen: boolean) => {
          handleStay()
          setIsWarningModalOpen(isOpen)
        }}
        onYesMessage="Keep me in"
        onYes={handleStay}
        onNoMessage="Log me out"
        onNo={handleLogout}
      />

      <ErrorHandlingModal
        open={isSessionEndedModalOpen}
        onOpenChange={(isOpen: boolean) => {
          if (!isOpen && isSessionEndedModalOpen) {
            handleLogout()
          }
          setIsSessionEndedModalOpen(isOpen)
        }}
        confirmLabel="Log me out"
        onConfirmClick={() => {
          setIsSessionEndedModalOpen(false)
          handleLogout()
        }}
        header="Dok, are you still there?"
        text="You have been idle for quite some time..."
      />
    </>
  )
}
