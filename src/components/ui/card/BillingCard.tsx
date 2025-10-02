/*
 * Created Date: January 17th 2025, 7:46:07 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: March 26th 2025, 11:02:36 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import React from 'react'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import PaymentIcon from '@/public/icons/cash.svg'
import MayaIcon from '@/public/icons/maya.svg'
import { MODE_OF_PAYMENT } from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'
import { mergeClassNames } from '@/utils/twHelper'

interface IBillingCardProps {
  className?: string
  amountPaid: number
  paymentMethod: string
}

const BillingCard = ({
  className = 'col-span-2',
  amountPaid,
  paymentMethod,
}: IBillingCardProps) => {
  return (
    <Card
      className={mergeClassNames(
        ' hover:text-textPrimary hover:border-disabled',
        className,
      )}>
      <CardContent className="flex flex-col p-4 gap-1">
        <div className="flex flex-col flex-1 text-xs">
          <span className="bodysub-regular">Billing Details</span>
          <div className="flex flex-row justify-between items-center">
            <div className="flex flex-col">
              <span className="body-bold">Amount Paid</span>
              <span className="bodysub-regular">
                {formatAmount(amountPaid)}
              </span>
            </div>
            <Image
              src={
                paymentMethod === MODE_OF_PAYMENT.MAYA ? MayaIcon : PaymentIcon
              }
              alt=""
              height={48}
              width={48}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default BillingCard
