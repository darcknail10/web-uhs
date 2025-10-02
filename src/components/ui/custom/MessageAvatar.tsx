/*
 * Created Date: January 7th 2025, 2:57:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 10th 2025, 12:07:13 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { CircleUserRound } from 'lucide-react'

interface IMessageAvatarProps {
  avatarUrl?: string
}

const MessageAvatar: React.FC<IMessageAvatarProps> = ({
  avatarUrl,
}: IMessageAvatarProps): ReactNode => {
  if (avatarUrl) {
    return <Image src={avatarUrl} alt="" width={40} height={40} />
  }

  return <CircleUserRound size={40} />
}

export default MessageAvatar
