/*
 * Created Date: March 21st 2025, 11:51:19 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 21st 2025, 5:27:50 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useMemo } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { formatAmount } from '@/utils/stringHelper'

interface IDiagnosticsOrderSummaryCardProps {
  procedureList: RequestedDiagnosticsType[]
}

const DiagnosticsOrderSummaryCard: React.FC<
  IDiagnosticsOrderSummaryCardProps
> = ({ procedureList }: IDiagnosticsOrderSummaryCardProps): ReactNode => {
  const total: number = procedureList.reduce((accumulator, currentValue) => {
    return accumulator + currentValue.price
  }, 0)

  const walkInOrders: RequestedDiagnosticsType[] = useMemo(
    () => procedureList.filter(procedure => !procedure.isAppointment),
    [procedureList],
  )
  const withappointmentOrders: RequestedDiagnosticsType[] = useMemo(
    () => procedureList.filter(procedure => procedure.isAppointment),
    [procedureList],
  )

  return (
    <Card className="no-hover-card">
      <CardContent className="card-content">
        <div className="flex flex-col flex-1 gap-4 text-xs">
          <p className="body-bold">Order Summary</p>
          {/* Walk-in Order summary */}
          {walkInOrders.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="body-bold">Walk-in</p>
              <div className="flex flex-col gap-2">
                {walkInOrders.map((procedure: RequestedDiagnosticsType) => (
                  <div
                    key={procedure.productCode}
                    className="flex flex-row justify-between">
                    <div className="bodysub-regular">
                      {procedure.description}
                    </div>
                    <div className="bodysub-regular">
                      {formatAmount(procedure.price)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
          {withappointmentOrders.length > 0 && (
            <div className="flex flex-col gap-2">
              <p className="body-bold">With Appointment</p>
              <div className="flex flex-col gap-2">
                {withappointmentOrders.map(
                  (procedure: RequestedDiagnosticsType) => (
                    <div
                      key={procedure.productCode}
                      className="flex flex-row justify-between">
                      <div className="bodysub-regular">
                        {procedure.description}
                      </div>
                      <div className="bodysub-regular">
                        {formatAmount(procedure.price)}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}
          <div className="flex flex-row justify-between items-center">
            <div className="flex flex-row items-center gap-1.5">
              <p className="body-bold">Total Amount</p>
              <p className="font-semibold text-xs text-gray-500">(incl. VAT)</p>
            </div>
            <h6 className="h6-bold">{formatAmount(total)}</h6>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default DiagnosticsOrderSummaryCard
