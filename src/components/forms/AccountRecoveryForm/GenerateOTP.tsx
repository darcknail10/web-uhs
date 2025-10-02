/*
 * Created Date: January 13th 2025, 10:18:25 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 29th 2025, 1:41:30 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useMemo } from 'react'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import AccountRecoveryFooterButtons from '@/components/layouts/forms/AccountRecoveryFooterButtons'
import OTPCheckbox from '@/components/ui/checkbox/OTPCheckbox'
import CHHContact from '@/components/ui/custom/CHHContact'
import GenerateOTPSVG from '@/public/images/account-recovery/2-generate_otp.svg'
import { generateOtp } from '@/services/passwordRecoveryService'
import useOtpStore from '@/state/useOtpStore'
import useUiStore from '@/state/useUiStore'
import { STEPPER_IMAGE_WIDTH } from '@/utils/fixtures'
import GenerateOTPSchema from '@/validators/generateOTPSchema'
import { zodResolver } from '@hookform/resolvers/zod'

type optionType = { name: 'mobile' | 'email'; label: string }

const GenerateOTP: React.FC = (): ReactNode => {
  const setVerifyAccountStep: SetAccountRecoveryStepType = useUiStore(
    state => state.setAccountRecoveryStep,
  )
  const otpIdentifier: string = useOtpStore(state => state.otpIdentifier)
  const recoveryOtpContactDetails: RecoveryOtpContactDetailsStateType =
    useOtpStore(state => state.recoveryOtpContactDetails)
  const setVerifyOtpUrl: SetVerifyOtpStateType = useOtpStore(
    state => state.setVerifyOtpUrl,
  )
  const setSendOtpMode: SetSendOtpModeStateType = useOtpStore(
    state => state.setSendOtpMode,
  )
  const defaultValues = useMemo(() => ({ mobile: false, email: false }), [])

  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = useForm<GenerateOTPFormDataType>({
    defaultValues,
    resolver: zodResolver(GenerateOTPSchema),
  })

  const handleFormSubmit = async (form: GenerateOTPFormDataType) => {
    try {
      const { email: isSendToEmail, mobile: isSendToMobile } = form
      const { isOtpSent, verifyOtpUrl } = await generateOtp({
        identifier: otpIdentifier,
        isSendToEmail,
        isSendToMobile,
      })

      if (isOtpSent && verifyOtpUrl) {
        setVerifyOtpUrl(verifyOtpUrl)
        setSendOtpMode({ isSendToEmail, isSendToMobile })
        setVerifyAccountStep('verifyOTP')
      }
    } catch (error) {
      console.error('Generate Error:', error)
    }
  }

  const { email, mobileNumber } = recoveryOtpContactDetails
  const options: optionType[] = [
    {
      name: 'mobile',
      label: `Mobile Number: ${mobileNumber}`,
    },
    {
      name: 'email',
      label: `Email: ${email}`,
    },
  ]

  return (
    <div className="fullscreen-form-box">
      <div className="stepper-bar">
        <Image src={GenerateOTPSVG} alt="" width={STEPPER_IMAGE_WIDTH} />
      </div>

      <p>
        {`We are pleased to inform you that we have found your record in our
        database. Kindly confirm through One-Time Password (OTP) to proceed `}
        <span className="text-error-500">*</span>
      </p>

      <form
        className="flex flex-col gap-6 w-full"
        onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex flex-col gap-5">
          {options.map((option: optionType) => (
            <Controller
              key={option.name}
              control={control}
              name={option.name}
              render={({ field: { value, onChange } }) => (
                <OTPCheckbox
                  id={option.name}
                  label={option.label}
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          ))}
        </div>

        <div className="flex flex-col gap-6 border border-black p-5">
          <p>
            If you do not have access to your registered mobile number and/or
            email address, please call us for assistance.
          </p>
          <CHHContact />
        </div>

        <AccountRecoveryFooterButtons
          isConfirmButtonDisabled={!isValid || isSubmitting}
          onBackClick={() => setVerifyAccountStep('verifyPatient')}
        />
      </form>
    </div>
  )
}

export default GenerateOTP
