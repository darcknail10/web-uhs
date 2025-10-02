/*
 * Created Date: December 27th 2024, 5:54:31 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 26th 2025, 9:43:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { Card } from '@/components/ui/card'

interface IHospitalServiceCardProps extends ICardProps {
  onClick?: VoidFunctionType
}

const HospitalServiceCard: React.FC<IHospitalServiceCardProps> = ({
  children,
  label,
  onClick,
}: IHospitalServiceCardProps): ReactNode => (
  <Card
    className="flex flex-col justify-center items-center gap-1 w-[168px] h-[116px]"
    onClick={onClick}>
    <div>{children}</div>
    <p className="text-xs text-center font-poppins-bold px-3">{label}</p>
  </Card>
)

export default HospitalServiceCard
