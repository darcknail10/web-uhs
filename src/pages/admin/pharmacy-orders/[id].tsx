/*
 * Created Date: February 9th 2025, 9:51:45 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: September 12th 2025, 10:26:39 am
 * Modified By: Paolo Manlangit (pmanlangit@yondu.com)
 */

import { ReactNode, useCallback, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { debounce, isEmpty, some } from 'lodash'
import { Download } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormInput from '@/components/ui/input/FormInput'
import FormSelect from '@/components/ui/input/FormSelect'
import FormTextArea from '@/components/ui/input/FormTextArea'
import QuantityStepper from '@/components/ui/input/QuantityStepper'
import { Label } from '@/components/ui/label'
import DownloadModal from '@/components/ui/modal/DownloadModal'
import DataTable from '@/components/ui/table/DataTable'
import {
  getPharmacyOrderDetail,
  getPharmaFiles,
  recomputeOrderSummary,
  updatePharmacyOrderDetail,
} from '@/services/pharmacyService'
import {
  ADMIN_PHARMA_STATUS,
  BRANCH,
  CUSTOMER_TYPE,
  GENERIC_ERROR_MESSAGE,
} from '@/utils/fixtures'
import { downloadFileFromAzureBlob, formatAmount } from '@/utils/stringHelper'
import { AdminOrderFulfillmentFormSchema } from '@/validators/adminPharmacyOrderSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const PharmacyOrderDetailPage = () => {
  const router = useRouter()
  const orderId: string = router.query.id as string
  const [orderInfo, setOrderInfo] = useState<AdminPharmacyDetails>({
    requestId: '',
    patientName: '',
    mobileNo: '',
    site: '',
    status: { id: 0, status: '' } as AdminPharmacyOrderStatusType,
    listOfMedicines: '',
    patientNo: '',
    requestNo: '',
    seniorCitezendOrPWDFileName: '',
    seniorCitezendOrPWDUri: '',
    orderDetails: [],
    prescriptionFiles: [],
    serviceRequestStatuses: [],
    totalAmount: '',
    cashDiscount: '',
    amountDue: '',
    vat: '',
    totalAmountDue: '',
    scpwdDiscount: 0,
    customerType: '',
    notes: '',
    posNo: '',
    scpwdId: '',
    createdAt: '',
  })
  const [orderQuantities, setOrderQuantities] = useState<{
    [key: string]: {
      quantity: number
      isValid: boolean
    }
  }>({})
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [canSubmit, setCanSubmit] = useState<boolean>(false)
  const statusCanSubmit = [
    ADMIN_PHARMA_STATUS.SUBMITTED,
    ADMIN_PHARMA_STATUS.PROCESSING,
    ADMIN_PHARMA_STATUS.READY_FOR_PICKUP,
  ]

  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [viewDatataModal, setViewDataModal] = useState<{
    title: string
    imagePreview: Blob | string | null
    uri: string
  }>({
    title: '',
    imagePreview: null,
    uri: '',
  })

  const defaultValues = useMemo(
    () => ({
      customerType: 'CASH-PHA',
      discountId: '',
      note: '',
      fulfillmentStatus: 0,
      posNo: '',
      site: '',
    }),
    [],
  )

  const {
    control,
    watch,
    getValues,
    setValue,
    formState: { isDirty, isSubmitting, isValid, errors },
    handleSubmit,
  } = useForm<AdminOrderFulfillmentForm>({
    defaultValues,
    resolver: zodResolver(AdminOrderFulfillmentFormSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const [isDownloading, setIsDownloading] = useState<boolean>(false)

  useEffect(() => {
    const fetchData = async (orderId: string) => {
      const { data } = await getPharmacyOrderDetail(orderId)
      setOrderInfo(data)
      setValue('customerType', data?.customerType ?? 'CASH-PHA', {
        shouldDirty: false,
      })
      setValue('fulfillmentStatus', data?.status?.id ?? data?.status, {
        shouldDirty: false,
      })
      setValue('note', data?.notes, { shouldDirty: false })
      setValue('discountId', data?.scpwdId ?? '', { shouldDirty: false })
      setValue('posNo', data?.posNo || '', { shouldDirty: false })
      setValue('site', data?.site ?? '', { shouldDirty: false })

      setCanSubmit(statusCanSubmit.includes(data?.status?.id))
    }

    if (orderId) {
      fetchData(orderId)
    }
  }, [orderId])

  const orderStatuses = orderInfo.serviceRequestStatuses.map(item => ({
    label: item.description.replace(/([a-z])([A-Z])/g, '$1 $2'),
    value: item.code,
  }))

  const handleQuantityChange = useCallback(
    (rowId: number, newQuantity: number) => {
      setOrderQuantities(prevQuantities => ({
        ...prevQuantities,
        [rowId]: {
          ...prevQuantities[rowId],
          quantity: newQuantity,
        },
      }))
    },
    [setOrderQuantities],
  )

  const handleQuantityValidity = useCallback(
    (rowId: number, isValid: boolean) => {
      setOrderQuantities(prev => ({
        ...prev,
        [rowId]: {
          ...prev[rowId],
          isValid,
        },
      }))
    },
    [setOrderQuantities],
  )

  const handleRecomputation = async () => {
    setIsLoading(true)
    const { customerType }: AdminOrderFulfillmentForm = getValues()

    const payload: AdminRecomputeOrderSummaryRequestType = {
      customerType: customerType,
      requestNo: orderInfo.requestNo,
      orders: orderInfo.orderDetails.map(order => {
        return {
          pharmacyOrderId: order.pharmacyOrderId,
          fulfilledQty:
            orderQuantities[order.pharmacyOrderId]?.quantity ??
            order.fulfilledQty,
        }
      }),
    }

    try {
      const { isSuccess, data } = await recomputeOrderSummary(payload)

      if (isSuccess) {
        setOrderInfo({
          ...orderInfo,
          totalAmount: data?.totalAmount.toString() ?? '0',
          cashDiscount: data?.cashDiscount.toString() ?? '0',
          scpwdDiscount: data?.scpwdDiscount ?? 0,
          amountDue: data?.amountDue.toString() ?? '0',
          vat: data?.vat.toString() ?? '0',
          totalAmountDue: data?.totalAmountDue.toString() ?? '0',
        })
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Recompute Pharmacy Order Summary error: ',
        error?.message ?? 'An error occurred',
      )
    } finally {
      setIsLoading(false)
    }
  }

  const debouncedHandleRecomputation = useCallback(
    debounce(handleRecomputation, 1000, {
      maxWait: 500,
    }),
    [orderQuantities],
  )

  useEffect(() => {
    debouncedHandleRecomputation()
    return () => {
      debouncedHandleRecomputation.cancel()
    }
  }, [orderQuantities, debouncedHandleRecomputation])

  useEffect(() => {
    handleRecomputation()
  }, [watch('customerType')])

  const handleUpdateChanges = async () => {
    setIsLoading(true)
    const {
      customerType,
      posNo,
      discountId,
      fulfillmentStatus,
      note,
    }: AdminOrderFulfillmentForm = getValues()

    try {
      const payload: AdminPharmacyUpdateType = {
        requestId: Number(orderInfo.requestId),
        status: Number(fulfillmentStatus),
        customerType,
        posNo,
        scpwdIdNo: discountId,
        note,
        medicines: orderInfo.orderDetails.map(order => {
          return {
            pharmacyOrderId: order.pharmacyOrderId,
            fulfilledQuantity:
              orderQuantities[order.pharmacyOrderId]?.quantity ??
              order.fulfilledQty,
          }
        }),
      }
      const { data, isSuccess, errorMessage } =
        await updatePharmacyOrderDetail(payload)

      if (isSuccess) {
        toast.success(data)
        router.back()
      } else {
        toast.error(errorMessage)
      }

      setIsLoading(false)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Update Pharmacy Order Detail error: ',
        error?.message ?? 'An error occurred',
      )
      setIsLoading(false)
      throw error
    }
  }

  const renderNoFiles = (): ReactNode => {
    return <p className="h5-regular text-textPrimary">No file/s uploaded</p>
  }

  useEffect(() => {
    setCanSubmit(!some(orderQuantities, hasError => hasError.isValid === false))
  }, [orderQuantities])

  const handleViewPrescriptionFile = async (
    prescriptionfile: AdminPrescriptionFiles,
  ) => {
    setIsDownloading(true)
    try {
      const response = await getPharmaFiles(prescriptionfile.fileName)
      if (!response) {
        toast.dismiss()
        toast.error(`${GENERIC_ERROR_MESSAGE} while fetching file`, {
          duration: 1500,
          position: 'bottom-left',
        })
      }

      setViewDataModal({
        title: prescriptionfile.fileName,
        imagePreview: response,
        uri: prescriptionfile.fileNameUri,
      })
      setIsOpenDownloadModal(true)

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Pharmacy View Files error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    } finally {
      setIsDownloading(false)
    }
  }

  const onHandleCloseModal = () => {
    setIsOpenDownloadModal(value => !value)
    setViewDataModal({
      title: '',
      imagePreview: null,
      uri: '',
    })
  }

  const columns: {
    key: keyof AdminPharmacyOrderFulfillment
    label: string
    // eslint-disable-next-line no-unused-vars
    render?: (row: AdminPharmacyOrderFulfillment) => ReactNode
  }[] = [
    {
      key: 'medicine',
      label: 'List of Ordered Medicine',
      render: (row: AdminPharmacyOrderFulfillment) => (
        <p className="h5-regular text-textPrimary text-center">
          {row.medicine}
        </p>
      ),
    },
    {
      key: 'orderedQty',
      label: 'Ordered Qty',
      render: (row: AdminPharmacyOrderFulfillment) => (
        <p className="h5-bold text-textPrimary text-center">{row.orderedQty}</p>
      ),
    },
    {
      key: 'fulfilledQty',
      label: 'Fullfilled Qty',
      render: (row: AdminPharmacyOrderFulfillment) => (
        <div className="w-fit text-center mx-auto">
          <QuantityStepper
            value={
              orderQuantities[row.pharmacyOrderId]?.quantity ?? row.fulfilledQty
            }
            onChange={newQuantity =>
              handleQuantityChange(row.pharmacyOrderId, newQuantity)
            }
            step={1}
            incrementButtonVariant="ghost"
            maxValue={row.orderedQty}
            minValue={0}
            isEditable
            maxInputLength={5}
            onValidityChange={isValid =>
              handleQuantityValidity(row.pharmacyOrderId, isValid)
            }
          />
        </div>
      ),
    },
    {
      key: 'price',
      label: 'Price',
      render: (row: AdminPharmacyOrderFulfillment) => (
        <p className="h5-regular text-textPrimary text-center">
          {formatAmount(Number(row.price))}
        </p>
      ),
    },
    {
      key: 'amount',
      label: 'Amount',
      render: (row: AdminPharmacyOrderFulfillment) => (
        <p className="h5-regular text-textPrimary text-center">
          {formatAmount(
            Number(row.price) *
              (orderQuantities[row.pharmacyOrderId]?.quantity ??
                row.fulfilledQty),
          )}
        </p>
      ),
    },
  ]

  return (
    <>
      <ContentContainer
        title=""
        className="content-container"
        isBackHidden={false}
        hasTitleButton={false}
        contentClassName="px-6 pt-4 pb-9">
        <div className="flex flex-col gap-8">
          <p className="h3-bold text-textTertiary text-right">
            Medicine Order
            <br />
            Management
          </p>
          <p className="h3-bold text-darkLabel">
            Request #{orderInfo.requestNo}
          </p>

          <div className="flex flex-row justify-between items-start gap-3">
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Request #</p>
              <p className="h5-regular text-textPrimary">
                {orderInfo.requestNo}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Patient No.</p>
              <p className="h5-regular text-textPrimary">
                {orderInfo.patientNo}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Patient Name</p>
              <p className="h5-regular text-textPrimary">
                {orderInfo.patientName}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Mobile Number</p>
              <p className="h5-regular text-textPrimary">
                {orderInfo.mobileNo}
              </p>
            </div>
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Site</p>
              <p className="h5-regular text-textPrimary">{orderInfo.site}</p>
            </div>
          </div>

          <div
            className={clsx('flex flex-row gap-2 w-[50%]', {
              '!w-[75%]': watch('customerType') == 'CASH-PHA-SNR',
            })}>
            <div className="flex-1">
              <Label className="h6-bold text-textPrimary">Customer Type</Label>
              <Controller
                control={control}
                name="customerType"
                render={({ field: { onChange, value } }) => (
                  <FormSelect
                    id="customerType"
                    label=""
                    isFloatingLabel={false}
                    options={CUSTOMER_TYPE}
                    value={value}
                    onChange={(inputValue: string) => {
                      if (inputValue === 'CASH-PHA') {
                        setValue('discountId', '', { shouldValidate: false })
                      }
                      return onChange(inputValue)
                    }}
                  />
                )}
              />
            </div>
            {watch('customerType') == 'CASH-PHA-SNR' && (
              <div className="flex-1">
                <Label className="h6-bold text-textPrimary required">
                  SC/PWD ID Number
                </Label>
                <Controller
                  control={control}
                  name="discountId"
                  render={({ field: { onChange, value, onBlur } }) => (
                    <FormInput
                      id="discountId"
                      label=""
                      className="mt-2"
                      isFloatingLabel={false}
                      value={value}
                      onChange={onChange}
                      onBlur={onBlur}
                      maxLength={25}
                      error={errors?.discountId?.message}
                    />
                  )}
                />
              </div>
            )}
            <div className="flex-1 space-y-1 ml-5">
              <p className="h6-bold text-textPrimary">POS #</p>
              {orderInfo.site === BRANCH.CEBU ||
              orderInfo.site === BRANCH.MANDAUE ? (
                <>
                  <p className="h5-regular text-textPrimary">
                    {orderInfo.posNo || '-'}
                  </p>
                </>
              ) : (
                <Controller
                  control={control}
                  name="posNo"
                  render={({ field: { onChange, value } }) => (
                    <FormInput
                      id="posNo"
                      label=""
                      className="mt-2"
                      isFloatingLabel={false}
                      value={value}
                      onChange={onChange}
                      maxLength={15}
                      error={errors?.posNo?.message}
                    />
                  )}
                />
              )}
            </div>
          </div>

          <div className="flex flex-row gap-10">
            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Prescription</p>
              <div>
                {!isEmpty(orderInfo.prescriptionFiles)
                  ? orderInfo.prescriptionFiles.map((prescription, index) => (
                      <div
                        key={index}
                        className="flex flex-col gap-3 shadow-lg rounded-lg p-4 mb-4">
                        <div className="flex flex-row justify-between items-center">
                          <p className="h6-semibold text-textPrimary">
                            {prescription.fileName}
                          </p>
                          <Button
                            variant="secondary"
                            size="lg"
                            className="bg-grey-50 rounded-full body-bold text-textPrimary"
                            disabled={isDownloading}
                            onClick={() =>
                              handleViewPrescriptionFile(prescription)
                            }>
                            View
                          </Button>
                        </div>
                      </div>
                    ))
                  : renderNoFiles()}
              </div>
            </div>

            <div className="flex-1">
              <p className="h6-bold text-textPrimary">Senior Citizen/PWD ID</p>
              {!isEmpty(orderInfo.seniorCitezendOrPWDUri) ? (
                <div className="flex flex-col gap-3 shadow-lg rounded-lg p-4">
                  <div className="flex flex-row justify-between items-center">
                    <p className="h6-semibold text-textPrimary">
                      {orderInfo.seniorCitezendOrPWDFileName}
                    </p>
                    <Button
                      variant="secondary"
                      size="lg"
                      className="bg-grey-50 rounded-full body-bold text-textPrimary"
                      onClick={() =>
                        downloadFileFromAzureBlob(
                          orderInfo.seniorCitezendOrPWDUri,
                          orderInfo.seniorCitezendOrPWDFileName,
                        )
                      }>
                      <Download size={20} strokeWidth={2} /> Download File
                    </Button>
                  </div>
                </div>
              ) : (
                renderNoFiles()
              )}
            </div>
          </div>

          <div>
            <p className="h6-bold text-textPrimary">Orders</p>
            <DataTable
              data={{ data: orderInfo.orderDetails }}
              columns={columns}
              totalCountLabel="Orders"
              headerClassName="text-center"
            />
          </div>

          <div className="flex flex-row justify-between">
            <div className="!w-[25%]">
              <Label className="h6-bold text-textPrimary">Status</Label>
              <Controller
                control={control}
                name="fulfillmentStatus"
                render={({ field: { onChange, value } }) => (
                  <FormSelect
                    id="fulfillmentStatus"
                    label=""
                    isFloatingLabel={false}
                    options={orderStatuses}
                    value={value}
                    onChange={onChange}
                  />
                )}
              />
            </div>
            <div className="!w-[50%] space-y-1">
              <p className="h6-bold text-textPrimary">Order Summary</p>
              <div className="flex flex-row justify-between items-center">
                <p className="h6-regular text-textPrimary">Total</p>
                <p className="h5-regular text-textPrimary">
                  {formatAmount(orderInfo.totalAmount)}
                </p>
              </div>
              <div className="flex flex-row justify-between items-center">
                <p className="h6-regular text-textPrimary">Cash discount</p>
                <p className="h5-regular text-textPrimary">
                  {formatAmount(orderInfo.cashDiscount)}
                </p>
              </div>
              <div className="flex flex-row justify-between items-center">
                <p className="h6-regular text-textPrimary">SC/PWD Discount</p>
                <p className="h5-regular text-textPrimary">
                  {formatAmount(orderInfo?.scpwdDiscount)}
                </p>
              </div>
              <div className="flex flex-row justify-between items-center">
                <p className="h6-regular text-textPrimary">Amount Due</p>
                <p className="h5-regular text-textPrimary">
                  {formatAmount(orderInfo.amountDue)}
                </p>
              </div>
              <div className="flex flex-row justify-between items-center">
                <p className="h6-regular text-textPrimary">VAT</p>
                <p className="h5-regular text-textPrimary">
                  {formatAmount(orderInfo.vat)}
                </p>
              </div>
              <div className="flex flex-row justify-between items-center">
                <p className="h5-semibold text-textPrimary">TOTAL AMOUNT DUE</p>
                <p className="h3-bold text-textPrimary">
                  {formatAmount(orderInfo.totalAmountDue)}
                </p>
              </div>
            </div>
          </div>

          <div>
            <Label className="h6-bold text-textPrimary">Note</Label>
            <Controller
              control={control}
              name="note"
              render={({ field: { onChange, value } }) => (
                <FormTextArea
                  id="note"
                  placeholder="Enter note"
                  isFloatingLabel={false}
                  rows={6}
                  className="resize-none bg-white"
                  showCounter={true}
                  maxLength={450}
                  value={value}
                  onChange={onChange}
                />
              )}
            />
          </div>
          <SubmitButton
            variant="default"
            size="lg"
            onClick={handleSubmit(handleUpdateChanges)}
            disabled={
              isLoading || !isDirty || isSubmitting || !isValid || !canSubmit
            }
            loading={isLoading}
            className={clsx({
              '!bg-disabled': isLoading,
            })}>
            Update
          </SubmitButton>
        </div>
      </ContentContainer>

      <DownloadModal
        onOpenChange={onHandleCloseModal}
        title={viewDatataModal?.title}
        imagePreview={viewDatataModal?.imagePreview}
        open={isOpenDownloadModal}
        imageHeight={500}
        imageWidth={800}
        onClickDownload={() =>
          downloadFileFromAzureBlob(viewDatataModal.uri, viewDatataModal?.title)
        }
      />
    </>
  )
}

export default PharmacyOrderDetailPage
