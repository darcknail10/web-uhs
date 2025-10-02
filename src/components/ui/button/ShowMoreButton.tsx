/*
 * Created Date: July 3rd 2025, 6:19:36 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 7:36:44 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface IShowMoreButtonProps {
  isCollapsed: boolean
  onClick: () => void
}

const ShowMoreButton: React.FC<IShowMoreButtonProps> = ({
  isCollapsed,
  onClick,
}: IShowMoreButtonProps): ReactNode => (
  <Button variant="plain" className="w-full" onClick={onClick}>
    <p className="bodysub-bold">{`Show ${isCollapsed ? 'Less' : 'More'}`}</p>
    {isCollapsed ? <ChevronUp /> : <ChevronDown />}
  </Button>
)

export default ShowMoreButton
