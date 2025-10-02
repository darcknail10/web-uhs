/*
 * Created Date: March 11th 2025, 11:38:50 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'

import { Skeleton } from '../skeleton'

const SkeletonAdminDetailCard: React.FC = () => {
  const renderSkeletonRow = (count: number, className: string) => (
    <div className="flex flex-row justify-between gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className={className} />
      ))}
    </div>
  )

  return (
    <div className="flex flex-col space-y-5">
      <Skeleton className="h-8 w-[200px]" />
      {renderSkeletonRow(4, 'h-4 flex-1 rounded-xl')}
      {renderSkeletonRow(4, 'h-4 flex-1 rounded-xl')}
      <div className="flex flex-row justify-between gap-10">
        <Skeleton className="h-[200px] flex-1 rounded-xl" />
        <Skeleton className="h-[200px] flex-1 rounded-xl" />
      </div>
      <div className="flex flex-row justify-between gap-10">
        <div className="flex flex-row justify-between flex-1 gap-3">
          {renderSkeletonRow(2, 'h-4 flex-1 rounded-xl')}
        </div>
        <div className="flex flex-row justify-between flex-1 gap-3">
          {renderSkeletonRow(2, 'h-4 flex-1 rounded-xl')}
        </div>
      </div>
      <Skeleton className="h-[100px] w-full" />
    </div>
  )
}

export default SkeletonAdminDetailCard
