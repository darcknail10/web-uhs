/*
 * Created Date: April 28th 2025, 10:21:40 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 11th 2025, 2:34:40 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import AccordionHeader from '@/components/layouts/self-services/transaction-confirmation/AccordionHeader'
import CopyButton from '@/components/ui/button/CopyButton'
import {
  convertMilitaryTimeString,
  formatDateTime,
} from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'
import { sortListByKey } from '@/utils/listHelper'
import { formatAmount } from '@/utils/stringHelper'

type ProcedureType = {
  name: string
  department: string
  procedureDate: string
  startTime: string
  endTime: string
  amount: number
}

type DepartmentRequestType = {
  requestNumber: string
  departmentName: string
  procedureList: ProcedureType[]
}

interface IWithAppointmentDiagosticsBookingAccordionProps {
  mode: DiagnosticsModeType
  data: GetDiagnosticOrderType[]
}

const WithAppointmentDiagosticsBookingAccordion: React.FC<
  IWithAppointmentDiagosticsBookingAccordionProps
> = ({
  mode,
  data,
}: IWithAppointmentDiagosticsBookingAccordionProps): ReactNode => {
  const [displayProcedureList, setDisplayProcedureList] = useState<
    DepartmentRequestType[]
  >([])
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)

  const groupedByReferenceNumber: Partial<
    Record<string, GetDiagnosticOrderType[]>
  > = Object.groupBy(data, ({ requestNumber }) => requestNumber)
  const departmentRequests: DepartmentRequestType[] = []

  for (const [requestNumber, procedures] of Object.entries(
    groupedByReferenceNumber,
  )) {
    const procedureList: ProcedureType[] = []

    procedures?.forEach((item: GetDiagnosticOrderType) => {
      const filteredProcedures: RequestedDiagnosticsType[] =
        mode === 'Requested'
          ? [...item.requestedDiagnostics]
          : [...item.approvedDiagnostics]

      filteredProcedures.forEach((procedure: RequestedDiagnosticsType) => {
        procedureList.push({
          name: procedure.description,
          department: procedure.departmentSite.department,
          procedureDate: procedure.appointmentDate ?? '-',
          startTime: procedure.appointmentTimeSlot?.startTime ?? '',
          endTime: procedure.appointmentTimeSlot?.endTime ?? '',
          amount: procedure.price,
        })
      })
    })

    const sortedProcedureList: ProcedureType[] = sortListByKey(
      procedureList,
      'name',
    )

    departmentRequests.push({
      requestNumber,
      departmentName: sortedProcedureList[0].department,
      procedureList: sortedProcedureList,
    })
  }

  const first3Services: DepartmentRequestType[] = [
    {
      requestNumber: departmentRequests[0].requestNumber,
      departmentName: departmentRequests[0].departmentName,
      procedureList: [...departmentRequests[0].procedureList.slice(0, 3)],
    },
  ]

  useEffect(() => {
    setDisplayProcedureList(first3Services)
  }, [])

  useEffect(() => {
    if (isCollapsed) {
      setDisplayProcedureList([...departmentRequests])
    } else {
      setDisplayProcedureList([...first3Services])
    }
  }, [isCollapsed])

  if (displayProcedureList.length > 0) {
    return (
      <div className="border-b border-b-stroke">
        <AccordionHeader
          isCollapsed={isCollapsed}
          setIsCollapsed={setIsCollapsed}
          mode={mode}
        />
        {displayProcedureList.map((item: DepartmentRequestType) => (
          <div key={item.requestNumber}>
            <div className="with-appointment-procedure-list py-2">
              <div className="flex flex-col">
                <p className="bodysub-regular">Department</p>
                <h6 className="h6-bold">{item.departmentName}</h6>
                <p className="body-regular">{`Request Number #${item.requestNumber}`}</p>
              </div>
              <CopyButton value={item.requestNumber ?? ''} />
            </div>

            {item.procedureList.map((procedure: ProcedureType) => {
              const appointmentDate: string = formatDateTime(
                new Date(procedure.procedureDate),
                DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
              )
              const startTime: string = convertMilitaryTimeString(
                procedure.startTime,
              )
              const endTime: string = convertMilitaryTimeString(
                procedure.endTime,
              )

              return (
                <div
                  key={`${item.requestNumber}-${procedure.name}`}
                  className="with-appointment-procedure-list py-4">
                  <div className="flex flex-col">
                    <p className="body-semibold">{procedure.name}</p>
                    <p className="bodysub-regular">{`${appointmentDate} (${startTime}-${endTime})`}</p>
                  </div>
                  <p className="h6-regular">{formatAmount(procedure.amount)}</p>
                </div>
              )
            })}
          </div>
        ))}
      </div>
    )
  }
}

export default WithAppointmentDiagosticsBookingAccordion
