/*
 * Created Date: January 21st 2025, 2:00:26 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: January 26th 2025, 12:32:45 pm
 * Modified By: Gerald S. Bellen (gbellen@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardTitle } from '@/components/ui/card'

interface IProps {
  lowerRightIcon: string
  title: string
  description: string
  onClick?: () => void
}

const RecordsCard: React.FC<IProps> = ({
  lowerRightIcon,
  title,
  description,
  onClick,
}: IProps): ReactNode => (
  <Card
    onClick={onClick}
    className="relative min-h-[200px] md:min-h-[180px] lg:min-h-[150px]">
    <div className="w-[40px] h-[40px] absolute bottom-2 right-1">
      <Image className="pt-2" src={lowerRightIcon} alt="" />
    </div>
    <CardContent className="h-[130px] p-5 pb-0">
      <div className="w-11/12 bg-green">
        <CardTitle className="h6-bold text-textPrimary max-w-[220px]">
          {title}
        </CardTitle>
        <div className="text-gray-500 text-xs">{description}</div>
      </div>
    </CardContent>
  </Card>
)

export default RecordsCard
