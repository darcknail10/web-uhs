/*
 * Created Date: March 31st 2025, 4:35:43 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 11th 2025, 11:37:27 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React, { ReactNode, useEffect, useState } from 'react'
import AccordionHeader from '@/components/layouts/self-services/transaction-confirmation/AccordionHeader'
import { sortListByKey } from '@/utils/listHelper'
import { formatAmount } from '@/utils/stringHelper'

interface IDiagnosticsBookingAccordionProps {
  mode: DiagnosticsModeType
  procedureList: RequestedDiagnosticsType[]
}

const DiagnosticsBookingAccordion: React.FC<
  IDiagnosticsBookingAccordionProps
> = ({ mode, procedureList }: IDiagnosticsBookingAccordionProps): ReactNode => {
  const sortedProcedureList: RequestedDiagnosticsType[] = sortListByKey(
    procedureList,
    'description',
  )
  const first3Services: RequestedDiagnosticsType[] = [
    ...sortedProcedureList.slice(0, 3),
  ]
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false)
  const [displayProcedureList, setDisplayProcedureList] = useState<
    RequestedDiagnosticsType[]
  >([])

  useEffect(() => {
    setDisplayProcedureList([...first3Services])
  }, [sortedProcedureList])

  useEffect(() => {
    if (isCollapsed) {
      setDisplayProcedureList([...sortedProcedureList])
    } else {
      setDisplayProcedureList([...first3Services])
    }
  }, [isCollapsed])

  return (
    <div className="border-b border-b-stroke px-4">
      <AccordionHeader
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        mode={mode}
      />
      {displayProcedureList.map((item: RequestedDiagnosticsType) => (
        <div key={item.productCode} className="flex justify-between py-4">
          <h6 className="h6-bold">{item.description}</h6>
          <p className="h6-regular">{formatAmount(item.price)}</p>
        </div>
      ))}
    </div>
  )
}

export default DiagnosticsBookingAccordion
