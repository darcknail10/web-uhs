/*
 * Created Date: August 19th 2025, 11:10:29 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'

import SkeletonCardList from './SkeletonCardList'

const SkeletonDokiPatientInfoLayout = () => {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col gap-5 w-3/5">
        <SkeletonCardList rowCount={1} listCount={10} />
        <SkeletonCardList rowCount={1} listCount={6} />
        <SkeletonCardList rowCount={1} listCount={2} />
        <SkeletonCardList rowCount={1} listCount={2} />
        <SkeletonCardList rowCount={1} listCount={8} />
      </div>
      <div className="w-2/5">
        <SkeletonCardList rowCount={1} listCount={14} />
      </div>
    </div>
  )
}

export default SkeletonDokiPatientInfoLayout
