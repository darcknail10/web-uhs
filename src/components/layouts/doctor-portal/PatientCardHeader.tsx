/*
 * Created Date: June 24th 2025, 4:03:39 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 12th 2025, 3:02:39 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import ProfessionalFeeIcon from '@/components/ui/custom/ProfessionalFeeIcon'
import StatusChip from '@/components/ui/custom/StatusChip'
import { capitalize } from '@/utils/stringHelper'

const PatientCardHeader: React.FC<IPatientCardHeaderProps> = ({
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  approval_status,
  displayMode = null,
  isFinalDxMedCert,
  admission_no,
  rework_dx_flg,
}): ReactNode => (
  <div className="flex justify-between pt-3 pb-2 border-b border-b-stroke w-full">
    <div>
      <p className="body-regular">{`${last_name.toUpperCase()}, ${capitalize(`${first_name} ${middle_name}`)}`}</p>
      <p className="bodysub-regular text-textTertiary">{`${dob} | ${age} | ${gender}`}</p>
      {admission_no && (
        <p className="bodysub-regular text-textTertiary">{admission_no}</p>
      )}
      {isFinalDxMedCert && approval_status && (
        <div className="pt-1">
          <StatusChip
            status={approval_status}
            rework_dx_flg={rework_dx_flg ?? ''}
          />
        </div>
      )}
    </div>
    {displayMode && <ProfessionalFeeIcon mode={displayMode} />}
  </div>
)

export default PatientCardHeader
