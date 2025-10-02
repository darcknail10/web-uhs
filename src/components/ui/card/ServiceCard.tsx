/*
 * Created Date: December 10th 2024, 1:49:04 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 14th 2025, 11:05:15 pm
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { ReactNode } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardFooter, CardTitle } from '@/components/ui/card'

interface IServiceCardProps extends ICardProps {
  url?: string
}

const ServiceCard: React.FC<IServiceCardProps> = ({
  children,
  label,
  url = '.',
}: IServiceCardProps): ReactNode => (
  <Link href={url}>
    <Card className="flex flex-col items-center gap-10 py-20 px-6 w-[347px] h-96">
      <CardContent>{children}</CardContent>
      <CardFooter>
        <CardTitle>{label}</CardTitle>
      </CardFooter>
    </Card>
  </Link>
)

export default ServiceCard
