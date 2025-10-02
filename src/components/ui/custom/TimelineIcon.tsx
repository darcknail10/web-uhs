/*
 * Created Date: February 5th 2025, 2:34:29 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 2:55:13 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

interface TimelineIconProps {
  iconType: string
  children: ReactNode
}

const TimelineIcon: React.FC<TimelineIconProps> = ({
  iconType,
  children,
}: TimelineIconProps): ReactNode => (
  <div className={iconType}>
    <div className="icon-container">
      <div className="block p-1.5 w-fit">{children}</div>
    </div>
  </div>
)

export default TimelineIcon
