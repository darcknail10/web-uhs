/*
 * Created Date: February 11th 2025, 9:48:26 am
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:54:01 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangeMobile from '@/components/layouts/change-mobile'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const AdminChangeMobilePage = () => <ChangeMobile />

AdminChangeMobilePage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AdminChangeMobilePage
