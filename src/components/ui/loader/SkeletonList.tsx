/*
 * Created Date: May 2nd 2025, 5:00:52 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { ReactNode } from 'react'
import clsx from 'clsx'
import { Skeleton } from '@/components/ui/skeleton'

interface ISkeletonListProps {
  rows: number
  columns?: number
  isFullWidth?: boolean // prop to control skeleton list width
  rowHeight?: 'sm' | 'md' | 'lg'
}

const heightMap: Record<
  NonNullable<ISkeletonListProps['rowHeight']>,
  string
> = {
  sm: 'h-4',
  md: 'h-6', // default height
  lg: 'h-8',
}

const SkeletonList: React.FC<ISkeletonListProps> = ({
  rows = 5,
  columns = 1,
  isFullWidth = true,
  rowHeight = 'md',
}): ReactNode => {
  const getRandomWidth = () => {
    // Tailwind width classes from 1/4 to full for variation
    const widths = [
      'w-1/4',
      'w-1/3',
      'w-2/5',
      'w-1/2',
      'w-3/5',
      'w-2/3',
      'w-3/4',
      'w-4/5',
      'w-11/12',
    ]
    return widths[Math.floor(Math.random() * widths.length)]
  }

  return (
    <div className="w-full space-y-3">
      {Array.from({ length: rows }).map((_, rowIndex) => (
        <div key={rowIndex} className="flex flex-row gap-3">
          {Array.from({ length: columns }).map((_, colIndex) => (
            <Skeleton
              key={colIndex}
              className={clsx(
                heightMap[rowHeight],
                isFullWidth ? 'w-full' : getRandomWidth(),
              )}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default SkeletonList
