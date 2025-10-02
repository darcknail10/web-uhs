/*
 * Created Date: January 28th 2025, 7:47:07 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: April 30th 2025, 10:57:28 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import React, { useState } from 'react'
import { useRouter } from 'next/router'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import PaymentCheckoutDetails from '@/components/layouts/payment-details/PaymentCheckoutDetails'
import { generateCheckoutUrl } from '@/services/paymentService'
import { useAccountPayment } from '@/state/useAccountPayment'
import { INITIATED_FROM } from '@/utils/fixtures'

const PaymentDetails = () => {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const {
    patientNo,
    patientName,
    accountNo,
    description,
    amount,
    receivedFrom,
    officialReceiptTo,
    contactNo,
    modeOfPayment,
    site,
    initiatedFrom,
  } = useAccountPayment(state => state)

  const handleContinue = async () => {
    setIsLoading(true)

    try {
      const { success, checkoutUrl } = await generateCheckoutUrl({
        patientno: patientNo,
        accountno: accountNo,
        description: description,
        amount214: amount ?? 0,
        modepayment: modeOfPayment,
        contactnumber: `${contactNo.countryCode}${contactNo.number}`,
        ornameto: officialReceiptTo,
        receivefrom: receivedFrom,
        site,
        billaddline1:
          initiatedFrom === INITIATED_FROM.DIAGNOSTICS
            ? INITIATED_FROM.DIAGNOSTICS
            : undefined,
      })

      if (success && checkoutUrl) {
        return router.push(checkoutUrl)
      } else {
        toast.dismiss()
        toast.error(
          'An error occurred on generating checkout URL. Please try again.',
          {
            duration: 1500,
            position: 'bottom-left',
          },
        )
      }
    } catch (error) {
      toast.dismiss()
      toast.error(error as string, {
        duration: 1500,
        position: 'bottom-left',
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <ContentContainer
      title="Payment Details"
      hasTitleButton={false}
      className="content-container"
      contentClassName="p-4 flex justify-center items-center">
      <PaymentCheckoutDetails
        patientName={patientName}
        patientNo={patientNo}
        accountNo={accountNo}
        description={description}
        amount={amount}
        isProcessing={isLoading}
        onClickContinue={handleContinue}
      />
    </ContentContainer>
  )
}

export default PaymentDetails
