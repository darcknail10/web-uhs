/*
 * Created Date: January 17th 2025, 11:58:43 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 20th 2025, 6:24:55 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { spinner } from '@/fixtures/base64'
import { formatAmount } from '@/utils/stringHelper'

interface IRoomListCardProps {
  roomImage: string
  roomType: string
  pricePerNight: number
  onClick?: VoidFunctionType
}

const RoomListCard: React.FC<IRoomListCardProps> = ({
  roomType,
  roomImage,
  pricePerNight,
  onClick,
}: IRoomListCardProps): ReactNode => (
  <Card
    className="flex flex-row justify-between items-center py-3 pl-6 pr-8 shadow-none"
    onClick={onClick}>
    <div className="flex flex-row gap-4 items-center">
      <Image
        src={roomImage}
        alt={roomType}
        width={80}
        height={80}
        objectFit="cover"
        objectPosition="center"
        loading="lazy"
        className="w-[80px] h-[80px] object-cover object-center rounded-md"
        blurDataURL={spinner}
        placeholder="blur"
      />
      <div className="flex flex-col">
        <h5>{roomType}</h5>
        <p className="text-secondary">{formatAmount(pricePerNight)}</p>
      </div>
    </div>
    <ChevronRight />
  </Card>
)

export default RoomListCard
