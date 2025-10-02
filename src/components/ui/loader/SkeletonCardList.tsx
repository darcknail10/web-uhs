/*
 * Created Date: August 19th 2025, 9:25:54 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'

import SkeletonList from './SkeletonList'

interface ISkeletonCardList {
  rowCount?: number
  listCount?: number
}

const SkeletonCardList: React.FC<ISkeletonCardList> = ({
  rowCount = 10,
  listCount = 3,
}) => {
  return (
    <div className="flex flex-col gap-4">
      {Array.from({ length: rowCount }).map((_, colIndex) => (
        <div
          key={colIndex}
          className="flex flex-row items-center gap-8 bg-card shadow-md rounded-lg p-3">
          <SkeletonList rows={listCount} isFullWidth={false} rowHeight="sm" />
        </div>
      ))}
    </div>
  )
}

export default SkeletonCardList
