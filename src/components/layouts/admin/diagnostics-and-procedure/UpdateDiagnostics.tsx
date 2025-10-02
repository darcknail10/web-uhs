/*
 * Created Date: March 8th 2025, 10:48:01 am
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

import { useEffect, useState } from 'react'
import { isEmpty } from 'lodash'
import { CheckIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'
import DateTimeSlotPickerLayout from '@/components/layouts/forms/DateTimeSlotPickerLayout'
import { Button } from '@/components/ui/button'
import AutoComplete from '@/components/ui/input/Autocomplete'
import FormSelect from '@/components/ui/input/FormSelect'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import { Skeleton } from '@/components/ui/skeleton'
import useDepartmentServices from '@/hooks/useDepartmentServices'
import {
  getDiagnosticAvailableDates,
  getDiagnosticAvailableTimeSlots,
  getDiagnosticDepartments,
  getNormalizedDiagnosticTimeSlots,
} from '@/services/diagnosticService'
import { convert24hTo12h, formatDateTime } from '@/utils/datetimeHelper'
import {
  ADMIN_DIAGNOSTICS_STATUS,
  APPOINTMENT_STATUS,
  APPOINTMENT_STATUS_CHECKER,
  BRANCH_LIST_CODES,
  DATE_TIMESLOT_PICKER_VARIANT_TYPE,
  DEPARTMENT_PARAMS,
} from '@/utils/fixtures'
import { formatAmount } from '@/utils/stringHelper'

type CheckType = 'every' | 'some'
interface DiagnosticsProceduresProps {
  siteId: string
  isAppointment: boolean
  procedureList: AdminUpdateDiagnosticProcedure[]
  disabled: boolean
  statusList?: ServiceRequestStatus[]
  onUpdate: (updatedList: AdminUpdateDiagnosticProcedure[]) => void
  onDisableNotes: (flag: boolean) => void
}

const MAX_PROCEDURE = 20

const AdminUpdateDiagnostics: React.FC<DiagnosticsProceduresProps> = ({
  siteId,
  isAppointment,
  procedureList,
  statusList,
  disabled,
  onUpdate,
  onDisableNotes,
}) => {
  const [requestedProceduresList, setRequestedProceduresList] =
    useState<AdminUpdateDiagnosticProcedure[]>(procedureList)

  const [departmentOptions, setDepartmentOptions] = useState<
    FormSelectOptionsProps[]
  >([])

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [deleteItemId, setDeleteItemId] = useState<number | null>(null)

  const [selectedProcedure, setSelectedProcedure] = useState<Option>()

  const [statusOptions, setStatusOptions] = useState<FormSelectOptionsProps[]>(
    [],
  )

  const [tempAppointmentDate, setTempAppointmentDate] = useState<
    string | undefined
  >(undefined)
  const [tempAppointmentTime, setTempAppointmentTime] = useState<Option>()
  const [isEditingWithTimeSlot, setIsEditingWithTimeSlot] =
    useState<boolean>(false)

  const [initialStatus, setInitialStatus] = useState<number>(0)
  const [isDisableAllFields, setIsDisableAllFields] = useState<boolean>(false)
  const [isDisableAddProcedureButton, setIsDisableAddProcedureButton] =
    useState<boolean>(false)
  const [isAddingNewProcedure, setIsAddingNewProcedure] =
    useState<boolean>(false)

  const {
    control,
    getValues,
    setValue,
    watch,
    formState: { isDirty },
  } = useForm<AdminUpdateDiagnosticProcedureForm>()

  const watchedValues = watch()
  const service: string = watchedValues.service
  const department: string = watchedValues.department
  const status: number | undefined = watchedValues.status

  const {
    detailedServices,
    services: procedureOptions,
    isServicesLoading,
    refetch,
  } = useDepartmentServices({
    departmentSiteId: department ?? '',
    siteId,
  })

  const fetchDepartment = async () => {
    const params: RequestDiagnosticDepartmentsDataType = {
      pxiTypeid: DEPARTMENT_PARAMS.PXI_TYPE_ID.DIAGNOSTICS,
      isCxiOnline: DEPARTMENT_PARAMS.CXI_ONLINE.TRUE,
      isAppointment: isAppointment
        ? DEPARTMENT_PARAMS.IS_APPOINTMENT.SCHEDULED
        : DEPARTMENT_PARAMS.IS_APPOINTMENT.WALKIN,
      siteId: Number(siteId),
    }
    const data = await getDiagnosticDepartments(params)
    const departmentList = data.departments.filter(
      item => item.siteId === Number(siteId),
    )
    setDepartmentOptions(
      departmentList.map(department => ({
        label: department.description,
        value: department.departmentSiteId.toString(),
      })),
    )
  }

  useEffect(() => {
    const fetchOptions = async () => {
      fetchDepartment()
    }

    if (!isEmpty(siteId) && isEmpty(departmentOptions)) {
      fetchOptions()
    }
  }, [])

  useEffect(() => {
    if (isEmpty(requestedProceduresList) && !isDirty)
      setRequestedProceduresList(procedureList)
  }, [procedureList])

  useEffect(() => {
    if (siteId && department) {
      setValue('service', '', { shouldValidate: false, shouldDirty: false })
      setSelectedProcedure(undefined)

      refetch()
    }
  }, [department])

  useEffect(() => {
    if (
      JSON.stringify(requestedProceduresList) !==
        JSON.stringify(procedureList) &&
      !requestedProceduresList.some(item => isEmpty(item.hisProductCode))
    ) {
      onUpdate(requestedProceduresList)
    }
  }, [requestedProceduresList])

  const checkInitialStatus = (status: number, type: CheckType) => {
    return procedureList[type](proc => proc.statusId === status)
  }

  useEffect(() => {
    if (!procedureList.length) return

    const checks = [
      { code: 1, status: ADMIN_DIAGNOSTICS_STATUS.PENDING, type: 'every' },
      {
        code: 2,
        status: ADMIN_DIAGNOSTICS_STATUS.PENDING_PAYMENT,
        type: 'every',
      },
      { code: 3, status: ADMIN_DIAGNOSTICS_STATUS.COMPLETED, type: 'every' },
      { code: 4, status: ADMIN_DIAGNOSTICS_STATUS.DISAPPROVED, type: 'every' },
      { code: 5, status: ADMIN_DIAGNOSTICS_STATUS.CANCELLED, type: 'every' },
      {
        code: 6,
        status: ADMIN_DIAGNOSTICS_STATUS.PAYMENT_FAILED,
        type: 'every',
      },
      { code: 7, status: ADMIN_DIAGNOSTICS_STATUS.SUCCESS, type: 'every' },
      { code: 8, status: ADMIN_DIAGNOSTICS_STATUS.PENDING, type: 'some' },
      {
        code: 9,
        status: ADMIN_DIAGNOSTICS_STATUS.PENDING_PAYMENT,
        type: 'some',
      },
      { code: 10, status: ADMIN_DIAGNOSTICS_STATUS.CANCELLED, type: 'some' },
      { code: 11, status: ADMIN_DIAGNOSTICS_STATUS.DISAPPROVED, type: 'some' },
    ] as const

    const matched = checks.find(({ status, type }) =>
      checkInitialStatus(status, type),
    )
    if (matched) {
      setInitialStatus(matched.code)
    }
  }, [procedureList])

  useEffect(() => {
    switch (initialStatus) {
      case APPOINTMENT_STATUS_CHECKER.ALL_PENDING:
      case APPOINTMENT_STATUS_CHECKER.HAS_PENDING:
        setIsDisableAllFields(false)
        break
      case APPOINTMENT_STATUS_CHECKER.ALL_PENDING_PAYMENT:
      case APPOINTMENT_STATUS_CHECKER.ALL_COMPLETED:
      case APPOINTMENT_STATUS_CHECKER.ALL_DISAPPROVED:
      case APPOINTMENT_STATUS_CHECKER.ALL_CANCELLED:
      case APPOINTMENT_STATUS_CHECKER.ALL_PAYMENT_FAILED:
      case APPOINTMENT_STATUS_CHECKER.ALL_PAYMENT_SUCCESS:
      case APPOINTMENT_STATUS_CHECKER.HAS_APPROVED_PENDING_PAYMENT:
      case APPOINTMENT_STATUS_CHECKER.HAS_CANCELLED:
      case APPOINTMENT_STATUS_CHECKER.HAS_DISAPPROVED:
        setIsDisableAllFields(true)
        setIsDisableAddProcedureButton(true)
        onDisableNotes(true)
        break
    }
  }, [initialStatus])

  const handleOnSelectDateTimeSlotPicker = (date: string, time: Option) => {
    setTempAppointmentDate(date)
    setTempAppointmentTime(time)
    setIsEditingWithTimeSlot(true)
  }

  const handleSave = (id: number) => {
    const updatedDepartment = departmentOptions.find(
      option => option.value === department,
    )

    const updatedProcedure = detailedServices.find(
      serviceItem => serviceItem.serviceId === service,
    )

    const updatedStatus: FormSelectOptionsProps = statusOptions.find(
      statusItem => Number(statusItem.value) === Number(status),
    ) ?? { value: '', label: '' }

    const defaultDateForWalkin: string = procedureList[0].appointmentDate

    setRequestedProceduresList(prev => {
      const updatedList = prev.map(item =>
        item.id === id
          ? {
              ...item,
              isEditing: false,
              departmentName: updatedDepartment?.label ?? '',
              diagnosticOrderId: item.diagnosticOrderId,
              serviceRequestDiagnosticId: item.serviceRequestDiagnosticId,
              departmentSiteId: Number(updatedDepartment?.value),
              procedure: updatedProcedure?.description ?? '',
              hisProductCode: updatedProcedure?.serviceId ?? '',
              esimatedTAT: updatedProcedure?.estimatedTAT,
              preparation: updatedProcedure?.preparation,
              isPackage: updatedProcedure?.isPackage.toString(),
              isPrescription: updatedProcedure?.isPrescription?.toString(),
              statusId: isAppointment
                ? Number(updatedStatus?.value)
                : ADMIN_DIAGNOSTICS_STATUS.PENDING,
              status: updatedStatus?.label,
              appointmentDate: !isAppointment
                ? defaultDateForWalkin
                : (tempAppointmentDate ?? item.appointmentDate),
              timeSlotId: tempAppointmentTime?.value
                ? Number(tempAppointmentTime.value)
                : 0,
              timeSlotString: tempAppointmentTime?.label ?? item.timeSlotString,
              price: updatedProcedure?.price ?? 0,
            }
          : item,
      )

      return updatedList
    })
    setTempAppointmentDate(undefined)
    setIsAddingNewProcedure(false)
  }

  const handleEdit = (id: number) => {
    if (isAddingNewProcedure) return

    setRequestedProceduresList(prev =>
      prev.map(item => ({ ...item, isEditing: item.id === id })),
    )

    const requestedOrderDetail = requestedProceduresList.find(
      item => item.id === id,
    )

    if (requestedOrderDetail?.timeSlotString) {
      setIsEditingWithTimeSlot(true)
    }

    setValue(
      'department',
      requestedOrderDetail?.departmentSiteId &&
        departmentOptions.some(
          option =>
            option.value === requestedOrderDetail.departmentSiteId?.toString(),
        )
        ? requestedOrderDetail?.departmentSiteId?.toString()
        : '',
      {
        shouldValidate: false,
        shouldDirty: true,
      },
    )

    refetch().then(() => {
      const editingProcedure = requestedProceduresList.find(
        procedure =>
          procedure.hisProductCode === requestedOrderDetail?.hisProductCode,
      )

      if (editingProcedure) {
        setValue('service', editingProcedure.hisProductCode, {
          shouldValidate: false,
          shouldDirty: true,
        })
        setSelectedProcedure({
          label: editingProcedure.procedure,
          value: editingProcedure.hisProductCode,
        })
      }
    })

    const status: string = requestedOrderDetail?.status ?? ''
    const isPendingPayment: boolean =
      status === APPOINTMENT_STATUS.PENDING_PAYMENT
    const isApprovedPendingPayment: boolean =
      status === APPOINTMENT_STATUS.APPROVED_PENDING_PAYMENT

    const statuses: ServiceRequestStatus[] =
      requestedOrderDetail?.serviceRequestStatuses ?? statusList ?? []
    setStatusOptions(
      statuses
        .filter(status => {
          const label: string = status.description

          if (
            (isPendingPayment || isApprovedPendingPayment) &&
            label === APPOINTMENT_STATUS.DISAPPROVED
          ) {
            return false
          }

          if (isPendingPayment) {
            return (
              label === APPOINTMENT_STATUS.PENDING_PAYMENT ||
              label === APPOINTMENT_STATUS.CANCELLED
            )
          }

          return true
        })
        .map(status => ({
          value: status.code,
          label: status.description,
        })),
    )

    setValue('status', requestedOrderDetail?.statusId ?? 0, {
      shouldValidate: false,
      shouldDirty: true,
    })
  }

  const handleDelete = (id: number) => {
    setRequestedProceduresList(prev => {
      const updatedList = prev.filter(item => item.id !== id)
      return updatedList
    })

    setIsModalOpen(false)
    setDeleteItemId(null)
  }

  const handleAdd = () => {
    setValue('service', '', { shouldValidate: false, shouldDirty: true })
    setValue('status', undefined, { shouldValidate: false, shouldDirty: true })
    setSelectedProcedure(undefined)
    setIsAddingNewProcedure(true)
    const defaultDepartmentIdForAppointment: number =
      requestedProceduresList[0].departmentSiteId ?? 0

    if (isAppointment) {
      setValue(
        'department',
        defaultDepartmentIdForAppointment != null
          ? defaultDepartmentIdForAppointment.toString()
          : '',
        {
          shouldValidate: false,
          shouldDirty: true,
        },
      )
      setStatusOptions(
        (statusList || [])
          .filter(status => status.code !== 15)
          .map(status => ({
            value: status.code,
            label: status.description,
          })),
      )
      setIsEditingWithTimeSlot(false)
    }

    setRequestedProceduresList(prev => {
      const updatedList = prev.map(item => ({ ...item, isEditing: false }))
      updatedList.push({
        id: Date.now(),
        departmentName: '',
        diagnosticOrderId: 0,
        serviceRequestDiagnosticId: 0,
        departmentSiteId: null,
        procedure: '',
        hisProductCode: '',
        price: 0,
        isEditing: true,
        isPrescription: '',
        appointmentDate: '',
        timeSlotId: 0,
        timeSlotString: '',
        statusId: 15,
        status: '',
      })
      return updatedList
    })
  }

  const handleFetchDates = async (params: unknown) => {
    if (isAppointment) {
      const result: GetGenericResponseType = await getDiagnosticAvailableDates(
        params as DiagnosticAvailableDatesRequestType,
      )
      return result
    } else {
      return {
        data: [],
        success: true,
      }
    }
  }

  const handleFetchTimeSlots = async (date: string, serviceId: string) => {
    if (isAppointment) {
      return await getDiagnosticAvailableTimeSlots({
        date,
        site: BRANCH_LIST_CODES[Number(siteId)],
        productCode: serviceId,
      })
    } else {
      return await getNormalizedDiagnosticTimeSlots()
    }
  }

  return (
    <>
      <div className="grid grid-cols-7">
        <div className="grid grid-cols-7 col-span-7  gap-x-4">
          {!isAppointment && (
            <p className="col-span-1 h6-bold">Appointment Date</p>
          )}
          <p className="col-span-1 h6-bold">Department</p>
          <p className="col-span-2 h6-bold">
            List of Diagnostics and Procedures
          </p>
          {isAppointment && (
            <p className="col-span-1 h6-bold">Appointment Date and Time</p>
          )}
          {isAppointment && <p className="col-span-1 h6-bold">Status</p>}
          <p className="col-span-1 h6-bold">Price</p>
        </div>
        {requestedProceduresList.map((item, index) => (
          <div
            key={index}
            className="grid grid-cols-7 col-span-7 gap-x-4 items-center">
            {!isAppointment && (
              <div className="col-span-1">
                <p className="h5-regular">
                  {index === 0 &&
                    formatDateTime(new Date(item.appointmentDate), 'PP')}
                </p>
              </div>
            )}
            <div className="col-span-1">
              {item.isEditing ? (
                <div>
                  <Controller
                    control={control}
                    name="department"
                    render={({ field: { onChange, value } }) => (
                      <FormSelect
                        id="department"
                        label=""
                        placeholder="Choose department"
                        isFloatingLabel={false}
                        options={departmentOptions}
                        value={value}
                        onChange={onChange}
                        isDisabled={
                          isAppointment &&
                          item.statusId != ADMIN_DIAGNOSTICS_STATUS.PENDING
                        }
                      />
                    )}
                  />
                </div>
              ) : (
                <p className="h5-regular">{item.departmentName}</p>
              )}
            </div>
            <div className="col-span-2">
              {item.isEditing ? (
                <div className="w-full">
                  {isServicesLoading ? (
                    <Skeleton className="!h-7 w-full rounded-xl" />
                  ) : (
                    <AutoComplete
                      options={procedureOptions.filter(option => {
                        const isCurrent = item.hisProductCode === option.value
                        const isAlreadySelected = requestedProceduresList.some(
                          proc =>
                            proc.hisProductCode === option.value &&
                            proc.id !== item.id,
                        )
                        return isCurrent || !isAlreadySelected
                      })}
                      value={selectedProcedure}
                      setValue={value => {
                        if (typeof value !== 'function') {
                          setValue('service', value?.value ?? '', {
                            shouldValidate: false,
                            shouldDirty: true,
                          })
                        }
                        setSelectedProcedure(value)
                      }}
                      placeholder="Search for procedures"
                      emptyMessage="Oops! No results found. Try adjusting your search or exploring other options."
                      isLoading={isServicesLoading}
                      disabled={
                        isAppointment &&
                        item.statusId != ADMIN_DIAGNOSTICS_STATUS.PENDING
                      }
                    />
                  )}
                </div>
              ) : (
                <p className="h5-regular">{item.procedure}</p>
              )}
            </div>

            {isAppointment && (
              <div className="col-span-1">
                {item.isEditing ? (
                  <div
                    className={
                      item.statusId != ADMIN_DIAGNOSTICS_STATUS.PENDING
                        ? 'pointer-events-none opacity-50'
                        : ''
                    }>
                    <DateTimeSlotPickerLayout
                      label="Choose date and time"
                      dateValue={
                        item.appointmentDate ||
                        `${formatDateTime(new Date(tempAppointmentDate ?? new Date()), 'PP')}`
                      }
                      timeValue={
                        item.timeSlotString ||
                        `${tempAppointmentTime?.label ?? '-'}`
                      }
                      onSelectedChange={handleOnSelectDateTimeSlotPicker}
                      dateParams={{
                        month:
                          new Date(
                            item.appointmentDate || new Date(),
                          ).getMonth() + 1,
                        year: new Date(
                          item.appointmentDate || new Date(),
                        ).getFullYear(),
                        site: BRANCH_LIST_CODES[Number(siteId)],
                        productCode: item.hisProductCode || service,
                      }}
                      variant={DATE_TIMESLOT_PICKER_VARIANT_TYPE.QUATERNARY}
                      onFetchDates={handleFetchDates}
                      onFetchTimeSlots={date =>
                        handleFetchTimeSlots(
                          date,
                          item.hisProductCode || service,
                        )
                      }
                    />
                  </div>
                ) : (
                  <p className="h5-regular">
                    {isAppointment &&
                      `${formatDateTime(new Date(item.appointmentDate), 'PP')} (${convert24hTo12h(item.timeSlotString ?? '') ?? '-'})`}
                  </p>
                )}
              </div>
            )}
            {isAppointment && (
              <div className="col-span-1">
                {item.isEditing ? (
                  <div className="w-full">
                    <Controller
                      control={control}
                      name="status"
                      render={({ field: { onChange, value } }) => (
                        <FormSelect
                          id="status"
                          label=""
                          placeholder="Select status"
                          isFloatingLabel={false}
                          options={statusOptions}
                          value={value ?? ''}
                          isDisabled={
                            item.statusId != ADMIN_DIAGNOSTICS_STATUS.PENDING
                          }
                          onChange={onChange}
                        />
                      )}
                    />
                  </div>
                ) : (
                  <p className="h5-regular">{item.status}</p>
                )}
              </div>
            )}
            <p className="col-span-1 h5-regular">
              {item.isEditing ? formatAmount(0) : formatAmount(item.price)}
            </p>
            <div className="col-span-1 flex space-x-2 justify-end">
              {item.isEditing && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-primary rounded-full"
                  disabled={
                    getValues('department') === '' ||
                    getValues('service') === '' ||
                    !status ||
                    (isAppointment && !isEditingWithTimeSlot) ||
                    isServicesLoading ||
                    disabled
                  }
                  onClick={() => {
                    handleSave(item.id)
                  }}>
                  <CheckIcon className="w-4 h-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className="text-primary rounded-full"
                disabled={
                  isDisableAllFields ||
                  item.statusId != ADMIN_DIAGNOSTICS_STATUS.PENDING ||
                  item.isEditing ||
                  disabled
                }
                onClick={() => handleEdit(item.id)}>
                <PencilIcon className="w-4 h-4" />
              </Button>
              {!isAppointment && (
                <Button
                  variant="ghost"
                  size="icon"
                  disabled={isServicesLoading || disabled}
                  onClick={() => {
                    setDeleteItemId(item.id)
                    setIsModalOpen(true)
                  }}>
                  <Trash2Icon className="w-4 h-4" />
                </Button>
              )}
            </div>
          </div>
        ))}

        <div className="col-span-3 col-end-7">
          <Button
            variant="outline"
            size="full"
            className="rounded-xl h-[30px] !text-xs font-bold mt-4"
            disabled={
              isDisableAddProcedureButton ||
              requestedProceduresList.some(item => item.isEditing) ||
              disabled ||
              requestedProceduresList.length === MAX_PROCEDURE
            }
            onClick={() => {
              handleAdd()
            }}>
            Add Procedure
          </Button>
        </div>
      </div>

      <ConfirmationModal
        confirmMessage="Are you sure you want to remove this procedure?"
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onYes={() => {
          if (deleteItemId !== null) {
            handleDelete(deleteItemId)
          }
        }}
        onNo={() => setIsModalOpen(false)}
      />
    </>
  )
}

export default AdminUpdateDiagnostics
