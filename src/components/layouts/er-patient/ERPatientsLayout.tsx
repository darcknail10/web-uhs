/*
 * Created Date: July 7th 2025, 4:02:58 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 7th 2025, 4:13:16 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import ERPatientCard from '@/components/ui/card/ERPatientCard'

interface IERPatientsLayoutProps {
  data: ERPatientType[]
}

const ERPatientsLayout: React.FC<IERPatientsLayoutProps> = ({
  data,
}: IERPatientsLayoutProps): ReactNode => (
  <div>
    <h6 className="floor-header">ER</h6>
    <div className="floor-card-container">
      {data.map((item: ERPatientType) => (
        <ERPatientCard key={item.admission_no} {...item} />
      ))}
    </div>
  </div>
)

export default ERPatientsLayout
