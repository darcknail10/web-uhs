/*
 * Created Date: February 5th 2025, 8:02:38 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 9:01:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import CHHLogoIcon from '@/public/icons/chh-logo.svg'
import { LOCATION_OPTIONS } from '@/utils/fixtures'

interface IPickupOrderCardProps {
  site: string
}

const PickupOrderCard: React.FC<IPickupOrderCardProps> = ({
  site,
}: IPickupOrderCardProps): ReactNode => (
  <Card className=" hover:border-disabled hover:cursor-auto">
    <CardContent className="p-4">
      <div className="flex flex-row items-center gap-4 p-4 h-[71px]">
        <Image src={CHHLogoIcon} alt="" width={40} height={40} />
        <div className="flex flex-col gap-0">
          <p className="font-poppins-bold">Pick-up order at</p>
          <p>
            {LOCATION_OPTIONS.find(item => item.value === site)?.name ?? '-'}
          </p>
        </div>
      </div>
    </CardContent>
  </Card>
)

export default PickupOrderCard
