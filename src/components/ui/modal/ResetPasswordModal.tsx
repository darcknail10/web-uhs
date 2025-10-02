/*
 * Created Date: June 16th 2025, 5:31:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 1st 2025, 8:45:50 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useMemo, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import SubmitButton from '@/components/ui/button/SubmitButton'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import FormInput from '@/components/ui/input/FormInput'
import ContainerToast from '@/components/ui/toast/ContainerToast'
import { DOKI_RESPONSE_MESSAGES } from '@/fixtures/doki'
import { forgotPassword } from '@/services/passwordRecoveryService'
import ResetPasswordLinkSchema from '@/validators/resetPasswordLinkSchema'
import { zodResolver } from '@hookform/resolvers/zod'
import { DialogProps } from '@radix-ui/react-dialog'

interface IResetPasswordModal extends DialogProps {
  isDoctor: boolean
}

const ResetPasswordModal: React.FC<IResetPasswordModal> = ({
  open,
  modal,
  onOpenChange,
  isDoctor,
}: IResetPasswordModal): ReactNode => {
  const defaultValues: ResetPasswordLinkFormDataType = useMemo(
    () => ({
      email: '',
      doctorCode: '',
    }),
    [],
  )
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<ResetPasswordLinkFormDataType>({
    defaultValues,
    resolver: zodResolver(ResetPasswordLinkSchema),
    mode: 'onChange',
  })

  const [resetDoctorCodeErrorMessage, setResetDoctorCodeErrorMessage] =
    useState<string>('')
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

  const handleToastClose = () => {
    setToastData(prev => ({ ...prev, show: false }))
  }

  const handleFormSubmit = async (
    form: ResetPasswordLinkFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    try {
      const { email, doctorCode } = form
      const { isSuccess, errorMessage } = await forgotPassword({
        email,
        doctorCode,
      })

      if (isSuccess === true) {
        setToastData({
          text: DOKI_RESPONSE_MESSAGES.SUCCESSFUL_EMAIL_RESET,
          subText: '',
          toastType: 'success',
          icon: 'check',
          hasCloseButton: true,
          duration: 3000,
          show: true,
        })
      } else {
        let dynamicErrorMessage = ''
        if (errorMessage === DOKI_RESPONSE_MESSAGES.INVALID_DR_CODE) {
          setResetDoctorCodeErrorMessage(DOKI_RESPONSE_MESSAGES.INVALID_DR_CODE)
          dynamicErrorMessage = DOKI_RESPONSE_MESSAGES.INVALID_DR_CODE
        } else {
          dynamicErrorMessage = DOKI_RESPONSE_MESSAGES.INVALID_RESET
        }
        console.error('Login Error Msg:', dynamicErrorMessage)
        if (dynamicErrorMessage !== DOKI_RESPONSE_MESSAGES.INVALID_DR_CODE) {
          setToastData({
            text: dynamicErrorMessage,
            subText: '',
            toastType: 'error',
            icon: 'warning',
            hasCloseButton: true,
            duration: 3000,
            show: true,
          })
        }
      }
    } catch (error) {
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
    } finally {
      setIsLoading(false)
    }
  }

  // watch values
  const email: string = watch('email')
  const doctorCode: string = watch('doctorCode')

  useEffect(() => {
    if (doctorCode) {
      setResetDoctorCodeErrorMessage('')
    }
  }, [doctorCode])

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal={modal}>
      <DialogContent showCloseButton>
        <DialogTitle>Reset Your Password</DialogTitle>
        <ContainerToast
          text={toastData.text}
          subText={toastData.subText}
          toastType={toastData.toastType}
          icon={toastData.icon}
          hasCloseButton={toastData.hasCloseButton}
          duration={toastData.duration}
          style={{ top: -85 }}
          show={toastData.show}
          onClose={handleToastClose}
        />
        <p className="body-regular">
          Enter your registered email and doctor code to receive a password
          reset link.
        </p>

        <form autoComplete="off" onSubmit={handleSubmit(handleFormSubmit)}>
          <div className="flex flex-col gap-4 pb-8">
            <Controller
              control={control}
              name="email"
              render={({ field: { onChange, value } }) => {
                const handleTrimChange = (inputValue: string) => {
                  const cleaned = inputValue?.trim().replace(/\s{2,}/g, ' ')
                  onChange(cleaned)
                }

                return (
                  <FormInput
                    id="email"
                    label="Email Address"
                    type="text"
                    value={value}
                    onChange={handleTrimChange}
                    maxLength={isDoctor ? 100 : 30}
                    placeholder="Enter your email address"
                    isFloatingLabel={false}
                    error={errors.email?.message}
                    showError={!!errors.email?.message}
                    required
                  />
                )
              }}
            />
            <Controller
              control={control}
              name="doctorCode"
              render={({ field: { onChange, value } }) => {
                const handleTrimChange = (inputValue: string) => {
                  const cleaned = inputValue?.trim().replace(/\s{2,}/g, ' ')
                  onChange(cleaned)
                }

                return (
                  <FormInput
                    id="doctorCode"
                    label="Doctor Code"
                    type="text"
                    value={value}
                    onChange={handleTrimChange}
                    maxLength={isDoctor ? 10 : 30}
                    placeholder="Enter your doctor code"
                    isFloatingLabel={false}
                    error={
                      errors.doctorCode?.message || resetDoctorCodeErrorMessage
                    }
                    showError={
                      !!errors.doctorCode?.message ||
                      !!resetDoctorCodeErrorMessage
                    }
                    required
                  />
                )
              }}
            />
          </div>
          <SubmitButton
            className="h6-bold capitalize w-full"
            type="submit"
            disabled={!(email && doctorCode) || isSubmitting}
            loading={isLoading}>
            Send Reset Link
          </SubmitButton>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default ResetPasswordModal
