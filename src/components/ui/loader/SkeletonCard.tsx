/*
 * Created Date: February 11th 2025, 7:32:34 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */
import React from 'react'

import { Skeleton } from '../skeleton'

const SkeletonCard: React.FC = () => {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[285px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
        <Skeleton className="h-4 w-[150px]" />
        <Skeleton className="h-4 w-[230px]" />
      </div>
      <div>
        <Skeleton className="h-8 w-full" />
      </div>
    </div>
  )
}

export default SkeletonCard
