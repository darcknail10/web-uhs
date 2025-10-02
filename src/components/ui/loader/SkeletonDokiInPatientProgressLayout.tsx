/*
 * Created Date: August 19th 2025, 11:27:14 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import React from 'react'

import SkeletonCardList from './SkeletonCardList'

const SkeletonDokiInPatientProgressLayout = () => {
  return (
    <div className="flex gap-5">
      <div className="w-2/5">
        <SkeletonCardList rowCount={1} listCount={10} />
      </div>
      <div className="flex flex-col w-3/5">
        <SkeletonCardList rowCount={4} listCount={3} />
      </div>
    </div>
  )
}

export default SkeletonDokiInPatientProgressLayout
