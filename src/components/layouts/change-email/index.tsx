/*
 * Created Date: February 10th 2025, 1:42:14 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 11th 2025, 1:52:46 pm
 * Modified By: <Francis Alcasid> (falcasid@yondu.com)
 */

import React, { useEffect } from 'react'
import { NextRouter, useRouter } from 'next/router'
import toast from 'react-hot-toast'
import ChangeEmailForm from '@/components/forms/ChangeEmailForm'
import CenterLayout from '@/components/layouts/CenterLayout'
import { useRecentUpdateStore } from '@/state/useRecentUpdateStore'
import { useUnderSelfServiceStore } from '@/state/useUnderSelfServiceStore'
import { PAGE_URL } from '@/utils/fixtures'

const ChangeEmail: NextPageWithLayout = () => {
  const router: NextRouter = useRouter()
  const recentlyUpdated = useRecentUpdateStore(state => state.recentlyUpdated)
  const email = useRecentUpdateStore(state => state.email)
  const reset = useRecentUpdateStore(state => state.reset)

  const { removeInputValue } = useUnderSelfServiceStore()
  useEffect(() => {
    if (recentlyUpdated && email) {
      toast.dismiss()
      toast.success('Your Email Address has been successfully updated', {
        duration: 1500,
        position: 'bottom-left',
      })

      reset()
    }
  }, [recentlyUpdated, email, reset])

  return (
    <CenterLayout
      title="Change Email Address"
      className="max-w-[520px]"
      onBack={() => {
        removeInputValue()
        router.push(PAGE_URL.HOME)
      }}>
      <ChangeEmailForm email={email ?? undefined} />
    </CenterLayout>
  )
}

export default ChangeEmail
