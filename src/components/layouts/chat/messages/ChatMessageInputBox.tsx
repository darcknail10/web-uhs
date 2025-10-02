/*
 * Created Date: January 8th 2025, 9:48:46 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 11:59:53 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Paperclip, Send } from 'lucide-react'
import { Input } from '@/components/ui/input'

const ChatMessageInputBox: React.FC = (): ReactNode => (
  <div className="flex flex-row items-center gap-5 px-6 mt-28">
    <Paperclip />
    <Input placeholder="Type a message" />
    <Send />
  </div>
)

export default ChatMessageInputBox
