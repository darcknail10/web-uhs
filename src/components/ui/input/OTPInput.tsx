/*
 * Created Date: January 14th 2025, 11:16:28 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 20th 2025, 8:31:03 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { forwardRef, ForwardRefRenderFunction } from 'react'
import { REGEXP_ONLY_DIGITS } from 'input-otp'
import { CircleAlert } from 'lucide-react'

import { InputOTP, InputOTPGroup, InputOTPSlot } from '../input-otp'

const OTPInput: ForwardRefRenderFunction<HTMLInputElement, IOTPInputProps> = (
  { value, onChange, error, numericOnly = true },
  ref,
) => {
  const errorClass = error ? '!border-error' : undefined

  const handleChange = (newValue: string) => {
    if (numericOnly) onChange?.(newValue.replace(/\D/g, ''))
    else onChange?.(newValue)
  }

  return (
    <div>
      <InputOTP
        ref={ref}
        minLength={6}
        maxLength={6}
        pattern={REGEXP_ONLY_DIGITS}
        value={value}
        onChange={handleChange}>
        <InputOTPGroup>
          <InputOTPSlot index={0} className={errorClass} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={1} className={errorClass} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={2} className={errorClass} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={3} className={errorClass} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={4} className={errorClass} />
        </InputOTPGroup>
        <InputOTPGroup>
          <InputOTPSlot index={5} className={errorClass} />
        </InputOTPGroup>
      </InputOTP>
      {error && (
        <div className="flex gap-1.5 text-error text-xs mt-2">
          <CircleAlert size={16} />
          {error}
        </div>
      )}
    </div>
  )
}

export default forwardRef(OTPInput)
