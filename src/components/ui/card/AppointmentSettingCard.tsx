/*
 * Created Date: January 17th 2025, 7:37:10 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: April 4th 2025, 7:27:45 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import DirectionsModal from '@/components/ui/modal/DirectionsModal'
import { siteMapping } from '@/utils/fixtures'

interface IAppointmentSettingCardProps {
  siteDescription?: string
  siteCode?: string
}

const AppointmentSettingCard: React.FC<IAppointmentSettingCardProps> = ({
  siteDescription,
  siteCode,
}: IAppointmentSettingCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  return (
    <>
      <Card className="no-hover-card">
        <CardContent className="card-content">
          <div className="flex flex-col flex-1">
            <span className="bodysub-regular">Setting</span>
            <h5 className="body-bold">{siteDescription}</h5>
          </div>
          <Button
            size="sm"
            className="normal-case bodysub-bold rounded-xl"
            onClick={() => setIsModalOpen(true)}>
            Directions
          </Button>
        </CardContent>
      </Card>
      <DirectionsModal
        site={siteCode ? siteMapping[siteCode] : 'cebu'}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        mode={siteCode === 'CHH Medical Mall' ? undefined : 'hospital'}
      />
    </>
  )
}

export default AppointmentSettingCard
