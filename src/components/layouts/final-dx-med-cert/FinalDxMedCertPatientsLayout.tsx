/*
 * Created Date: July 10th 2025, 1:15:55 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: July 18th 2025, 11:19:57 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode } from 'react'
import FinalDxMedCertPatientCard from '@/components/ui/card/FinalDxMedCertPatientCard'

interface IFinalDxMedCertLayoutProps {
  data: FinalDxMedCertPatientType[]
  onSignedAndApproved?: () => void
}

const FinalDxMedCertPatientsLayout: React.FC<IFinalDxMedCertLayoutProps> = ({
  data,
  onSignedAndApproved,
}: IFinalDxMedCertLayoutProps): ReactNode => (
  <div className="floor-card-container">
    {data.map((item: FinalDxMedCertPatientType) => (
      <FinalDxMedCertPatientCard
        key={item.admission_no}
        {...item}
        onSignedAndApproved={onSignedAndApproved}
      />
    ))}
  </div>
)

export default FinalDxMedCertPatientsLayout
