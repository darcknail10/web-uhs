/*
 * Created Date: January 15th 2025, 1:31:18 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 9th 2025, 6:07:45 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import CollapsibleSidebarMenu from '@/components/ui/sidebar/CollapsibleSidebarMenu'
import SidebarMenu from '@/components/ui/sidebar/SidebarMenu'
import {
  DOCTOR_PORTAL_URL,
  DOCTOR_SIDEBAR_MENU_OPTIONS,
  DOCTOR_SIDEBAR_MORE_MENU_OPTIONS,
  DOCTOR_SIDEBAR_OPTION,
} from '@/fixtures/doki'
import useAuthStore from '@/state/useAuthStore'
import {
  ADMIN_PAGE_URL,
  ADMIN_ROLES_TO_ROUTES,
  ADMIN_SIDEBAR_MENU_OPTIONS,
  ADMIN_SIDEBAR_OPTION,
  ALLOWED_ADMIN_ROLES,
  PAGE_URL,
  ROLE,
  SIDEBAR_MENU_OPTIONS,
  SIDEBAR_OPTION,
  USER_ROLES,
} from '@/utils/fixtures'

const Sidebar: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { pathname } = router
  const { user } = useAuthStore()
  const isAdmin: boolean = ALLOWED_ADMIN_ROLES.includes(user?.role || '')
  const isDoctor: boolean = user?.role === ROLE.DOCTOR

  const generateSideBarMenu = (option: { label: string; path: string }) => ({
    label: option.label,
    onClick: () => router.push(option.path),
  })

  const menuItems = (() => {
    if (isDoctor) {
      return DOCTOR_SIDEBAR_MENU_OPTIONS.map(generateSideBarMenu)
    }

    if (!isAdmin) {
      return SIDEBAR_MENU_OPTIONS.map(generateSideBarMenu)
    }

    if (user?.role === USER_ROLES.SUPER_ADMIN) {
      return ADMIN_SIDEBAR_MENU_OPTIONS.map(generateSideBarMenu)
    }

    const allowedRoutes = ADMIN_ROLES_TO_ROUTES[user?.role || ''] || []

    return ADMIN_SIDEBAR_MENU_OPTIONS.filter(option =>
      allowedRoutes.includes(option.path),
    ).map(generateSideBarMenu)
  })()

  const getSelectedMenu = () => {
    if (pathname === DOCTOR_PORTAL_URL.HOME) {
      return DOCTOR_SIDEBAR_OPTION.DASHBOARD
    }

    if (pathname === PAGE_URL.HOME && !isAdmin) {
      return SIDEBAR_OPTION.HOME
    }

    if (pathname === ADMIN_PAGE_URL.HOME && isAdmin) {
      return ADMIN_SIDEBAR_OPTION.HOME
    }

    const findOptionLabel = (
      options: { label: string; path: string }[],
      pathPrefix: string,
    ): string | undefined =>
      options.find(
        option => pathname.includes(option.path) && option.path !== pathPrefix,
      )?.label

    const matchedOption: string | undefined = findOptionLabel(
      SIDEBAR_MENU_OPTIONS,
      PAGE_URL.HOME,
    )
    if (matchedOption) {
      return matchedOption
    }

    const matchedAdminOption: string | undefined = findOptionLabel(
      ADMIN_SIDEBAR_MENU_OPTIONS,
      ADMIN_PAGE_URL.HOME,
    )
    if (matchedAdminOption) {
      return matchedAdminOption
    }

    const matchedDoctorOption: string | undefined = findOptionLabel(
      DOCTOR_SIDEBAR_MENU_OPTIONS,
      DOCTOR_PORTAL_URL.HOME,
    )
    if (matchedDoctorOption) {
      return matchedDoctorOption
    }

    const matchedDoctorMoreMenuOption: string | undefined = findOptionLabel(
      DOCTOR_SIDEBAR_MORE_MENU_OPTIONS,
      DOCTOR_PORTAL_URL.HOME,
    )
    if (matchedDoctorMoreMenuOption) {
      return matchedDoctorMoreMenuOption
    }

    const pathToOptionMap = {
      [PAGE_URL.DIAGNOSTICS]: SIDEBAR_OPTION.HOME,
      [PAGE_URL.DOCTORS]: SIDEBAR_OPTION.HOME,
      [PAGE_URL.ROOMS]: SIDEBAR_OPTION.HOME,
      [PAGE_URL.HMOS]: SIDEBAR_OPTION.HOME,
      [PAGE_URL.FAQS]: SIDEBAR_OPTION.DIRECTORY,
      [PAGE_URL.MY_PHARMACY_BAG]: SIDEBAR_OPTION.SELF_SERVICE,
    }

    for (const [path, option] of Object.entries(pathToOptionMap)) {
      if (pathname.includes(path)) {
        return option
      }
    }

    return null
  }

  const selectedMenu = getSelectedMenu()

  return (
    <div className="flex flex-col border-r border-gray-300 gap-[10px] pt-6">
      <div className="sidebar-menu-options-container">
        {menuItems.map(option => (
          <SidebarMenu
            key={`menu-${option.label}`}
            label={option.label}
            isSelected={option.label === selectedMenu}
            onClick={option.onClick}
          />
        ))}
        {isDoctor && <CollapsibleSidebarMenu selectedMenu={selectedMenu} />}
      </div>
    </div>
  )
}

export default Sidebar
