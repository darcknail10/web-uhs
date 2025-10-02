/*
 * Created Date: January 16th 2025, 8:50:53 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 17th 2025, 12:57:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface ISelectionBadgeProps {
  selectionName: string
  isSelected?: boolean
}

const SelectionBadge: React.FC<ISelectionBadgeProps> = ({
  selectionName,
  isSelected,
}: ISelectionBadgeProps): ReactNode => {
  const className: string = isSelected
    ? 'text-white'
    : 'text-primary bg-secondary'

  return (
    <Badge
      className={cn('font-poppins-bold px-3 py-2 rounded-3xl', className)}
      variant={isSelected ? 'default' : 'outline'}>
      {selectionName}
    </Badge>
  )
}

export default SelectionBadge
