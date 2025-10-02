/*
 * Created Date: January 17th 2025, 6:44:37 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: August 28th 2025, 4:19:12 pm
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import React, { useCallback, useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import ContentContainer from '@/components/layouts/ContentContainer'
import PharmacyOrdersLayout from '@/components/layouts/transactions/PharmacyOrdersLayout'
import { getPharmacyRequestDetails } from '@/services/pharmacyService'
import {
  convertMilitaryTimeString,
  dateWithOffset,
  formatDateTime,
} from '@/utils/datetimeHelper'
import { DATETIME_FORMAT } from '@/utils/fixtures'

const TransactionDetailsPage = () => {
  const router = useRouter()
  const { id } = router.query

  const serviceRequestId = typeof id === 'string' ? id : ''

  const [orderSummary, setOrderSummary] = useState<OrderSummaryType>({
    totalAmount: 0,
    cashDiscount: 0,
    seniorOrPwdDiscount: 0,
    amountDue: 0,
    vat: 0,
    totalAmountDue: 0,
  })

  const [appointment, setAppointment] = useState<AppointmentType>({
    id: '',
    serviceType: undefined,
    title: '',
    status: '',
    provider: { name: '' },
    date: '',
    time: '',
    requestNumber: '',
  })

  const [orderDetails, setOrderDetails] = useState<PharmacyOrderType[]>([])

  const [fulfilledOrders, setFulfilledOrders] = useState<PharmacyOrderType[]>(
    [],
  )
  const [notes, setNotes] = useState<string>('')

  const parseSchedule = useCallback((schedule: string) => {
    if (!schedule) return { formattedDate: '', formattedTime: '' }

    const scheduleTokens: string[] = schedule.split(' ')
    const from: string = convertMilitaryTimeString(scheduleTokens[1])
    const to: string = convertMilitaryTimeString(scheduleTokens[3])

    return {
      formattedDate: formatDateTime(
        dateWithOffset(new Date(scheduleTokens[0])),
        DATETIME_FORMAT.MONTHNAME_DAY_YEAR,
      ),
      formattedTime: from && to ? `${from} - ${to}` : '',
    }
  }, [])

  useEffect(() => {
    if (!serviceRequestId) return

    const fetchData = async () => {
      try {
        const data = await getPharmacyRequestDetails({ serviceRequestId })

        const { formattedDate, formattedTime } = parseSchedule(
          data?.serviceRequest?.schedule ?? '',
        )

        setAppointment({
          id: data.serviceRequest?.serviceRequestId ?? '',
          serviceType: data?.serviceRequest?.serviceType ?? undefined,
          title: data.serviceRequest?.description ?? '',
          status: data.serviceRequest?.status ?? '',
          provider: { name: data.serviceRequest?.siteCode ?? '' },
          date: formattedDate,
          time: formattedTime,
          requestNumber: `Request #${data.serviceRequest?.requestNo?.toString() ?? ''}`,
        })

        setOrderSummary({
          totalAmount: data.orderSummary?.totalAmount ?? 0,
          cashDiscount: data.orderSummary?.cashDiscount ?? 0,
          seniorOrPwdDiscount: data.orderSummary?.seniorOrPwdDiscount ?? 0,
          amountDue: data.orderSummary?.amountDue ?? 0,
          vat: data.orderSummary?.vat ?? 0,
          totalAmountDue: data.orderSummary?.totalAmountDue ?? 0,
        })

        setOrderDetails([...data.orderDetails])
        setFulfilledOrders([...data.fulfilledOrders])
        setNotes(data.notes ? data.notes : '-')
      } catch (error) {
        console.error('Error fetching pharmacy request details:', error)
      }
    }

    fetchData()
  }, [serviceRequestId, parseSchedule])

  return (
    <ContentContainer title={'Pharmacy Orders'} hasTitleButton={false}>
      <PharmacyOrdersLayout
        appointment={appointment}
        orderSummary={orderSummary}
        orderDetails={orderDetails}
        fulfilledOrders={fulfilledOrders}
        notes={notes}
      />
    </ContentContainer>
  )
}

export default TransactionDetailsPage
