/*
 * Created Date: April 1st 2025, 12:28:20 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 23rd 2025, 6:15:41 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { APPOINTMENT_STATUS, MODE_OF_PAYMENT } from '@/utils/fixtures'
import { getPaymentMethodIcon } from '@/utils/getIcons'
import { formatAmount } from '@/utils/stringHelper'

interface IDiagnosticsBookingPaymentDetailsProps {
  amount: number
  paymentMethod: string
  status: string
}

const DiagnosticsBookingPaymentDetails: React.FC<
  IDiagnosticsBookingPaymentDetailsProps
> = ({
  amount,
  paymentMethod,
  status,
}: IDiagnosticsBookingPaymentDetailsProps): ReactNode => (
  <div className="border-b border-b-stroke">
    <h6 className="h6-bold pt-4 pb-3">Payment Details</h6>
    <div className="flex flex-row justify-between items-start pb-4 pt-0">
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <p className="body-bold">
            {status === APPOINTMENT_STATUS.PAYMENT_SUCCESS
              ? 'Amount Paid'
              : 'Amount to pay'}
          </p>
          <p className="font-semibold text-xs text-gray-500">(incl. VAT)</p>
        </div>
        {![
          APPOINTMENT_STATUS.PENDING,
          APPOINTMENT_STATUS.PENDING_CONFIRMATION,
        ].includes(status) && (
          <div className="flex gap-2 items-center">
            <Image src={getPaymentMethodIcon(paymentMethod)} alt="" />
            <p className="body-regular">
              {paymentMethod === MODE_OF_PAYMENT.ONLINE
                ? MODE_OF_PAYMENT.ONLINE_METHOD
                : paymentMethod}
            </p>
          </div>
        )}
      </div>
      <h4 className="h4-bold">{formatAmount(amount)}</h4>
    </div>
  </div>
)

export default DiagnosticsBookingPaymentDetails
