/*
 * Created Date: January 16th 2025, 9:19:02 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 24th 2025, 4:23:58 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FocusEventHandler, ReactNode, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import { HttpStatusCode } from 'axios'
import clsx from 'clsx'
import { Controller, useForm } from 'react-hook-form'
import { useToast } from '@/context/ToastProvider'
import { changePassword } from '@/services/authService'
import useAuthStore from '@/state/useAuthStore'
import { ALLOWED_ADMIN_ROLES, MAX_LENGTH, PAGE_URL } from '@/utils/fixtures'
import { USER_ROLES } from '@/utils/fixtures'
import ChangePasswordSchema from '@/validators/changePasswordSchema'
import { zodResolver } from '@hookform/resolvers/zod'

import SubmitButton from '../ui/button/SubmitButton'
import FormInput from '../ui/input/FormInput'
import PasswordValidation from '../ui/validation/PasswordValidation'

const ChangePasswordForm = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const defaultValues: ChangePasswordFormDataType = useMemo(
    () => ({
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    }),
    [],
  )

  const {
    control,
    handleSubmit,
    formState: { isSubmitting, errors, isValid },
    watch,
    trigger,
    setError,
  } = useForm<ChangePasswordFormDataType>({
    defaultValues,
    resolver: zodResolver(ChangePasswordSchema),
    mode: 'onBlur',
    reValidateMode: 'onBlur',
  })

  const router = useRouter()
  const { showToast } = useToast()

  const { user } = useAuthStore()
  const isAdmin: boolean = ALLOWED_ADMIN_ROLES.includes(user?.role || '')

  const handleFormSubmit = async (
    form: ChangePasswordFormDataType,
    event?: React.BaseSyntheticEvent,
  ) => {
    setIsLoading(true)
    event?.preventDefault()

    const { oldPassword, newPassword } = form

    const payload = {
      password: oldPassword,
      newPassword: newPassword,
    }
    const res = await changePassword(payload)
    if (res.status === HttpStatusCode.Ok) {
      showToast(
        'Your Password has been successfully updated',
        '',
        'check',
        'success',
        'close',
        'top-center',
      )
      if (!isAdmin) {
        setTimeout(() => {
          router.push(PAGE_URL.HOME)
        }, 2000)
      }
      setIsLoading(false)
    } else {
      showToast(
        'Password update failed',
        '',
        'warning',
        'error',
        'close',
        'top-center',
      )
      setError('oldPassword', { message: 'Incorrect current password' })
      setIsLoading(false)
    }
  }

  const renderPasswordInput = (
    name: keyof ChangePasswordFormDataType,
    label: string,
    value: string,
    placeholder: string,
    showError: boolean,
    onChange: PasswordOnChangeFunctionType,
    onBlur?: FocusEventHandler<HTMLInputElement>,
    validation?: ReactNode,
  ) => {
    return (
      <div className="flex flex-col gap-3">
        <FormInput
          id={name}
          name={name}
          label={label}
          placeholder={placeholder}
          type="password"
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          maxLength={MAX_LENGTH.PASSWORD}
          isFloatingLabel={false}
          required
          isPasswordField
          error={errors[name]?.message}
          showError={showError}
        />
        {validation}
      </div>
    )
  }

  const isDirty = Object.keys(watch()).every(key =>
    watch(key as keyof ChangePasswordFormDataType),
  )
  const isDisabled = !isDirty || !isValid || isLoading

  return (
    <form
      autoComplete="off"
      className="flex flex-col gap-10"
      onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="flex flex-col gap-4">
        <Controller
          control={control}
          name="oldPassword"
          render={({ field: { onChange, value, onBlur } }) => {
            const handleTrimChange = (inputValue: string) => {
              onChange(inputValue?.trim()?.replaceAll(' ', ''))
            }
            return renderPasswordInput(
              'oldPassword',
              'Current Password',
              value,
              user?.role != USER_ROLES.DOCTOR
                ? 'Enter your current password'
                : 'Enter your password',
              true,
              handleTrimChange,
              onBlur,
            )
          }}
        />
        <Controller
          control={control}
          name="newPassword"
          render={({ field: { onChange, value, onBlur } }) => {
            const handleChange = (newValue: string) => {
              onChange(newValue?.trim()?.replaceAll(' ', ''))
              if (watch('confirmPassword')) trigger('confirmPassword')
            }

            return renderPasswordInput(
              'newPassword',
              'New Password',
              value,
              'Enter your password',
              true,
              handleChange,
              onBlur,
              <PasswordValidation password={value} />,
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

            return renderPasswordInput(
              'confirmPassword',
              'Confirm New Password',
              value,
              'Enter your password',
              true,
              handleChange,
              onBlur,
            )
          }}
        />
      </div>
      <SubmitButton
        disabled={isDisabled}
        loading={isSubmitting || isLoading}
        className={clsx({ '!bg-disabled': isDisabled })}>
        Save Changes
      </SubmitButton>
    </form>
  )
}

export default ChangePasswordForm
