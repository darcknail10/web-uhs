/*
 * Created Date: April 28th 2025, 10:31:47 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 28th 2025, 10:35:33 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { Dispatch, ReactNode } from 'react'
import Image from 'next/image'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import HospitalIcon from '@/public/icons/self-service/hospital.svg'

interface IAccordionHeaderProps {
  isCollapsed: boolean
  setIsCollapsed: Dispatch<React.SetStateAction<boolean>>
  mode: DiagnosticsModeType
}

const AccordionHeader: React.FC<IAccordionHeaderProps> = ({
  isCollapsed,
  setIsCollapsed,
  mode,
}: IAccordionHeaderProps): ReactNode => {
  const handleCollapseClick = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div className="flex flex-row justify-between items-center py-4">
      <div className="flex flex-row items-center gap-4">
        <div className="flex justify-center items-center bg-primary rounded-lg w-10 h-10 min-w-10 min-h-10">
          <Image src={HospitalIcon} alt="" />
        </div>
        <h6 className="h6-bold">{`List of ${mode} Diagnostics and Procedures Booking`}</h6>
      </div>
      <Button
        variant="plain"
        className="fit-button"
        onClick={handleCollapseClick}>
        {isCollapsed ? <ChevronUp /> : <ChevronDown />}
      </Button>
    </div>
  )
}

export default AccordionHeader
