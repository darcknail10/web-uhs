/*
 * Created Date: February 11th 2025, 9:48:17 am
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:53:56 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import ChangeEmail from '@/components/layouts/change-email'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const AdminChangeEmailPage = () => <ChangeEmail />

AdminChangeEmailPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AdminChangeEmailPage
