/*
 * Created Date: January 16th 2025, 1:46:55 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 22nd 2025, 11:05:51 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, {
  MouseEvent,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { Bell, ChevronRight, LogOut } from 'lucide-react'
import Cookies from 'universal-cookie'
import SettingsMenuLayout from '@/components/layouts/avatar-dropdown-menu/SettingsMenuLayout'
import SubSettingsMenuLayout from '@/components/layouts/avatar-dropdown-menu/SubSettingsMenuLayout'
import NotificationSettings from '@/components/layouts/notifications/NotificationSettings'
import Avatar from '@/components/ui/avatar/Avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Label } from '@/components/ui/label'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import DoctorPrivacyNoticeModal from '@/components/ui/modal/DoctorPrivacyNoticeModal'
import SettingsToggle from '@/components/ui/toggle/SettingsToggle'
import LockKeyholeIcon from '@/public/icons/lock-keyhole.svg'
import AvatarPlaceholder from '@/public/images/avatar.svg'
import {
  logout,
  setPrivacyPolicyAcceptance,
  userNotificationPreferences,
} from '@/services/authService'
import { useAdminDxBookingStore } from '@/state/useAdminDxBookingStore'
import useAuthStore from '@/state/useAuthStore'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import { useDxBagStore } from '@/state/useDxBagStore'
import useProfileStore from '@/state/useProfileStore'
import {
  NO,
  PAGE_URL,
  UHS_SESSION,
  USER_MENU,
  USER_ROLES,
  YES,
} from '@/utils/fixtures'

const AvatarDropdownMenu = () => {
  const user: UserType | null = useAuthStore(state => state.user)
  const setUser = useAuthStore(state => state.setUser)
  const cookies = new Cookies()

  const { userProfile, getProfileImg } = useProfileStore()
  const router: NextRouter = useRouter()
  const [activeMenu, setActiveMenu] = useState<string>(USER_MENU.MAIN)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [isOptOutModalOpen, setIsOptOutModalOpen] = useState<boolean>(false)
  const [isPrivacyNoticeModalOpen, setIsPrivacyNoticeModalOpen] =
    useState<boolean>(false)
  const [isPolicyAgreed, setIsPolicyAgreed] = useState<boolean>(false)
  const [userPreference, setUserPreference] =
    useState<UserNotificationPreferenceRequestType>({
      isPushNotificationEnabled: false,
      isSmsNotificationEnabledForPatientStatus: false,
      isPushNotificationForAdmissionEnabled: false,
      isPushNotificationForDischargeEnabled: false,
    })

  const privacyPolicyToggleRef = useRef<HTMLButtonElement>(null)

  const { resetDxBag } = useDxBagStore()
  const { resetAdminDxItems } = useAdminDxBookingStore()
  const { reset } = useDiagnosticStore()
  const isDoctor: boolean = user?.role === USER_ROLES.DOCTOR

  useEffect(() => {
    const getUserNotificationPreference = async () => {
      const response = await userNotificationPreferences()
      setUserPreference(response.data)
    }
    getUserNotificationPreference()
  }, [])

  useEffect(() => {
    setIsPolicyAgreed(user?.isPolicyAgreed ? true : false)
  }, [user?.isPolicyAgreed])

  const clearStoredData = () => {
    resetDxBag()
    resetAdminDxItems()
    reset()
  }

  const handleLogoutYes = async () => {
    setUser(null)

    await logout()

    clearStoredData()
    router.replace(PAGE_URL.LOGIN)
    window?.location?.reload()
  }

  const handleAdminRouter = (path: string): void => {
    const session = cookies.get(UHS_SESSION)
    const role = session?.user?.role

    if (role == USER_ROLES.PATIENT || role == USER_ROLES.DOCTOR) {
      router.push(path)
    } else {
      router.push(`/admin${path}`)
    }
  }

  const mainMenuItems: SettingsMenuItemType[] = [
    {
      label: 'Profile Details',
      icon: <ChevronRight size={16} />,
      onClick: () => handleAdminRouter(PAGE_URL.ACCOUNT_DETAILS),
    },
    {
      label: 'Settings',
      icon: <ChevronRight size={16} />,
      onClick: (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault()
        setActiveMenu(USER_MENU.SETTINGS)
      },
    },
    {
      label: 'Log Out',
      icon: <LogOut size={16} />,
      onClick: (event: MouseEvent<HTMLDivElement>) => {
        event.preventDefault()
        setIsModalOpen(true)
      },
    },
  ]

  const settingsMenuItems: SettingsMenuItemType[] = [
    {
      label: 'Change Email Address',
      icon: <ChevronRight size={16} />,
      onClick: () => handleAdminRouter(PAGE_URL.CHANGE_EMAIL),
    },
    {
      label: 'Change Mobile Number',
      icon: <ChevronRight size={16} />,
      onClick: () => handleAdminRouter(PAGE_URL.CHANGE_MOBILE),
    },
    {
      label: 'Change Password',
      icon: <ChevronRight size={16} />,
      onClick: () => handleAdminRouter(PAGE_URL.CHANGE_PASSWORD),
    },
  ]

  if (isDoctor) {
    settingsMenuItems.push(
      {
        label: 'Notification',
        icon: <ChevronRight size={16} />,
        onClick: (event: MouseEvent<HTMLDivElement>) => {
          event.preventDefault()
          setActiveMenu(USER_MENU.NOTIFICATION)
        },
      },
      {
        label: 'Privacy Policy',
        icon: <ChevronRight size={16} />,
        onClick: (event: MouseEvent<HTMLDivElement>) => {
          event.preventDefault()
          setActiveMenu(USER_MENU.PRIVACY_POLICY)
        },
      },
    )
  }

  const handleBackToMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault()
    if (activeMenu === USER_MENU.NOTIFICATION) {
      setActiveMenu(USER_MENU.SETTINGS)
    } else {
      setActiveMenu(USER_MENU.MAIN)
    }
  }

  const setIsPolicyAgreedValues = (value: boolean) => {
    setIsPolicyAgreed(value)

    if (user) {
      setUser({ ...user, isPolicyAgreed: value })
    }
  }

  const handlePrivacyPolicyToggle = async () => {
    // to be toggled 'OFF'
    if (isPolicyAgreed) {
      setIsOptOutModalOpen(true)
    } else {
      try {
        // To be toggled 'ON'
        await setPrivacyPolicyAcceptance(YES)
        setIsPolicyAgreedValues(true)
      } catch (error) {
        console.error('Set Privacy Policy agreed ON error:', error)
      }
    }
  }

  const handleOptOutPrivacyToggle = async () => {
    try {
      // To be toggled 'OFF'
      await setPrivacyPolicyAcceptance(NO)
      setIsPolicyAgreedValues(false)
      setIsOptOutModalOpen(false)

      // force log-out user upon agree of opt-out
      setUser(null)
      await logout()
      router.replace(PAGE_URL.LOGIN)
      window?.location?.reload()
    } catch (error) {
      console.error('Set Privacy Policy agreed OFF error:', error)
    }
  }

  const handleCancelOptOutPrivacyToggle = async () => {
    if (privacyPolicyToggleRef.current) {
      privacyPolicyToggleRef.current.click()
    }

    setIsPolicyAgreedValues(true)
    setIsOptOutModalOpen(false)
  }

  const renderMenuItem = (
    index: number,
    label: string,
    icon: ReactNode,
    onClick: (_event: MouseEvent<HTMLDivElement>) => void,
  ) => {
    return (
      <DropdownMenuItem
        key={index}
        onClick={onClick}
        className="group user-menu-item">
        <span className="bodysub-regular text-black group-hover:text-white">
          {label}
        </span>
        {icon}
      </DropdownMenuItem>
    )
  }

  const renderAvatar = () => {
    return (
      <Avatar
        className="-mb-10"
        src={
          userProfile.avatar !== '' || getProfileImg() !== ''
            ? !getProfileImg || userProfile.avatar
            : AvatarPlaceholder
        }
        height={36}
        width={36}
        hasBorder
        alt="Avatar"
      />
    )
  }
  const handleOpenDropdownMenu = (value: boolean) => {
    if (!value) {
      setActiveMenu(USER_MENU.MAIN)
    }
  }
  const renderMenu = (menu: string) => {
    return (
      <>
        {![
          USER_MENU.SETTINGS,
          USER_MENU.NOTIFICATION,
          USER_MENU.PRIVACY_POLICY,
        ].includes(menu) && (
          <div className="w-full">
            <DropdownMenuLabel className="px-3 py-0">
              <div className="user-menu-top justify-between h-12">
                <Label className="body-bold text-textPrimary">{`${user?.patientName}`}</Label>
                {renderAvatar()}
              </div>
            </DropdownMenuLabel>
            <div className="flex flex-col gap-2">
              {mainMenuItems.map((item, index) =>
                renderMenuItem(index, item.label, item.icon, item.onClick),
              )}
            </div>
          </div>
        )}

        {menu === USER_MENU.SETTINGS && (
          <SettingsMenuLayout handleBackToMenu={handleBackToMenu}>
            <div className="flex flex-col gap-2">
              {settingsMenuItems.map((item, index) =>
                renderMenuItem(index, item.label, item.icon, item.onClick),
              )}
            </div>
          </SettingsMenuLayout>
        )}

        {menu === USER_MENU.NOTIFICATION && (
          <SettingsMenuLayout
            handleBackToMenu={handleBackToMenu}
            className="max-w-[350px]">
            <SubSettingsMenuLayout
              label="Notifications"
              icon=<Bell size={22} />
            />
            <NotificationSettings
              defaultValue={userPreference}
              updateValue={value => setUserPreference(value)}
            />
          </SettingsMenuLayout>
        )}

        {menu === USER_MENU.PRIVACY_POLICY && (
          <SettingsMenuLayout
            handleBackToMenu={handleBackToMenu}
            className="max-w-[350px]">
            <SubSettingsMenuLayout
              label="Privacy Policy"
              icon=<Image src={LockKeyholeIcon} alt="" />
            />
            <div className="flex flex-col gap-3 p-3 pb-0">
              <SettingsToggle
                label="Privacy Policy"
                value={isPolicyAgreed}
                onToggle={handlePrivacyPolicyToggle}
                ref={privacyPolicyToggleRef}
                labelClassName="bodysub-regular"
              />
              <Button
                variant="plain"
                className="bodysub-regular font-bold text-black p-0 w-fit"
                onClick={() => setIsPrivacyNoticeModalOpen(true)}>
                View
              </Button>
            </div>
          </SettingsMenuLayout>
        )}
      </>
    )
  }

  return (
    <>
      <DropdownMenu onOpenChange={handleOpenDropdownMenu}>
        <DropdownMenuTrigger asChild>
          <Button variant="link">{renderAvatar()}</Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="flex flex-col top-2 w-auto min-w-52 rounded-t-none px-0 py-3">
          {renderMenu(activeMenu)}
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmationModal
        title="Logout"
        confirmMessage="Are you sure you want to log out?"
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onYes={handleLogoutYes}
        onNo={() => setIsModalOpen(false)}
      />
      <ConfirmationModal
        title="Privacy Policy Opt-Out"
        confirmMessage="Are you sure you want to opt-out of our Privacy policy?"
        open={isOptOutModalOpen}
        onOpenChange={setIsOptOutModalOpen}
        onYes={handleOptOutPrivacyToggle}
        onNo={handleCancelOptOutPrivacyToggle}
        onYesMessage="Yes, Opt-Out"
        onNoMessage="Cancel"
        buttonsClassName="flex-col gap-4"
      />
      <DoctorPrivacyNoticeModal
        open={isPrivacyNoticeModalOpen}
        onOpenChange={setIsPrivacyNoticeModalOpen}
      />
    </>
  )
}

export default AvatarDropdownMenu
