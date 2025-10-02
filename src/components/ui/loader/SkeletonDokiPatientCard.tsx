/*
 * Created Date: February 11th 2025, 7:32:34 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */
import React from 'react'

import { Skeleton } from '../skeleton'

import SkeletonList from './SkeletonList'

const SkeletonDokiPatientCard: React.FC = () => {
  return (
    <div className="flex flex-row items-center gap-8  bg-card shadow-md rounded-lg p-3">
      <Skeleton className="h-[40px] aspect-square rounded-full" />
      <SkeletonList rows={5} isFullWidth={false} rowHeight="sm" />
    </div>
  )
}

export default SkeletonDokiPatientCard
