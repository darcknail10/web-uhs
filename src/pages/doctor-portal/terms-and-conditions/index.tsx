/*
 * Created Date: June 23rd 2025, 5:19:22 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 10:38:24 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import router from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import { Button } from '@/components/ui/button'
import DoctorPrivacyNotice from '@/components/ui/custom/DoctorPrivacyNotice'
import { logout, setPrivacyPolicyAcceptance } from '@/services/authService'
import useAuthStore from '@/state/useAuthStore'
import { PAGE_URL, YES } from '@/utils/fixtures'

const TermsAndConditionsPage: NextPageWithLayout = (): ReactNode => {
  const user: UserType | null = useAuthStore(state => state.user)
  const setUser: SetUserFunctionType = useAuthStore(state => state.setUser)

  const handleAccept = async () => {
    try {
      const response: PolicyAgreementResponseType =
        await setPrivacyPolicyAcceptance(YES)

      if (response.isSuccess) {
        if (user) {
          setUser({ ...user, isPolicyAgreed: true })
        }

        router.push(PAGE_URL.HOME)
      } else {
        await handleDecline()
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Accept privacy policy error:', error.message)
      } else {
        console.error('Unknown error:', error)
      }
    }
  }

  const handleDecline = async () => {
    try {
      setUser(null)
      await logout()
      router.replace(PAGE_URL.LOGIN)
      window?.location?.reload()
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Log-out after decline error:', error.message)
      } else {
        console.error('Unknown error:', error)
      }
    }
  }

  return (
    <ContentContainer
      hasTitleButton={false}
      className="py-14"
      onCustomBackClick={handleDecline}>
      <DoctorPrivacyNotice />
      <div className="flex gap-3 p-5">
        <Button className="confirm-button w-1/2" onClick={handleAccept}>
          Accept
        </Button>
        <Button
          className="confirm-button w-1/2"
          variant="destructive"
          onClick={handleDecline}>
          Decline
        </Button>
      </div>
    </ContentContainer>
  )
}

TermsAndConditionsPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default TermsAndConditionsPage
