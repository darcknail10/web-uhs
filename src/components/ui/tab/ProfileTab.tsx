/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Friday January 3rd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 1:51:52 pm
 * ---------------------------------------------
 */

import React from 'react'
import DetailsContent from '@/components/layouts/profile/DetailsContent'
import { PROFILE_TABS } from '@/utils/fixtures'

import TabView from './TabView'

const ProfileTab = () => {
  const tabItems: TabItemContentType[] = [
    {
      ...PROFILE_TABS.DETAILS,
      content: <DetailsContent />,
    },
    {
      ...PROFILE_TABS.APPOINTMENTS,
      content: <div>Appointments</div>,
    },
    {
      ...PROFILE_TABS.DOCTORS,
      content: <div>Doctors</div>,
    },
    {
      ...PROFILE_TABS.MEDICAL_HISTORY,
      content: <div>Medical History</div>,
    },
  ]

  return (
    <TabView
      defaultValue={PROFILE_TABS.DETAILS.value}
      tabItems={tabItems}
      tabsListClassName="h-auto py-2 bg-white justify-center items-start gap-4 flex"
      tabsTriggerClassName="px-2 py-1 rounded-lg justify-center items-center gap-1 flex !border-b-0 text-lg"
      tabsContentClassName="mt-4"
    />
  )
}

export default ProfileTab
