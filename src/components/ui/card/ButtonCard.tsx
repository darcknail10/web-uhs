/*
 * Created Date: June 25th 2025, 6:35:05 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 10:32:14 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import LinkIcon from '@/public/icons/doki/link.svg'

interface IButtonCardProps {
  header: string
  title: string
  onClick: () => void
  children?: ReactNode
}

const ButtonCard: React.FC<IButtonCardProps> = ({
  header,
  title,
  onClick,
  children,
}): ReactNode => (
  <Card className="p-4">
    <CardHeader className="card-header">{header}</CardHeader>
    <CardContent className="flex flex-col gap-3 p-0 pt-4">
      <Button
        variant="outline"
        onClick={onClick}
        className="button-card-button">
        {title}
        <Image src={LinkIcon} alt="" />
      </Button>
      {children}
    </CardContent>
  </Card>
)

export default ButtonCard
