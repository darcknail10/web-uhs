/*
 * Created Date: February 9th 2025, 9:51:45 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/router'
import clsx from 'clsx'
import { Controller, useFieldArray, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import ContentContainer from '@/components/layouts/ContentContainer'
import FileUpload from '@/components/layouts/forms/FileUploadLayout'
import SubmitButton from '@/components/ui/button/SubmitButton'
import FormSelect from '@/components/ui/input/FormSelect'
import FormTextArea from '@/components/ui/input/FormTextArea'
import { Label } from '@/components/ui/label'
import {
  getMedicalRecordOrderDetail,
  updateMedicalRecordOrderDetail,
  uploadMedicalRecordAttachment,
} from '@/services/recordsService'
import {
  ADMIN_MEDICAL_RECORD_STATUS,
  GENERIC_ERROR_MESSAGE,
  NO_INDEX_FOUND,
  PDF_FORMAT_ONLY,
} from '@/utils/fixtures'
import { AdminRecordRequestFulfillmentFormSchema } from '@/validators/adminMedRecordsSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const MAX_FILES_BY_DESCRIPTION: Record<string, number> = {
  'Discharge Instruction': 1,
  'Medical Abstract': 1,
  'Medical Certificate': 1,
  'Patient Data Sheet': 1,
  'Consent for Admission and/or Special Procedure': 5,
  'Operative Record': 5,
}

const MedRecordRequestDetailPage = () => {
  const router = useRouter()
  const medRecordRequestId: string = router.query.id as string
  const [requestInfo, setRequestInfo] = useState<AdminMedRecordAccountData>(
    {} as AdminMedRecordAccountData,
  )
  const [uploads, setUploads] = useState<
    Record<
      string,
      {
        orderStatus: number
        orders: {
          orderId: number
          files: FileUploadType[]
        }[]
      }
    >
  >({})
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [canSubmit, setCanSubmit] = useState<boolean>(false)
  const canEditByStatus: number[] = [
    ADMIN_MEDICAL_RECORD_STATUS.PENDING,
    ADMIN_MEDICAL_RECORD_STATUS.PROCESSING,
    ADMIN_MEDICAL_RECORD_STATUS.APPROVED,
  ]
  const [isDeleteAttachment, setIsDeleteAttachment] = useState<boolean>(false)
  const [uploadVersion, setUploadVersion] = useState(0)

  const defaultValues = useMemo(
    () => ({
      notes: '',
      orderDetailsLists: [
        {
          accountNo: '',
          orderStatus: '',
          orders: [],
        },
      ],
    }),
    [],
  )

  const {
    control,
    getValues,
    setValue,
    formState: { isSubmitting, isValid, isDirty },
    handleSubmit,
    trigger,
  } = useForm<AdminRecordRequestFulfillmentForm>({
    defaultValues,
    resolver: zodResolver(AdminRecordRequestFulfillmentFormSchema),
    mode: 'onChange',
    reValidateMode: 'onChange',
  })

  const { fields } = useFieldArray({
    control,
    name: 'orderDetailsLists',
  })

  useEffect(() => {
    if (medRecordRequestId) {
      fetchData(medRecordRequestId)
    }
  }, [medRecordRequestId])

  useEffect(() => {
    if (isDeleteAttachment && medRecordRequestId) {
      fetchData(medRecordRequestId)
    }
  }, [isDeleteAttachment])

  const fetchData = async (medRecordRequestId: string) => {
    setIsLoading(true)
    const { data } = await getMedicalRecordOrderDetail(medRecordRequestId)
    setRequestInfo(data as AdminMedRecordAccountData)

    if (data && 'notes' in data) {
      setValue('notes', data.notes ?? '', {
        shouldDirty: false,
        shouldValidate: false,
      })
    }

    if (data && 'orderDetailsList' in data) {
      setValue(
        'orderDetailsLists',
        data.orderDetailsList.map(account => ({
          accountNo: account.accountNo,
          orderStatus: account.statusId ?? null,
          orders: account.listOfMedicalRecordsDto.map(record => ({
            orderId: record.id,
            files: [],
          })),
        })),
        { shouldDirty: false, shouldValidate: false },
      )
      await trigger()
    }

    setCanSubmit(
      data?.orderDetailsList?.some(
        (orderDetail: AdminMedRecordOrderDetailsList) =>
          canEditByStatus.includes(orderDetail.statusId),
      ) ?? false,
    )

    setIsLoading(false)
  }

  const handleUpdateChanges = async () => {
    const payload: AdminMedRecordsUpdateDetailRequestType = {
      requestId: medRecordRequestId,
      notes: getValues('notes') ?? '',
      orderDetailsLists: requestInfo.orderDetailsList.map(
        (account, accountIdx) => {
          return {
            accountNo: account.accountNo,
            orderStatus: Number(
              getValues(`orderDetailsLists.${accountIdx}.orderStatus`) ??
                uploads[accountIdx].orderStatus,
            ),
          }
        },
      ),
    }

    setIsLoading(true)
    try {
      const { data, isSuccess, errorMessage } =
        await updateMedicalRecordOrderDetail(payload)

      if (isSuccess) {
        toast.success(data)
        router.back()
      } else {
        toast.error(errorMessage)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Update Medical Record Request Detail error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
      setIsLoading(false)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileSelected = async (
    requestId: string,
    accountNo: string,
    orderId: number,
    files: FileUploadType[],
  ) => {
    try {
      const { isSuccess, errorMessage } = await uploadMedicalRecordAttachment({
        requestId,
        accountNo,
        orderId,
        files,
      })

      if (isSuccess) {
        await fetchData(medRecordRequestId)
        setUploadVersion(prev => prev + 1)

        setUploads(prev => {
          const prevAccount = requestInfo.orderDetailsList.find(
            order => order.accountNo === accountNo,
          )

          if (!prevAccount) return prev

          const existingOrders = prev[accountNo]?.orders ?? []

          const orderExists = existingOrders.some(
            order => order.orderId === orderId,
          )

          const updatedOrders = orderExists
            ? existingOrders.map(order =>
                order.orderId === orderId ? { ...order, files } : order,
              )
            : [...existingOrders, { orderId, files }]

          return {
            ...prev,
            [accountNo]: {
              orderStatus: prevAccount.statusId ?? 0,
              orders: updatedOrders,
            },
          }
        })

        const accountIndex: number = fields.findIndex(
          field => field.accountNo === accountNo,
        )
        if (accountIndex !== NO_INDEX_FOUND && fields[accountIndex]?.orders) {
          const orderIndex: number = fields[accountIndex].orders.findIndex(
            order => order.orderId === orderId,
          )

          if (orderIndex !== NO_INDEX_FOUND) {
            setValue(
              `orderDetailsLists.${accountIndex}.orders.${orderIndex}.files` as const,
              files,
              { shouldDirty: true, shouldValidate: false },
            )
          }
        }
      } else {
        toast.error(errorMessage)
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Upload Medical Record Attachment error: ',
        error?.message ?? GENERIC_ERROR_MESSAGE,
      )
    }
  }

  const hasExistingUpload = (accountNo: string): boolean => {
    const order = requestInfo.orderDetailsList.find(
      order => order.accountNo === accountNo,
    )

    if (!order) return false

    return order.listOfMedicalRecordsDto.every(record =>
      record.listOfMedicalRecordsOrderFile.some(file => file.filePath?.trim()),
    )
  }

  useEffect(() => {
    const canSubmit: boolean =
      getValues('orderDetailsLists')?.every(account => {
        if (
          Number(account.orderStatus) ===
            ADMIN_MEDICAL_RECORD_STATUS.COMPLETED &&
          !hasExistingUpload(account.accountNo)
        ) {
          return account.orders.every(order => (order.files ?? []).length > 0)
        }

        return true
      }) ?? false

    setCanSubmit(canSubmit)
  }, [uploads, requestInfo, uploadVersion])

  const isAnyAccountEditable =
    requestInfo.orderDetailsList?.some(account =>
      canEditByStatus.includes(account.statusId),
    ) ?? false

  return (
    <ContentContainer
      title=""
      className="content-container"
      isBackHidden={false}
      hasTitleButton={false}
      contentClassName="px-6 pt-4 pb-9">
      <div className="flex flex-col gap-8">
        <p className="h3-bold text-textTertiary text-right">
          Medical Records
          <br />
          Management
        </p>

        {requestInfo?.orderDetailsList?.map((account, index) => (
          <div
            key={`${index}-${account.accountNo}`}
            className="flex flex-col gap-8 border-grey-1000 border-[1.2px] rounded-2xl p-8">
            {index === 0 && (
              <p className="h3-bold text-darkLabel">
                Request #{requestInfo.requestNo}
              </p>
            )}

            <div className="flex flex-row justify-between items-start gap-3">
              <div className="flex-1">
                <p className="h6-bold text-textPrimary">Account No.</p>
                <p className="h5-regular text-textPrimary">
                  {account.accountNo}
                </p>
              </div>
              <div className="flex-1">
                <p className="h6-bold text-textPrimary">Patient Name</p>
                <p className="h5-regular text-textPrimary">
                  {account.patientName}
                </p>
              </div>
              <div className="flex-1">
                <p className="h6-bold text-textPrimary">Site</p>
                <p className="h5-regular text-textPrimary">{account.site}</p>
              </div>
              <div className="flex-1">
                <p className="h6-bold text-textPrimary">Mobile Number</p>
                <p className="h5-regular text-textPrimary">
                  {account.mobileNo}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-5">
              {account.listOfMedicalRecordsDto.map(
                (record: AdminMedRecordDtoList, index: number) => (
                  <div
                    key={`${index}-${record.id}`}
                    className="rounded-lg shadow-lg p-4">
                    <FileUpload
                      key={record.listOfMedicalRecordsOrderFile.length}
                      header={record.descriptions}
                      subHeader="PDF files only"
                      allowedFormat={PDF_FORMAT_ONLY}
                      showRequiredComponents={false}
                      showThumbPreview={false}
                      lazyUpload={false}
                      onFileSelect={files =>
                        handleFileSelected(
                          medRecordRequestId,
                          account.accountNo,
                          record.id,
                          files,
                        )
                      }
                      buttonText="Attach File"
                      maxFileUpload={
                        MAX_FILES_BY_DESCRIPTION[record.descriptions] ?? 5
                      }
                      disabled={
                        !canEditByStatus.includes(Number(account.statusId))
                      }
                      filePreview={record.listOfMedicalRecordsOrderFile.map(
                        file => ({
                          fileNamePreview: file.filePath,
                          id: file.medicalRecordOrderId,
                          orderId: file.id,
                        }),
                      )}
                      readonly={!canEditByStatus.includes(account.statusId)}
                      isMedicalRecordUpload={true}
                      onDeleteAttachment={isDeleteAttachment =>
                        setIsDeleteAttachment(isDeleteAttachment)
                      }
                    />
                  </div>
                ),
              )}
            </div>

            <div className="flex flex-row gap-10">
              <div className="!w-1/3">
                <p className="h6-bold text-textPrimary">Attending Physician</p>
                <p className="h5-regular text-textPrimary">
                  {account.attendingPhysician}
                </p>
              </div>

              {fields.map(
                field =>
                  field.accountNo === account.accountNo && (
                    <div key={field.id} className="!w-1/3">
                      <Label className="h6-bold text-textPrimary">Status</Label>
                      <Controller
                        control={control}
                        name={`orderDetailsLists.${index}.orderStatus`}
                        render={({ field: { onChange, value } }) => (
                          <FormSelect
                            id="orderStatus"
                            label=""
                            isFloatingLabel={false}
                            options={account.serviceRequestStatuses.map(
                              status => ({
                                value: status.code,
                                label: status.description,
                              }),
                            )}
                            value={value}
                            isDisabled={
                              !canEditByStatus.includes(account.statusId) ||
                              isLoading
                            }
                            onChange={selectedValue => {
                              setUploads(prev => ({
                                ...prev,
                                [account.accountNo]: {
                                  ...prev[account.accountNo],
                                  orderStatus: Number(selectedValue),
                                },
                              }))
                              onChange(selectedValue)
                            }}
                          />
                        )}
                      />
                    </div>
                  ),
              )}
            </div>

            {index === requestInfo.orderDetailsList.length - 1 && (
              <>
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
                          !canEditByStatus.includes(account.statusId) ||
                          isLoading
                        }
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
                    isLoading ||
                    isSubmitting ||
                    !isValid ||
                    !isDirty ||
                    !canSubmit ||
                    !isAnyAccountEditable
                  }
                  loading={isLoading}
                  className={clsx({
                    '!bg-disabled': isLoading,
                  })}>
                  Update
                </SubmitButton>
              </>
            )}
          </div>
        ))}
      </div>
    </ContentContainer>
  )
}

export default MedRecordRequestDetailPage
