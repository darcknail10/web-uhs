/*
 * Created Date: February 5th 2025, 6:31:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: March 13th 2025, 8:24:15 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { ReactNode } from 'react'
import Image from 'next/image'
import CancelledIcon from '@/public/icons/pharmacy/cancelled-status.svg'
import CompletedIcon from '@/public/icons/pharmacy/completed-status.svg'
import ProcessingIcon from '@/public/icons/pharmacy/processing-status.svg'
import ReadyIcon from '@/public/icons/pharmacy/ready-status.svg'
import SubmittedIcon from '@/public/icons/pharmacy/submitted-status.svg'
import { formatDateTime } from '@/utils/datetimeHelper'
import { DATETIME_FORMAT, PharmacyOrderStatus } from '@/utils/fixtures'

type StatusMessageType = {
  icon: ReactNode
  heading: string
  message: string
}

const getStatusMessage = (status: PharmacyOrderStatus): StatusMessageType => {
  switch (status) {
    case PharmacyOrderStatus.SUBMITTED:
      return {
        icon: <Image src={SubmittedIcon} alt="" />,
        heading: 'Order Submitted',
        message:
          'Thank you for purchasing. Your order has been submitted. Our pharmacy team will reach out to you once your order has been processed and ready for payment. ',
      }
    case PharmacyOrderStatus.PROCESSING:
      return {
        icon: <Image src={ProcessingIcon} alt="" />,
        heading: 'Order Processing',
        message:
          'Thank you for purchasing from us! The pharmacy is now preparing your orders.',
      }
    case PharmacyOrderStatus.READY:
      return {
        icon: <Image src={ReadyIcon} alt="" />,
        heading: 'Order Ready for Payment/Pick-Up',
        message:
          'Go to the pharmacy anytime between <Store Hours depending on the selected site> to pick-up your order.',
      }
    case PharmacyOrderStatus.COMPLETED:
      return {
        icon: <Image src={CompletedIcon} alt="" />,
        heading: 'Order Completed',
        message: 'You successfully picked up your order!',
      }
    case PharmacyOrderStatus.CANCELLED:
      return {
        icon: <Image src={CancelledIcon} alt="" />,
        heading: 'Order Cancelled',
        message: 'Your order has been cancelled on',
      }
  }
}

const OrderStatusMessage = ({
  status,
  resolveDate,
}: IPharmacyOrderStatusProps & {
  resolveDate: Date | undefined
}): ReactNode => {
  const display: StatusMessageType = getStatusMessage(status)

  const getResolvedDate = (date: Date | undefined) => {
    if (!date) return ''
    return formatDateTime(
      new Date(date || ''),
      DATETIME_FORMAT.SHORTMONTHNAME_DAY_YEAR,
    )
  }
  return (
    <div className="flex flex-col items-center gap-4 p-4 pb-6">
      <div>{display.icon}</div>
      <h4 className="font-poppins-bold">{display.heading}</h4>
      <p className="h6-regular text-grey-500 text-center">
        {display.message}
        {status === PharmacyOrderStatus.CANCELLED && (
          <span className="h6-bold text-error-600">
            &nbsp;
            {getResolvedDate(resolveDate)}
          </span>
        )}
      </p>
      {status === PharmacyOrderStatus.COMPLETED && resolveDate && (
        <h6 className="h6-bold primary">
          Picked up on {getResolvedDate(resolveDate)}
        </h6>
      )}
    </div>
  )
}

export default OrderStatusMessage
