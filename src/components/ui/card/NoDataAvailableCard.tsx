/*
 * Created Date: July 3rd 2025, 3:09:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 3rd 2025, 3:25:05 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import NoDataAvailable from '@/components/ui/custom/NoDataAvailable'

const NoDataAvailableCard: React.FC = (): ReactNode => (
  <Card className="p-4">
    <CardContent>
      <NoDataAvailable />
    </CardContent>
  </Card>
)

export default NoDataAvailableCard
