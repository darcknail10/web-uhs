/*
 * Created Date: January 16th 2025, 10:06:25 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: January 19th 2025, 1:29:03 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import { FC, ReactNode } from 'react'
import DoctorListCard from '@/components/ui/card/DoctorListCard'

interface IDoctorListProps {
  doctors: IDoctorListCardProps[]
}

const DoctorsList: FC<IDoctorListProps> = ({ doctors }): ReactNode => (
  <div className="service-list-grid">
    {doctors.map((doctor: IDoctorListCardProps) => (
      <DoctorListCard key={`doctor-list-${doctor.doctorCode}`} {...doctor} />
    ))}
  </div>
)

export default DoctorsList
