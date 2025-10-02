/*
 * Created Date: January 17th 2025, 1:06:04 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 5th 2025, 11:39:10 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { NextRouter, useRouter } from 'next/router'
import { ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { PAGE_URL } from '@/utils/fixtures'

interface IHMOListCardProps {
  name: string
  shortName?: string
  id: string
}

const HMOListCard: React.FC<IHMOListCardProps> = ({
  name,
  shortName,
  id,
}: IHMOListCardProps): ReactNode => {
  const router: NextRouter = useRouter()

  return (
    <Card
      className="flex flex-row justify-between items-center py-5 pl-7 pr-9 hover:cursor-pointer shadow-none"
      onClick={() => router.push(`${PAGE_URL.HMOS}/${id}?name=${name}`)}>
      <div className="flex flex-col">
        <h5>{name}</h5>
        {shortName && <h5>{shortName}</h5>}
      </div>
      <ChevronRight />
    </Card>
  )
}

export default HMOListCard
