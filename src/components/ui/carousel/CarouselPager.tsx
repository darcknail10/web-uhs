/*
 * Created Date: January 19th 2025, 9:03:26 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 20th 2025, 9:12:56 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import clsx from 'clsx'

interface ICarouselPagerProps {
  pages: number
  activeIndex: number
  onClick?: (_index: number) => void
  size?: 'sm' | 'md'
}

const CarouselPager: FC<ICarouselPagerProps> = ({
  pages,
  activeIndex,
  onClick,
  size = 'sm',
}) => {
  const isSmall = size === 'sm'
  const isMedium = size === 'md'

  return (
    <div className="flex flex-row gap-1 justify-center">
      {Array.from({ length: pages }).map((_, index) => {
        const isActive = activeIndex === index

        return (
          <button
            key={index}
            onClick={() => onClick?.(index)}
            className={clsx('transition-all rounded-full p-0', {
              'h-1': isSmall,
              'h-2': isMedium,
              'w-1': isSmall && !isActive,
              'w-3.5 bg-primary': isSmall && isActive,
              'w-1 bg-gray-300': isSmall && !isActive,
              'w-6 bg-primary': isMedium && isActive,
              'w-2 bg-gray-300': isMedium && !isActive,
            })}
          />
        )
      })}
    </div>
  )
}

export default CarouselPager
