import { ReactNode, useEffect, useState } from 'react'
import Router from 'next/router'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import Homepage from '@/components/layouts/home/Homepage'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import useAuthStore from '@/state/useAuthStore'
import { ADMIN_PAGE_URL, PAGE_URL, ROLE, USER_ROLES } from '@/utils/fixtures'

const Home: NextPageWithLayout = (): ReactNode => {
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const { user } = useAuthStore()
  const isLoggedIn: boolean = !!useAuthStore(state => state.user)
  const hasHydrated: boolean = useAuthStore(state => state.hasHydrated)
  const allowedAdminRoles = [
    USER_ROLES.SUPER_ADMIN,
    USER_ROLES.DTR_ADMIN,
    USER_ROLES.PHARMA_ADMIN,
    USER_ROLES.DX_ADMIN,
  ]

  useEffect(() => {
    if (hasHydrated) {
      const { pathname } = Router

      if (pathname === '/' && !isLoggedIn) {
        Router.push(PAGE_URL.LOGIN)
      } else {
        setIsLoading(false)
      }
    }
  }, [isLoading, hasHydrated, isLoggedIn])

  if (isLoading) {
    // TODO: show loading
    return <div></div>
  }

  if (allowedAdminRoles.includes(user?.role || '')) {
    return Router.push(ADMIN_PAGE_URL.HOME)
  }

  if (user?.role === ROLE.DOCTOR) {
    return Router.push(DOCTOR_PORTAL_URL.HOME)
  }

  return <Homepage />
}

Home.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default Home
