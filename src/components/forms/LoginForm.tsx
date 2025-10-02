/*
 * Created Date: January 9th 2025, 3:04:47 pm
 * Author: Kirby Lopez
 * Last Modified: July 29th 2025, 2:21:55 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { NextRouter, useRouter } from 'next/router'
import { HttpStatusCode } from 'axios'
import { Controller, useForm } from 'react-hook-form'
import LoginButton from '@/components/ui/button/LoginButton'
import CHHLogo from '@/components/ui/custom/CHHLogo'
import FormInput from '@/components/ui/input/FormInput'
import ContainerToast from '@/components/ui/toast/ContainerToast'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import { authLogin } from '@/services/authService'
import useAuthStore from '@/state/useAuthStore'
import useProfileStore from '@/state/useProfileStore'
import { PAGE_HEADER, PAGE_URL, ROLE } from '@/utils/fixtures'
import LoginSchema from '@/validators/loginSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import ErrorHandlingModal from '../ui/modal/ErrorHandlingModal'

const LoginForm = () => {
  const router: NextRouter = useRouter()
  const [isLimitModalOpen, setIsLimitModalOpen] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [toastData, setToastData] = useState<{
    text: string
    subText: string
    toastType: string
    icon: string
    hasCloseButton: boolean
    duration: number
    show: boolean
  }>({
    text: '',
    subText: '',
    toastType: '',
    icon: '',
    hasCloseButton: true,
    duration: 3000,
    show: false,
  })

  const setUser = useAuthStore(state => state.setUser)
  const { setProfileImage } = useProfileStore()

  const defaultValues: LoginFormDataType = useMemo(
    () => ({
      username: '',
      password: '',
    }),
    [],
  )

  const {
    control,
    reset,
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = useForm<LoginFormDataType>({
    defaultValues,
    resolver: zodResolver(LoginSchema),
  })

  const handleToastClose = () => {
    setToastData(prev => ({ ...prev, show: false }))
  }
  const handleFormSubmit = async (
    form: LoginFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    try {
      const { username, password } = form
      const { user, resp_err } = await authLogin({ username, password })

      if (user) {
        setProfileImage(user?.profileImage || '')
        setUser(user)

        setToastData({
          text: 'User successfully logged in',
          subText: '',
          toastType: 'success',
          icon: 'check',
          hasCloseButton: true,
          duration: 3000,
          show: true,
        })

        setTimeout(() => {
          reset()
          if (!user.username) {
            router.push(PAGE_URL.NOMINATE_USERNAME)
          } else if (user?.role === ROLE.DOCTOR && !user.isPolicyAgreed) {
            router.push(DOCTOR_PORTAL_URL.TERMS_AND_CONDITIONS)
          } else {
            router.push(PAGE_URL.HOME)
          }
        }, 1500)
      } else if (
        resp_err?.response.data.message == 'Login fail' &&
        resp_err?.response.status == HttpStatusCode.BadRequest
      ) {
        setToastData({
          text: 'The username or password is incorrect',
          subText: '',
          toastType: 'error',
          icon: 'warning',
          hasCloseButton: true,
          duration: 3000,
          show: true,
        })
        setUser(null)
        setIsLoading(false)
      } else if (
        resp_err?.response.data.message == 'Account not found' &&
        resp_err?.response.status == HttpStatusCode.NotFound
      ) {
        setToastData({
          text: `${'User doesn’t have Chong Hua account'}`,
          subText: '',
          toastType: 'error',
          icon: 'warning',
          hasCloseButton: true,
          duration: 3000,
          show: true,
        })
        setUser(null)
        setIsLoading(false)
      } else if (
        resp_err?.response.status == HttpStatusCode.InternalServerError
      ) {
        setToastData({
          text: 'An unexpected error occurred',
          subText: 'Please try again later.',
          toastType: 'error',
          icon: 'warning',
          hasCloseButton: true,
          duration: 3000,
          show: true,
        })
        setUser(null)
        setIsLoading(false)
      } else if (user == null) {
        setIsLimitModalOpen(true)
        setUser(null)
        setIsLoading(false)
      }
    } catch (error) {
      setIsLoading(false)
      console.error('Login Error:', error)
      setToastData({
        text: 'An unexpected error occurred',
        subText: 'Please try again later.',
        toastType: 'error',
        icon: 'warning',
        hasCloseButton: true,
        duration: 3000,
        show: true,
      })
    }
  }

  return (
    <>
      <div className="flex flex-col min-h-screen w-full relative justify-center items-center">
        <div className="flex flex-col w-full gap-4 relative">
          {/* Dynamically render the toast only when isVisible is true */}
          <ContainerToast
            text={toastData.text}
            subText={toastData.subText}
            toastType={toastData.toastType}
            icon={toastData.icon}
            hasCloseButton={toastData.hasCloseButton}
            duration={toastData.duration}
            style={{ top: -70 }}
            show={toastData.show}
            onClose={handleToastClose}
          />

          <div className="m-auto">
            <CHHLogo width={300} height={132} />
          </div>
          <h5 className="h5-bold mt-4">Log In</h5>

          <form autoComplete="off" onSubmit={handleSubmit(handleFormSubmit)}>
            <div className="flex flex-col gap-4 w-full">
              <Controller
                control={control}
                name="username"
                render={({ field: { onChange, value } }) => {
                  const handleTrimChange = (inputValue: string) => {
                    onChange(inputValue?.trim()?.replaceAll(' ', ''))
                  }

                  return (
                    <FormInput
                      id="username"
                      label="Username"
                      type="text"
                      value={value}
                      onChange={handleTrimChange}
                      maxLength={30}
                      placeholder="Enter your Patient No./Username"
                      isFloatingLabel={false}
                    />
                  )
                }}
              />
              <Controller
                control={control}
                name="password"
                render={({ field: { onChange, value } }) => {
                  const handleTrimChange = (inputValue: string) => {
                    onChange(inputValue?.trim()?.replaceAll(' ', ''))
                  }

                  return (
                    <FormInput
                      id="password"
                      label="Password"
                      type="password"
                      value={value}
                      onChange={handleTrimChange}
                      maxLength={100}
                      placeholder="Enter your Password"
                      isFloatingLabel={false}
                      isPasswordField
                    />
                  )
                }}
              />
              <Link
                href="/account-recovery"
                className="text-black bodysub-regular text-right hover:underline">
                Forgot Login Details?
              </Link>
              <LoginButton
                type="submit"
                disabled={!isValid || isSubmitting || isLoading}
                loading={isSubmitting || isLoading}
                size="full"
              />
            </div>
          </form>

          <p className="caption-regular text-center">
            {`By signing in, you agree to our `}
            <Link
              href="/terms-and-conditions"
              className="text-primary font-poppins-bold underline">
              {PAGE_HEADER.TERMS_AND_CONDITIONS}
            </Link>
          </p>
        </div>
      </div>
      <ErrorHandlingModal
        open={isLimitModalOpen}
        onOpenChange={setIsLimitModalOpen}
        onConfirmClick={() => setIsLimitModalOpen(false)}
        header="Sorry, Dok."
        text="The maximum login limit has been reached."
      />
    </>
  )
}

export default LoginForm
