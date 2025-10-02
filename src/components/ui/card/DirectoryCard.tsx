/*
 * Created Date: January 16th 2025, 4:39:36 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 22nd 2025, 10:09:37 am
 * Modified By: Cathrina Esquejo (cesquejo@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import DiagnosticsIcon from '@/public/icons/directory/diagnostics.svg'
import DoctorIcon from '@/public/icons/directory/doctors.svg'
import HMOIcon from '@/public/icons/directory/hmos.svg'
import RoomIcon from '@/public/icons/directory/rooms.svg'
import { DIRECTORY_LIST } from '@/utils/fixtures'

const getIcon = (label: string): ReactNode | undefined => {
  switch (label) {
    case DIRECTORY_LIST.DIAGNOSTICS:
      return <Image src={DiagnosticsIcon} alt="" />
    case DIRECTORY_LIST.DOCTORS:
      return <Image src={DoctorIcon} alt="" />
    case DIRECTORY_LIST.HMOS:
      return <Image src={HMOIcon} alt="" />
    case DIRECTORY_LIST.ROOMS:
      return <Image src={RoomIcon} alt="" />
    default:
      return undefined
  }
}

const DirectoryCard: React.FC<IDirectoryCardProps> = ({
  label,
  description,
  onButtonClick,
}: IDirectoryCardProps): ReactNode => (
  <Card className="min-w-24 flex flex-col" onClick={onButtonClick}>
    <CardHeader className="p-4 pb-2">
      <CardTitle className="h6-bold text-textPrimary max-w-[220px]">
        {label}
      </CardTitle>
    </CardHeader>
    <CardContent className="p-4 pt-0">
      <CardDescription className="card-sub text-grey-500">
        {description}
      </CardDescription>
    </CardContent>
    <CardFooter className="flex flex-row flex-1 justify-end items-end p-4 pt-0">
      <Button className="w-7 h-7 p-0" onClick={onButtonClick}>
        {getIcon(label)}
      </Button>
    </CardFooter>
  </Card>
)

export default DirectoryCard
