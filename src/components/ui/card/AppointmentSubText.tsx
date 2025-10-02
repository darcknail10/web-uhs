/*
 * Created Date: January 17th 2025, 12:37:06 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 18th 2025, 11:41:23 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC, memo } from 'react'
import clsx from 'clsx'

const AppointmentSubText: FC<IAppointmentSubTextProps> = ({
  text,
  className,
}) => {
  return (
    <div
      className={clsx(
        'gap-1 self-stretch max-w-full min-h-[14px] w-[196px] bodysub-regular text-textPrimary',
        className,
      )}>
      {text}
    </div>
  )
}

export default memo(AppointmentSubText)
