/*
 * Created Date: February 5th 2025, 3:07:37 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: March 21st 2025, 5:27:50 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { formatAmount } from '@/utils/stringHelper'

const OrderSummaryRow: React.FC<IOrderSummaryRowProps> = ({
  label,
  value,
}: IOrderSummaryRowProps): ReactNode => (
  <div className="grid grid-cols-2">
    <p>{label}</p>
    <p className="justify-self-end">{formatAmount(value)}</p>
  </div>
)

const OrderSummaryCard = ({
  totalAmountDue,
  cashDiscount,
  seniorOrPwdDiscount,
  amountDue,
  vat,
  totalAmount,
}: OrderSummaryType): ReactNode => {
  const [isLoading, setIsLoading] = useState(true)

  const summaryDetails: IOrderSummaryRowProps[] = [
    { label: 'Total', value: totalAmount },
    { label: 'Cash Discount', value: cashDiscount },
    { label: 'SC/PWD Discount', value: seniorOrPwdDiscount ?? 0 },
    { label: 'Amount Due', value: amountDue },
    { label: 'VAT', value: vat },
  ]

  useEffect(() => {
    setIsLoading(summaryDetails.every(item => item.value == 0))
  }, [])

  return (
    <Card className="no-hover-card">
      <CardContent className="card-content">
        <div className="flex flex-col flex-1 gap-1 text-xs">
          <h6 className="h6-bold">Order Summary</h6>

          {isLoading ? (
            <div className="flex flex-col gap-2">
              {[...Array(3)].map((_, index) => (
                <div key={`skeleton-${index}`} className="grid grid-cols-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-16 justify-self-end" />
                </div>
              ))}
              <div className="grid grid-cols-2">
                <Skeleton className="h-4 w-32 font-bold" />
                <Skeleton className="h-4 w-20 justify-self-end" />
              </div>
            </div>
          ) : (
            <>
              {summaryDetails.map(item => (
                <OrderSummaryRow
                  key={item.label}
                  label={item.label}
                  value={item.value}
                />
              ))}
              <div className="grid grid-cols-2">
                <p className="col-span-1 font-bold">TOTAL AMOUNT DUE</p>
                <p className="col-span-1 justify-self-end">
                  {formatAmount(totalAmountDue)}
                </p>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default OrderSummaryCard
