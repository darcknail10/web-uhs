/*
 * Created Date: July 10th 2025, 1:19:39 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: August 26th 2025, 11:31:32 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import Image from 'next/image'
import PatientRoomCard from '@/components/ui/card/PatientRoomCard'
import CalendarIcon from '@/public/icons/doki/calendar.svg'
import LocationIcon from '@/public/icons/doki/location.svg'
import BedIcon from '@/public/icons/doki/room.svg'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, hospitalBranch } from '@/utils/fixtures'
import { parseAndFormatFullName } from '@/utils/stringHelper'

const FinalDxMedCertPatientCard: React.FC<FinalDxMedCertPatientType> = ({
  site,
  room_no,
  admission_date,
  patient_name,
  birthdate,
  age,
  gender,
  approval_status,
  final_diagnosis,
  revision_dx_remark,
  rework_dx_flg,
  discharge_no,
  admission_no,
  admission_status,
  onSignedAndApproved,
}: FinalDxMedCertPatientType): ReactNode => {
  const [firstName, setFirstName] = useState<string>('')
  const [middleName, setMiddleName] = useState<string>('')
  const [lastName, setLastName] = useState<string>('')

  const handleClick = () => {
    // TODO: Handle select patient card
  }

  useEffect(() => {
    const { surname, firstName, middleName } =
      parseAndFormatFullName(patient_name)

    setFirstName(firstName)
    setMiddleName(middleName)
    setLastName(surname)
  }, [])

  const infoList: InfoListItemType[] = [
    {
      icon: <Image src={LocationIcon} alt="" />,
      description: hospitalBranch[site],
    },
    {
      icon: <Image src={BedIcon} alt="" />,
      description: `Room No. ${room_no}`,
    },
    {
      icon: <Image src={CalendarIcon} alt="" />,
      description: `Admitted: ${formatDateTime(new Date(admission_date), DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR)}`,
    },
  ]

  return (
    <PatientRoomCard
      iconLetter={lastName.charAt(0)}
      last_name={lastName}
      first_name={firstName}
      middle_name={middleName}
      dob={formatDateTime(
        new Date(birthdate),
        DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
      )}
      age={age}
      gender={gender}
      approval_status={approval_status}
      infoList={infoList}
      diagnosis={final_diagnosis}
      revision_note={revision_dx_remark}
      rework_dx_flg={rework_dx_flg ?? ''}
      isFinalDxMedCert={true}
      forDischargeDateTime={null}
      doctor_prof_fee={0}
      payvenue={null}
      discharge_no={discharge_no}
      admission_no={admission_no}
      admission_status={admission_status}
      onSignedAndApproved={onSignedAndApproved}
      handleClick={handleClick}
    />
  )
}

export default FinalDxMedCertPatientCard
