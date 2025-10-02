/*
 * Created Date: February 7th 2025, 6:44:29 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: February 10th 2025, 9:03:05 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { FC, ReactNode } from 'react'

interface BadgeCounterProps {
  badgeCount: number
  children: ReactNode
}

const BadgeCounter: FC<BadgeCounterProps> = ({ children, badgeCount }) => {
  const maxBadgeCount = 9
  const isMaxExceed = badgeCount > maxBadgeCount

  return (
    <div className="relative">
      {children}
      {badgeCount > 0 && (
        <p className="absolute -bottom-1 -right-1 flex items-center justify-center w-4 h-4 caption-regular font-bold text-white bg-error rounded-full border-2 border-white !text-[8px]">
          {isMaxExceed ? '9+' : badgeCount}
        </p>
      )}
    </div>
  )
}

export default BadgeCounter
