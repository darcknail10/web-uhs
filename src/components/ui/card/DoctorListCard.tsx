/*
 * Created Date: January 16th 2025, 10:09:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 21st 2025, 12:46:55 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { Card } from '@/components/ui/card'
import { PAGE_URL } from '@/utils/fixtures'
import { getCardIcon } from '@/utils/getIcons'
import { capitalize } from '@/utils/stringHelper'

const DoctorListCard: React.FC<IDoctorListCardProps> = ({
  doctorCode,
  name,
  departmentName,
}: IDoctorListCardProps): ReactNode => {
  const router: NextRouter = useRouter()

  return (
    <Card
      className="flex flex-col justify-center items-center gap-1 p-2 w-[168px] h-[168px]"
      onClick={() => router.push(`${PAGE_URL.DOCTORS}/${doctorCode}`)}>
      <div>
        <Image
          src={getCardIcon(departmentName)}
          alt=""
          width={40}
          height={40}
        />
      </div>
      <p className="text-primary text-xs text-center">
        {capitalize(departmentName)}
      </p>
      <h5 className="text-sm text-center capitalize px-3">{name}</h5>
    </Card>
  )
}

export default DoctorListCard
