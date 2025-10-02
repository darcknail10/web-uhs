/*
 * Created Date: January 7th 2025, 10:12:16 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:58:25 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ChatHistoryHeader from '@/components/layouts/chat/history/ChatHistoryHeader'
import ChatHistoryItem from '@/components/layouts/chat/history/ChatHistoryItem'
import { Input } from '@/components/ui/input'

interface IChatHistoryProps {
  chatHistory: IChatHistoryItem[]
}

const ChatHistory: React.FC<IChatHistoryProps> = ({
  chatHistory,
}: IChatHistoryProps): ReactNode => (
  <div className="w-3/5">
    <ChatHistoryHeader count={chatHistory.length} />
    <div className="pr-3 my-4">
      <Input
        className="bg-transparent border-none outline-none bg-zinc-100 w-full"
        placeholder="Search messages"
      />
    </div>
    <div className="pr-3">
      {chatHistory.map((item: IChatHistoryItem) => {
        const { id, name, avatarUrl, lastMessage, timestamp, isSelected } = item
        return (
          <ChatHistoryItem
            key={`chat-history-${id}`}
            id={id}
            name={name}
            avatarUrl={avatarUrl}
            lastMessage={lastMessage}
            timestamp={timestamp}
            isSelected={isSelected}
          />
        )
      })}
    </div>
  </div>
)

export default ChatHistory
