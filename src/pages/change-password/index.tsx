/*
 * Created Date: January 16th 2025, 9:02:03 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 22nd 2025, 4:11:03 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangePassword from '@/components/layouts/change-password'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import { useRemoteConfig } from '@/context/RemoteConfigProvider'

import MaintenancePage from '../maintenance'

const ChangePasswordPage = () => {
  const { isMaintenanceMode } = useRemoteConfig()

  if (isMaintenanceMode) {
    return <MaintenancePage />
  }

  return <ChangePassword />
}

ChangePasswordPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default ChangePasswordPage
