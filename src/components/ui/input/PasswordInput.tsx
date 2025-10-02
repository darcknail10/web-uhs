/*
 * Created Date: July 7th 2025, 3:15:35 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 7th 2025, 3:39:50 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import React, { FC, FocusEventHandler, ReactNode } from 'react'
import FormInput from '@/components/ui/input/FormInput'
import { MAX_LENGTH } from '@/utils/fixtures'

interface IPasswordInputProps {
  name: keyof ChangeDoctorPasswordFormDataType
  label: string
  value: string
  placeholder: string
  showError: boolean
  errorMessage?: string
  onChange: PasswordOnChangeFunctionType
  onBlur?: FocusEventHandler<HTMLInputElement>
  validation?: ReactNode
}

const PasswordInput: FC<IPasswordInputProps> = ({
  name,
  label,
  value,
  placeholder,
  showError,
  errorMessage,
  onChange,
  onBlur,
  validation,
}) => {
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
        error={errorMessage}
        showError={showError}
      />
      {validation}
    </div>
  )
}

export default PasswordInput
