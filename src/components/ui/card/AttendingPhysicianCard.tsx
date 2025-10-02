/*
 * Created Date: February 3rd 2025, 8:57:06 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 28th 2025, 5:18:49 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import ContactIcon from '@/public/icons/contact.svg'
import SiteIcon from '@/public/icons/diagnostics/site.svg'
import SecretaryIcon from '@/public/icons/secretary.svg'
import StethoscopeIcon from '@/public/icons/stethoscope.svg'
import { mergeClassNames } from '@/utils/twHelper'

interface IDetailsProps {
  icon: ReactNode
  header: string
  lines: string[]
}

interface IAttendingPhysicianCardProps {
  siteDescription: string
  physician: PhysicianDataType
}

const Details: React.FC<IDetailsProps> = ({
  icon,
  header,
  lines,
}: IDetailsProps): ReactNode => (
  <div
    className={mergeClassNames(
      'flex flex-row gap-2',
      header === 'Experience' ? 'items-center' : 'items-start',
    )}>
    {icon}
    <div className="flex flex-col">
      <h6>{header}</h6>
      {lines.map((line: string) => (
        <p key={line} className="bodysub-regular">
          {line}
        </p>
      ))}
    </div>
  </div>
)

const AttendingPhysicianCard: React.FC<IAttendingPhysicianCardProps> = ({
  siteDescription,
  physician,
}: IAttendingPhysicianCardProps): ReactNode => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const {
    firstName,
    middleName,
    lastName,
    specialization,
    subSpecialization,
    clinics,
  } = physician

  const doctorName = `${firstName} ${middleName} ${lastName}`
  const subSpecializationsLines = subSpecialization
    ? subSpecialization.split(',').map(item => item.trim())
    : []
  const clinic: PhysicianClinicDataType | undefined = clinics.find(
    (item: PhysicianClinicDataType) => (item.SiteDescription = siteDescription),
  )
  const roomNo = clinic?.roomNo
  const contact = clinic?.contactNo
  const secretary = clinic?.secretary

  const handleCollapseClick = () => {
    setIsCollapsed(!isCollapsed)
  }

  const details: IDetailsProps[] = [
    {
      icon: <Image src={StethoscopeIcon} alt="" width={16} height={16} />,
      header: 'Experience',
      lines: [specialization, ...subSpecializationsLines],
    },
    {
      icon: <Image src={SiteIcon} alt="" width={16} height={16} />,
      header: 'Site',
      lines: [siteDescription, `Room #${roomNo}`],
    },
    {
      icon: <Image src={ContactIcon} alt="" width={16} height={16} />,
      header: 'Contact',
      lines: [...(contact?.split('<br/>') || '')],
    },
    {
      icon: <Image src={SecretaryIcon} alt="" width={16} height={16} />,
      header: 'Secretary',
      lines: [secretary || ''],
    },
  ]

  return (
    <Card className="!cursor-default">
      <CardContent className="card-content">
        <div className="flex flex-row justify-between items-center">
          <p className="bodysub-regular">
            {isCollapsed ? 'Doctor' : 'Attending Physician'}
          </p>
          <Button
            variant="plain"
            className="fit-button"
            onClick={handleCollapseClick}>
            {isCollapsed ? <ChevronUp /> : <ChevronDown />}
          </Button>
        </div>
        <div className="flex flex-col !capitalize">
          <h6>{doctorName?.toLowerCase()}</h6>
          <p className="bodysub-regular">{specialization}</p>
        </div>
        <div className={clsx('flex flex-col gap-1', { hidden: !isCollapsed })}>
          {details.map((item: IDetailsProps) => (
            <Details
              key={item.header}
              icon={item.icon}
              header={item.header}
              lines={item.lines}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default AttendingPhysicianCard
