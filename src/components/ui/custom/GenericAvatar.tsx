/*
 * Created Date: December 12th 2024, 10:12:04 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 2nd 2025, 2:00:58 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */
import { FC, ReactNode } from 'react'
import Image from 'next/image'
import DefaultAvatar from '@/public/images/default-avatar.png'

interface Props {
  size?: number
  image?: string
}

const GenericAvatar: FC<Props> = ({ size = 80 }): ReactNode => (
  <div
    style={{ height: size, width: size }}
    className="border-2 border-stroke rounded-full p-px">
    <Image
      src={DefaultAvatar}
      alt="default-avatar"
      width={size}
      height={size}
      className="rounded-full"
    />
  </div>
)

export default GenericAvatar
