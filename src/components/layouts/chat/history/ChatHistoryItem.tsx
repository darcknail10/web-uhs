/*
 * Created Date: January 7th 2025, 1:21:02 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:56:22 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import MessageAvatar from '@/components/ui/custom/MessageAvatar'

const ChatHistoryItem: React.FC<IChatHistoryItem> = ({
  name,
  avatarUrl,
  timestamp,
  isSelected,
}: IChatHistoryItem): ReactNode => (
  <div
    className={`flex flex-row items-center gap-4 p-3 my-2 rounded-lg ${isSelected ? 'border border-black' : ''}`}>
    <MessageAvatar avatarUrl={avatarUrl} />
    <div className="flex flex-col">
      <h6>{name}</h6>
      <p className="text-sm font-semibold text-secondary">{timestamp}</p>
    </div>
  </div>
)

export default ChatHistoryItem
