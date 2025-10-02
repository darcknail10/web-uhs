/*
 * Created Date: February 18th 2025, 4:42:03 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: June 10th 2025, 4:39:05 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { useEffect } from 'react'
import { NextRouter, useRouter } from 'next/router'
import useAccountPayment from '@/state/useAccountPayment'
import { INITIATED_FROM, PAGE_URL, PAYMENT_ACTIONS } from '@/utils/fixtures'

const generateRedirectUrl = (
  initiatedFrom: string,
  success?: boolean,
  serviceRequestId?: string,
): string => {
  switch (initiatedFrom) {
    case INITIATED_FROM.ESOA:
      return PAGE_URL.E_SOA
    case INITIATED_FROM.ONLINE_PAYMENT:
      return PAGE_URL.ONLINE_PAYMENT
    case INITIATED_FROM.DIAGNOSTICS:
      return `${PAGE_URL.TRANSACTION_CONFIRMATION_REQUEST}/${serviceRequestId}?from=payment&success=${success}`
    default:
      return PAGE_URL.HOME
  }
}

const PaymentCallbackPage = () => {
  const router: NextRouter = useRouter()
  const action: string = router.query.action as string
  const initiatedFrom: string = useAccountPayment(state => state.initiatedFrom)
  const serviceRequestId: string = useAccountPayment(
    state => state.serviceRequestId,
  )

  useEffect(() => {
    if (action) {
      if ([PAYMENT_ACTIONS.SUCCESS, PAYMENT_ACTIONS.FAILED].includes(action)) {
        router.push(
          generateRedirectUrl(
            initiatedFrom,
            action === PAYMENT_ACTIONS.SUCCESS,
            serviceRequestId,
          ),
        )
      } else if (action === PAYMENT_ACTIONS.CANCELLED) {
        router.push(PAGE_URL.E_SOA_DETAILS)
      } else {
        router.push(PAGE_URL.HOME)
      }
    }
  }, [action, initiatedFrom, serviceRequestId, router])

  return null
}

export default PaymentCallbackPage
