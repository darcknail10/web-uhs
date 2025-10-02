/*
 * Created Date: January 16th 2025, 6:22:44 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 22nd 2025, 4:07:43 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangeEmail from '@/components/layouts/change-email'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import { useRemoteConfig } from '@/context/RemoteConfigProvider'

import MaintenancePage from '../maintenance'

const ChangeEmailPage = () => {
  const { isMaintenanceMode } = useRemoteConfig()

  if (isMaintenanceMode) {
    return <MaintenancePage />
  }

  return <ChangeEmail />
}

ChangeEmailPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default ChangeEmailPage
