/*
 * Created Date: July 10th 2025, 12:08:29 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 28th 2025, 9:49:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import Image from 'next/image'
import { NextRouter, useRouter } from 'next/router'
import PatientCardHeader from '@/components/layouts/doctor-portal/PatientCardHeader'
import InfoList from '@/components/layouts/inpatient/InfoList'
import { Card, CardContent } from '@/components/ui/card'
import LetterIcon from '@/components/ui/custom/LetterIcon'
import { DOCTOR_PORTAL_URL } from '@/fixtures/doki'
import InfoIcon from '@/public/icons/circle-icon-gray.svg'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import DoctorIcon from '@/public/icons/doki/doctor.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import RoomIcon from '@/public/icons/doki/room.svg'
import { hospitalBranch } from '@/utils/fixtures'

const ProgressNotesHistoryCard: React.FC<ProgressNotesHistoryData> = ({
  admission_no,
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  site,
  room_no,
  doctor_status,
  admission_date,
  for_discharge_date_time,
  number_of_notes_for_approval,
  number_of_ap_approved_notes,
  total_progress_notes,
}) => {
  const router: NextRouter = useRouter()

  const infoList: InfoListItemType[] = [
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
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Admitted: ${admission_date}`,
    },
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Discharged: ${for_discharge_date_time || 'Still Admitted'}`,
    },
  ]

  const infoListBottom: InfoListItemType[] = [
    {
      icon: <Image src={InfoIcon} alt="" />,
      description: `Approved Progress Notes: ${number_of_ap_approved_notes}`,
    },
    {
      icon: <Image src={InfoIcon} alt="" />,
      description: `Progress Notes for Approval: ${number_of_notes_for_approval}`,
    },
    {
      icon: <Image src={InfoIcon} alt="" />,
      description: `Total Progress Notes: ${total_progress_notes}`,
    },
  ]

  return (
    <Card
      onClick={() =>
        router.push(
          `${DOCTOR_PORTAL_URL.INPATIENT_PROGRESS_NOTES}/${admission_no}`,
        )
      }>
      <CardContent className="flex items-center gap-3">
        <div className="w-8">
          <LetterIcon letter={last_name.charAt(0)} />
        </div>
        <div className="w-full">
          <PatientCardHeader
            last_name={last_name}
            first_name={first_name}
            middle_name={middle_name}
            dob={dob}
            age={age}
            gender={gender}
            admission_no={admission_no}
          />
          <div className="border-b border-stroke pb-2">
            <InfoList infoList={infoList} />
          </div>
          <InfoList infoList={infoListBottom} />
        </div>
      </CardContent>
    </Card>
  )
}

export default ProgressNotesHistoryCard
