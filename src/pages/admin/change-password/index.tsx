/*
 * Created Date: February 11th 2025, 9:48:22 am
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:54:07 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangePassword from '@/components/layouts/change-password'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const AdminChangePasswordPage = () => <ChangePassword />

AdminChangePasswordPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AdminChangePasswordPage
