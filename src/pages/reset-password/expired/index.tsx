/*
 * Created Date: June 23rd 2025, 2:47:36 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 10th 2025, 9:04:20 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { HttpStatusCode } from 'axios'
import clsx from 'clsx'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import SubmitButton from '@/components/ui/button/SubmitButton'
import { useToast } from '@/context/ToastProvider'
import AlertIcon from '@/public/icons/doki/alert-icon.svg'
import { resetPasswordExpired } from '@/services/passwordRecoveryService'
import { GENERIC_ERROR_MESSAGE, PAGE_URL } from '@/utils/fixtures'

const ExpiredLinkPage: NextPageWithLayout = (): ReactNode => {
  const router: NextRouter = useRouter()
  const { showToast } = useToast()
  const [emailAddress, setEmailAddress] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    const { email } = router.query

    if (!router.isReady) return

    if (!email) {
      router.push(PAGE_URL.LOGIN)
      return
    }

    setEmailAddress(Array.isArray(email) ? email[0] : email)
  }, [router])

  const handleSubmitNewLink = async () => {
    if (!emailAddress) return
    setIsLoading(true)

    try {
      const response: ResetExpiredPasswordResponseType =
        await resetPasswordExpired({
          email: emailAddress,
        })

      if (response.status === HttpStatusCode.Ok) {
        showToast(
          'Password reset link resent successuly',
          '',
          'check',
          'success',
          'close',
          'top-center',
        )

        router.push(PAGE_URL.LOGIN)
      } else {
        showToast(
          'Password reset link resent failed',
          '',
          'warning',
          'error',
          'close',
          'top-center',
        )
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Resent New Link error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex justify-center px-8 py-14">
      <div className="flex flex-col w-full max-w-2xl gap-2">
        <div className="flex flex-col gap-4">
          <h2 className="text=[25px] text-black p-2.5">Forgot Password</h2>
          <div className="flex flex-col w-full items-center bg-white px-8 py-14 gap-10">
            <Image src={AlertIcon} alt="" width={80} height={80} />
            <p className="h5-bold">Reset password Link Expired</p>
            <SubmitButton
              disabled={isLoading}
              loading={isLoading}
              className={clsx('w-[319px] rounded-xl', {
                '!bg-disabled': isLoading,
              })}
              onClick={handleSubmitNewLink}>
              Send New Link
            </SubmitButton>
          </div>
        </div>
      </div>
    </div>
  )
}

ExpiredLinkPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default ExpiredLinkPage
