/*
 * Created Date: June 25th 2025, 4:26:34 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 25th 2025, 6:44:31 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

interface IDetailsCardProps {
  title: string
  description: string
}

const DetailsCard: React.FC<IDetailsCardProps> = ({
  title,
  description,
}: IDetailsCardProps): ReactNode => (
  <Card className="p-4">
    <CardHeader className="card-header">{title}</CardHeader>
    <CardContent className="px-0 pt-2 pb-0">
      <p>{description}</p>
    </CardContent>
  </Card>
)

export default DetailsCard
