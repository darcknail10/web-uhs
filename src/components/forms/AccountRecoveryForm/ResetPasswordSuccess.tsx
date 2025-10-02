/*
 * Created Date: January 13th 2025, 6:20:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:35:56 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { CircleCheck } from 'lucide-react'
import LoginButton from '@/components/ui/button/LoginButton'
import SuccessSVG from '@/public/images/account-recovery/5-success.svg'
import useOtpStore from '@/state/useOtpStore'
import useUiStore from '@/state/useUiStore'
import { COLOR_CODE, PAGE_URL, STEPPER_IMAGE_WIDTH } from '@/utils/fixtures'

const ResetPasswordSuccess: React.FC = (): ReactNode | null => {
  const setVerifyAccountStep: SetAccountRecoveryStepType = useUiStore(
    state => state.setAccountRecoveryStep,
  )
  const userRecoveryDetails: UserRecoveryDetailsStateType = useOtpStore(
    state => state.userRecoveryDetails,
  )
  const clearOtpStore: VoidFunctionType = useOtpStore(
    state => state.clearOtpStore,
  )
  const router: NextRouter = useRouter()

  const handleOnClick = () => {
    clearOtpStore()
    setVerifyAccountStep('verifyPatient') // reset to 1st step upon success
    router.push(PAGE_URL.LOGIN)
  }

  return (
    <div className="fullscreen-form-box">
      <div>
        <Image src={SuccessSVG} alt="" width={STEPPER_IMAGE_WIDTH} />
      </div>
      <div className="flex flex-col gap-10 items-center mt-12 w-full">
        <CircleCheck
          fill={COLOR_CODE.CHONG_HUA_GREEN}
          color="white"
          size={80}
        />
        <h5>Successfully Updated Password</h5>
        <div>
          <p>Login using</p>
          <p>{`Username: ${userRecoveryDetails.username}`}</p>
          <p>{`Patient Number: ${userRecoveryDetails.patientId}`}</p>
        </div>
        <LoginButton className="capitalize w-[319px]" onClick={handleOnClick} />
      </div>
    </div>
  )
}

export default ResetPasswordSuccess
