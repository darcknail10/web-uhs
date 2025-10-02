/*
 * Created Date: February 19th 2025, 12:01:23 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */
import React, { HTMLAttributes } from 'react'
import clsx from 'clsx'

import { Skeleton } from '../skeleton'

const SkeletonImage: React.FC<HTMLAttributes<HTMLDivElement>> = ({
  className,
}) => {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className={clsx('h-[500px] w-full rounded-xl', className)} />
    </div>
  )
}

export default SkeletonImage
