/*
 * Created Date: January 7th 2025, 5:43:32 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 14th 2025, 11:05:30 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

interface IChatMessageBadgeProps {
  message: string
  variant: BadgeVariantType
}

const ChatMessageBadge: React.FC<IChatMessageBadgeProps> = ({
  message,
  variant,
}: IChatMessageBadgeProps): ReactNode => (
  <div
    className={`flex ${variant === 'default' ? 'justify-end' : 'justify-start'} w-full`}>
    <Badge
      variant={variant}
      className={`px-4 py-2 w-fit max-w-[513px] font-normal rounded-xl ${variant === 'default' ? 'text-background ' : ''}`}>
      {message}
    </Badge>
  </div>
)

export default ChatMessageBadge
