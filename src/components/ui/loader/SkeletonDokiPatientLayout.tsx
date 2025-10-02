/*
 * Created Date: May 19th 2025, 7:47:59 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'

import { Skeleton } from '../skeleton'

import SkeletonDokiPatientCard from './SkeletonDokiPatientCard'

const SkeletonDokiPatientLayout: React.FC = () => {
  const renderSkeletonRow = (count: number, className: string) => (
    <div className="flex flex-row gap-3">
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton key={index} className={className} />
      ))}
    </div>
  )

  return (
    <div className="flex flex-col space-y-5 content-container mx-auto bg-white rounded-lg p-6">
      <Skeleton className="h-8 w-[200px]" />
      {renderSkeletonRow(3, 'h-4 w-1/6 rounded-xl')}
      {renderSkeletonRow(1, 'h-8 flex-1 rounded-xl')}

      {renderSkeletonRow(1, 'h-4 w-1/3 rounded-xl ml-auto')}

      <div className="grid grid-cols-2 gap-8 !mt-12">
        {Array.from({ length: 10 }).map((_, colIndex) => (
          <SkeletonDokiPatientCard key={colIndex} />
        ))}
      </div>
    </div>
  )
}

export default SkeletonDokiPatientLayout
