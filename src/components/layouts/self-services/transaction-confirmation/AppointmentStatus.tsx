/*
 * Created Date: April 25th 2025, 5:51:07 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: May 23rd 2025, 2:46:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import Image from 'next/image'
import PaymentFailedIcon from '@/public/icons/pharmacy/cancelled-status.svg'
import PaymentSuccessIcon from '@/public/icons/pharmacy/completed-status.svg'
import PendingPaymentIcon from '@/public/icons/self-service/pending-payment.svg'
import { APPOINTMENT_STATUS } from '@/utils/fixtures'

const generatePendingConfirmationValues = (messageProp: string) => ({
  img: PendingPaymentIcon,
  title: 'Pending Confirmation',
  message: `Thank you for choosing ${messageProp}. 
    Your request is currently being processed and you will receive a confirmation within 48 hours.`,
})

const pendingPaymentValues = {
  img: PendingPaymentIcon,
  title: 'Pending Payment',
  message: `Your booking has been successfully confirmed. 
    Please arrive at the designated Department 15 minutes before your scheduled appointment time to allow for billing processing.`,
}

const STATUS_TEXTS = {
  [APPOINTMENT_STATUS.PENDING_CONFIRMATION.toLocaleLowerCase()]:
    generatePendingConfirmationValues,
  [APPOINTMENT_STATUS.PENDING_CONFIRMATION_WITHOUT_PARENTHESIS.toLocaleLowerCase()]:
    generatePendingConfirmationValues,
  [APPOINTMENT_STATUS.PENDING.toLocaleLowerCase()]:
    generatePendingConfirmationValues,
  [APPOINTMENT_STATUS.PENDING_PAYMENT.toLocaleLowerCase()]: () => ({
    ...pendingPaymentValues,
  }),
  [APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT.toLocaleLowerCase()]: () => ({
    ...pendingPaymentValues,
  }),
  [APPOINTMENT_STATUS.PAYMENT_SUCCESS.toLocaleLowerCase()]: (
    messageProp: string,
  ) => ({
    img: PaymentSuccessIcon,
    title: 'Payment Success',
    message: `Thank you for choosing ${messageProp}. 
    Your request has been confirmed. Please proceed to the designated Department on your scheduled date and time.`,
  }),
  [APPOINTMENT_STATUS.PAYMENT_FAILED.toLocaleLowerCase()]: () => ({
    img: PaymentFailedIcon,
    title: 'Payment Failed',
    message:
      'Unfortunately, your payment was not successful. Please try again or use an alternative payment method. If the issue persists, kindly contact our support team for assistance. We are here to help.',
  }),
}

const AppointmentStatus: React.FC<{ status: string; messageProp?: string }> = ({
  status,
  messageProp = '',
}) => {
  const { img, title, message } = STATUS_TEXTS[status?.toLocaleLowerCase()]?.(
    messageProp,
  ) || {
    img: '',
    title: '',
    message: '',
  }

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      {img && <Image src={img} alt="" width={80} height={80} />}
      {title && <h4 className="h4-bold">{title}</h4>}
      {message && (
        <p className="h6-regular text-gray-500 text-center">{message}</p>
      )}
    </div>
  )
}

export default AppointmentStatus
