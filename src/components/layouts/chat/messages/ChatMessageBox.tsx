/*
 * Created Date: January 7th 2025, 2:29:25 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:59:32 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'

import ChatMessageBody from './ChatMessageBody'
import ChatMessageBoxHeader from './ChatMessageBoxHeader'
import ChatMessageInputBox from './ChatMessageInputBox'

interface IChatMessageBoxProps {
  selectedChatHistory: IChatHistoryItem
  messages: IChatMessage[]
}

const ChatMessageBox: React.FC<IChatMessageBoxProps> = ({
  selectedChatHistory,
  messages,
}: IChatMessageBoxProps): ReactNode => {
  const { name } = selectedChatHistory
  return (
    <div className="w-full">
      <ChatMessageBoxHeader messageUserName={name} />
      <ChatMessageBody messages={messages} />
      <ChatMessageInputBox />
    </div>
  )
}

export default ChatMessageBox
