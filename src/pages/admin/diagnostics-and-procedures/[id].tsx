/*
 * Created Date: March 4th 2025, 11:05:07 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified: June 25th 2025, 1:30:09 pm
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { ReactNode, useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { isEmpty } from 'lodash'
import { Controller, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import AdminUpdateDiagnostics from '@/components/layouts/admin/diagnostics-and-procedure/UpdateDiagnostics'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import ChargeSlipCard from '@/components/ui/card/ChargeSlipCard'
import FormSelect from '@/components/ui/input/FormSelect'
import FormTextArea from '@/components/ui/input/FormTextArea'
import { Label } from '@/components/ui/label'
import SkeletonAdminDetailCard from '@/components/ui/loader/SkeletonAdminDetailCard'
import DownloadModal from '@/components/ui/modal/DownloadModal'
import { Skeleton } from '@/components/ui/skeleton'
import {
  getCxiDiagnosticChargeSlips,
  getCxiDiagnosticOrderDetails,
  getDiagnosticFiles,
  recomputeOrderSummary,
  updateCxiDiagnosticOrderDetail,
} from '@/services/diagnosticService'
import { formatDateTime } from '@/utils/datetimeHelper'
import {
  ADMIN_DIAGNOSTICS_STATUS,
  CHARGE_SLIP_CARD_LAYOUT,
  DATETIME_FORMAT,
  GENERIC_ERROR_MESSAGE,
} from '@/utils/fixtures'
import { downloadFileFromAzureBlob, formatAmount } from '@/utils/stringHelper'

interface DetailsLabelProps {
  label: string
  value: string
}

const DetailsLabel: React.FC<DetailsLabelProps> = ({ label, value }) => {
  return (
    <div className="flex-1">
      <p className="h6-bold text-textPrimary">{label}</p>
      <p className="h5-regular text-textPrimary">{value}</p>
    </div>
  )
}

const blockedEditByStatus: number[] = [
  ADMIN_DIAGNOSTICS_STATUS.COMPLETED,
  ADMIN_DIAGNOSTICS_STATUS.CANCELLED,
  ADMIN_DIAGNOSTICS_STATUS.DISAPPROVED,
  ADMIN_DIAGNOSTICS_STATUS.PAYMENT_FAILED,
  ADMIN_DIAGNOSTICS_STATUS.SUCCESS,
]

const canViewChargeSlip: number[] = [
  ADMIN_DIAGNOSTICS_STATUS.PENDING_PAYMENT,
  ADMIN_DIAGNOSTICS_STATUS.SUCCESS,
]

const disableEditDeleteAddByStatus: number[] = [
  ADMIN_DIAGNOSTICS_STATUS.PENDING_PAYMENT,
  ADMIN_DIAGNOSTICS_STATUS.COMPLETED,
  ADMIN_DIAGNOSTICS_STATUS.CANCELLED,
  ADMIN_DIAGNOSTICS_STATUS.DISAPPROVED,
]

const modalDefaultValue: PreviewDataType = {
  title: '',
  imagePreview: '',
  modalTitle: '',
  type: '',
  isActive: false,
  data: {},
}

const DiagnosticProceduresDetailPage = () => {
  const router = useRouter()
  const orderId: string = router.query.id as string

  const [orderInfo, setOrderInfo] = useState<AdminDxOrderDetail | null>(null)
  const [statusOptions, setStatusOptions] = useState<FormSelectOptionsProps[]>(
    [],
  )
  const [procedureList, setProcedureList] = useState<
    AdminUpdateDiagnosticProcedure[]
  >([])
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [isComputing, setIsComputing] = useState<boolean>(false)
  const [isDownloading, setIsDownloading] = useState<boolean>(false)
  const [canEdit, setCanEdit] = useState<boolean>(false)
  const [canEditStatusAndNotes, setCanEditStatusAndNotes] =
    useState<boolean>(false)
  const [canEditDeleteAdd, setCanEditDeleteAdd] = useState<boolean>(false)
  const [chargeSlips, setChargeSlips] = useState<ChargeSlipDataType[]>([])
  const [isOpenDownloadModal, setIsOpenDownloadModal] = useState<boolean>(false)
  const [modalDataView, setModalDataView] =
    useState<PreviewDataType>(modalDefaultValue)
  const [isDisableNotes, setIsDisableNotes] = useState<boolean>(false)

  const defaultValues = useMemo(
    () => ({
      listOfProcedures: [],
      status: 0,
      notes: '',
    }),
    [],
  )

  const {
    control,
    getValues,
    setValue,
    formState: { isDirty, isSubmitting, isValid },
    handleSubmit,
    watch,
  } = useForm<AdminDiagnosticFulfillmentForm>({
    defaultValues,
  })

  const [viewDatataModal, setViewDataModal] = useState<{
    title: string
    imagePreview: Blob | string | null
    uri: string
  }>({
    title: '',
    imagePreview: null,
    uri: '',
  })

  const fetchOrderDetails = async (orderId: string) => {
    setIsLoading(true)
    const { data } = await getCxiDiagnosticOrderDetails(orderId)
    setOrderInfo(data)

    setValue('status', data?.statusId ?? 0, { shouldDirty: false })
    setValue('notes', data?.notes ?? '', { shouldDirty: false })
    setIsLoading(false)

    setCanEdit(blockedEditByStatus.includes(data?.statusId ?? 0))
    setCanEditStatusAndNotes(
      data?.statusId === ADMIN_DIAGNOSTICS_STATUS.PENDING_PAYMENT,
    )
    setCanEditDeleteAdd(
      disableEditDeleteAddByStatus.includes(data?.statusId ?? 0),
    )
  }

  const fetchChargeSlips = async (requestId: number = Number(orderId)) => {
    try {
      const { data } = await getCxiDiagnosticChargeSlips(requestId)
      setChargeSlips(data ?? [])

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Error fetching charge slips: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      fetchOrderDetails(orderId)
    }

    if (orderId) {
      fetchData()
    }
  }, [orderId])

  useEffect(() => {
    if (orderInfo && orderInfo.serviceRequestStatuses) {
      setStatusOptions(
        orderInfo.serviceRequestStatuses.map(item => ({
          label: item.description.replace(/([a-z])([A-Z])/g, '$1 $2'),
          value: item.code,
        })),
      )
    }

    const canViewChargeSlipByStatus = (
      orderInfo: AdminDxOrderDetail | null,
    ) => {
      if (!orderInfo) return false

      const orderSource: AdminDxBookedProcedure[] = !isEmpty(
        orderInfo.fulfilledOrders,
      )
        ? orderInfo.fulfilledOrders
        : (orderInfo.orderDetails ?? [])

      if (!orderInfo.isAppointment) {
        return canViewChargeSlip.includes(orderInfo.statusId)
      }

      return orderSource.some(item =>
        canViewChargeSlip.includes(item.statusId ?? 0),
      )
    }

    if (
      orderInfo &&
      isEmpty(chargeSlips) &&
      canViewChargeSlipByStatus(orderInfo)
    ) {
      fetchChargeSlips(orderInfo.requestId)
    }
  }, [orderInfo])

  useEffect(() => {
    if (orderInfo) {
      const source: AdminDxBookedProcedure[] = !isEmpty(
        orderInfo.fulfilledOrders,
      )
        ? orderInfo.fulfilledOrders
        : orderInfo.orderDetails

      if (source) {
        setProcedureList(
          source.map(item => ({
            id: item.diagnosticOrderId,
            procedure: item.description,
            departmentName: item.departmentName,
            diagnosticOrderId: item.diagnosticOrderId,
            departmentSiteId: item.departmentSiteId,
            price: item.price,
            esimatedTAT: item.esimatedTAT,
            isPackage: item.isPackage,
            isPrescription: item.isPrescription,
            preparation: item.preparation,
            serviceRequestDiagnosticId: item.serviceRequestDiagnosticId,
            isEditing: false,
            appointmentDate: item.appointmentDate,
            status: item.status ?? null,
            statusId: item.statusId ?? null,
            serviceRequestStatuses: item.serviceRequestStatuses,
            hisProductCode: item.hisProductCode,
            timeSlotId: item.timeSlotId ?? undefined,
            timeSlotString: item.timeSlotString ?? '',
          })),
        )
      }
    }
  }, [orderInfo])

  useEffect(() => {
    if (isDirty) {
      handleRecomputation()
    }
  }, [watch('listOfProcedures')])

  const handleViewPrescriptionFile = async (
    prescriptionfile: AdminDxPrescriptionFile,
  ) => {
    setIsDownloading(true)
    try {
      const response = await getDiagnosticFiles(prescriptionfile.fileName)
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

  const handleRecomputation = async () => {
    setIsComputing(true)
    const { listOfProcedures } = getValues()

    const payload: AdminDxRecomputeSummaryRequestType = {
      discountNumber: orderInfo?.discountNumber,
      requestNo: orderInfo?.requestNo ?? '',
      site: Number(orderInfo?.siteId),
      orders: listOfProcedures.map(item => ({
        isPackage: item.isPackage ?? null,
        hisProductCode: item.hisProductCode,
      })),
    }

    try {
      const { isSuccess, data } = await recomputeOrderSummary(payload)

      if (isSuccess) {
        setOrderInfo(prev => ({
          ...(prev as AdminDxOrderDetail),
          totalAmount: data?.totalAmount ?? 0,
          totalAmountDue: data?.totalAmountDue ?? 0,
        }))
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Recompute Diagnostic Booking Order Summary error: ',
        error?.message ?? 'An error occurred',
      )
    } finally {
      setIsComputing(false)
    }
  }

  const handleUpdateChanges = async (
    formValues: AdminDiagnosticFulfillmentForm,
  ) => {
    const { status, notes, listOfProcedures } = formValues

    const { fulfilledOrders = [], orderDetails = [] } = orderInfo ?? {}

    const procedureSource = !isEmpty(listOfProcedures)
      ? listOfProcedures
      : !isEmpty(orderInfo?.fulfilledOrders)
        ? fulfilledOrders
        : (orderDetails ?? [])

    const firstServiceRequestDiagnosticId =
      procedureSource[0]?.serviceRequestDiagnosticId ?? 0

    const payload: AdminUpdateDxOrderRequestType = {
      requestId: orderInfo?.requestNo ?? '',
      note: notes,
      fulfilledOrders: procedureSource.map(item => {
        const [startTime, endTime] = (item.timeSlotString ?? '').split(' - ')

        return {
          diagnosticOrderId: item.diagnosticOrderId ?? 0,
          departmentSiteId: item.departmentSiteId ?? 0,
          hisProductCode: item.hisProductCode ?? '',
          serviceRequestDiagnosticId:
            item.serviceRequestDiagnosticId ?? firstServiceRequestDiagnosticId,
          appointmentDate:
            formatDateTime(
              new Date(item.appointmentDate),
              DATETIME_FORMAT.ISO,
            ) ?? '',
          status: item.statusId ?? undefined,
          startTime: startTime ?? '',
          endTime: endTime ?? '',
        }
      }),
      ...(!orderInfo?.isAppointment && { status: Number(status ?? 0) }),
      isAppointment: orderInfo?.isAppointment ?? false,
    }

    const { isSuccess, errorMessage } =
      await updateCxiDiagnosticOrderDetail(payload)

    if (isSuccess) {
      toast.success('Request updated successfully.')
      router.back()
    } else {
      toast.error(errorMessage)
    }
  }

  const renderNoFiles = (): ReactNode => {
    return <p className="h5-regular text-textPrimary">No file/s uploaded</p>
  }

  return (
    <>
      <DownloadModal
        onOpenChange={() => {
          setModalDataView(modalDefaultValue)
          setIsOpenDownloadModal(false)
        }}
        title={modalDataView?.title}
        imagePreview={modalDataView?.imagePreview}
        imageHeight={550}
        imageWidth={870}
        open={isOpenDownloadModal}
      />
      <ContentContainer
        title=""
        className="content-container"
        isBackHidden={false}
        hasTitleButton={false}
        contentClassName="px-6 pt-4 pb-9">
        <div className="flex flex-col gap-8">
          <p className="h3-bold text-textTertiary text-right">
            Diagnostics and Procedures
            <br />
            Booking Management
          </p>

          {isLoading ? (
            <SkeletonAdminDetailCard />
          ) : (
            <div className="space-y-4">
              <p className="h3-bold text-darkLabel">
                Request # {orderInfo?.requestNo}
              </p>
              <div className="flex flex-row justify-between items-start gap-3">
                {[
                  {
                    label: 'Patient Name',
                    value: orderInfo?.patientName ?? '',
                  },
                  { label: 'Mobile Number', value: orderInfo?.mobileNo ?? '' },
                  {
                    label: 'Birthday',
                    value: orderInfo?.birthDay
                      ? formatDateTime(new Date(orderInfo.birthDay), 'PP')
                      : '--',
                  },
                  { label: 'Site', value: orderInfo?.site ?? '' },
                  { label: 'Booked by', value: orderInfo?.bookedBy ?? '' },
                ].map((detail, index) => (
                  <DetailsLabel
                    key={index}
                    label={detail.label}
                    value={detail.value}
                  />
                ))}
              </div>

              <div>
                <AdminUpdateDiagnostics
                  siteId={orderInfo?.siteId.toString() ?? ''}
                  isAppointment={orderInfo?.isAppointment ?? false}
                  procedureList={procedureList}
                  statusList={orderInfo?.serviceRequestStatuses}
                  disabled={canEdit || canEditDeleteAdd}
                  onUpdate={procedureList => {
                    return setValue('listOfProcedures', procedureList, {
                      shouldValidate: false,
                      shouldDirty: true,
                    })
                  }}
                  onDisableNotes={isDisableNote =>
                    setIsDisableNotes(isDisableNote)
                  }
                />
              </div>

              <div className="flex flex-row gap-10">
                <div className="w-1/2">
                  <p className="h6-bold text-textPrimary">Prescription</p>
                  <div>
                    {!isEmpty(orderInfo?.prescriptionFiles)
                      ? orderInfo?.prescriptionFiles.map(
                          (prescription, index) => (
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
                          ),
                        )
                      : renderNoFiles()}
                  </div>
                </div>
              </div>

              {chargeSlips.length > 0 && (
                <div className="flex flex-row gap-10">
                  <div className="w-1/2">
                    <ChargeSlipCard
                      requestId={Number(orderId)}
                      chargeSlips={chargeSlips}
                      layout={
                        CHARGE_SLIP_CARD_LAYOUT.CXI as ChargeSlipCardLayoutType
                      }
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-row justify-between">
                <div className="flex-1">
                  {!orderInfo?.isAppointment && (
                    <div className="w-1/2">
                      <Label className="h6-bold text-textPrimary">Status</Label>
                      <Controller
                        control={control}
                        name="status"
                        render={({ field: { onChange, value } }) => (
                          <FormSelect
                            id="status"
                            label=""
                            isFloatingLabel={false}
                            options={statusOptions}
                            value={value}
                            isDisabled={canEdit || isLoading || isComputing}
                            onChange={onChange}
                          />
                        )}
                      />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="h5-bold text-textPrimary">Order Summary</p>
                  <div className="flex flex-row justify-between items-center">
                    <p className="h6-regular text-textPrimary">Total</p>
                    {isComputing ? (
                      <Skeleton className="!h-5 w-1/4 ml-auto rounded-xl" />
                    ) : (
                      <p className="h5-regular text-textPrimary">
                        {formatAmount(orderInfo?.totalAmount ?? 0)}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-row justify-between items-center">
                    <p className="h5-semibold text-textPrimary">
                      TOTAL AMOUNT DUE
                    </p>
                    {isComputing ? (
                      <Skeleton className="!h-7 w-1/3 ml-auto rounded-xl" />
                    ) : (
                      <p className="h3-bold text-textPrimary">
                        {formatAmount(orderInfo?.totalAmountDue ?? 0)}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <Label className="h6-bold text-textPrimary">Note</Label>
                <Controller
                  control={control}
                  name="notes"
                  render={({ field: { onChange, value } }) => (
                    <FormTextArea
                      id="notes"
                      placeholder="Enter note"
                      isFloatingLabel={false}
                      rows={6}
                      className="resize-none bg-white"
                      showCounter={true}
                      maxLength={450}
                      value={value}
                      disabled={
                        (canEdit && !canEditStatusAndNotes) ||
                        isDisableNotes ||
                        isLoading ||
                        isComputing
                      }
                      onChange={onChange}
                    />
                  )}
                />
              </div>
            </div>
          )}

          <SubmitButton
            variant="default"
            size="lg"
            onClick={handleSubmit(handleUpdateChanges)}
            disabled={
              isLoading ||
              !isDirty ||
              isSubmitting ||
              !isValid ||
              isComputing ||
              (canEdit && !canEditStatusAndNotes)
            }
            loading={isLoading}
            className={clsx({
              '!bg-disabled': isLoading,
            })}>
            Update
          </SubmitButton>
        </div>
        <DownloadModal
          onOpenChange={onHandleCloseModal}
          title={viewDatataModal?.title}
          imagePreview={viewDatataModal?.imagePreview}
          open={isOpenDownloadModal}
          imageHeight={500}
          imageWidth={800}
          onClickDownload={() =>
            downloadFileFromAzureBlob(
              viewDatataModal.uri,
              viewDatataModal?.title,
            )
          }
        />
      </ContentContainer>
    </>
  )
}

export default DiagnosticProceduresDetailPage
