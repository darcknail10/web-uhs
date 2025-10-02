/*
 * Created Date: March 4th 2025, 9:26:50 pm
 * Author: Ivan Rae Mejia (imejia@yondu.com)
 * Last Modified:
 * Modified By:
 */

type OpDiagnosticBagItem = {
  code: string
  procedureName: string
  amount: number
  isSelected: boolean
}

type AdminDxTableSearchFilterForm = {
  requestNo: string
  patientName: string
  site: string[]
  department: string[]
  status: string
  createdBy: string
}

type AdminDxBookingFormSchema = {
  patientName: Option
  patientNo: string
  birthday?: string
  mobileNumber?: string
  requestingDoctor: Option
  nameOfDoctor?: string
  site: Option
  department: Option
  diagnosticsAndProcedures: Option<{
    isPrescription?: string
    isAppointment?: boolean
  }>
  appointmentDate?: string
}

type AdminDxOrderTable = {
  requestId: string
  requestNo: string
  patientName: string
  birthDay: string
  mobileNo: string
  site: string
  appointmentDate: string
  departments: string
  listOfDiagnostics: string
  status: string[]
  createdAt: string
  createdBy: string
}

type AdminDxOrderTableColumns = keyof AdminDxOrderTable

type GetAdminDxOrderResponseType = {
  message: string
  isOK: boolean
  data: AdminDxOrderTable[]
} & PaginationDetailsType

type GetAdminDxProceduresResponseType = {
  data: AdminDxOrderTable[]
} & PaginationDetailsType

type GetAdminDxOrderDetailResponseType = {
  isSuccess: boolean
  errorMessage: null
  data: AdminDxOrderDetail | null
}

type AdminDxOrderDetail = {
  requestId: number
  requestNo: string
  patientNo: string
  patientName: string
  mobileNo: string
  birthDay: string
  appointmentDate: string
  site: string
  siteId: number
  status: string
  statusId: number
  isForCancellation: boolean
  seniorCitezendOrPWDFileName: string
  seniorCitezendOrPWDUri: null
  notes: string
  discountNumber: number
  customerType: null
  orderDetails: AdminDxBookedProcedure[]
  fulfilledOrders: AdminDxBookedProcedure[]
  prescriptionFiles: AdminDxPrescriptionFile[]
  serviceRequestStatuses: ServiceRequestStatus[]
  totalAmount: number
  cashDiscount: number
  scpwdDiscount: number
  amountDue: number
  vat: number
  totalAmountDue: number
  bookedBy: string
  isAppointment: boolean
}

type AdminDxBookedProcedure = {
  diagnosticOrderId: number
  description: string
  serviceId: string
  departmentSiteId: number
  departmentName: string
  price: number
  esimatedTAT: string | null
  isPackage: string
  isPrescription: string
  serviceRequestDiagnosticId: number
  preparation: string | null
  appointmentDate: string
  statusId: number | null
  status: string | null
  serviceRequestStatuses: ServiceRequestStatus[]
  timeSlotId: number | null
  timeSlotString: string | null
  hisProductCode: string
}

type ServiceRequestStatus = {
  code: number
  description: string
}

type AdminDiagnosticProcedure = {
  id: number
  diagnosticOrderId: number | null
  departmentSiteId: number | null
  departmentName: string
  procedure: string
  hisProductCode: string
  price: number
  esimatedTAT?: string | null
  isPackage?: string
  isPrescription?: string
  serviceRequestDiagnosticId?: number
  preparation?: string | null
  appointmentDate: string
  statusId?: number | null
  status?: string | null
  serviceRequestStatuses?: ServiceRequestStatus[]
  timeSlotId?: number
  timeSlotString?: string
  hisProductCode: string
}

type AdminUpdateDiagnosticProcedure = AdminDiagnosticProcedure & {
  isEditing: boolean
}

type AdminDiagnosticDepartmentType = {
  code: string
  name: string
}

type AdminDiagnosticProcedureType = {
  code: string
  department: string
  procedures: { code: string; name: string }[]
}

type AdminDiagnosticFulfillmentForm = {
  listOfProcedures: AdminDiagnosticProcedure[]
  status: number
  notes: string
}

type DiagnosticsModeType = 'Requested' | 'Approved'

type ProcedureTransactionType = 'walkin' | 'withappointment'

type ClinicLocationType = {
  siteId: number
  siteName: string
  siteCode: string
  description: string
  siteType: number
  hisSiteCode: string
  rooms: null | string
  address: string
  contact: string
  storeHours: string
}

type DepartmentSiteType = {
  departmentId: number
  department: string
}

type AppointmentTimeSlotType = {
  timeSlotId: number
  startTime: string
  endTime: string
}

type AppointmentTimeSlotType = {
  timeSlotId: number
  startTime: string
  endTime: string
}

type RequestedDiagnosticsType = {
  departmentSite: DepartmentSiteType
  description: string
  preparation: null | string
  estimatedTat: null | string
  price: number
  productCode: string
  isPrescriptionRequired: boolean
  isPackageOffer: boolean
  timeStamp: string
  isAppointment?: boolean
  appointmentDate?: string
  appointmentTimeSlot?: AppointmentTimeSlotType | null
}
type DiagnosticReqOrApprovedType = {
  departmentServices: RequestedDiagnosticsType[]
  departmentSite?: DepartmentSiteType
}
type ApprovedDiagnosticsType = RequestedDiagnosticsType
type DiagnosticOrderDataType = {
  requestingDoctor: string
  appointmentDate: string
  appointmentTimeSlot: AppointmentTimeSlotType
  requestedDiagnostics: DiagnosticReqOrApprovedType[]
  approvedDiagnostics: DiagnosticReqOrApprovedType[]
  amountToPay: number
  paymentMethod: string
  requestNumber: string
  transactionDate: string
  status: string
  notes: string
}

type DiagnosticMultpleOrderType = {
  withAppointment: {
    clinicLocation: ClinicLocationType
    data: DiagnosticOrderDataType
  }
  walkIn: {
    clinicLocation: ClinicLocationType
  } & DiagnosticOrderDataType
}
type GetDiagnosticRequestOrderResponseType = {
  data: DiagnosticMultpleOrderType
  hasData: boolean
}
type GetDiagnosticOrderType = {
  transactionType: ProcedureTransactionType
  referenceId: string
  requestedDiagnostics: RequestedDiagnosticsType[]
  approvedDiagnostics: RequestedDiagnosticsType[]
  appointmentDate: string
  appointmentTimeSlot: AppointmentTimeSlotType
  amountToPay: number
  paymentMethod: string
  requestNumber: string
  transactionDate: string
  status: string
  notes: string
}

interface GetDiagnosticOrderDataType extends GetDiagnosticOrderType {
  clinicLocation: ClinicLocationType
  requestingDoctor: string
  walkInReferringDoctor: string
}

type GetDiagnosticOrderNewDataType = {
  clinicLocation: ClinicLocationType
  requestingDoctor: string
  walkInReferringDoctor: string
  data: GetDiagnosticOrderType[]
}

type GetDiagnosticOrderResponseType = {
  data: GetDiagnosticOrderDataType | null
  hasData: boolean
}

type GetDiagnosticOrderNewResponseType = {
  data: {
    walkIn: GetDiagnosticOrderDataType | null
    withAppointment: GetDiagnosticOrderNewDataType | null
  } | null
  hasData: boolean
}

type ServiceInfoType = {
  productCode: string
  description: string
  isAppointment?: boolean
  appointmentDate?: string
  appointmentTimeSlot?: AppointmentTimeSlotType | null
}

type ProcedureInfoType = {
  department: string
  serviceList: ServiceInfoType[]
}

type PreparationListItemType = {
  typeOfService: string
  preparation: string | null
}

type DiagnosticDepartmentsDataType = {
  departmentId: number
  departmentSiteId: number
  description: string
  iconUrl: string
  siteCode: string
  siteId: number
  siteIds: number[]
  pxiTypeId?: number
  departments?: DiagnosticDepartmentsDataType[]
}

type RequestDiagnosticDepartmentsDataType = {
  siteId?: number
  pxiTypeid: number
  isPxiOnline?: string
  isCxiOnline?: boolean
  isCxiBooking?: boolean
  isAppointment?: number
}

type ResponseDiagnosticDepartmentsDataType = {
  isServerError?: boolean
  departments: DiagnosticDepartmentsDataType[]
  sites: SiteDetailsType[]
}

type DynamicSearchDataType = DiagnosticServiceDataType & {
  requestingDoctorId: string
  requestingDoctorName: string
}

type DiagnosticStoreDataType = {
  dynamicSearchParams: DynamicSearchDataType
  doctorsSelection: Option[] | null
  selectedService: Partial<DepartmentService>
  patientsList: GetPatientDirectoryDetailsType[]
  hasHydrated: boolean
}

type ActionDiagnosticStoreDataType = {
  setDynamicSeachParams: (_value: DynamicSearchDataType) => void
  setDoctorsForSelection: (_value: Option[]) => void
  setSelectedService: (_value: DepartmentService) => void
  setPatientList: (_value: GetPatientDirectoryDetailsType[]) => void
  resetSearchDynamicParams: NoParamsVoidFunctionType
  resetSelectedService: NoParamsVoidFunctionType
  reset: NoParamsVoidFunctionType
  setHasHydrated: SetHasHydratedFunctionType
}

type FiltersDiagnosticsDataType = {
  fieldName:
    | 'Description'
    | 'PxiTypeId'
    | 'IsAppointment'
    | 'IsPxiOnline'
    | 'IsCxiOnline'
    | 'IsPrescription'
    | 'site_id'
    | 'dept_id'
    | string
  operator: string
  value?: string | number | Array
}

type DiagnosticServiceDataType = {
  siteId?: number | string
  departmentId?: number | string
  departmentSiteId?: number | string
  departmentName?: string
  search?: string
  pxiTypeId?: string
  isAppointment?: number
  pageNumber?: number
  pageSize?: number
  isCxiOnline?: boolean
  IsCxiBooking?: boolean
}

type DiagnosticsDepartmentsDataType = {
  serviceId: string
  description: string
  departmentCode: string
  department: string
  price: number
  isPrescription: string
  isPackage: string
  estimatedTAT: string | null
  preparation: string | null
  siteDescription: string
  siteId: number
  hisSiteCode: string
  siteCode: string
  isAppointment: boolean
  productSite: string | null
  pxiType: string | null
  isPxiOnline: string
  productStatus: string | null
}

type ResponseDiagnosticDepartmentServicesDataType = {
  department: string
  services: {
    message: string
    isOK: boolean
    data: DiagnosticsDepartmentsDataType[]
    totalRecords: number
    pageNumber: number
    pageSize: number
    totalPages: number
    hasNextPage: boolean
    hasPreviousPage: boolean
  }
  message: string
  hasData: boolean
}

type DiagnosticDepartmentsServicesData = {
  department: string
  departmentCode: string
  description: string
  estimatedTAT: string
  hisSiteCode: string
  isAppointment: boolean
  isPackage: boolean
  isPrescription: boolean
  isPxiOnline: string
  preparation: string
  price: number
  productSite: string | null
  productStatus: string | null
  pxiType: number | null
  serviceId: string
  siteCode: string
  siteDescription: string
  siteId: number
}

type ResponseDiagnosticDepartmentServiceDataType = {
  data: DiagnosticDepartmentsServicesData[]
  hasNextPage: boolean
  hasPreviousPage: boolean
  isOK: boolean
  message: string
  pageNumber: number
  pageSize: number
  totalPages: nuber
  totalRecords: number
}

type AdminUpdateDiagnosticProcedureForm = {
  department: string
  service: string
  status?: number
  appointmentDate?: string
  timeSlotId?: number
}

type AdminDxRecomputeSummaryRequestType = {
  discountNumber?: number
  requestNo?: string
  site?: number
  orders?: AdminDxRecomputeOrderDetails[]
}

type AdminDxRecomputeOrderDetails = {
  isPackage: string | null
  hisProductCode: string
}

type AdminUpdateDxOrderRequestType = {
  requestId: string
  note: string
  fulfilledOrders: AdminUpdateDxFulfilledOrder[]
  status?: number
  isAppointment: boolean
  appointmentDate?: string
}

type AdminUpdateDxFulfilledOrder = {
  isPrescription?: string
  isPackage?: string
  diagnosticOrderId: number
  departmentSiteId: number
  description?: string
  preparation?: string
  estimatedTAT?: string
  price?: number
  hisProductCode: string
  serviceRequestDiagnosticId: number
  appointmentDate?: string
  timeSlotId?: number
  status?: number
}

type AdminUpdateDxOrderResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: AdminUpdateDxOrderData | null
}

type AdminUpdateDxOrderData = {
  requestId: number
  requestNo: string
  patientNo: string
  patientName: string
  mobileNo: string
  site: string
  siteId: number
  statusId: number
  status: string
  isForCancellation: boolean
  seniorCitezendOrPWDFileName: string
  seniorCitezendOrPWDUri: null
  notes: string
  discountNumber: number
  customerType: null
  orderDetails: AdminUpdateDxFulfilledOrder[]
  fulfilledOrders: AdminUpdateDxFulfilledOrder[]
  prescriptionFiles: PrescriptionFile[]
  serviceRequestStatuses: ServiceRequestStatus[]
  birthDay: Date
  appointmentDate: Date
  timeSlotId: number
  timeSlotstring: string
  totalAmount: number
  cashDiscount: number
  scpwdDiscount: number
  amountDue: number
  vat: number
  totalAmountDue: number
}

type AdminDxPrescriptionFile = {
  fileName: string
  fileNameUri: string
  uri: string
}

type DiagnosticServiceDataItem = {
  serviceId: string
  description: string
  departmentCode: string
  department: string
  price: number
  isPrescription: string
  isPackage: string
  estimatedTAT: string | null
  preparation: string | null
  siteDescription: string
  siteId: number
  hisSiteCode: string
  siteCode: string
  isAppointment: boolean
  productSite: string
  pxiType: string
  isPxiOnline: string
  productStatus: string
  packageDetails: { description: string }[] | null
  serviceId: string
  description: string
  departmentCode: string
  department: string
  price: number
  isPrescription: string
  isPackage: string
  estimatedTAT: string | null
  preparation: string | null
  siteDescription: string
  siteId: number
  hisSiteCode: string
  siteCode: string
  isAppointment: boolean
  productSite: string
  pxiType: string
  isPxiOnline: string
  productStatus: string
  packageDetails: { description: string }[] | null
}

type ResponseDiagnosticServicesDataType = {
  data: DiagnosticServiceDataItem | null
  hasData: boolean
  message: string
}

type AdminDxFiltersResponseType = {
  isSuccess: boolean
  errorMessage: null
  data: AdminPharmacyFilterData | null
}
type GetGenericResponseType = {
  data: string[]
  success: boolean
}

type GetGenericResponseType = {
  data: string[]
  success: boolean
}
type AdminDxFilterData = {
  sites: AdminDxFilterSiteType[]
  statuses: AdminDxFilterStatusType[]
}

type AdminDxFilterSiteType = {
  id: number
  site: string
}

type AdminDxFilterStatusType = {
  id: number
  status: string
}

type ResponseDiagnosticBagDataType = {
  walkInOrders: DxOrderType[]
  appointmentOrders: DxOrderType[]
  total: number
  requestingDrCode: string
  requestingDrName: string
  walkInDrCode: string
  walkInDrName: string
  prescriptionFiles: object[]
  hasUploadedRxFiles: boolean
  userId: string
  location: string
  appointmentDate: string
  appointmentTimeSlot: string
  note: string
}

type PaymentOptionsType = {
  title: stirng
  description: string
  icon: StaticImport
  value: number
}

type BlobDataType = { name: string; file: string; type: string }

type DiagnosticsAddProcedureParamsType = {
  serviceId: string
  site: string
  payload?: Partial<{
    requestingDrCode: string
    requestingDrName: string
    walkInDrCode: string
    walkInDrName: string
    appointmentDate: string
    timeSlotId: number
    note: string
    startTime: string
    endTime: string
    timeSlot?: string
  }>
}
type DiagnosticUpdateProcedureRequestType = {
  appointmentDate?: string
  timeSlot?: string
  requestingDrCode?: string
  requestingDrName?: string
  walkInDrCode?: string
  walkInDrName?: string
}

type DiagnosticUpdateProcedureParamsType = {
  site: string
  payload: DiagnosticUpdateProcedureRequestType
}

type UpdateDxBagProcedureParamsType = {
  site: string
  productCode: string
  payload: DiagnosticUpdateProcedureRequestType
}

type SubmitDiagnosticV2CheckoutParamsType = {
  site: string | undefined
  walkInProductCodes: string[]
  withAppointmentProducts: string[]
  walkInPrescriptionFiles: Asset[]
  withAppointmentPrescriptionFiles: Asset[]
}

type DiagnosticAvailableDatesRequestType = {
  month?: number
  year?: number
  site?: string
  productCode?: string
}

type DiagnosticAvailableTimeSlotRequestType = {
  date: string
  site: string
  productCode?: string
}

type DiagnosticOrders = {
  departmentSite: {
    departmentSiteId: string
    departmentId: string
    department: {
      departmentId: string
      description: string
    }
  }
  description: string
  estimatedTat: string
  isPackageOffer: boolean
  isPrescriptionRequired: boolean
  preparation: string | null
  price: number
  productCode: string
  timeStamp: string
}

type OrderDataType = {
  appointmentDate: string | null
  appointmentTimeSlot: string | null
  location: string
  orders: DiagnosticOrders[]
  requestDrCode: string
  total: number
  userId: string
  walkInRefferingDoctor: string
}
type DiagnosticAvailableDatesRequestType = {
  month?: number
  year?: number
  site?: string
  productCode?: string
}
type DiagnosticAvailableTimeSlotRequestType = {
  date: string
  site: string
  productCode?: string
}
type DiagnosticsAddProcedureResponseType = {
  success: boolean
  message: string
  hasData: boolean
  data: DxBagItemType | null
}

type DiagnosticsUpdateProcedureResponseType = {
  success: boolean
  data: []
}

type TimeSlotDataType = {
  timeSlotId: number
  timeSlot: string
}

type GenericBookingServiceType =
  | WalkInDxBookedServiceType
  | WithApptDxBookedServiceType

type WalkInDxBookedServiceType = {
  index: number
  department: string
  departmentId: string
  service: string
  serviceCode: string
  isPrescription: string
}

type WithApptDxBookedServiceType = {
  index: number
  department: string
  departmentId: string
  appointmentDate: string
  timeSlot: string
  service: string
  serviceCode: string
  isPrescription: string
}

type AdminDxWalkInBookingServiceType = {
  type: string
  requestingDoctorName: string
  requestingDrCode: string
  site: string
  siteCode: string
  appointmentDate?: string
  timeSlot?: string
  dxServices: WalkInDxBookedServiceType[]
}

type AdminDxWithApptBookingServiceType = {
  type: string
  requestingDoctorName: string
  requestingDrCode: string
  site: string
  siteCode: string
  dxServices: WithApptDxBookedServiceType[]
}

type AdminDxBookingStoreDataType = {
  patient: GetPatientDirectoryDetailsType
  walkInBooking: AdminDxWalkInBookingServiceType
  withAppointmentBooking: AdminDxWithApptBookingServiceType
  hasHydrated: boolean
}

type AdminDxBookingFormFields =
  | 'patientName'
  | 'patientNo'
  | 'birthday'
  | 'mobileNumber'
  | 'requestingDoctor'
  | 'site'
  | 'department'
  | 'diagnosticsAndProcedures'

type GetPatientDirectoryDetailsType = {
  patientName: string
  patientNo: string
  birthday: string
  mobileNumber: string
}
interface GetDiagnosticPatientResponseType extends PaginationDetailsType {
  data: GetPatientDirectoryDetailsType[]
}

type AdminDiagnosticBookingSubmitType = {
  patientNo: string
  walkInReferringDoctor: string
  requestingDrCode: string
  siteId: number
  impression?: string
  appointmentDate: string
  timeSlot: string
  totalAmountDue?: number
  notes?: string
  productCodes?: string[]
  prescriptionFiles?: Asset[]
}

type AdminDiagnosticBookingSubmitResponseType = {
  success: boolean
  data: object
}

type AdminDxBookingRecomputeSummaryRequestType = {
  services: {
    serviceId: string
    siteId: number
  }[]
}

type AdminDxBookingRecomputeSummaryResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: AdminDxRecomputedSummaryDataType
}

type AdminDxRecomputedSummaryDataType = AdminOrderSummary & {
  walkinRequests: AdminDxBookingRecomputeBookedRequestType[]
  withApptRequests: AdminDxBookingRecomputeBookedRequestType[]
}

type AdminDxBookingRecomputeBookedRequestType = {
  service: string
  price: number
}

type SubmitDiagnosticV2CheckoutParamsType = {
  site: string | undefined
  walkInProductCodes: string[]
  withAppointmentProducts: string[]
  walkInPrescriptionFiles: Asset[]
  withAppointmentPrescriptionFiles: Asset[]
}

type GetAdminDxOrderChargeSlipResponseType = {
  isOk: boolean
  errorMessage: null
  data: ChargeSlipDataType[] | null
}
