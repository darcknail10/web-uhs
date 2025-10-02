/*
 * Created Date: July 3rd 2025, 3:13:33 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 3:21:09 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import EmptyRecordsIcon from '@/public/images/self-services/empty-transaction-icon.svg'

const NoDataAvailable: React.FC = (): ReactNode => (
  <div className="flex flex-col justify-center items-center gap-3 w-full">
    <Image
      src={EmptyRecordsIcon}
      alt="Empty Records Icon"
      width={120}
      height={120}
      priority
    />
    <p className="h6-bold text-gray-500">No Data Available</p>
  </div>
)

export default NoDataAvailable
