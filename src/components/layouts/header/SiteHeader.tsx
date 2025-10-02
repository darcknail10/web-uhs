/*
 * Created Date: December 10th 2024, 11:22:29 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 25th 2025, 4:05:58 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import { includes } from 'lodash'
import toast from 'react-hot-toast'
import BadgeCounter from '@/components/ui/badge/BadgeCounter'
import BellIconWithCount from '@/components/ui/custom/BellIconWithCount'
import CHHBanner from '@/components/ui/custom/CHHBanner'
import AvatarDropdownMenu from '@/components/ui/header/AvatarDropdownMenu'
import { useNotification } from '@/context/NotificationProvider'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import BagIcon from '@/public/icons/bag.svg'
import BellIcon from '@/public/icons/bell.svg'
import BellDotIcon from '@/public/icons/bell-dot.svg'
import { getPharmacyBag } from '@/services/pharmacyService'
import useAuthStore from '@/state/useAuthStore'
import { useBagStore } from '@/state/useBagStore'
import { useLocationStore } from '@/state/useLocationStore'
import {
  ADMIN_PAGE_URL,
  GENERIC_ERROR_MESSAGE,
  PAGE_URL,
  ROLE,
  USER_ROLES,
} from '@/utils/fixtures'

// TODO: user bell.svg & message-square.svg when no unread message

const SiteHeader: React.FC = (): ReactNode => {
  const router = useRouter()
  const pathName = router.pathname
  const allowedAdminRoles = [
    USER_ROLES.SUPER_ADMIN,
    USER_ROLES.DTR_ADMIN,
    USER_ROLES.PHARMA_ADMIN,
    USER_ROLES.DX_ADMIN,
  ]
  const currentUser: UserType | null = useAuthStore(state => state.user)
  const isAdmin = useAuthStore(state =>
    allowedAdminRoles.includes(state.user?.role || ''),
  )
  const { location } = useLocationStore()
  const { bagItems, setBagItems, setPharmacyBagLoading, resetPharmacyBag } =
    useBagStore()
  const [bagItemCount, setBagItemCount] = useState<number>(0)
  const [isBagVisible, setIsBagVisible] = useState<boolean>(false)

  const isDoctor: boolean = currentUser?.role === ROLE.DOCTOR

  const bagRoutes = [
    { path: PAGE_URL.PHARMACY_ORDERS, redirectTo: PAGE_URL.MY_PHARMACY_BAG },
    {
      path: PAGE_URL.OUTPATIENT_DIAGNOSTICS,
      redirectTo: PAGE_URL.MY_OUTPATIENT_DIAGNOSTICS_BAG,
    },
    // Add more bag routes here as needed
  ]

  const { hasUnread, unreadCount } = useNotification()!

  const fetchPharmacyBag = async () => {
    setPharmacyBagLoading(true)
    try {
      const { data } = await getPharmacyBag(location as PharmacySiteType)
      setBagItems([...data])
    } catch (error) {
      console.error('loadPharmacyBag error: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
    } finally {
      setPharmacyBagLoading(false)
    }
  }

  useEffect(() => {
    const isVisible =
      !isAdmin && bagRoutes.some(route => includes(router.asPath, route.path))

    setIsBagVisible(isVisible)
  }, [router.asPath, isAdmin, location])

  useEffect(() => {
    if (!isBagVisible || router.asPath === PAGE_URL.MY_PHARMACY_BAG_CHECKOUT)
      return

    resetPharmacyBag()

    const loadPharmacyBagItem = async () => {
      if (!router.isReady) return

      const currentRoute = bagRoutes.find(route =>
        includes(router.asPath, route.path),
      )

      if (!currentRoute?.path) return
      const isLoadPharmacyBag =
        currentRoute?.path === PAGE_URL.PHARMACY_ORDERS &&
        location !== '-' &&
        !isAdmin

      if (isLoadPharmacyBag) await fetchPharmacyBag()
    }

    loadPharmacyBagItem()
  }, [location])

  useEffect(() => {
    const totalQuantity = bagItems.reduce((sum, item) => sum + item.quantity, 0)
    setBagItemCount(totalQuantity)
  }, [bagItems])

  const handleNotificationRedirect = () => {
    if (isAdmin) {
      router.push(ADMIN_PAGE_URL.NOTIFICATIONS)
    } else if (isDoctor) {
      router.push(DOCTOR_PORTAL_URL.NOTIFICATION_CENTER)
    } else {
      router.push(PAGE_URL.NOTIFICATIONS)
    }
  }

  const handleBagRedirect = () => {
    const currentRoute = bagRoutes.find(route =>
      includes(router.asPath, route.path),
    )

    router.push(currentRoute?.redirectTo ?? PAGE_URL.MY_PHARMACY_BAG)
  }

  const iconsTab = [
    {
      isActive: pathName === PAGE_URL.NOTIFICATIONS,
      isVisible: true,
      component: isDoctor ? (
        <BellIconWithCount count={unreadCount} />
      ) : (
        <Image
          className=""
          src={hasUnread ? BellDotIcon : BellIcon}
          alt="bell-icon"
          width={24}
          height={24}
        />
      ),
      goToPage: handleNotificationRedirect,
    },
    {
      isActive: !bagRoutes.some(route => route.path === router.asPath),
      isVisible: isBagVisible,
      component: (
        <BadgeCounter badgeCount={location !== '-' ? bagItemCount : 0}>
          <Image src={BagIcon} alt="bag-icon" width={24} height={24} />
        </BadgeCounter>
      ),
      goToPage: handleBagRedirect,
    },
  ]

  return (
    <div className="flex flex-row justify-between items-center w-full h-[106px] border-b border-gray-300">
      <div className="flex justify-center items-center h-[106px] px-4 py-2">
        <CHHBanner height={90} />
      </div>
      <div className="flex flex-row flex-wrap gap-5 justify-end items-center pr-5">
        <div className="flex flex-row gap-3 cursor-pointer">
          {iconsTab.map((tabItem, index) => {
            return (
              <div
                onClick={tabItem.goToPage}
                key={`headerTab${index}`}
                className={
                  tabItem.isActive
                    ? 'border-b-2 pb-[2px] rounded-sm border-gray-500 inline-flex items-center justify-center'
                    : ''
                }>
                {tabItem.isVisible ? tabItem.component : null}
              </div>
            )
          })}
        </div>
        <AvatarDropdownMenu />
      </div>
    </div>
  )
}

export default SiteHeader
