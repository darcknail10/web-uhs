/*
 * Created Date: June 24th 2025, 5:04:08 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 15th 2025, 12:03:58 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

interface IInPatientInfoBadgeProps {
  label: string
}

const InPatientInfoBadge: React.FC<IInPatientInfoBadgeProps> = ({
  label,
}: IInPatientInfoBadgeProps): ReactNode => (
  <Badge className="bg-titanWhite text-primary text-[10px] rounded-lg hover:text-titanWhite">
    {label}
  </Badge>
)

export default InPatientInfoBadge
