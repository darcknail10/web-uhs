/*
 * Created Date: June 25th 2025, 11:00:05 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 6th 2025, 9:55:04 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ICollapseButtonProps {
  isCollapsed: boolean
  onClick: () => void
}

const CollapseButton: React.FC<ICollapseButtonProps> = ({
  isCollapsed,
  onClick,
}: ICollapseButtonProps): ReactNode => (
  <Button
    className="bg-rescheduleYellow rounded-lg w-7 h-5"
    variant="plain"
    onClick={onClick}>
    {isCollapsed ? <ChevronUp color="black" /> : <ChevronDown color="black" />}
  </Button>
)

export default CollapseButton
