/*
 * Created Date: January 13th 2025, 7:07:12 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 12th 2025, 10:04:03 am
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import AccountDetailsScreen from '@/components/layouts/account-details'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'

const AccountDetailsPage = () => <AccountDetailsScreen />

AccountDetailsPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AccountDetailsPage
