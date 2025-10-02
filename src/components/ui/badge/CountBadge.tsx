/*
 * Created Date: January 7th 2025, 11:08:09 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:02:49 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

interface ICountBadge {
  count: number
}

const CountBadge: React.FC<ICountBadge> = ({
  count,
}: ICountBadge): ReactNode => (
  <Badge className="self-stretch px-2 py-0.5 my-auto text-xs rounded-3xl bg-gray-200">
    {count}
  </Badge>
)

export default CountBadge
