/*
 * Created Date: January 2nd 2025, 9:11:38 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:03:08 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

interface IStatusBadgeProps {
  status: StatusType
}

const badgeClass =
  'self-start px-1 whitespace-nowrap rounded min-h-5 capitalize text-white'
const styles = {
  active: 'bg-green-600 text-white',
  completed: 'bg-slate-200 text-neutral-400',
}

const StatusBadge: React.FC<IStatusBadgeProps> = ({
  status,
}: IStatusBadgeProps): ReactNode => (
  <Badge className={`${badgeClass} ${styles[status]}`}>{status}</Badge>
)

export default StatusBadge
