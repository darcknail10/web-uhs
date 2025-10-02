/*
 * Created Date: January 13th 2025, 12:14:07 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 2:25:37 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import AccountRecoveryFooterButtons from '@/components/layouts/forms/AccountRecoveryFooterButtons'
import ResendTimer from '@/components/ui/custom/ResendTimer'
import OTPInput from '@/components/ui/input/OTPInput'
import VerifyOTPSVG from '@/public/images/account-recovery/3-verify_otp.svg'
import { resendOtp, verifyOtp } from '@/services/passwordRecoveryService'
import useOtpStore from '@/state/useOtpStore'
import useUiStore from '@/state/useUiStore'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'
import { STEPPER_IMAGE_WIDTH } from '@/utils/fixtures'
import VerifyOtpSchema from '@/validators/verifyOtpSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const generateContactDetails = (
  isSendToEmail: boolean,
  isSendToMobile: boolean,
  email?: string,
  mobileNumber?: string,
): string => {
  if (isSendToEmail && isSendToMobile) {
    return `email ${email} and number ${mobileNumber}`
  }

  if (isSendToEmail) {
    return `email ${email}`
  }

  if (isSendToMobile) {
    return `number ${mobileNumber}`
  }

  return ''
}

const VerifyOTP: React.FC = (): ReactNode => {
  const setVerifyAccountStep: SetAccountRecoveryStepType = useUiStore(
    state => state.setAccountRecoveryStep,
  )
  const otpIdentifier: string = useOtpStore(state => state.otpIdentifier)
  const verifyOtpUrl: string = useOtpStore(state => state.verifyOtpUrl)
  const sendOtpMode: SendOtpModeStateType = useOtpStore(
    state => state.sendOtpMode,
  )
  const recoveryOtpContactDetails: RecoveryOtpContactDetailsStateType =
    useOtpStore(state => state.recoveryOtpContactDetails)
  const setOtp: SetOtpStateType = useOtpStore(state => state.setOtp)
  const setVerifyOtpUrl: SetVerifyOtpStateType = useOtpStore(
    state => state.setVerifyOtpUrl,
  )
  const timer = useVerifyOtpStore(state => state.timer)
  const setTimer = useVerifyOtpStore(state => state.setTimer)
  const resetTimer = useVerifyOtpStore(state => state.resetTimer)

  const defaultValues: VerifyOtpFormDataType = useMemo(
    () => ({
      otp: '',
    }),
    [],
  )

  // reset timer during loading of component
  useEffect(() => {
    resetTimer()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (timer > 0) {
        setTimer(timer - 1)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [timer, setTimer])

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    clearErrors,
    setError,
  } = useForm<VerifyOtpFormDataType>({
    defaultValues,
    resolver: zodResolver(VerifyOtpSchema),
    reValidateMode: 'onSubmit',
  })

  const handleFormSubmit = async (
    form: VerifyOtpFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()

    try {
      const { otp } = form
      const { isSendToEmail, isSendToMobile } = sendOtpMode
      const { isValid, isExpired } = await verifyOtp({
        identifier: otpIdentifier,
        isSendToEmail,
        isSendToMobile,
        otp,
        url: verifyOtpUrl,
      })
      if (isExpired === true && isValid === true) {
        setError('otp', { message: 'Expired OTP' })
      } else if (isValid === true && isExpired === false) {
        setOtp(otp)
        setVerifyAccountStep('resetPassword')
      } else if (isValid === false && !!isExpired === false) {
        setError('otp', { message: 'Invalid OTP' })
      }
    } catch (error) {
      console.log('Verify OTP Error:', error)
      setError('otp', { message: 'Verify OTP failed' })
    }
  }

  const handleResendClick = async () => {
    try {
      const response: string | undefined = await resendOtp(verifyOtpUrl)
      if (response) {
        setVerifyOtpUrl(response)
      }
    } catch (error) {
      console.error('Resend OTP error:', error)
    }
    resetTimer()
  }

  const { isSendToEmail, isSendToMobile } = sendOtpMode
  const { email, mobileNumber } = recoveryOtpContactDetails
  const contactDetails = generateContactDetails(
    isSendToEmail,
    isSendToMobile,
    email,
    mobileNumber,
  )

  return (
    <div className="fullscreen-form-box">
      <div className="stepper-bar">
        <Image src={VerifyOTPSVG} alt="" width={STEPPER_IMAGE_WIDTH} />
      </div>

      <p className="text-gray-500">
        {`Enter the verification code we just sent to your ${contactDetails}.`}
      </p>

      <form
        className="flex flex-col gap-10 w-full"
        onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex flex-col gap-8 justify-center items-center">
          <Controller
            control={control}
            name="otp"
            render={({ field: { onChange, value } }) => {
              const handleChange = (newValue: string) => {
                onChange(newValue)
                clearErrors()
              }

              return (
                <OTPInput
                  value={value}
                  onChange={handleChange}
                  error={errors.otp?.message}
                />
              )
            }}
          />
          <ResendTimer timer={timer} onResendClick={handleResendClick} />
        </div>
        <AccountRecoveryFooterButtons
          isConfirmButtonDisabled={!isValid || isSubmitting}
          onBackClick={() => setVerifyAccountStep('generateOTP')}
        />
      </form>
    </div>
  )
}

export default VerifyOTP
