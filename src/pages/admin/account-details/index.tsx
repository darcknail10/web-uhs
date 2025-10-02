/*
 * Created Date: February 10th 2025, 1:32:12 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 2:14:05 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import AccountDetailsScreen from '@/components/layouts/account-details'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const AdminAccountDetailsPage = () => <AccountDetailsScreen />

AdminAccountDetailsPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AdminAccountDetailsPage
