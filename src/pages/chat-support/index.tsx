/*
 * Created Date: January 3rd 2025, 12:03:04 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:12:11 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ChatHistory from '@/components/layouts/chat/history/ChatHistory'
import ChatMessageBox from '@/components/layouts/chat/messages/ChatMessageBox'
import ServicePageHeader from '@/components/layouts/services/ServicePageHeader'

const chatHistory: IChatHistoryItem[] = [
  {
    id: '1',
    name: 'CHH Medical Lab',
    lastMessage: 'Last message',
    timestamp: '24m',
    isSelected: true,
  },
  {
    id: '2',
    name: 'Dr. Elizabeth San Juan, M.D.',
    lastMessage: 'Last message',
    timestamp: '12m',
  },
  {
    id: '3',
    name: 'Dr. Judith Zenarosa, M.D.',
    lastMessage: 'Last message',
    timestamp: '1h',
  },
]

const messages: IChatMessage[] = [
  {
    id: '1',
    content: 'Hi, how may I help you?',
    sender: 'agent',
    timestamp: '10:00',
    isUserMessage: false,
  },
  {
    id: '2',
    content: 'What are the laboratory services that you offer?',
    sender: 'user',
    timestamp: '10:01',
    isUserMessage: true,
  },
  {
    id: '3',
    content:
      'Here are the list of our available laboratory services: https://www.chonghua.com.ph/services-details/laboratory-services',
    sender: 'agent',
    timestamp: '10:02',
    isUserMessage: false,
  },
  {
    id: '4',
    content: 'Do you have any more questions?',
    sender: 'agent',
    timestamp: '10:03',
    isUserMessage: false,
  },
  {
    id: '5',
    content: 'That will be all, thanks!',
    sender: 'user',
    timestamp: '10:04',
    isUserMessage: true,
  },
]

const ChatSupport: React.FC = (): ReactNode => (
  <main>
    <ServicePageHeader header="Chat Support" />
    <div className="flex flex-row w-full">
      <ChatHistory chatHistory={chatHistory} />
      <ChatMessageBox
        selectedChatHistory={chatHistory[0]}
        messages={messages}
      />
    </div>
  </main>
)

export default ChatSupport
