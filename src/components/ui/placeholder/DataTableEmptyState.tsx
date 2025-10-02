/*
 * Created Date: February 9th 2025, 11:49:28 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: July 3rd 2025, 3:21:57 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import NoDataAvailable from '@/components/ui/custom/NoDataAvailable'

const DataTableEmptyState = (): ReactNode => {
  return (
    <div className="flex flex-col justify-center !min-h-[450px]">
      <NoDataAvailable />
    </div>
  )
}

export default DataTableEmptyState
