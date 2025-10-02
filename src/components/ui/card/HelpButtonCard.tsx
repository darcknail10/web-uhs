/*
 * Created Date: July 22nd 2025, 11:07:26 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 22nd 2025, 11:09:19 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'

interface IHelpButtonCardProps {
  label: string
  onClick: () => void
}

const HelpButtonCard: React.FC<IHelpButtonCardProps> = ({
  label,
  onClick,
}): ReactNode => (
  <Card onClick={onClick} className="rounded-xl p-4">
    <CardContent className="p-0">
      <h6 className="h6-bold">{label}</h6>
    </CardContent>
  </Card>
)

export default HelpButtonCard
