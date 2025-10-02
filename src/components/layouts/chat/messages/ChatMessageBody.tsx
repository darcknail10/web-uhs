/*
 * Created Date: January 7th 2025, 5:37:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:59:04 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ChatMessageBadge from '@/components/ui/badge/ChatMessageBadge'
import { CHAT_MESSAGE_SENDER_TYPE } from '@/utils/fixtures'

interface IChatMessageBodyProps {
  messages: IChatMessage[]
}

const ChatMessageBody: React.FC<IChatMessageBodyProps> = ({
  messages,
}: IChatMessageBodyProps): ReactNode => (
  <div className="flex flex-col gap-10 m-6">
    {messages.map((message: IChatMessage) => (
      <ChatMessageBadge
        key={`chat-message-${message.id}`}
        message={message.content}
        variant={
          message.sender !== CHAT_MESSAGE_SENDER_TYPE.USER
            ? 'secondary'
            : 'default'
        }
      />
    ))}
  </div>
)

export default ChatMessageBody
