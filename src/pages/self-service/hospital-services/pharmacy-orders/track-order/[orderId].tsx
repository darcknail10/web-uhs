/*
 * Created Date: February 5th 2025, 11:23:06 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: April 1st 2025, 1:00:59 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { ReactNode, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import ContactNote from '@/components/layouts/pharmacy/ContactNote'
import OrderList from '@/components/layouts/pharmacy/OrderList'
import OrderStatusMessage from '@/components/layouts/pharmacy/OrderStatusMessage'
import OrderStatusTimeline from '@/components/layouts/pharmacy/OrderStatusTimeline'
import OrderSummary from '@/components/layouts/pharmacy/OrderSummary'
import PaymentDetails from '@/components/layouts/pharmacy/PaymentDetails'
import PharmacyLocation from '@/components/layouts/pharmacy/PharmacyLocation'
import PharmacyOrderNote from '@/components/layouts/pharmacy/PharmacyOrderNote'
import TransactionDetails from '@/components/layouts/self-services/TransactionDetails'
import { Button } from '@/components/ui/button'
import CancelOrderButton from '@/components/ui/button/CancelOrderButton'
import PickupOrderCard from '@/components/ui/card/PickupOrderCard'
import SectionHeading from '@/components/ui/custom/SectionHeading'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import {
  cancelPharmacyOrder,
  getPharmacyOrder,
} from '@/services/pharmacyService'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  DATETIME_FORMAT,
  MODE_OF_PAYMENT,
  PAGE_URL,
  PharmacyOrderStatus,
  siteMapping,
} from '@/utils/fixtures'

const TrackOrder: React.FC = (): ReactNode => {
  const router: NextRouter = useRouter()
  const orderId: string = router.query.orderId as string
  const [status, setStatus] = useState<PharmacyOrderStatus | undefined>(
    undefined,
  )
  const [orderItems, setOrderItems] = useState<IOrderListItemProps[]>([])
  const [fulfilledItems, setFulfilledItems] = useState<IOrderListItemProps[]>(
    [],
  )
  const [orderSummary, setOrderSummary] = useState<
    OrderSummaryType | undefined
  >(undefined)
  const [requestNo, setRequestNo] = useState<string>('')
  const [posNumber, setPosNumber] = useState<string>('')
  const [schedule, setSchedule] = useState<string>('')
  const [site, setSite] = useState<string>('')
  const [amountPaid, setAmountPaid] = useState<number>(0)
  const [orderResolvedDate, setOrderResolvedDate] = useState<Date | undefined>()
  const [isCancelOrderModalOpen, setIsCancelOrderModalOpen] =
    useState<boolean>(false)

  useEffect(() => {
    const fetchData = async () => {
      const data = await getPharmacyOrder(orderId)

      setStatus(data?.serviceRequest?.status as PharmacyOrderStatus)
      setOrderItems(
        data?.orderDetails?.map((item: PharmacyOrderDetailType) => ({
          itemName: item.brandName,
          price: item.price,
          quantity: item.qty,
        })),
      )
      setFulfilledItems(
        data?.fulfilledOrders?.map((item: PharmacyOrderDetailType) => ({
          itemName: item.brandName,
          price: item.price,
          quantity: item.qty,
        })),
      )

      const formattedDate: string = data?.serviceRequest?.createdDate
        ? formatDateTime(
            new Date(data.serviceRequest.createdDate),
            DATETIME_FORMAT.MONTHNAME_DAY_YEAR_TIME,
          )
        : '-'
      setSchedule(formattedDate)

      setOrderSummary({ ...data?.summary })
      setRequestNo(data?.serviceRequest?.requestNo ?? '')
      setPosNumber(data?.serviceRequest?.posNo ?? '')
      setSite(
        data?.serviceRequest?.location
          ? siteMapping[data.serviceRequest.location]
          : '',
      )
      setAmountPaid(data?.amountPaid ?? 0)

      setOrderResolvedDate(data?.resolveDate)
    }

    if (orderId) {
      fetchData()
    }
  }, [orderId])

  const handleCancelOrderConfirm = async () => {
    setIsCancelOrderModalOpen(false)

    try {
      await cancelPharmacyOrder(orderId)
      router.reload()
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Cancel Pharmacy Order error:', error.message)
      } else {
        console.error(
          'Cancel Pharmacy Order error:',
          'An unknown error occurred',
        )
      }
    }
  }

  if (!status) {
    return
  }

  const handleBackAction = () => {
    if (router.query?.from) {
      router.back()
    } else {
      router.replace(PAGE_URL.HOME)
    }
  }

  return (
    <>
      <ContentContainer
        title="Track Your Order"
        hasTitleButton={false}
        className="content-container text-sm"
        onCustomBackClick={handleBackAction}>
        <div className="flex flex-col gap-8">
          {status !== PharmacyOrderStatus.CANCELLED && (
            <OrderStatusTimeline status={status} />
          )}
          <OrderStatusMessage status={status} resolveDate={orderResolvedDate} />
          <PickupOrderCard site={site} />
          <PharmacyLocation site={site} className="bg-secondary" />
          <PharmacyOrderNote />
        </div>

        <div className="flex flex-col gap-4">
          <SectionHeading header="Your Orders" />
          <OrderList items={orderItems} />
        </div>

        {[PharmacyOrderStatus.READY, PharmacyOrderStatus.COMPLETED].includes(
          status,
        ) && (
          <div className="flex flex-col gap-4">
            <SectionHeading header="Fulfilled Orders" />
            <OrderList items={fulfilledItems} />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <SectionHeading header="Order summary" />
          <OrderSummary
            total={orderSummary?.totalOrder ?? 0}
            cashDiscount={orderSummary?.cashDiscount ?? 0}
            seniorPwdDiscount={orderSummary?.seniorOrPwdDiscount ?? 0}
            amountDue={orderSummary?.amountDue ?? 0}
            vat={orderSummary?.vat ?? 0}
            totalAmount={orderSummary?.totalAmountDue ?? 0}
          />
        </div>

        {status === PharmacyOrderStatus.COMPLETED && (
          <PaymentDetails
            amount={amountPaid}
            paymentMethod={MODE_OF_PAYMENT.CASH}
          />
        )}

        <TransactionDetails
          requestNumber={requestNo}
          posNumber={posNumber}
          transactionDate={schedule}
        />

        {![
          PharmacyOrderStatus.COMPLETED,
          PharmacyOrderStatus.CANCELLED,
        ].includes(status) && (
          <div className="p-4">
            <CancelOrderButton
              onClick={() => setIsCancelOrderModalOpen(true)}
            />
          </div>
        )}
        <ContactNote />
        <Button
          className="font-poppins-bold normal-case h-12 mt-8 w-full"
          onClick={() => router.push(PAGE_URL.HOME)}>
          Back to homepage
        </Button>
      </ContentContainer>
      <ConfirmationModal
        title="Cancel Order"
        confirmMessage="Are you sure you want to cancel your order?"
        open={isCancelOrderModalOpen}
        onOpenChange={setIsCancelOrderModalOpen}
        onYes={handleCancelOrderConfirm}
        onNo={() => setIsCancelOrderModalOpen(false)}
      />
    </>
  )
}

export default TrackOrder
