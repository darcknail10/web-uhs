/*
 * Created Date: January 16th 2025, 7:05:20 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 6th 2025, 11:36:53 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import {
  updateUserSettingsResetOtp,
  updateUserSettingsValidateOtp,
} from '@/services/userSettingsService'
import useAuthStore from '@/state/useAuthStore'
import useProfileStore from '@/state/useProfileStore'
import { useUnderSelfServiceStore } from '@/state/useUnderSelfServiceStore'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'
import {
  ADMIN_PAGE_URL,
  PAGE_URL,
  USER_ROLES,
  VERIFY_OTP_TYPE,
} from '@/utils/fixtures'
import ChangeEmailSchema from '@/validators/changeEmailSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import FormInput from '../ui/input/FormInput'

const ChangeEmailForm: FC<IChangeEmailFormProps> = ({ email }) => {
  const currentUser = useAuthStore(state => state.user)
  const isAdmin = useAuthStore(
    state =>
      ![USER_ROLES.PATIENT, USER_ROLES.DOCTOR].includes(state.user?.role || ''),
  )
  const { updateEmailAddressFromApi } = useProfileStore()
  const router: NextRouter = useRouter()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const setType = useVerifyOtpStore(state => state.setType)
  const setOtpValue = useVerifyOtpStore(state => state.setValue)
  const setGoToPage = useVerifyOtpStore(state => state.setGoToPage)
  const setToastMessage = useVerifyOtpStore(state => state.setToastMessage)
  const setOtpApiToUse = useVerifyOtpStore(state => state.setOtpApiToUse)
  const resetTimer = useVerifyOtpStore(state => state.resetTimer)
  const setAction = useVerifyOtpStore(state => state.setAction)
  const setResetOtpApiToUse = useVerifyOtpStore(
    state => state.setResetOtpApiToUse,
  )

  const defaultValues: ChangeEmailFormDataType = useMemo(
    () => ({
      emailAddress: email ?? '',
    }),
    [email],
  )

  const { inputValue, setInputValue } = useUnderSelfServiceStore()

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors, isValid },
  } = useForm<ChangeEmailFormDataType>({
    defaultValues,
    resolver: zodResolver(ChangeEmailSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const handleFormSubmit = async (
    form: ChangeEmailFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    const { isUpdatedSuccess, isPending, message, hasData, otpID } =
      await updateEmailAddressFromApi(form.emailAddress)

    if (isUpdatedSuccess && isPending) {
      setType(VERIFY_OTP_TYPE.EMAIL as VerifyOtpType)
      setOtpValue(inputValue)
      setAction('change_email')
      setGoToPage(isAdmin ? ADMIN_PAGE_URL.CHANGE_EMAIL : PAGE_URL.CHANGE_EMAIL)
      setToastMessage('Your Email Address has been successfully updated')
      setResetOtpApiToUse(() => {
        return updateUserSettingsResetOtp({ otpID })
      })
      setOtpApiToUse((otp, newOtpId) => {
        return updateUserSettingsValidateOtp({
          userName: currentUser?.username || '',
          email: form.emailAddress,
          otp,
          otpID: Number(newOtpId) === 0 ? otpID : newOtpId,
        })
      })
      resetTimer()

      router.push(isAdmin ? ADMIN_PAGE_URL.VERIFY_OTP : PAGE_URL.VERIFY_OTP)
    }

    if (!hasData && message) {
      toast.dismiss()
      toast.success(message, {
        duration: 1500,
        position: 'bottom-left',
      })
    }

    setIsLoading(false)
  }

  const isDisabled = !isValid || isSubmitting || isLoading

  return (
    <div className="flex flex-col gap-8">
      <p className="subtext">
        {currentUser?.role === USER_ROLES.DOCTOR
          ? 'Enter your new email address and we will send a verification code to your registered mobile number.'
          : 'Enter your new email address for us to send a new verification code.'}
      </p>
      <form
        autoComplete="off"
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex flex-col gap-8">
          <Controller
            control={control}
            name={'emailAddress'}
            render={({ field: { onChange, onBlur } }) => {
              const handleTrimChange = (getValue: string) => {
                onChange(getValue)
                setInputValue(getValue)
              }
              return (
                <FormInput
                  id={'emailAddress'}
                  label={'Email Address'}
                  type="text"
                  placeholder="Enter your email address"
                  value={inputValue}
                  onChange={handleTrimChange}
                  onBlur={onBlur}
                  isFloatingLabel={false}
                  required
                  error={errors.emailAddress?.message}
                />
              )
            }}
          />
        </div>
        <SubmitButton
          disabled={isDisabled}
          loading={isSubmitting || isLoading}
          className={clsx({ '!bg-disabled': isDisabled })}>
          Send Verification Code
        </SubmitButton>
      </form>
    </div>
  )
}

export default ChangeEmailForm
