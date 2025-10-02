/*
 * Created Date: January 16th 2025, 8:35:45 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 11th 2025, 2:20:56 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { isUndefined } from 'lodash'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import {
  updateUserSettingsResetOtp,
  updateUserSettingsValidateOtp,
} from '@/services/userSettingsService'
import useAuthStore from '@/state/useAuthStore'
import useProfileStore from '@/state/useProfileStore'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'
import {
  ADMIN_PAGE_URL,
  MAX_LENGTH,
  PAGE_URL,
  USER_ROLES,
  VERIFY_OTP_TYPE,
} from '@/utils/fixtures'
import ChangeMobileSchema from '@/validators/changeMobileSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import { PhoneInput } from '../ui/input/PhoneInput'

const ChangeMobileForm: FC<IChangeMobileFormProps> = ({
  countryCode,
  mobileNumber,
}) => {
  const router: NextRouter = useRouter()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const currentUser = useAuthStore(state => state.user)
  const isAdmin = useAuthStore(
    state =>
      ![USER_ROLES.PATIENT, USER_ROLES.DOCTOR].includes(state.user?.role || ''),
  )
  const { updateMobileNumberFromApi } = useProfileStore()

  const {
    setType,
    resetTimer,
    setAction,
    setGoToPage,
    setToastMessage,
    setOtpApiToUse,
    setResetOtpApiToUse,
  } = useVerifyOtpStore(state => state)
  const setOtpValue = useVerifyOtpStore(state => state.setValue)

  const defaultValues: ChangeMobileFormDataType = useMemo(
    () => ({
      mobileNumber: {
        countryCode: countryCode ?? '',
        number: mobileNumber ?? '',
      },
    }),
    [countryCode, mobileNumber],
  )

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors, isValid },
  } = useForm<ChangeMobileFormDataType>({
    defaultValues,
    resolver: zodResolver(ChangeMobileSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  useEffect(() => {
    if (!isUndefined(router.query.mobileNumber)) {
      setValue(
        'mobileNumber',
        {
          countryCode: PH_COUNTRY_CODE,
          number: router.query.mobileNumber as string,
        },
        { shouldDirty: false },
      )
    }
  }, [])

  const handleFormSubmit = async (
    form: ChangeMobileFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    const { isUpdatedSuccess, isPending, message, hasData, otpID } =
      await updateMobileNumberFromApi(form.mobileNumber.number)

    if (isUpdatedSuccess && isPending) {
      setType(VERIFY_OTP_TYPE.MOBILE as VerifyOtpType)
      setOtpValue({ otpID })
      setAction('change_mobile')
      setGoToPage(
        isAdmin ? ADMIN_PAGE_URL.CHANGE_MOBILE : PAGE_URL.CHANGE_MOBILE,
      )
      if (currentUser?.role === USER_ROLES.DOCTOR) {
        setToastMessage('Mobile Number successfully updated.')
      } else {
        setToastMessage('Update Mobile Number Success.')
      }
      setOtpApiToUse((otp, newOtpId) => {
        return updateUserSettingsValidateOtp({
          userName: currentUser?.username || '',
          mobileNumber: form.mobileNumber.number,
          otp,
          otpID: Number(newOtpId) === 0 ? otpID : newOtpId,
        })
      })
      setResetOtpApiToUse(() => {
        return updateUserSettingsResetOtp({ otpID })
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

    setTimeout(() => {
      // Set verity-otp params to store
      setType(VERIFY_OTP_TYPE.MOBILE as VerifyOtpType)
      setOtpValue(form.mobileNumber)
      setAction('change_mobile')
      resetTimer()

      setIsLoading(false)
    }, 2000)
  }

  const isDisabled = !isValid || isSubmitting || isLoading

  return (
    <div className="flex flex-col gap-8">
      <p className="subtext">
        {currentUser?.role === USER_ROLES.DOCTOR
          ? 'Enter your new mobile number for us to send a verification code to your registered email address.'
          : 'Enter your new mobile number for us to send a verfication code.'}
      </p>
      <form
        autoComplete="off"
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex flex-col gap-8">
          <Controller
            control={control}
            name={'mobileNumber'}
            render={({ field: { onChange, value } }) => {
              return (
                <PhoneInput
                  id="mobileNumber"
                  label="Mobile Number"
                  value={value}
                  onChange={onChange}
                  maxLength={MAX_LENGTH.MOBILE_NUMBER}
                  required
                  error={
                    errors.mobileNumber?.message ??
                    errors.mobileNumber?.number?.message
                  }
                />
              )
            }}
          />
        </div>
        <SubmitButton
          disabled={isDisabled}
          loading={isSubmitting || isLoading}
          className={clsx({ '!bg-disabled': isDisabled })}>
          {currentUser?.role === USER_ROLES.DOCTOR
            ? 'Send Verification Code'
            : 'Save Changes'}
        </SubmitButton>
      </form>
    </div>
  )
}

export default ChangeMobileForm
