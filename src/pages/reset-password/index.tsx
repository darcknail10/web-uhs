/*
 * Created Date: June 23rd 2025, 2:23:30 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 18th 2025, 2:09:52 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useMemo, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { HttpStatusCode } from 'axios'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import FullScreenLayout from '@/components/layouts/FullScreenLayout'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import PasswordInput from '@/components/ui/input/PasswordInput'
import PasswordValidation from '@/components/ui/validation/PasswordValidation'
import { useToast } from '@/context/ToastProvider'
import { doctorForgotPassword } from '@/services/passwordRecoveryService'
import { GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'
import { PAGE_URL } from '@/utils/fixtures'
import ChangePasswordDoctorSchema from '@/validators/changePasswordDoctorSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const ResetPasswordPage: NextPageWithLayout = (): ReactNode => {
  const router: NextRouter = useRouter()
  const [rawToken, setRawToken] = useState<string | null>(null)
  const [rawUserName, setRawUserName] = useState<string | null>(null)

  const [isLoading, setIsLoading] = useState<boolean>(false)

  const defaultValues: ChangeDoctorPasswordFormDataType = useMemo(
    () => ({
      newPassword: '',
      confirmPassword: '',
    }),
    [],
  )

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
    trigger,
  } = useForm<ChangeDoctorPasswordFormDataType>({
    defaultValues,
    resolver: zodResolver(ChangePasswordDoctorSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  })

  const { showToast } = useToast()

  useEffect(() => {
    const { token, un } = router.query

    if (!router.isReady) return

    if (!token || !un) {
      router.push(PAGE_URL.LOGIN)
      return
    }

    setRawToken(Array.isArray(token) ? token[0] : token)
    setRawUserName(Array.isArray(un) ? un[0] : un)
  }, [router])

  const handleFormSubmit = async (
    form: ChangeDoctorPasswordFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()
    setIsLoading(true)

    if (!rawToken || !rawUserName) return

    try {
      const { newPassword } = form

      const response: DoctorForgotPasswordResponseType =
        await doctorForgotPassword({
          userName: rawUserName,
          token: rawToken,
          password: newPassword,
        })

      if (response.status === HttpStatusCode.Ok) {
        showToast(
          'Your Password has been successfully updated',
          '',
          'check',
          'success',
          'close',
          'top-center',
        )

        router.push(PAGE_URL.LOGIN)
      } else {
        showToast(
          'Password update failed',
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
        'Reset Password error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsLoading(false)
    }
  }

  const isDirty = Object.keys(watch()).every(key =>
    watch(key as keyof ChangeDoctorPasswordFormDataType),
  )
  const isDisabled = !isDirty || !isValid

  return (
    <div className="flex justify-center px-8 py-14">
      <div className="flex flex-col w-full max-w-2xl gap-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-[25px text-black p-2.5">Forgot Password</h2>
          <form
            autoComplete="off"
            className="flex flex-col gap-10"
            onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="flex flex-col bg-white px-8 py-8 gap-8">
              <Controller
                control={control}
                name="newPassword"
                render={({ field: { onChange, value, onBlur } }) => {
                  const handleChange = (newValue: string) => {
                    onChange(newValue?.trim()?.replaceAll(' ', ''))
                    if (watch('confirmPassword')) trigger('confirmPassword')
                  }

                  return (
                    <PasswordInput
                      name="newPassword"
                      label="New Password"
                      value={value}
                      placeholder="Enter your password"
                      showError={!!errors?.newPassword}
                      errorMessage={errors?.newPassword?.message}
                      onChange={handleChange}
                      onBlur={onBlur}
                      validation={<PasswordValidation password={value} />}
                    />
                  )
                }}
              />
              <Controller
                control={control}
                name="confirmPassword"
                render={({ field: { onChange, value, onBlur } }) => {
                  const handleChange = (newValue: string) => {
                    onChange(newValue?.trim()?.replaceAll(' ', ''))
                    trigger('confirmPassword')
                  }

                  return (
                    <PasswordInput
                      name="confirmPassword"
                      label="Confirm New Password"
                      value={value}
                      placeholder="Enter your password"
                      showError={!!errors?.confirmPassword}
                      errorMessage={errors?.confirmPassword?.message}
                      onChange={handleChange}
                      onBlur={onBlur}
                    />
                  )
                }}
              />
            </div>
            <div className="flex flex-row items-center space-x-2 w-full">
              <Button
                type="button"
                className="w-full h-[45px] normal-case h6-bold rounded-xl outline hover:bg-inherit"
                onClick={() => router.push(PAGE_URL.LOGIN)}>
                Cancel
              </Button>
              <SubmitButton
                disabled={isDisabled || isLoading}
                loading={isLoading}
                className={clsx({
                  '!bg-disabled': isDisabled || isLoading,
                })}>
                Save
              </SubmitButton>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

ResetPasswordPage.getLayout = (page: ReactNode) => (
  <FullScreenLayout>{page}</FullScreenLayout>
)

export default ResetPasswordPage
