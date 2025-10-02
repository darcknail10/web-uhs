/*
 * Created Date: January 7th 2025, 2:54:39 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:59:45 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import CallButton from '@/components/ui/button/CallButton'
import OnlineStatus from '@/components/ui/chat/OnlineStatus'
import MessageAvatar from '@/components/ui/custom/MessageAvatar'

interface IChatMessageBoxHeaderProps {
  messageUserName: string
}

const ChatMessageBoxHeader: React.FC<IChatMessageBoxHeaderProps> = ({
  messageUserName,
}: IChatMessageBoxHeaderProps): ReactNode => (
  <div className="flex flex-row justify-between px-3 mx-6 mb-10">
    <div className="flex flex-row gap-4">
      <MessageAvatar />
      <div className="flex flex-col">
        <h3>{messageUserName}</h3>
        <OnlineStatus isOnline={false} />
      </div>
    </div>
    <CallButton />
  </div>
)

export default ChatMessageBoxHeader
