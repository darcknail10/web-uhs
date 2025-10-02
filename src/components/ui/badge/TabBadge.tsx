/*
 * Created Date: January 17th 2025, 3:26:31 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 11th 2025, 5:31:07 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { FC } from 'react'
import clsx from 'clsx'
import { Badge } from '@/components/ui/badge'

const TabBadge: FC<ITabBadgeProps> = ({
  tabName,
  isSelected,
  onClick,
  className,
  count,
}) => {
  return (
    <Badge
      className={clsx(
        'font-poppins-bold px-3 py-2 rounded-3xl hover:cursor-pointer',
        {
          'text-white': isSelected,
          'text-primary bg-secondary': !isSelected,
        },
        className,
      )}
      variant={isSelected ? 'default' : 'outline'}
      onClick={onClick}>
      <p className="flex items-start gap-1 ">
        <span>{tabName}</span>
        {count ? <span className="text-[8px]">{`(${count})`}</span> : undefined}
      </p>
    </Badge>
  )
}

export default TabBadge
