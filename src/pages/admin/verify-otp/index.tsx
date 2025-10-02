/*
 * Created Date: January 13th 2025, 9:57:16 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: February 14th 2025, 11:46:01 am
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { ReactElement } from 'react'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import VerifyOtp from '@/components/layouts/verify-otp'

const AdminVerifyOtpPage = () => <VerifyOtp />

AdminVerifyOtpPage.getLayout = (page: ReactElement) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default AdminVerifyOtpPage
