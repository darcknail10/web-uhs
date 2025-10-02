/*
 * Created Date: January 21st 2025, 2:00:26 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: January 28th 2025, 11:03:52 am
 * Modified By: Cathrina Esquejo (cesquejo@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

interface ISelfServiceCardProps {
  icon: string
  title: string
  description: string
  onClick?: () => void
}

const SelfServiceCard: React.FC<ISelfServiceCardProps> = ({
  icon,
  title,
  description,
  onClick,
}: ISelfServiceCardProps): ReactNode => (
  <Card onClick={onClick} className="h-[160] flex flex-col justify-between">
    <CardHeader className="p-4 pb-2">
      <CardTitle className="h6-bold text-textPrimary">{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-4 pt-0">
      <CardDescription className="card-sub text-grey-500">
        {description}
      </CardDescription>
    </CardContent>
    <CardFooter className="flex flex-row flex-1 justify-end items-end p-4 pt-0">
      <Button className="w-7 h-7 p-0" onClick={onClick}>
        <Image src={icon} alt={title} />
      </Button>
    </CardFooter>
  </Card>
)

export default SelfServiceCard
