/*
 * Created Date: February 14th 2025, 11:37:29 am
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 14th 2025, 11:38:32 am
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React from 'react'
import VerifyOtpForm from '@/components/forms/VerifyOtpForm'
import CenterLayout from '@/components/layouts/CenterLayout'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'

const VerifyOtp = () => {
  const type = useVerifyOtpStore(state => state.type)
  const value = useVerifyOtpStore(state => state.value)
  const clearBackHistory = useVerifyOtpStore(state => state.clearBackHistory)
  const goToPage = useVerifyOtpStore(state => state.goToPage)
  const message = useVerifyOtpStore(state => state.otpToastMessage)

  if (!type || !value) return null

  return (
    <CenterLayout title="OTP Verification" className="max-w-[466px]">
      <VerifyOtpForm
        clearBackHistory={clearBackHistory}
        goToPage={goToPage}
        successMessage={message}
        type={type}
        value={value}
      />
    </CenterLayout>
  )
}

export default VerifyOtp
