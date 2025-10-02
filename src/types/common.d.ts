/*
 * ---------------------------------------------
 * Author: Kirby Lopez
 * Date: Friday January 3rd 2025
 * Last Modified by: Kirby Lopez - <kirby.lopez@yondu.com>
 * Last Modified time: January 3rd 2025, 12:57:30 pm
 * ---------------------------------------------
 */
type BadgeVariantType = 'default' | 'secondary'
type VerifyOtpType = 'MOBILE' | 'EMAIL'
type AppointmentCategoryType = 'Hospital' | 'Medical Mall'
type SortingModeType = 'asc' | 'desc' | 'ascending' | 'descending'
type FilterOperatorType =
  | 'eq'
  | 'contains'
  | 'gt'
  | 'lt'
  | 'gte'
  | 'lte'
  | 'neq'

type NextPageWithLayout = {
  getLayout?: (_page: ReactNode) => ReactNode
} & React.FC

/* Types for Tabs */
type TabItemTriggerType = {
  value: string
  label: string
}

type TabItemContentType = TabItemTriggerType & {
  content: React.ReactNode
}

type MobileNumberType = {
  countryCode: string
  number: string
}

interface IProviderDetails {
  name: string
  imageUrl?: string
}

type AppointmentRequestType = {
  appointmentDate: string
  hisTimeSlotId: number | null
  notes: string | null
  patientId: string
  recordStatus: number
  requestNo: string
  serviceRequestId: number
  serviceRequestStatus: number
  serviceType: number
  site: {
    siteId: number
    siteName: string
    siteCode: string
    description: string
    siteType: number
    hisSiteCode: string
    rooms: string | null
    address: string
    contact: string
    storeHours: string
  }
  siteId: number
  timeSlot: string | null
  timeSlotId: number | null
  serviceRequestDiagnosticId: number
  isAppointment: boolean
  startTime: string
  endTime: string
}
type AppointmentType = {
  id?: string | number
  title: string
  status: string
  provider: IProviderDetails
  date: string
  time: string
  requestNumber: string
  iconUrl?: string | null
  serviceType: number | undefined
  requests?: AppointmentRequestType[]
}

type AppointmentsByCategoryType = {
  category: string
  appointments: AppointmentType[]
}

type HmoType = {
  name: string
  shortName: string
  insuranceCode: string
}

type VoidFunctionType = () => void

type FilterDetailsType = {
  fieldName: string
  operator: FilterOperatorType
  value: string | string[] | number
}

type SortingDetailsType = {
  fieldName: string
  direction: SortingModeType
}

type PaginationRequestType = {
  pageNumber: number
  pageSize: number
}

type PaginationDetailsType = {
  totalRecords: number
  pageNumber: number
  pageSize: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

type GetFilteredPaginatedRequestType = {
  filters?: FilterDetailsType[]
  sortings?: SortingDetailsType[]
  pagination?: PaginationRequestType
}

type ServiceKeys =
  | 'outpatient-diagnostics'
  | 'drive-thru-services'
  | 'ambulatory-services'

interface PreviewDataType {
  title: string
  imagePreview?: null | Blob | string
  modalTitle: string
  type?: string
  isActive?: boolean
  data?: {
    admissionNo?: string
    accountNo?: string
    ctr?: string
    patientNo?: string
    completedFiles?: string[]
  }
}

type IconType = 'check' | 'warning' | 'circleX' | 'info' | 'none'

type ToastBackgroundColor = 'success' | 'error' | 'default'
type ToastActionButton = 'none' | 'close' | 'refresh'
type ToastPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right'

type ReferenceDataType = React.ForwardedRef<HTMLInputElement> & {
  current: { focus: () => void; value: string }
}
type OnValueChangeDataType = (_search: string) => void | undefined
type DropdownPropsDataType = (
  _reference: React.ForwardedRef<HTMLInputElement> & {
    current: { focus: () => void; value: string }
  },
  _onValueChange: (_search: string) => void | undefined,
) => void

type FormatAppointmentDateReturnType = {
  appointmentStartDate: Date
  appointmentEndDate: Date
}

interface ICommonFormComponentProps<T extends FieldValues> {
  label: string
  required?: boolean
  control: Control<T>
  trigger?: UseFormTrigger<T>
  name: FieldPath<T>
  className?: string
}

type WithCountType = {
  label: string
  count: number
}
