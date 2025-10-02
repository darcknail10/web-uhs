/*
 * Created Date: July 7th 2025, 4:26:17 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 26th 2025, 11:30:31 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import DiagnosisNotesCard from '@/components/layouts/doctor-portal/DiagnosisNotesCard'
import PatientCardFooter from '@/components/layouts/doctor-portal/PatientCardFooter'
import PatientCardHeader from '@/components/layouts/doctor-portal/PatientCardHeader'
import InfoList from '@/components/layouts/inpatient/InfoList'
import { Card, CardContent } from '@/components/ui/card'
import LetterIcon from '@/components/ui/custom/LetterIcon'
import { getIconDisplayMode } from '@/lib/dokiUtils'

interface IPatientRoomCardProps {
  iconLetter: string
  last_name: string
  first_name: string
  middle_name: string
  dob: string
  age: number
  gender: string
  approval_status?: string
  forDischargeDateTime: string | null
  doctor_prof_fee: number
  payvenue: string | null
  discharge_no?: string
  admission_status: string
  admission_no?: string
  diagnosis?: string
  revision_note?: string
  rework_dx_flg?: string
  isFinalDxMedCert?: boolean
  infoList: InfoListItemType[]
  onSignedAndApproved?: () => void
  handleClick: () => void
}

const PatientRoomCard: React.FC<IPatientRoomCardProps> = ({
  handleClick,
  iconLetter,
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  approval_status,
  infoList,
  payvenue,
  discharge_no,
  admission_status,
  admission_no,
  diagnosis,
  revision_note,
  rework_dx_flg,
  isFinalDxMedCert,
  onSignedAndApproved,
}): ReactNode => (
  <Card onClick={handleClick}>
    <CardContent className="flex items-center gap-3 pl-3">
      <div className="w-8">
        <LetterIcon letter={iconLetter} />
      </div>
      <div className="w-full">
        <PatientCardHeader
          last_name={last_name}
          first_name={first_name}
          middle_name={middle_name}
          dob={dob}
          age={age}
          gender={gender}
          approval_status={approval_status}
          rework_dx_flg={rework_dx_flg}
          displayMode={
            !isFinalDxMedCert
              ? getIconDisplayMode(admission_status, payvenue != null, true)
              : null
          }
          isFinalDxMedCert={isFinalDxMedCert}
        />
        <InfoList infoList={infoList} />
        {isFinalDxMedCert && (
          <div className="w-full">
            <DiagnosisNotesCard
              diagnosis={diagnosis ?? ''}
              revision_note={revision_note ?? ''}
            />
            <PatientCardFooter
              approval_status={approval_status ?? ''}
              discharge_no={discharge_no ?? ''}
              admission_no={admission_no ?? ''}
              onSignedAndApproved={onSignedAndApproved}
            />
          </div>
        )}
      </div>
    </CardContent>
  </Card>
)

export default PatientRoomCard
