/*
 * Created Date: January 16th 2025, 8:33:46 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 22nd 2025, 4:09:28 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangeMobile from '@/components/layouts/change-mobile'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import { useRemoteConfig } from '@/context/RemoteConfigProvider'

import MaintenancePage from '../maintenance'

const ChangeMobilePage = () => {
  const { isMaintenanceMode } = useRemoteConfig()

  if (isMaintenanceMode) {
    return <MaintenancePage />
  }
  return <ChangeMobile />
}

ChangeMobilePage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default ChangeMobilePage
