/*
 * Created Date: February 10th 2025, 1:46:39 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:53:04 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { useEffect } from 'react'
import { NextRouter, useRouter } from 'next/router'
import toast from 'react-hot-toast'
import ChangeMobileForm from '@/components/forms/ChangeMobileForm'
import CenterLayout from '@/components/layouts/CenterLayout'
import { useRecentUpdateStore } from '@/state/useRecentUpdateStore'
import { PAGE_URL } from '@/utils/fixtures'

const ChangeMobile: NextPageWithLayout = () => {
  const router: NextRouter = useRouter()
  const recentlyUpdated = useRecentUpdateStore(state => state.recentlyUpdated)
  const countryCode = useRecentUpdateStore(state => state.countryCode)
  const mobileNumber = useRecentUpdateStore(state => state.mobileNumber)
  const reset = useRecentUpdateStore(state => state.reset)

  useEffect(() => {
    if (recentlyUpdated && countryCode && mobileNumber) {
      toast.dismiss()
      toast.success('Mobile Number successfully updated', {
        duration: 1500,
        position: 'bottom-left',
      })

      reset()
    }
  }, [recentlyUpdated, countryCode, mobileNumber, reset])

  return (
    <CenterLayout
      title="Change Mobile Number"
      className="max-w-[520px]"
      onBack={() => router.push(PAGE_URL.HOME)}>
      <ChangeMobileForm
        countryCode={countryCode ?? undefined}
        mobileNumber={mobileNumber ?? undefined}
      />
    </CenterLayout>
  )
}

export default ChangeMobile
