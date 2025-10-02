/*
 * Created Date: June 6th 2025, 3:41:18 pm
 * Author: Joshua R (jramos@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, JSX, useEffect, useState } from 'react'
import { capitalize } from 'lodash'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import AppointmentSettingCard from '@/components/ui/card/AppointmentSettingCard'
import DiagnosticsAndProceduresBookingCard from '@/components/ui/card/DiagnosticsAndProceduresBookingCard'
import NotesCard from '@/components/ui/card/NotesCard'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import {
  APPOINTMENT_CATEGORY,
  DATETIME_FORMAT,
  TRANSACTION_SERVICE_TYPE,
} from '@/utils/fixtures'

interface MultipleDiagnosticRequestLayoutProps {
  requests: GetDiagnosticRequestOrderResponseType | undefined
  serviceRequestId: string
}

/* 
  TODO: Component implementation is incomplete. 
  Ticket has been deferred — finalize and integrate actual data when resumed.
*/
const MultipleDiagnosticRequestLayout: FC<
  MultipleDiagnosticRequestLayoutProps
> = ({ requests, serviceRequestId }): JSX.Element => {
  const [walkInAppt, setWalkInAppt] = useState<AppointmentType>()
  useEffect(() => {
    const walkIn = requests?.data.walkIn

    if (!walkIn) return
    setWalkInAppt({
      id: serviceRequestId,
      title: APPOINTMENT_CATEGORY.DIAGNOSTICS_AND_PROCEDURES,
      serviceType: TRANSACTION_SERVICE_TYPE.DiagnosticsAndProcedures,
      status: capitalize(walkIn.status),
      provider: {
        name: walkIn.clinicLocation.description ?? '-',
      },
      date: formatDateTime(
        new Date(walkIn.appointmentDate),
        DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
      ),
      time: `${convertMilitaryTimeString(walkIn.appointmentTimeSlot.startTime)} - ${convertMilitaryTimeString(walkIn.appointmentTimeSlot.endTime)}`,
      requestNumber: walkIn.requestNumber,
    })
  }, [requests])
  return (
    <div className="flex flex-col gap-10">
      {/* Walk-in Section */}
      {requests?.data.walkIn && (
        <div className="transaction-details">
          <p className="text-textPrimary body-bold">Walk-in Transaction</p>
          <div className="col-span-2">
            {walkInAppt && (
              <AppointmentCard
                {...walkInAppt}
                schedulePosBottom={false}
                showButton={false}
                className=" hover:border-disabled"
                contentClassName="w-full !cursor-default"
              />
            )}
          </div>
          {/* 
            TODO: Component implementation is incomplete. 
            Ticket has been deferred — finalize and integrate actual data when resumed.
          */}
          <DiagnosticsAndProceduresBookingCard
            mode={'Requested'}
            procedureList={[]}
            paymentMethod={'paymentMethod'}
            referenceId={'referenceId'}
          />
          {/* 
            TODO: Component implementation is incomplete. 
            Ticket has been deferred — finalize and integrate actual data when resumed.
          */}
          <DiagnosticsAndProceduresBookingCard
            mode={'Approved'}
            procedureList={[]}
            status={'realStatus'}
            paymentMethod={'paymentMethod'}
            referenceId={'referenceId'}
          />
          {/* 
            TODO: Component implementation is incomplete. 
            Ticket has been deferred — finalize and integrate actual data when resumed.
          */}
          <AppointmentSettingCard
            siteDescription={'siteDesc'}
            siteCode={'siteCode'}
          />
          {/* 
            TODO: Component implementation is incomplete. 
            Ticket has been deferred — finalize and integrate actual data when resumed.
          */}
          <NotesCard notes={'notes'} />
        </div>
      )}
      {requests?.data.withAppointment && (
        <div className="transaction-details">
          <p className="text-textPrimary body-bold">
            With Appointment Transaction
          </p>
        </div>
      )}
    </div>
  )
}

export default MultipleDiagnosticRequestLayout
