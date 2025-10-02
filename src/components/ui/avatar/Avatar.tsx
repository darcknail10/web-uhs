/*
 * Created Date: January 14th 2025, 10:18:58 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: February 4th 2025, 5:06:17 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactElement } from 'react'
import Image, { ImageProps } from 'next/image'
import DefaultAvatarIcon from '@/public/images/avatar.svg'

interface IProps {
  hasBorder?: boolean
}

const Avatar = ({
  width,
  height,
  src,
  hasBorder = false,
}: ImageProps & IProps): ReactElement => (
  <div
    className={`relative rounded-full ${hasBorder ? 'border-2 border-gray-300' : ''} overflow-hidden`}>
    <div
      style={{ width: `${width}px`, height: `${height}px` }}
      className="relative rounded-full border-4 border-white overflow-hidden">
      <Image
        src={src || DefaultAvatarIcon}
        alt="Avatar"
        fill
        className="object-cover"
      />
    </div>
  </div>
)

export default Avatar
