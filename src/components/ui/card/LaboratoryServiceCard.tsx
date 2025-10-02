/*
 * Created Date: January 17th 2025, 2:56:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 17th 2025, 3:04:29 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { PROCEDURE_DISPLAY_TYPE } from '@/utils/fixtures'

interface ILaboratoryServiceCardProps {
  serviceName: string
  prerequisite: string
  releaseOfResult: string
  location: string
  onClick?: VoidFunctionType
  truncatePrerequisite?: boolean
  truncateReleaseOfResult?: boolean
  isAppointment?: boolean
}

const LaboratoryServiceCard: React.FC<ILaboratoryServiceCardProps> = ({
  serviceName,
  truncatePrerequisite,
  prerequisite,
  truncateReleaseOfResult,
  releaseOfResult,
  location,
  onClick,
  isAppointment = false,
}: ILaboratoryServiceCardProps): ReactNode => (
  <Card
    className="flex flex-row justify-between items-center py-4 pl-6 pr-9 shadow-none text-textPrimary hover:text-textPrimary"
    onClick={onClick}>
    <div className="flex flex-col pl-2 pt-1 pb-2 w-full relative overflow-hidden">
      <h6 className="body-bold">{serviceName}</h6>
      <div className="bodysub-regular text-grey-500">
        <p className={cn(truncatePrerequisite ? 'truncate w-full' : '')}>
          {prerequisite}
        </p>
        <p className={cn(truncateReleaseOfResult ? 'truncate w-full' : '')}>
          {releaseOfResult}
        </p>
        <p>
          {isAppointment
            ? PROCEDURE_DISPLAY_TYPE.APPOINTMENT
            : PROCEDURE_DISPLAY_TYPE.WALKIN}
        </p>
        <p>{location}</p>
      </div>
    </div>
    <ChevronRight />
  </Card>
)

export default LaboratoryServiceCard
