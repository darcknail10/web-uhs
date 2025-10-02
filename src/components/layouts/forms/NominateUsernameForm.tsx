import { useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { HttpStatusCode } from 'axios'
import { Controller, useForm } from 'react-hook-form'
import Cookies from 'universal-cookie'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormInput from '@/components/ui/input/FormInput'
import ContainerToast from '@/components/ui/toast/ContainerToast'
import { nominateUsername } from '@/services/authService'
import useAuthStore from '@/state/useAuthStore'
import { MAINTENANCE_MODE, PAGE_URL, UHS_SESSION } from '@/utils/fixtures'
import NominateUsernameSchema from '@/validators/nominateUsernameSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import CenterLayout from '../CenterLayout'

const NominateUsernameForm = () => {
  const router = useRouter()
  const defaultValues: NominateUsernameType = useMemo(
    () => ({
      username: '',
    }),
    [],
  )
  const {
    control,
    handleSubmit,
    formState: { isValid, isSubmitting },
  } = useForm<NominateUsernameType>({
    defaultValues,
    resolver: zodResolver(NominateUsernameSchema),
  })

  const user = useAuthStore(state => state.user)
  const setUser = useAuthStore(state => state.setUser)

  const [toastData, setToastData] = useState<ToastDataProps>({
    text: '',
    subText: '',
    toastType: '',
    icon: '',
    hasCloseButton: true,
    duration: 3000,
    show: false,
  })

  const handleFormSubmit = async (
    form: NominateUsernameType,
    event?: React.BaseSyntheticEvent,
  ) => {
    event?.preventDefault()

    try {
      const res = await nominateUsername(form)

      const statusMessages: Record<number, string> = {
        200: 'Username created',
        400: 'Username already exists',
      }

      const message =
        statusMessages[res?.status] || 'An unexpected error occurred'

      setToastData({
        text: message,
        subText: '',
        toastType: res?.status === HttpStatusCode.Ok ? 'success' : 'error',
        icon: res?.status === HttpStatusCode.Ok ? 'check' : 'warning',
        hasCloseButton: true,
        duration: 3000,
        show: true,
      })

      if (res?.status === HttpStatusCode.Ok) {
        const updatedUser: UserType = {
          ...user!,
          username: form.username,
        }
        setUser(updatedUser)

        setTimeout(() => {
          router.push({ pathname: PAGE_URL.HOME })
        }, 1500)
      }
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Error:', error.message)
      } else {
        console.error('Unknown error:', error)
      }
    }
  }

  const handleToastClose = () => {
    setToastData(prev => ({ ...prev, show: false }))
  }
  const handleBack = () => {
    const cookies = new Cookies()
    cookies.remove(UHS_SESSION, { path: '/' })
    cookies.remove(MAINTENANCE_MODE, { path: '/' })

    setUser(null)
    router.push(PAGE_URL.LOGIN)
  }

  return (
    <CenterLayout
      title="Nominate Username"
      className="w-[560px]"
      onBack={() => handleBack()}>
      <ContainerToast
        text={toastData.text}
        subText={toastData.subText}
        toastType={toastData.toastType}
        icon={toastData.icon}
        hasCloseButton={toastData.hasCloseButton}
        duration={toastData.duration}
        style={{ right: 50, width: '350px' }}
        show={toastData.show}
        onClose={handleToastClose}
      />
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
                  placeholder="Enter Username"
                  minLength={10}
                  required
                  isFloatingLabel={false}
                />
              )
            }}
          />
          <SubmitButton
            type="submit"
            disabled={!isValid || isSubmitting}
            loading={false}
            size="full">
            Proceed
          </SubmitButton>
        </div>
      </form>
    </CenterLayout>
  )
}

export default NominateUsernameForm
