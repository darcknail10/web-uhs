/*
 * Created Date: July 9th 2025, 1:04:21 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 9th 2025, 1:16:15 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useState } from 'react'
import PatientCardHeader from '@/components/layouts/doctor-portal/PatientCardHeader'
import CollapseButton from '@/components/ui/button/CollapseButton'
import { Card, CardContent } from '@/components/ui/card'

interface IPatientDetailsCardProps extends IPatientCardHeaderProps {
  isCardCollapsed: boolean
  children: ReactNode
}

const PatientDetailsCard: React.FC<IPatientDetailsCardProps> = ({
  last_name,
  first_name,
  middle_name,
  dob,
  age,
  gender,
  displayMode,
  isCardCollapsed,
  children,
}: IPatientDetailsCardProps): ReactNode => {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(isCardCollapsed)

  return (
    <Card>
      <CardContent>
        <div className="flex justify-between items-start gap-1">
          <PatientCardHeader
            last_name={last_name}
            first_name={first_name}
            middle_name={middle_name}
            dob={dob}
            age={age}
            gender={gender}
            displayMode={displayMode}
          />
          {!isCollapsed && (
            <div className="pt-3">
              <CollapseButton
                isCollapsed={isCollapsed}
                onClick={() => setIsCollapsed(true)}
              />
            </div>
          )}
        </div>

        {isCollapsed && (
          <div className="flex justify-between">
            {children}
            <div className="flex items-center">
              <CollapseButton
                isCollapsed={isCollapsed}
                onClick={() => setIsCollapsed(false)}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default PatientDetailsCard
