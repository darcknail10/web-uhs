/*
 * Created Date: May 15th 2025, 2:18:04 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 24th 2025, 5:16:53 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { useEffect, useMemo, useRef, useState } from 'react'
import { NextRouter, useRouter } from 'next/router'
import clsx from 'clsx'
import { useForm } from 'react-hook-form'
import DiagnosisNoteSection from '@/components/layouts/admin/diagnostic-booking/DiagnosisNoteSection'
import DiagnosticOrdersList from '@/components/layouts/admin/diagnostic-booking/DiagnosticOrdersList'
import FormDropdownSelector from '@/components/layouts/admin/diagnostic-booking/form/FormDropdownSelector'
import FormEditableInput from '@/components/layouts/admin/diagnostic-booking/form/FormEditableInput'
import FormNonEditableInput from '@/components/layouts/admin/diagnostic-booking/form/FormNonEditableInput'
import DiagnosticsBookingOrderSummary from '@/components/layouts/admin/diagnostic-booking/OrderSummary'
import UploadFileSection from '@/components/layouts/admin/diagnostic-booking/UploadFileSection'
import ContentContainer from '@/components/layouts/ContentContainer'
import { Button } from '@/components/ui/button'
import SubmitButton from '@/components/ui/button/SubmitButton'
import { AutoCompleteV2Handler } from '@/components/ui/input/AutocompleteV2'
import ConfirmationModal from '@/components/ui/modal/ConfirmationModal'
import GenericModal from '@/components/ui/modal/GenericModal'
import ChangeLocationConfirmationModal from '@/components/ui/modal/LocationChangeConfirmationModal'
import {
  getDiagnosticDepartments,
  getDiagnosticDepartmentServices,
  getDiagnosticPatientsDirectory,
  submitAdminDiagnosticBooking,
} from '@/services/diagnosticService'
import { getDoctorsDirectory } from '@/services/doctorService'
import { useAdminDxBookingStore } from '@/state/useAdminDxBookingStore'
import { useDiagnosticStore } from '@/state/useDiagnosticStore'
import {
  DEFAULT_PAGE_SIZE,
  DEPARTMENT_PARAMS,
  GENERIC_ERROR_MESSAGE,
  MAX_LENGTH,
  MAX_SERVICE_COUNT,
  NO,
  PROCEDURE_TYPE,
  YES,
} from '@/utils/fixtures'
import { DEFAULT_WALKIN_DOCTORS_SELECTION } from '@/utils/mapper'
import { AdminDxBookingFormSchema } from '@/validators/adminDxProceduresSchema'
import { zodResolver } from '@hookform/resolvers/zod'

const DiagnosticsBooking: React.FC = () => {
  const router: NextRouter = useRouter()
  const defaultValues = useMemo(
    () => ({
      patientName: { label: '', value: '' },
      patientNo: '',
      birthday: '',
      mobileNumber: '',
      requestingDoctor: { label: '', value: '' },
      nameOfDoctor: '',
      site: { label: '', value: '' },
      department: { label: '', value: '' },
      diagnosticsAndProcedures: {
        label: '',
        value: '',
        isPrescription: '',
        isAppointment: false,
      },
    }),
    [],
  )
  const {
    control,
    formState: { isSubmitting, isValid },
    trigger,
    getValues,
    setValue,
    reset,
    watch,
    handleSubmit,
  } = useForm<AdminDxBookingFormSchema>({
    defaultValues,
    resolver: zodResolver(AdminDxBookingFormSchema),
    mode: 'onChange',
  })

  /* Watcher */
  const department = watch('department')
  const site = watch('site')
  const patient = watch('patientName')
  const doctor = watch('requestingDoctor')
  const doctorName = watch('nameOfDoctor')
  const services = watch('diagnosticsAndProcedures')
  const birthday = watch('birthday')
  const mobileNumber = watch('mobileNumber')

  const [departmentOptions, setDepartmentOptions] = useState<Option[]>()
  const [dxSiteOptions, setDxSiteOptions] = useState<Option[]>()
  const [dxServiceOptions, setDxServiceOptions] = useState<Option[]>()
  const [doctorsOptions, setDoctorsOptions] = useState<Option[]>()
  const [patientOptions, setPatientOptions] = useState<Option[]>([])
  const {
    setAdminDxWalkInBookingItems,
    setAdminDxWithApptBookingItems,
    walkInBooking,
    withAppointmentBooking,
    resetAdminDxItems,
    setAdminBookingPatientDetails,
    patient: dxPatient,
    removeAdminDxWalkInItem,
    removeAdminDxWithApptItem,
    updateAdminDxWalkInItem,
    updateAdminDxWithApptItem,
  } = useAdminDxBookingStore()

  const { setPatientList, patientsList } = useDiagnosticStore()

  /* Dialog modal handlers */
  const pendingHandlers = useRef<{
    handleConfirm?: () => void
    handleCancel?: () => void
  }>({})

  const [confirmLocationModalOpen, setConfirmLocationModalOpen] =
    useState<boolean>(false)
  const acSvcRef = useRef<AutoCompleteV2Handler>(null)
  const [prescriptionFiles, setPrescriptionFiles] = useState<FileUploadType[]>(
    [],
  )
  const [prescriptionRequired, setIsPrescriptionRequired] =
    useState<boolean>(false)
  const [isRequestingDrChanged, setIsRequestingDrChanged] =
    useState<boolean>(false)
  const [inputDiagnosisValue, setInputDiagnosisValue] = useState<string>('')
  const [inputNoteValue, setInputNoteValue] = useState<string>('')

  const [existedServiceModal, setExistedServiceModal] = useState<boolean>(false)
  const [isModalDelete, setIsModalDelete] = useState<boolean>(false)
  const [toDeleteServiceItem, setToDeleteServiceItem] = useState<{
    id: string
    type: string
  }>({ id: '', type: '' })
  const [submitBooking, setSubmitBooking] = useState<boolean>(false)
  const [disabledBtn, setDisabledBtn] = useState<boolean>(false)
  const [hasInitialized, setHasInitialized] = useState(false)
  const [isEditing, setIsEditing] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  const fetchDoctorsDirectory = async (
    searchKey?: string,
    pageSize?: number,
  ): Promise<Option[]> => {
    try {
      const { data }: GetDoctorsDirectoryResponseType =
        await getDoctorsDirectory({
          filters: [
            {
              fieldName: 'DoctorsName',
              operator: 'contains',
              value: searchKey ?? '',
            },
          ],
          pagination: {
            pageNumber: 1,
            pageSize: pageSize ?? DEFAULT_PAGE_SIZE,
          },
        })

      const doctorsOption = data
        ? [
            DEFAULT_WALKIN_DOCTORS_SELECTION,
            ...data.map(({ doctorCode, doctorsName }) => ({
              value: doctorCode,
              label: doctorsName,
            })),
          ]
        : []

      setDoctorsOptions(doctorsOption)
      return doctorsOption
    } catch (error) {
      console.error('Doctor directory error ', error ?? GENERIC_ERROR_MESSAGE)
      return []
    }
  }
  const fetchDepartments = async () => {
    const params: RequestDiagnosticDepartmentsDataType = {
      pxiTypeid: DEPARTMENT_PARAMS.PXI_TYPE_ID.DIAGNOSTICS,
      isCxiBooking: DEPARTMENT_PARAMS.CXI_ONLINE.TRUE,
    }
    const response = await getDiagnosticDepartments(params)
    const deptOptions = response.departments.map(
      (item: DiagnosticDepartmentsDataType) => {
        return {
          value: item.departmentId.toString(),
          label: item.description,
        }
      },
    )
    const dxSiteOptions = response.sites
      .filter(item => item.siteId !== 0)
      .map((item: SiteDetailsType) => ({
        value: item.siteId.toString(),
        label: item.siteName,
      }))

    setDepartmentOptions(deptOptions)
    setDxSiteOptions(dxSiteOptions)
  }
  const fetchPatientsDirectory = async (
    searchKey?: string,
    pageSize?: number,
  ): Promise<Option[]> => {
    try {
      const { data } = await getDiagnosticPatientsDirectory({
        filters: [
          {
            fieldName: 'patientName',
            operator: 'contains',
            value: searchKey ?? '',
          },
        ],
        pagination: {
          pageNumber: 1,
          pageSize: pageSize ?? DEFAULT_PAGE_SIZE,
        },
      })
      const patientList: Option[] =
        data?.map(({ patientNo, patientName }) => ({
          value: patientNo,
          label: patientName,
        })) ?? []

      setPatientOptions(patientList)
      setPatientList(data)

      return patientList
    } catch (error) {
      console.error('patient directory error ', error ?? GENERIC_ERROR_MESSAGE)
      return []
    }
  }

  /* Services */
  const fetchDiagnosticServices = async ({
    siteId,
    departmentId,
    search,
    pageSize,
  }: {
    siteId: string
    departmentId: string
    search?: string
    pageSize?: number
  }): Promise<Option<{ isPrescription: string }>[]> => {
    if (!siteId || !departmentId) return []

    try {
      const { data } = await getDiagnosticDepartmentServices({
        siteId,
        departmentId,
        search,
        pageSize,
        IsCxiBooking: true,
      })

      return data.map((item: DiagnosticDepartmentsServicesData) => ({
        value: item.serviceId,
        label: item.description,
        isPrescription: (item.isPrescription as boolean)?.toString(),
        isAppointment: item.isAppointment,
      }))
    } catch (error) {
      console.error(
        'Fetch diagnostic services error',
        error ?? GENERIC_ERROR_MESSAGE,
      )
      return []
    }
  }
  const searchServiceDirectory = async (
    search: string,
    pageSize: number,
  ): Promise<Option[]> => {
    const values = getValues()
    return fetchDiagnosticServices({
      siteId: values.site.value,
      departmentId: values.department.value,
      search,
      pageSize,
    })
  }
  const fetchServiceDirectory = async () => {
    if (department?.value && site?.value) {
      // Reset the Diagnostic and Procedure Dropdown
      acSvcRef.current?.reset()

      const serviceOptions = await fetchDiagnosticServices({
        siteId: site.value,
        departmentId: department.value,
      })
      setDxServiceOptions(serviceOptions)
    }
  }

  useEffect(() => {
    const initialize = () => {
      /* Reset added procedure on page load */
      resetAdminDxItems()

      /* Initialize required data */
      fetchDepartments()
      fetchPatientsDirectory()
      fetchDoctorsDirectory()

      setHasInitialized(true)
    }

    initialize()

    return () => {
      reset()
    }
  }, [])
  /* Fetch service whenever department or site changes */
  useEffect(() => {
    fetchServiceDirectory()
  }, [department?.value, site?.value])

  useEffect(() => {
    if (doctor) {
      setValue('nameOfDoctor', '')
    }
  }, [doctor])
  useEffect(() => {
    if (!patient) return
    const matchPatient = patientsList.find(a => a.patientNo === patient.value)

    if (matchPatient) {
      Object.entries(matchPatient).forEach(([key, value]) => {
        if (key === 'patientName') return // Exclude this key
        setValue(key as AdminDxBookingFormFields, value)
      })
    }
  }, [patient])
  useEffect(() => {
    const services = walkInBooking.dxServices
    const hasPrescriptionFileRequired: boolean = services.some(
      item => item.isPrescription === YES,
    )
    setIsPrescriptionRequired(hasPrescriptionFileRequired)
  }, [walkInBooking])

  const handleFileSelected = (files: FileUploadType[]) => {
    setPrescriptionFiles(files)
  }
  const AddTowalkInProcedure = () => {
    const isWalkInSelected: boolean =
      doctor.value === DEFAULT_WALKIN_DOCTORS_SELECTION.value

    const payload: AdminDxWalkInBookingServiceType = {
      type: PROCEDURE_TYPE.WALKIN,
      requestingDoctorName: isWalkInSelected
        ? (doctorName ?? '')
        : (doctor.label ?? ''),
      requestingDrCode: doctor.value,
      site: site.label,
      siteCode: site.value,
      dxServices: [
        {
          index: walkInBooking.dxServices.length + 1,
          department: department.label,
          departmentId: department.value,
          service: services.label,
          serviceCode: services.value,
          isPrescription: services.isPrescription ?? NO,
        },
      ],
    }

    setAdminDxWalkInBookingItems(payload)
  }
  const AddToWithApptProcedure = () => {
    const isWalkInSelected: boolean =
      doctor.value === DEFAULT_WALKIN_DOCTORS_SELECTION.value

    const payload: AdminDxWithApptBookingServiceType = {
      type: PROCEDURE_TYPE.APPOINTMENT,
      requestingDoctorName: isWalkInSelected
        ? (doctorName ?? '')
        : (doctor.label ?? ''),
      requestingDrCode: doctor.value,
      site: site.label,
      siteCode: site.value,
      dxServices: [
        {
          index: withAppointmentBooking.dxServices.length + 1,
          department: department.label,
          departmentId: department.value,
          service: services.label,
          serviceCode: services.value,
          appointmentDate: '',
          timeSlot: '',
          isPrescription: services.isPrescription ?? NO,
        },
      ],
    }
    setAdminDxWithApptBookingItems(payload)
  }
  const handleAddProcedure = async () => {
    const isAlreadyAdded = walkInBooking.dxServices.some(
      item => item.service === services.label,
    )

    if (isAlreadyAdded) {
      setExistedServiceModal(isAlreadyAdded)
      return
    }

    const hasDiffDoctor: boolean = await handleFieldValueConfirmChanged(
      'requestingDoctor',
      doctor,
    )
    if (!hasDiffDoctor) return

    if (services.isAppointment) {
      AddToWithApptProcedure()
    } else {
      AddTowalkInProcedure()
    }

    setAdminBookingPatientDetails({
      patientName: patient.label,
      patientNo: patient.value,
      birthday: birthday ?? '',
      mobileNumber: mobileNumber ?? '',
    })

    await fetchServiceDirectory()
  }
  const handleFieldValueConfirmChanged = async (
    fieldTarget: AdminDxBookingFormFields,
    newValue: Option,
  ) => {
    const currentWalkInBooking = useAdminDxBookingStore.getState().walkInBooking
    const { siteCode, requestingDrCode } = currentWalkInBooking

    if (fieldTarget === 'site') {
      if (!siteCode || siteCode === newValue?.value) {
        // Site is the same, skipping modal
        return Promise.resolve(true)
      }
      // Site is different, showing modal'
      setConfirmLocationModalOpen(true)
    }

    if (fieldTarget === 'requestingDoctor') {
      if (!requestingDrCode || requestingDrCode === newValue?.value) {
        // doctor is the same, skipping modal
        return Promise.resolve(true)
      }
      // doctor is different, showing modal'
      setIsRequestingDrChanged(true)
    }

    return new Promise<boolean>(resolve => {
      pendingHandlers.current.handleConfirm = () => {
        setValue(fieldTarget, newValue)
        resolve(true)
      }
      pendingHandlers.current.handleCancel = () => {
        resolve(false)
      }
    })
  }
  const hasErrorInUploadedFiles = () => {
    const fileErrors = {
      hasTypeError: prescriptionFiles.some(file => file.hasTypeError),
      hasSizeError: prescriptionFiles.some(file => file.hasSizeError),
    }
    return fileErrors.hasSizeError || fileErrors.hasTypeError
  }
  const handleDelete = (id: string, type: string) => {
    setIsModalDelete(true)
    setToDeleteServiceItem({
      id: id,
      type: type,
    })
  }
  const handleBookAppointment = async () => {
    setIsLoading(true)
    const {
      requestingDoctorName,
      requestingDrCode,
      appointmentDate,
      timeSlot,
      siteCode,
    } = walkInBooking
    const productCodes = walkInBooking.dxServices.map(
      service => service.serviceCode,
    )
    const payload = {
      patientNo: dxPatient.patientNo,
      walkInReferringDoctor:
        (requestingDrCode === DEFAULT_WALKIN_DOCTORS_SELECTION.value
          ? requestingDoctorName
          : '') ?? '',
      appointmentDate: appointmentDate ?? '',
      timeSlot: timeSlot ?? '',
      requestingDrCode: requestingDrCode,
      siteId: Number(siteCode),
      impression: inputDiagnosisValue,
      notes: inputNoteValue,
      productCodes: productCodes,
      prescriptionFiles: prescriptionFiles,
    }

    const { success } = await submitAdminDiagnosticBooking(payload)
    if (success) {
      setSubmitBooking(true)
      resetAdminDxItems()
    }
  }
  const handleInputDiagnosis = (value: string) => {
    setInputDiagnosisValue(value)
  }
  const handleInputNote = (value: string) => {
    setInputNoteValue(value)
  }
  const isWalkInOrderInvalid = (): boolean => {
    if (walkInBooking.dxServices.length === 0) return false

    return (
      !walkInBooking.appointmentDate ||
      !walkInBooking.timeSlot ||
      hasErrorInUploadedFiles() ||
      (!prescriptionFiles.length && prescriptionRequired)
    )
  }
  const isWithApptOrderInvalid = (): boolean => {
    if (withAppointmentBooking.dxServices.length === 0) return false
    const hasInvalidDate = withAppointmentBooking.dxServices.some(
      a => a.appointmentDate === '',
    )
    const hasInvalidTimeSlot = withAppointmentBooking.dxServices.some(
      t => t.timeSlot === '',
    )
    return hasInvalidDate || hasInvalidTimeSlot
  }
  const isBookAppointmentDisabled = (): boolean => {
    const hasNoWalkIn = walkInBooking.dxServices.length === 0
    const hasNoWithAppt = withAppointmentBooking.dxServices.length === 0

    if (hasNoWalkIn && hasNoWithAppt) return true

    return isWalkInOrderInvalid() || isWithApptOrderInvalid()
  }

  return (
    <ContentContainer hasTitleButton={false}>
      <div className="flex flex-col py-4 gap-4">
        <h2 className="text-textTertiary text-right">
          Admin Diagnostics Booking Management
        </h2>
        {/* Patient Details Form */}
        <form onSubmit={handleSubmit(handleAddProcedure)}>
          <div className="flex flex-col py-4 gap-4">
            <p className="font-bold">Patient Details</p>
            <div className="flex px-4 gap-6">
              <FormDropdownSelector
                name="patientName"
                control={control}
                trigger={trigger}
                label="Patient Name"
                placeholder="Patient Name"
                required
                maxLength={MAX_LENGTH.PATIENT_NAME}
                initialOptions={patientOptions}
                onFetchOption={fetchPatientsDirectory}
                className="mr-10"
              />
              <div className="flex w-[65%]">
                <FormNonEditableInput
                  name="patientNo"
                  control={control}
                  label="Patient ID"
                />
                <FormNonEditableInput
                  name="birthday"
                  control={control}
                  label="Birthday"
                />
                <FormNonEditableInput
                  name="mobileNumber"
                  control={control}
                  label="Mobile Number"
                />
              </div>
            </div>
          </div>
          <div className="flex flex-col py-4 gap-4">
            <p className="font-bold">Request Details</p>
            <div
              className={clsx(
                'flex px-4 gap-6',
                getValues().requestingDoctor?.value ===
                  DEFAULT_WALKIN_DOCTORS_SELECTION.value
                  ? 'w-full'
                  : 'w-[70%]',
              )}>
              <FormDropdownSelector
                name="requestingDoctor"
                control={control}
                trigger={trigger}
                label="Requesting Doctor"
                placeholder="Search for doctor"
                required
                maxLength={MAX_LENGTH.DOCTOR}
                onFetchOption={fetchDoctorsDirectory}
                initialOptions={doctorsOptions}
              />
              {getValues().requestingDoctor?.value ===
                DEFAULT_WALKIN_DOCTORS_SELECTION.value && (
                <FormEditableInput
                  name="nameOfDoctor"
                  control={control}
                  required
                  maxLength={MAX_LENGTH.DOCTOR}
                  label="Name of Doctor"
                />
              )}
              <FormDropdownSelector
                name="site"
                control={control}
                trigger={trigger}
                required
                label="Site"
                placeholder="Select Site"
                maxLength={MAX_LENGTH.SITE}
                initialOptions={dxSiteOptions}
                onConfirmValueChange={value =>
                  handleFieldValueConfirmChanged('site', value)
                }
              />
            </div>
            <div className="flex px-4 gap-6 w-[70%]">
              <FormDropdownSelector
                name="department"
                control={control}
                trigger={trigger}
                label="Department"
                maxLength={MAX_LENGTH.DEPARTMENT}
                placeholder="Select Department"
                disabled={!site.value}
                required
                initialOptions={departmentOptions}
              />
              <FormDropdownSelector
                ref={acSvcRef}
                name="diagnosticsAndProcedures"
                control={control}
                trigger={trigger}
                required
                maxLength={MAX_LENGTH.SERVICES}
                disabled={!department.value}
                initialOptions={dxServiceOptions}
                onFetchOption={searchServiceDirectory}
                placeholder="Search Diagnostics And Procedures"
                label="Diagnostics And Procedures"
              />
            </div>
          </div>
          <SubmitButton
            variant="outline"
            size="full"
            className="rounded-lg mt-4"
            disabled={
              !isValid ||
              isSubmitting ||
              [
                ...walkInBooking.dxServices,
                ...withAppointmentBooking.dxServices,
              ].length >= MAX_SERVICE_COUNT
            }>
            Add Procedure
          </SubmitButton>
        </form>

        {/* Walk-in Procedures */}
        <div>
          <DiagnosticOrdersList
            title="Walk-In"
            booking={walkInBooking}
            deleteAction={(id, type) => handleDelete(id, type)}
            onSaveEdit={(date, timeSlot, service) => {
              setIsEditing(false)
              updateAdminDxWalkInItem(
                date,
                timeSlot,
                service as WalkInDxBookedServiceType,
              )
            }}
            onEdit={isEdit => {
              setIsEditing(isEdit)
            }}
          />
          {walkInBooking.dxServices.length > 0 && (
            <div className="flex flex-wrap mt-10 gap-10">
              <DiagnosisNoteSection
                inputDiagnosisValue={inputDiagnosisValue}
                inputNoteValue={inputNoteValue}
                handleInputDiagnosis={handleInputDiagnosis}
                handleInputNote={handleInputNote}
                showNote={true}
              />
              <UploadFileSection
                isRequired={prescriptionRequired}
                handleFileSelected={handleFileSelected}
              />
            </div>
          )}
        </div>

        {/* with-appointment Procedures */}
        <div>
          <DiagnosticOrdersList
            title="With Appointment"
            booking={withAppointmentBooking}
            deleteAction={(id, type) => handleDelete(id, type)}
            onSaveEdit={(date, timeSlot, service) => {
              updateAdminDxWithApptItem(
                date,
                timeSlot,
                service as WithApptDxBookedServiceType,
              )
            }}
          />
          {withAppointmentBooking.dxServices.length > 0 && (
            <div className="flex flex-wrap mt-10 gap-10">
              <DiagnosisNoteSection
                inputDiagnosisValue={inputDiagnosisValue}
                inputNoteValue={inputNoteValue}
                handleInputDiagnosis={handleInputDiagnosis}
                handleInputNote={handleInputNote}
                showNote={false}
              />
              <UploadFileSection
                isRequired={prescriptionRequired}
                handleFileSelected={handleFileSelected}
              />
            </div>
          )}
        </div>
        {/* DO NOT REMOVE THIS COMMENTED CODE :) */}

        {/* Order Summary */}
        {hasInitialized && <DiagnosticsBookingOrderSummary />}
        <Button
          variant="default"
          size="lg"
          className="w-full mt-4"
          disabled={
            isLoading || isEditing || isBookAppointmentDisabled() || disabledBtn
          }
          onClick={handleBookAppointment}>
          Book Appointment
        </Button>
      </div>

      <ChangeLocationConfirmationModal
        open={confirmLocationModalOpen}
        onOpenChange={setConfirmLocationModalOpen}
        onYes={() => {
          setConfirmLocationModalOpen(false)
          resetAdminDxItems()
          pendingHandlers.current.handleConfirm?.()
          pendingHandlers.current = {}
        }}
        onNo={() => {
          setConfirmLocationModalOpen(false)
          pendingHandlers.current.handleCancel?.()
          pendingHandlers.current = {}
        }}
        mode="service"
        listMode="list"
      />
      <GenericModal
        open={existedServiceModal}
        onOpenChange={() => {
          setExistedServiceModal(false)
        }}
        confirmText="Okay"
        content="Exam procedure already added."
        confirm={() => {
          setExistedServiceModal(false)
        }}
      />
      <ConfirmationModal
        confirmMessage="Are you sure you want to delete this procedure?"
        open={isModalDelete}
        onOpenChange={setIsModalDelete}
        onYes={() => {
          if (toDeleteServiceItem.id !== null) {
            if (toDeleteServiceItem.type === PROCEDURE_TYPE.WALKIN) {
              removeAdminDxWalkInItem(toDeleteServiceItem.id)
            } else {
              removeAdminDxWithApptItem(toDeleteServiceItem.id)
            }
            setIsModalDelete(false)
          }
        }}
        onNo={() => setIsModalDelete(false)}
      />
      <GenericModal
        open={submitBooking}
        onOpenChange={() => {
          setSubmitBooking(false)
          resetAdminDxItems()
          router.reload()
        }}
        confirmText="Okay"
        content={
          `You have successfully booked appointment for ` + patient.label
        }
        confirm={() => {
          setDisabledBtn(true)
          setSubmitBooking(false)
          router.reload()
        }}
      />
      <ConfirmationModal
        open={isRequestingDrChanged}
        confirmMessage="Do you wish to change the Requesting Doctor for Walk-In?"
        className="text-left"
        showCloseButton={false}
        onYes={() => {
          setIsRequestingDrChanged(false)
          pendingHandlers.current.handleConfirm?.()
          pendingHandlers.current = {}
        }}
        onNo={() => {
          setIsRequestingDrChanged(false)
          pendingHandlers.current.handleCancel?.()
          pendingHandlers.current = {}
        }}
      />
    </ContentContainer>
  )
}

export default DiagnosticsBooking
