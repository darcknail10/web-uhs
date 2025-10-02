/*
 * Created Date: January 7th 2025, 11:27:51 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:58:42 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { CirclePlus } from 'lucide-react'
import CountBadge from '@/components/ui/badge/CountBadge'
import { COLOR_CODE } from '@/utils/fixtures'

interface IChatHistoryHeaderProps {
  count: number
}

const ChatHistoryHeader: React.FC<IChatHistoryHeaderProps> = ({
  count,
}: IChatHistoryHeaderProps): ReactNode => (
  <div className="flex flex-row justify-between items-center px-3 mb-14">
    <div className="flex flex-row gap-1.5">
      <h3>History</h3>
      <CountBadge count={count} />
    </div>
    <CirclePlus fill={COLOR_CODE.CHONG_HUA_GREEN} color="white" size={40} />
  </div>
)

export default ChatHistoryHeader
