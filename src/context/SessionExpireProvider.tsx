/*
 * Created Date: April 2nd 2025, 11:17:40 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { logout } from '@/services/authService'
import { PAGE_URL } from '@/utils/fixtures'
import { setGlobalShowModal } from '@/utils/sessionHelper'

interface SessionExpiredContextType {
  showModal: () => void
}

const SessionExpiredContext = createContext<SessionExpiredContextType | null>(
  null,
)

export const SessionExpiredProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const router = useRouter()

  const showModal = () => setIsOpen(true)
  const closeModal = async () => {
    setIsOpen(false)
    try {
      await logout()

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error('Failed to refresh token', error)
    } finally {
      router.replace(PAGE_URL.LOGIN)
      window?.location?.reload()
    }
  }

  useEffect(() => {
    setGlobalShowModal(showModal) // Register globally on mount
  }, [])

  return (
    <SessionExpiredContext.Provider value={{ showModal }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          className="p-6 max-w-md"
          onEscapeKeyDown={e => e.preventDefault()}
          onPointerDown={e => e.preventDefault()}
          onInteractOutside={e => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle className="body-regular font-bold">
              Your session has expired
            </DialogTitle>
          </DialogHeader>
          <p className="body-regular text-black">
            For continued access, please log in again.
          </p>
          <Button
            variant="default"
            size="lg"
            className="mt-4 w-full h6-bold normal-case"
            onClick={closeModal}>
            Log In
          </Button>
        </DialogContent>
      </Dialog>
    </SessionExpiredContext.Provider>
  )
}

export const useSessionExpired = () => {
  const context = useContext(SessionExpiredContext)
  if (!context)
    throw new Error(
      'useSessionExpired must be used within a SessionExpiredProvider',
    )
  return context
}
