/*
 * Created Date: June 20th 2025, 11:42:35 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 11:33:29 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import DoctorIcon from '@/public/icons/doki/doctor.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import RoomIcon from '@/public/icons/doki/room.svg'
import { hospitalBranch } from '@/utils/fixtures'

import PatientRoomCard from './PatientRoomCard'

const InPatientRoomCard: React.FC<InPatientDetailsType> = ({
  admission_no,
  admission_status,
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
  room_no,
  doctor_status,
  length_of_stay,
}: InPatientDetailsType): ReactNode => {
  const router: NextRouter = useRouter()

  const infoList: InfoListItemType[] = [
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `LOS: ${length_of_stay}`,
    },
    {
      icon: <Image src={LocationIcon} alt="" />,
      description: hospitalBranch[site],
    },
    {
      icon: <Image src={RoomIcon} alt="" />,
      description: `Room No. ${room_no}`,
    },
    {
      icon: <Image src={DoctorIcon} alt="" />,
      description: `as ${doctor_status}`,
    },
  ]

  const handleClick = () => {
    router.push(`${DOCTOR_PORTAL_URL.INPATIENT_DETAILS}/${admission_no}`)
  }

  return (
    <PatientRoomCard
      iconLetter={last_name.charAt(0)}
      admission_status={admission_status}
      last_name={last_name}
      first_name={first_name}
      middle_name={middle_name}
      dob={dob}
      age={age}
      gender={gender}
      forDischargeDateTime={for_discharge_date_time}
      doctor_prof_fee={doctor_prof_fee}
      payvenue={payvenue}
      isFinalDxMedCert={false}
      infoList={infoList}
      handleClick={handleClick}
    />
  )
}

export default InPatientRoomCard
