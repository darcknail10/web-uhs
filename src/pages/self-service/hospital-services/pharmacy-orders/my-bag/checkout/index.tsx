/*
 * Created Date: February 5th 2025, 10:29:39 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { FC, useEffect, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import toast from 'react-hot-toast'
import CheckoutLocationInfo from '@/components/layouts/my-bag/CheckoutLocationInfo'
import CheckoutOrderList from '@/components/layouts/my-bag/CheckoutOrderList'
import CheckoutPharmacistNote from '@/components/layouts/my-bag/CheckoutPharmacistNote'
import CheckoutPrescriptionInfo from '@/components/layouts/my-bag/CheckoutPrescriptionInfo'
import CheckoutSummary from '@/components/layouts/my-bag/CheckoutSummary'
import { getPharmacyCheckout } from '@/services/pharmacyService'
import { submitPharmacyCheckout } from '@/services/pharmacyService'
import { useBagStore } from '@/state/useBagStore'
import { useLocationStore } from '@/state/useLocationStore'
import { GENERIC_ERROR_MESSAGE, PAGE_URL } from '@/utils/fixtures'

const CheckoutPage: FC = () => {
  const router: NextRouter = useRouter()
  const { location } = useLocationStore()
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [pharmacistNote, setPharmacistNote] = useState<string>('')
  const [prescriptionFiles, setPrescriptionFiles] = useState<
    PrescriptionFileType[]
  >([])
  const { resetPharmacyBag } = useBagStore()
  const [discountIdFile, setDiscountIdFile] = useState<PrescriptionFileType[]>(
    [],
  )
  const [isPrescriptionRequired, setIsPrescriptionRequired] =
    useState<boolean>(false)
  const [orders, setOrders] = useState<CheckoutOrderItemType[]>([])
  const [summary, setOrderSummary] = useState<CheckoutItemType>({
    address: '',
    contact: '',
    storeHours: '',
    totalOrder: 0,
    cashDiscount: 0,
    seniorOrPwdDiscount: 0,
    amountDue: 0,
    vat: 0,
    totalAmountDue: 0,
    orders: [],
  })

  const { query } = router
  const queryValue = query.productCodes

  useEffect(() => {
    if (queryValue) {
      const productCodesArray = Array.isArray(queryValue)
        ? queryValue
        : [queryValue]

      if (productCodesArray.length > 0) {
        loadPharmacyCheckout(productCodesArray)
      }
    }
  }, [])

  useEffect(() => {
    setIsPrescriptionRequired(
      orders.some(prescription => prescription.isPrescriptionRequired),
    )
  }, [orders])

  const loadPharmacyCheckout = async (productCodes: string[]) => {
    try {
      const response = await getPharmacyCheckout(
        productCodes,
        location as PharmacySiteType,
        false,
      )
      setOrders(response.data.orders)
      setOrderSummary(response.data)
    } catch (error) {
      console.error('loadPharmacyCheckout error: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
    }
  }

  const handlePrescriptionFiles = (files: PrescriptionFileType[]) => {
    setIsPrescriptionRequired(!(files.length > 0))

    setPrescriptionFiles(files)
  }

  const handleDiscountIdFile = (files: PrescriptionFileType[]) => {
    setDiscountIdFile(files)
  }

  const handleCheckout = () => {
    submitOrder()
  }

  const handleNoteChange = (note: string) => {
    setPharmacistNote(note)
  }

  const submitOrder = async () => {
    setIsLoading(true)
    const payload: SubmitPharmacyCheckoutParamsType = {
      site: location as PharmacySiteType,
      productCodes: Array.isArray(queryValue)
        ? queryValue
        : ([queryValue].filter(Boolean) as string[]),
      hasDiscount: false,
      note: pharmacistNote,
      prescriptionFiles: prescriptionFiles,
      idFile: discountIdFile,
    }

    try {
      const { success, message, requestId } = await submitPharmacyCheckout({
        ...payload,
      })

      if (success && requestId) {
        router.push(`${PAGE_URL.TRACK_PHARMACY_ORDER}/${requestId}`)
        resetPharmacyBag()
      } else {
        toast.error(message)
      }
    } catch (error) {
      console.error('submit checkout order: ', error)
      toast.error(GENERIC_ERROR_MESSAGE)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <CheckoutLocationInfo site={location} />

      <CheckoutPharmacistNote onNoteChange={handleNoteChange} />

      <CheckoutOrderList orders={orders} />

      <CheckoutPrescriptionInfo
        onFileSelect={handlePrescriptionFiles}
        showRequiredComponents={
          isPrescriptionRequired && prescriptionFiles.length === 0
        }
      />

      <CheckoutSummary
        orderSummary={summary}
        disableCheckout={
          (isPrescriptionRequired && prescriptionFiles.length === 0) ||
          isLoading
        }
        onFileSelect={handleDiscountIdFile}
        onCheckout={handleCheckout}
      />
    </>
  )
}

export default CheckoutPage
