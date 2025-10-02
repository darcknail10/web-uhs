/*
 * Created Date: July 25th 2025, 3:45:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 29th 2025, 11:44:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import BellIcon from '@/public/icons/bell.svg'

interface IBellIconWithCountProps {
  count?: number
}

const BellIconWithCount: React.FC<IBellIconWithCountProps> = ({
  count = 0,
}: IBellIconWithCountProps): ReactNode => (
  <div className="relative w-7 ">
    <div>
      <Image src={BellIcon} alt="" />
    </div>
    {count > 0 && (
      <div
        className={clsx(
          'absolute bottom-0 right-0 text-center bg-red-500 text-white text-[8px] rounded-full p-0.5',
          { 'w-4 h-4': count > 9 },
          { 'w-3.5 h-3.5': count <= 9 },
        )}>
        {count > 9 ? '9+' : count}
      </div>
    )}
  </div>
)

export default BellIconWithCount
