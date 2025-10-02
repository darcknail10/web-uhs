/*
 * Created Date: March 21st 2025, 4:37:23 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 21st 2025, 5:02:48 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Badge } from '@/components/ui/badge'

interface IDiagnosticsNoteBadgeProps {
  note: string
}

const DiagnosticsNoteBadge: React.FC<IDiagnosticsNoteBadgeProps> = ({
  note,
}: IDiagnosticsNoteBadgeProps): ReactNode => (
  <Badge
    variant="plain"
    className="rounded-lg px-2.5 py-2 bodysub-regular text-textPrimary bg-lightYellow">
    {`Note: ${note}`}
  </Badge>
)

export default DiagnosticsNoteBadge
