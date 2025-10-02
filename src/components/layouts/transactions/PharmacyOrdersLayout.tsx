/*
 * Created Date: February 5th 2025, 7:16:11 pm
 * Author: <Francis Alcasid> (falcasid@yondu.com)
 * Last Modified: February 27th 2025, 2:15:57 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */
import { ReactNode } from 'react'
import AppointmentCard from '@/components/ui/card/AppointmentCard'
import FulfilledOrderCard from '@/components/ui/card/FulfilledOrderCard'
import NotesCard from '@/components/ui/card/NotesCard'
import OrderDetailsCard from '@/components/ui/card/OrderDetailsCard'
import OrderSummaryCard from '@/components/ui/card/OrderSummaryCard'
import SupportCenterCard from '@/components/ui/card/SupportCenterCard'

const PharmacyOrdersLayout = ({
  appointment,
  orderSummary,
  orderDetails,
  fulfilledOrders,
  notes,
}: IAppointmentTransactionProps &
  PharmacyRequestDetailResponseType): ReactNode => {
  const isReadyOrComplete =
    appointment.status === 'OrderReadyForPickup' ||
    appointment.status === 'OrderCompleted'

  return (
    <>
      <AppointmentCard
        {...appointment}
        showButton={false}
        className="col-span-1 hover:border-disabled"
        contentClassName="w-full"
      />
      <div className="transaction-details">
        <div className="flex flex-col gap-3">
          <OrderDetailsCard orderDetails={orderDetails} />
          {isReadyOrComplete && (
            <OrderSummaryCard
              totalAmountDue={orderSummary.totalAmountDue}
              cashDiscount={orderSummary.cashDiscount}
              seniorOrPwdDiscount={orderSummary.seniorOrPwdDiscount}
              amountDue={orderSummary.amountDue}
              vat={orderSummary.vat}
              totalAmount={orderSummary.totalAmount}
            />
          )}
          <SupportCenterCard />
        </div>
        <div className="flex flex-col gap-3">
          {isReadyOrComplete && (
            <FulfilledOrderCard fulfilledOrders={fulfilledOrders} />
          )}
          <NotesCard notes={notes} />
        </div>
      </div>
    </>
  )
}

export default PharmacyOrdersLayout
