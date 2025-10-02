/*
 * Created Date: June 24th 2025, 3:57:13 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 11:23:36 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import InfoList from '@/components/layouts/inpatient/InfoList'
import TagList from '@/components/layouts/inpatient/TagList'
import PatientDetailsCard from '@/components/ui/card/PatientDetailsCard'
import {
  DISCOUNT_PROFILE,
  PATIENT_STATUS,
  PATIENT_STATUS_VALUE,
  PHILHEALTH,
  philhealthMembershipMapping,
} from '@/fixtures/doki'
import { getIconDisplayMode } from '@/lib/dokiUtils'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import DoctorIcon from '@/public/icons/doki/doctor.svg'
import HealthCardIcon from '@/public/icons/doki/healthcard.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import RoomIcon from '@/public/icons/doki/room.svg'
import { addCommaAfterDate } from '@/utils/datetimeHelper'
import { hospitalBranch, YES } from '@/utils/fixtures'
import { getInsurance } from '@/utils/inpatient'

interface IInPatientDetailsCardProps extends InPatientDataType {
  isCardCollapsed?: boolean
}

const InPatientDetailsCard: React.FC<IInPatientDetailsCardProps> = ({
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  for_discharge_date_time,
  payvenue,
  site,
  room_no,
  doctor_status,
  admission_date,
  length_of_stay,
  philhealth_membership,
  is_senior,
  is_pwd,
  insurance_company,
  insurance_hmo,
  insurance_others,
  manage_from,
  manage_to,
  isCardCollapsed = true,
  admission_status,
}: IInPatientDetailsCardProps): ReactNode => {
  const inPatientStatus: string =
    admission_status === PATIENT_STATUS_VALUE.FOR_DISCHARGE
      ? PATIENT_STATUS.FOR_DISCHARGE
      : PATIENT_STATUS.ADMITTED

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
      description: `Admission Date: ${admission_date ? addCommaAfterDate(admission_date) : '-'}`,
    },
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `LOS: ${length_of_stay}`,
    },
  ]

  const infoListBottom: InfoListItemType[] = [
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Managed From: ${manage_from ? addCommaAfterDate(manage_from) : '-'}`,
    },
  ]

  const insurance: string | null = getInsurance({
    insurance_company,
    insurance_hmo,
    insurance_others,
  })

  if (for_discharge_date_time) {
    infoList.push({
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Discharge Notice: ${for_discharge_date_time}`,
    })
    infoListBottom.push({
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Managed To: ${manage_to}`,
    })
  }

  if (insurance) {
    infoListBottom.unshift({
      icon: <Image src={HealthCardIcon} alt="" />,
      description: insurance,
    })
  }

  const tagList: string[] = [inPatientStatus]

  // checking of philhealth membership
  if (philhealth_membership?.trim()) {
    tagList.push(
      `${PHILHEALTH} ${philhealthMembershipMapping[philhealth_membership]}`,
    )
  }

  if (is_senior === YES) {
    tagList.push(DISCOUNT_PROFILE.SENIOR)
  }

  if (is_pwd === YES) {
    tagList.push(DISCOUNT_PROFILE.PWD)
  }

  return (
    <PatientDetailsCard
      last_name={last_name}
      first_name={first_name}
      middle_name={middle_name}
      dob={dob}
      age={age}
      gender={gender}
      displayMode={getIconDisplayMode(admission_status, payvenue != null)}
      isFinalDxMedCert={false}
      isCardCollapsed={isCardCollapsed}>
      <div>
        <InfoList infoList={infoList} />
        <TagList tagList={tagList} />
        <InfoList infoList={infoListBottom} />
      </div>
    </PatientDetailsCard>
  )
}

export default InPatientDetailsCard
