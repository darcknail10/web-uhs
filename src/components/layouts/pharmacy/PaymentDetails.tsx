/*
 * Created Date: February 6th 2025, 8:26:01 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: February 6th 2025, 8:48:08 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import SectionHeading from '@/components/ui/custom/SectionHeading'
import CashIcon from '@/public/icons/cash.svg'
import { formatAmount } from '@/utils/stringHelper'

interface IPaymentDetailsProps {
  amount: number
  paymentMethod: string
}

const PaymentDetails: React.FC<IPaymentDetailsProps> = ({
  amount,
  paymentMethod,
}: IPaymentDetailsProps): ReactNode => (
  <div className="py-4">
    <SectionHeading header="Payment Details" />
    <div className="flex flex-row justify-between w-full">
      <div className="flex flex-col">
        <div className="flex flex-row gap-1 items-center">
          <p className="body-bold">Amount Paid </p>
          <p className="!text-xs text-gray-500">(incl. VAT)</p>
        </div>
        <div className="flex flex-row gap-1">
          <Image src={CashIcon} alt="" />
          <p className="body-regular">{paymentMethod}</p>
        </div>
      </div>
      <h6 className="h6-bold text-primary">{formatAmount(amount)}</h6>
    </div>
  </div>
)

export default PaymentDetails
