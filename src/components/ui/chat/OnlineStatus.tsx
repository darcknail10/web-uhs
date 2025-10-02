/*
 * Created Date: January 7th 2025, 3:10:46 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:06:24 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Circle } from 'lucide-react'
import { ONLINE_STATUS } from '@/utils/fixtures'

interface IOnlineStatusProps {
  isOnline: boolean
}

const OnlineStatus: React.FC<IOnlineStatusProps> = ({
  isOnline,
}: IOnlineStatusProps): ReactNode => {
  const colorValue: string = isOnline ? '#68D391' : '#BDC1C5'
  return (
    <div className="flex flex-row gap-1 items-center">
      <Circle fill={colorValue} color={colorValue} size={10} />
      <p>{isOnline ? ONLINE_STATUS.ONLINE : ONLINE_STATUS.OFFLINE}</p>
    </div>
  )
}

export default OnlineStatus
