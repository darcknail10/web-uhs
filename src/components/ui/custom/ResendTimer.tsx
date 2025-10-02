/*
 * Created Date: January 14th 2025, 2:51:29 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 11th 2025, 5:20:54 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { BaseSyntheticEvent, FC } from 'react'
import { secondsToMinutesAndSeconds } from '@/utils/datetimeHelper'

import { Button } from '../button'

const ResendTimer: FC<IResendTimerProps> = ({
  timer,
  onResendClick,
  loading = false,
}) => {
  const handleResendClick = (event?: BaseSyntheticEvent) => {
    event?.preventDefault()
    onResendClick?.()
  }

  return (
    <p className="subtext text-center">
      {`Didn't receive code? `}
      {timer ? (
        <span>
          Resend in{' '}
          <span className="text-primary">
            {secondsToMinutesAndSeconds(timer)}
          </span>
        </span>
      ) : (
        <Button
          variant="link"
          size="sm"
          className="text-primary font-poppins-bold underline normal-case p-0"
          disabled={loading}
          onClick={handleResendClick}>
          Resend OTP
        </Button>
      )}
    </p>
  )
}

export default ResendTimer
