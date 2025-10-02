/*
 * Created Date: June 25th 2025, 4:17:18 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 6th 2025, 1:30:39 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import DoubleCheckIcon from '@/public/icons/double-check.svg'

interface IProfessionalFeeButtonCardProps {
  showIcon: boolean
  onClick: () => void
}

const ProfessionalFeeButtonCard: React.FC<IProfessionalFeeButtonCardProps> = ({
  showIcon,
  onClick,
}: IProfessionalFeeButtonCardProps): ReactNode => (
  <Card className="w-full">
    <CardContent className="p-4">
      <Button className="h6-bold capitalize w-full" onClick={onClick}>
        {showIcon && (
          <Image
            alt="Double Check icon"
            src={DoubleCheckIcon}
            className="w-[24px]"
            width={24}
            height={24}
          />
        )}{' '}
        Professional Fee
      </Button>
    </CardContent>
  </Card>
)

export default ProfessionalFeeButtonCard
