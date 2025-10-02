/*
 * Created Date: February 6th 2025, 5:44:10 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 6:18:41 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import { formatAmount } from '@/utils/stringHelper'

const OrderSummaryRow: React.FC<IOrderSummaryRowProps> = ({
  label,
  value,
}: IOrderSummaryRowProps): ReactNode => (
  <div className="flex flex-row justify-between items-center body-regular text-textPrimary">
    <p>{label}</p>
    <p>{formatAmount(value)}</p>
  </div>
)

const OrderSummary: React.FC<IOrderSummaryWithPrivilegeDiscountProps> = ({
  total,
  cashDiscount,
  seniorPwdDiscount,
  amountDue,
  vat,
  totalAmount,
}: IOrderSummaryWithPrivilegeDiscountProps): ReactNode => {
  const summaryDetails: IOrderSummaryRowProps[] = [
    { label: 'Total', value: total },
    { label: 'Cash Discount', value: cashDiscount },
    { label: 'SC/PWD Discount', value: seniorPwdDiscount },
    { label: 'Amount Due', value: amountDue },
    { label: 'VAT', value: vat },
  ]

  return (
    <div className="flex flex-col gap-2">
      {summaryDetails.map((item: IOrderSummaryRowProps) => (
        <OrderSummaryRow
          key={item.label}
          label={item.label}
          value={item.value}
        />
      ))}
      <div className="flex flex-row justify-between items-center body-bold text-textPrimary">
        <p className=" uppercase">TOTAL AMOUNT DUE</p>
        <p>{formatAmount(totalAmount)}</p>
      </div>
    </div>
  )
}

export default OrderSummary
