/*
 * Created Date: February 3rd 2025, 8:55:05 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 11th 2025, 2:10:53 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

import InfoButton from '../button/InfoButton'

interface IRoomTypeCardProps {
  roomId: string | number
  roomType: string
}

const RoomTypeCard: React.FC<IRoomTypeCardProps> = ({
  roomId,
  roomType,
}: IRoomTypeCardProps): ReactNode => (
  <Card className="!cursor-default">
    <CardContent className="card-content">
      <div className="flex flex-row justify-between items-center">
        <p className="bodysub-regular">Type of Room</p>
        <InfoButton
          onClick={() =>
            window.open(
              `/rooms/${roomId}?from=transaction`,
              '_blank',
              'noreferrer',
            )
          }
        />
      </div>

      <h6>{roomType}</h6>
    </CardContent>
  </Card>
)

export default RoomTypeCard
