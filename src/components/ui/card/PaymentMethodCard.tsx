/*
 * Created Date: March 27th 2025, 3:53:02 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 3rd 2025, 10:36:23 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode } from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { MODE_OF_PAYMENT } from '@/utils/fixtures'
import { getPaymentMethodIcon } from '@/utils/getIcons'

interface IPaymentMethodCardProps {
  paymentMethod: string
}

const PaymentMethodCard: React.FC<IPaymentMethodCardProps> = ({
  paymentMethod,
}: IPaymentMethodCardProps): ReactNode => (
  <Card className="no-hover-card">
    <CardContent className="flex flex-col justify-center gap-3 h-full pb-0">
      <p className="body-bold">Payment Method</p>
      <div className="flex flex-row items-center gap-3 border border-stroke rounded-md px-3 py-2">
        <Image src={getPaymentMethodIcon(paymentMethod)} alt="" />
        <p className="bodysub-bold">
          {paymentMethod === MODE_OF_PAYMENT.ONLINE
            ? MODE_OF_PAYMENT.ONLINE_METHOD
            : paymentMethod}
        </p>
      </div>
    </CardContent>
  </Card>
)

export default PaymentMethodCard
