/*
 * Created Date: January 17th 2025, 3:21:42 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 17th 2025, 3:42:58 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import TabBadge from '@/components/ui/badge/TabBadge'
import { APPOINTMENT_TAB_LIST } from '@/utils/fixtures'

const AppointmentTabSelection: FC<IAppointmentTabSelectionProps> = ({
  selectedTab,
  onSelectTab,
}) => {
  return (
    <div className="flex flex-row gap-4 py-2">
      {APPOINTMENT_TAB_LIST.map((tab: string) => (
        <TabBadge
          key={`${tab}-badge`}
          tabName={tab}
          isSelected={selectedTab === tab}
          onClick={() => onSelectTab(tab)}
        />
      ))}
    </div>
  )
}

export default AppointmentTabSelection
