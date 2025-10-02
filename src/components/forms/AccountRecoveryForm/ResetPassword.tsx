/*
 * Created Date: January 13th 2025, 3:28:09 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 3:48:10 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useMemo } from 'react'
import Image from 'next/image'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AccountRecoveryFooterButtons from '@/components/layouts/forms/AccountRecoveryFooterButtons'
import FormInput from '@/components/ui/input/FormInput'
import PasswordValidation from '@/components/ui/validation/PasswordValidation'
import ResetPasswordSVG from '@/public/images/account-recovery/4-password.svg'
import { updatePassword } from '@/services/passwordRecoveryService'
import useOtpStore from '@/state/useOtpStore'
import useUiStore from '@/state/useUiStore'
import { MAX_LENGTH, MIN_LENGTH, STEPPER_IMAGE_WIDTH } from '@/utils/fixtures'
import ResetPasswordSchema from '@/validators/resetPasswordSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const ResetPassword: React.FC = (): ReactNode => {
  const setVerifyAccountStep: SetAccountRecoveryStepType = useUiStore(
    state => state.setAccountRecoveryStep,
  )
  const otp: string = useOtpStore(state => state.otp)
  const sendOtpMode: SendOtpModeStateType = useOtpStore(
    state => state.sendOtpMode,
  )
  const verifyOtpUrl: string = useOtpStore(state => state.verifyOtpUrl)
  const identifier: string = useOtpStore(state => state.otpIdentifier)
  const setUserRecoveryDetails: SetUserRecoveryDetailsStateType = useOtpStore(
    state => state.setUserRecoveryDetails,
  )

  const defaultValues = useMemo(
    () => ({
      password: '',
      confirmPassword: '',
    }),
    [],
  )

  const {
    control,
    handleSubmit,
    setError,
    formState: { isValid, isSubmitting, errors },
  } = useForm<ResetPasswordFormDataType>({
    defaultValues,
    resolver: zodResolver(ResetPasswordSchema),
  })

  const handleClickSave = async (
    form: ResetPasswordFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()

    if (form.password !== form.confirmPassword) {
      toast.dismiss()
      toast.error('Passwords do not match', {
        duration: 1500,
        position: 'bottom-left',
      })
      return
    }

    try {
      const { password } = form
      const { isSendToEmail, isSendToMobile } = sendOtpMode
      const { username, patientId, hasData } = await updatePassword({
        otp,
        identifier,
        newPassword: password,
        url: verifyOtpUrl,
        isSendToEmail,
        isSendToMobile,
      })

      if (hasData) {
        setUserRecoveryDetails({ username, patientId })
        setVerifyAccountStep('success')
      } else {
        setError('password', { message: 'Reset password failed' })
      }
    } catch (error) {
      console.error('Update Password - Recovery Error:', error)
      setError('password', {
        message: 'Reset password for account recovery failed',
      })
    }
  }

  return (
    <div className="fullscreen-form-box">
      <div className="stepper-bar">
        <Image src={ResetPasswordSVG} alt="" width={STEPPER_IMAGE_WIDTH} />
      </div>

      <p>Thank you for confirming your OTP. Please reset your password.</p>

      <form
        className="flex flex-col gap-10 w-full"
        onSubmit={handleSubmit(handleClickSave)}>
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, value } }) => (
            <div className="flex flex-col gap-3">
              <FormInput
                id="password"
                label="New Password"
                placeholder="Enter your password"
                type="password"
                value={value}
                onChange={onChange}
                minLength={MIN_LENGTH.PASSWORD}
                maxLength={MAX_LENGTH.PASSWORD}
                isFloatingLabel={false}
                required
                isPasswordField
                error={errors.password?.message}
              />
              <PasswordValidation password={value} />
            </div>
          )}
        />

        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, value } }) => (
            <FormInput
              id="confirmPassword"
              label="Confirm New Password"
              type="password"
              value={value}
              onChange={onChange}
              minLength={MIN_LENGTH.PASSWORD}
              maxLength={MAX_LENGTH.PASSWORD}
              placeholder="Confirm your password"
              isFloatingLabel={false}
              required
              isPasswordField={true}
            />
          )}
        />

        <AccountRecoveryFooterButtons
          isConfirmButtonDisabled={!isValid || isSubmitting}
          onConfirmLabel="Save Changes"
          onBackClick={() => setVerifyAccountStep('verifyOTP')}
        />
      </form>
    </div>
  )
}

export default ResetPassword
