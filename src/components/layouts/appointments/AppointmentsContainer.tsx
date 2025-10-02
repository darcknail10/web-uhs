/*
 * Created Date: January 17th 2025, 3:19:02 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: January 17th 2025, 4:01:00 am
 * Modified By: Kirby Lopez (kirby.lopez@yondu.com)
 */

import React, { FC } from 'react'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import { Pagination } from '@/components/ui/pagination'

const AppointmentsContainer: FC<IAppointmentsContainerProps> = ({
  appointments,
}) => {
  return (
    <div className="flex flex-col gap-9">
      <div className="grid grid-cols-2 gap-3">
        {appointments.map(appointment => (
          <AppointmentCard
            key={`appointment-card-${appointment.id}`}
            {...appointment}
            additionalSchedules={(appointment.requests?.length ?? 0) - 1}
            showButton={false}
            className="col-span-1"
            contentClassName="w-full"
          />
        ))}
      </div>
      <Pagination />
    </div>
  )
}

export default AppointmentsContainer
