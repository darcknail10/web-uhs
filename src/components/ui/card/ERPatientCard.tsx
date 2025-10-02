/*
 * Created Date: July 7th 2025, 4:07:41 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 29th 2025, 11:56:52 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import PatientRoomCard from '@/components/ui/card/PatientRoomCard'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import DoctorIcon from '@/public/icons/doki/doctor.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import BedIcon from '@/public/icons/doki/room.svg'
import { hospitalBranch } from '@/utils/fixtures'

const ERPatientCard: React.FC<ERPatientType> = ({
  admission_no,
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  for_discharge_date_time,
  doctor_prof_fee,
  payvenue,
  site,
  er_bed,
  doctor_status,
  admission_status,
}: ERPatientType): ReactNode => {
  const router: NextRouter = useRouter()

  const handleClick = () => {
    router.push(`${DOCTOR_PORTAL_URL.ERPATIENT_DETAILS}/${admission_no}`)
  }

  const infoList: InfoListItemType[] = [
    {
      icon: <Image src={LocationIcon} alt="" />,
      description: hospitalBranch[site],
    },
    {
      icon: <Image src={BedIcon} alt="" />,
      description: `Bed No. ${er_bed ?? ''}`,
    },
    {
      icon: <Image src={DoctorIcon} alt="" />,
      description: `as ${doctor_status}`,
    },
  ]

  return (
    <PatientRoomCard
      iconLetter={last_name.charAt(0)}
      last_name={last_name}
      first_name={first_name}
      middle_name={middle_name}
      dob={dob}
      age={age}
      gender={gender}
      forDischargeDateTime={for_discharge_date_time}
      doctor_prof_fee={doctor_prof_fee}
      payvenue={payvenue}
      admission_status={admission_status}
      infoList={infoList}
      handleClick={handleClick}
    />
  )
}

export default ERPatientCard
