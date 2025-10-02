/*
 * Created Date: June 20th 2025, 11:26:35 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 7th 2025, 4:13:09 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import InPatientRoomCard from '@/components/ui/card/InPatientRoomCard'

const InPatientFloorLayout: React.FC<GroupedByFloorType> = ({
  floorDescription,
  data,
}: GroupedByFloorType): ReactNode => (
  <div>
    <h6 className="floor-header">{floorDescription}</h6>
    <div className="floor-card-container">
      {data.map((item: InPatientDetailsType) => (
        <InPatientRoomCard key={item.admission_no} {...item} />
      ))}
    </div>
  </div>
)

export default InPatientFloorLayout
