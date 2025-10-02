/*
 * Created Date: July 9th 2025, 1:21:26 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 29th 2025, 11:57:05 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import InfoList from '@/components/layouts/inpatient/InfoList'
import PatientDetailsCard from '@/components/ui/card/PatientDetailsCard'
import { getIconDisplayMode } from '@/lib/dokiUtils'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import DoctorIcon from '@/public/icons/doki/doctor.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import BedIcon from '@/public/icons/doki/room.svg'
import { hospitalBranch } from '@/utils/fixtures'

interface IERPatientDetailsCardProps extends ERPatientType {
  isCardCollapsed?: boolean
}

const ERPatientDetailsCard: React.FC<IERPatientDetailsCardProps> = ({
  admission_status,
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  payvenue,
  site,
  er_bed,
  doctor_status,
  admission_date,
  isCardCollapsed = true,
}: IERPatientDetailsCardProps): ReactNode => {
  const infoTopList: InfoListItemType[] = [
    {
      icon: <Image src={LocationIcon} alt="" />,
      description: hospitalBranch[site],
    },
  ]

  const infoBottomList: InfoListItemType[] = [
    {
      icon: <Image src={BedIcon} alt="" />,
      description: `Bed No. ${er_bed ?? ''}`,
    },
    {
      icon: <Image src={DoctorIcon} alt="" />,
      description: `as ${doctor_status}`,
    },
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Admission Date: ${admission_date}`,
    },
  ]

  return (
    <PatientDetailsCard
      last_name={last_name}
      first_name={first_name}
      middle_name={middle_name}
      dob={dob}
      age={age}
      gender={gender}
      displayMode={getIconDisplayMode(admission_status, payvenue != null)}
      isCardCollapsed={isCardCollapsed}>
      <div>
        <InfoList infoList={infoTopList} className="pt-2" />
        <InfoList infoList={infoBottomList} />
      </div>
    </PatientDetailsCard>
  )
}

export default ERPatientDetailsCard
