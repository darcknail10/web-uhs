/*
 * Created Date: January 14th 2025, 1:28:59 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 11th 2025, 5:33:27 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { FC, useEffect, useMemo, useRef, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import { useToast } from '@/context/ToastProvider'
import { constants } from '@/lib/constants'
import { PH_COUNTRY_CODE } from '@/lib/constants'
import useAuthStore from '@/state/useAuthStore'
import { useVerifyOtpStore } from '@/state/useVerifyOtpStore'
import { USER_ROLES, VERIFY_OTP_TYPE } from '@/utils/fixtures'
import { maskEmail, maskPhMobileNumber } from '@/utils/stringHelper'
import VerifyOtpSchema from '@/validators/verifyOtpSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import ResendTimer from '../ui/custom/ResendTimer'
import OTPInput from '../ui/input/OTPInput'

const VerifyOtpForm: FC<IVerifyOtpFormProps> = ({
  type,
  value,
  goToPage,
  clearBackHistory = false,
  successMessage = null,
}) => {
  const router: NextRouter = useRouter()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const runOtpApi = useVerifyOtpStore(state => state.runOtpApi)
  const runResetOtpApi = useVerifyOtpStore(state => state.runResetOtpApi)
  const otpInputRef = useRef<HTMLInputElement>(null)
  const [timer, setTimer] = useState<number>(constants.RESEND_OTP_TIMER)
  const [resetOtpId, setResetOtpId] = useState<string>('0')
  const { showToast } = useToast()
  const timerStartRef = useRef<number | null>(null)
  const currentUser = useAuthStore(state => state.user)

  useEffect(() => {
    otpInputRef.current?.focus()
  }, [])

  useEffect(() => {
    // Set the start timestamp when the component mounts or the timer resets
    if (timerStartRef.current === null) {
      timerStartRef.current = Date.now()
    }

    const updateTimer = () => {
      const elapsedSeconds = Math.floor(
        (Date.now() - (timerStartRef.current || 0)) / 1000,
      )
      const remainingTime = Math.max(
        constants.RESEND_OTP_TIMER - elapsedSeconds,
        0,
      )
      setTimer(remainingTime)
    }

    // Update timer every second using requestAnimationFrame
    const tick = () => {
      updateTimer()
      if (timer > 0) {
        requestAnimationFrame(tick)
      }
    }

    tick() // Start ticking

    return () => {
      timerStartRef.current =
        Date.now() - (constants.RESEND_OTP_TIMER - timer) * 1000
    }
  }, [])

  const defaultValues: VerifyOtpFormDataType = useMemo(() => ({ otp: '' }), [])

  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isSubmitting, errors },
    setError,
    clearErrors,
  } = useForm<VerifyOtpFormDataType>({
    defaultValues,
    resolver: zodResolver(VerifyOtpSchema),
    reValidateMode: 'onSubmit',
  })

  const handleFormSubmit = async (
    form: VerifyOtpFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()
    const { otp } = form

    try {
      if (!runOtpApi) return

      const { isValid, isExpired, message, hasData } = await runOtpApi(
        otp,
        resetOtpId,
      )

      if (isExpired === true && isValid === true) {
        setError('otp', { message: 'Expired OTP' })
        return setIsLoading(false)
      }

      if (isValid === false) {
        setError('otp', { message: 'Invalid OTP' })
        return setIsLoading(false)
      }

      if (!hasData) {
        showToast(message, '', 'warning', 'error', 'close', 'bottom-left')
        return setIsLoading(false)
      }

      if (goToPage && isValid) {
        if (successMessage) {
          showToast(
            successMessage,
            '',
            'check',
            'success',
            'close',
            'bottom-left',
          )
        }

        setTimeout(() => {
          if (clearBackHistory) {
            router.replace(goToPage)

            window.history.pushState(null, '', window.location.href)
            window.onpopstate = () => {
              router.replace(goToPage)
            }
          }

          if (type === VERIFY_OTP_TYPE.MOBILE) {
            router.push(
              {
                pathname: goToPage,
                query: { mobileNumber: (value as MobileNumberType)?.number },
              },
              goToPage,
            )
          } else {
            router.push(goToPage)
          }
        }, 2500)

        return
      }

      // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
    } catch (_error) {
      setError('otp', { message: 'Invalid OTP' })
      reset()
      return setIsLoading(false)
    }
  }

  const handleResendClick = async () => {
    setIsLoading(true)
    if (runResetOtpApi) {
      const { otpID } = await runResetOtpApi()
      setResetOtpId(otpID?.toString() ?? '0')
    }

    timerStartRef.current = Date.now()
    setTimer(constants.RESEND_OTP_TIMER)
    setIsLoading(false)
  }

  const isDisabled = !isValid || isSubmitting || isLoading
  const sendTo = type === VERIFY_OTP_TYPE.MOBILE ? 'number' : 'email'
  const isDoctor = currentUser?.role === USER_ROLES.DOCTOR
  const isMobile = type === VERIFY_OTP_TYPE.MOBILE

  const getMaskedValue = (isDoctor: boolean, isMobile: boolean): string => {
    if (isDoctor) {
      if (isMobile) {
        return maskEmail(currentUser?.emailAddress as string)
      }
      return maskPhMobileNumber({
        countryCode: PH_COUNTRY_CODE,
        number: currentUser?.mobileNumber,
      } as MobileNumberType)
    }

    if (isMobile) {
      return maskPhMobileNumber(value as MobileNumberType)
    }

    return maskEmail(value as string)
  }

  const maskedValue = getMaskedValue(isDoctor, isMobile)

  return (
    <div className="flex flex-col gap-8">
      <p className="subtext">
        Enter the verification code we just sent to your
        {` ${currentUser?.role === USER_ROLES.DOCTOR ? 'number' : sendTo} `}
        {maskedValue}.
      </p>
      <form
        className="flex flex-col gap-4"
        onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="flex flex-col gap-8">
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
                  ref={otpInputRef}
                  value={value}
                  onChange={handleChange}
                  error={errors.otp?.message}
                />
              )
            }}
          />
          <ResendTimer
            timer={timer}
            onResendClick={handleResendClick}
            loading={isSubmitting || isLoading}
          />
        </div>
        <SubmitButton
          disabled={isDisabled}
          loading={isSubmitting || isLoading}
          className={clsx({ '!bg-disabled': isDisabled })}>
          Verify
        </SubmitButton>
      </form>
    </div>
  )
}

export default VerifyOtpForm
