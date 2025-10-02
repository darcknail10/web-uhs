/*
 * Created Date: January 14th 2025, 10:21:54 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 3rd 2025, 5:54:24 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import { cn } from '@/lib/utils'

import BackNavigationButton from '../ui/button/BackNavigationButton'

const CenterLayout: FC<ICenterLayoutProps> = ({
  children,
  className,
  title,
  onBack,
  isBackHidden,
  isTitleHidden,
  contentClassName,
}) => {
  return (
    <div className="flex min-h-screen justify-center items-center px-8 py-14">
      <div className={cn('flex flex-col w-full max-w-xl gap-2', className)}>
        {!isBackHidden && <BackNavigationButton onClick={onBack} />}
        {!isTitleHidden && (
          <h2 className="text-[25px] text-textPrimary p-2.5">{title}</h2>
        )}
        <div
          className={cn(
            'flex flex-col bg-white p-5 rounded-lg gap-5',
            contentClassName,
          )}>
          {children}
        </div>
      </div>
    </div>
  )
}

export default CenterLayout
