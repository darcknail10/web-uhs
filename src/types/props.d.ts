/*
 * Created Date: December 27th 2024, 12:27:45 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: August 14th 2025, 5:21:21 pm
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

type StatusType = 'active' | 'completed'
type OtpIDType = { otpID: string }

type ButtonSizeType =
  | 'default'
  | 'sm'
  | 'lg'
  | 'icon'
  | 'full'
  | null
  | undefined

interface ICardListItem {
  id?: string
  description?: string
  iconUrl?: string
  title?: string
  keywords?: string
  siteId?: number
  departmentId?: string | number
  onClick?: VoidFunctionType
}

interface ICardListProps {
  keyPrefix: string
  listItems:
    | (ICardListItem & { title?: string })[]
    | (Department & { title?: string })[]
}

interface ICardProps {
  label: string
  children: ReactNode
}

interface IChatHistoryItem {
  id: string
  name: string
  avatarUrl?: string
  lastMessage: string
  timestamp: string // TODO: change to datetime later
  isSelected?: boolean
}

interface IChatMessage {
  id: string
  content: string
  sender: string
  timestamp: string // TODO: change to datetime later
  isUserMessage: boolean
}

interface IDirectoryCardProps {
  label: string
  description: string
  onButtonClick?: VoidFunctionType
}

interface IModalProps {
  isOpen: boolean
  onClose: VoidFunctionType | ((_value?: boolean) => void)
}

interface IItem {
  label: string
  value: string
}

interface ITabListItem extends IItem {
  content: ReactNode
}

interface IValidationItemProps {
  text: string
  iconSrc: string
  isValid?: boolean
  shouldValidate?: boolean
}

interface IValidationListProps {
  items: ValidationItemProps[]
}

type DialogContentAddtlProps = {
  showCloseButton?: boolean
}

type TermsAndConditionsModalProps = DialogProps &
  DialogContentAddtlProps & {
    onAccept: VoidFunctionType
    onDecline: VoidFunctionType
  }

type ConfirmationModalProps = DialogProps &
  DialogContentAddtlProps & {
    onYes: VoidFunctionType
    onNo: VoidFunctionType
    title: string
    confirmMessage: string
    width?: number
    onYesMessage?: string
    onNoMessage?: string
    buttonsClassName?: string
    colorConfirmBtn?: string
    classNameSubText?: string
  }

type SupportCenterModalProps = DialogProps & DialogContentAddtlProps

type ImageUploadModalProps = DialogProps &
  DialogContentAddtlProps & {
    title?: string
    description?: string
    onTakePhoto: VoidFunctionType
    onUploadPhoto: VoidFunctionType
    allowedFormats: string
  }

interface ITermsAndConditionsProps {
  onBack?: VoidFunctionType
  showButtons?: boolean
  onAccept?: VoidFunctionType
  onDecline?: VoidFunctionType
}

interface IBackButtonProps {
  onClick?: VoidFunctionType
}

interface ICenterLayoutProps {
  children?: ReactNode
  className?: string
  title?: string
  onBack?: VoidFunctionType
  onCustomBackClick?: VoidFunctionType
  isBackHidden?: boolean
  isTitleHidden?: boolean
  contentClassName?: string
}

interface IOTPInputProps {
  value?: string
  onChange?: (_value: string) => void
  error?: string
  numericOnly?: boolean
}

interface IVerifyOtpFormProps {
  type: VerifyOtpType
  value: string | MobileNumberType | { otpID: string }
  goToPage?: string
  clearBackHistory?: boolean
  successMessage?: string
}

interface IResendTimerProps {
  timer: number
  onResendClick?: VoidFunctionType
  loading?: boolean
}

interface IMenuItemProps {
  label: string
  icon: string
  onClick?: VoidFunctionType
}

interface IDoctorListCardProps {
  doctorCode: string
  name: string
  departmentName: string
}

interface IChangeEmailFormProps {
  email?: string
}

interface IChangeMobileFormProps {
  countryCode?: string
  mobileNumber?: string
}

interface ITextWithDateTimeProps {
  date: string
  time: string
  additionalSchedules: number
  schedulePosBottom: boolean
  serviceType?: number
  status?: string
}

interface IAppointmentSubTextProps {
  text: string
  className?: string
}

interface IContentContainerProps extends ICenterLayoutProps {
  hasTitleButton?: boolean
  titleButtonIcon?: ReactNode
  titleButtonLabel?: string
  onTitleButtonClick?: VoidFunctionType
  hasSubtitle?: boolean
  subtitleContent?: ReactNode
  titleCustomButton?: ReactNode
}

interface IAppointmentTabSelectionProps {
  selectedTab: string
  onSelectTab: (_tab: string) => void
}

interface ITabBadgeProps {
  tabName: string
  isSelected?: boolean
  onClick?: VoidFunctionType
  className?: string
  count?: number
}

interface IAppointmentsContainerProps {
  appointments: AppointmentType[]
}

interface IAppointmentStatusBadgeProps {
  status: string
}

interface IDepartmentCardProps {
  department: string
  subDepartments: string[]
  services: string[]
  className?: string
  contentClassName?: string
}

interface IFaqsTabSelectionProps {
  tabs: string[]
  selectedTab: string
  onSelectTab: (_tab: string) => void
}

type BranchInfoType = {
  branch: string
  contacts: string[]
  operationHours: string[]
  location: string[]
}

interface IBranchGridProps {
  branchData: BranchInfoType[]
}

type FaqType = {
  topic: string
  content: ReactNode | string
}

interface IFaqsAccordionProps {
  contents: FaqType[]
}

interface IFaqUnorderedListProps {
  items: string[]
}

interface IHmoTagProps {
  hmo: string
}

type DoctorType = {
  name: string
  specializations: string[]
  hmoAccreditations: string[]
  clinics: DoctorClinicListType[]
}

interface IClinicScheduleProps {
  clinics: DoctorClinicListType[]
}

interface ISearchFilterFormProps {
  filters: SearchFilterType
  setFilters: (_filters: SearchFilterType) => void
  closeModal?: VoidFunctionType
}

interface ISearchFilterTagProps {
  filters: SearchFilterType
}

interface IServicesListProps {
  services: DepartmentService[]
  onClick?: (_value: DepartmentService) => void
  truncatePreperation?: boolean
  truncateTurnaroundTime?: boolean
}

interface INoficationCardProps {
  notifications: UserNotificationResponseType[]
}

interface IPharmacyOrderListCardProps {
  itemCode: string
  genericName: string
  brandName: string
  imageUrl: string
  amount: number
  description: string
  loading: boolean
  onChange: (_itemCode: string, quantity: number) => void
}

interface IPickupLocationFormProps {
  site: PickupLocationType
  setSite: (_site: PickupLocationType) => void
  closeModal?: VoidFunctionType
}

type ChangeLocationConfirmationModalMode = 'medicine' | 'service'
type ChangeLocationConfirmationModalListMode = 'bag' | 'list'

type ChangeLocationConfirmationModalProps = DialogProps &
  DialogContentAddtlProps & {
    onYes: VoidFunctionType
    onNo: VoidFunctionType
    mode: ChangeLocationConfirmationModalMode
    listMode: ChangeLocationConfirmationModalListMode
  }

interface IPharmacyOrderStatusProps {
  status: PharmacyOrderStatus
}

interface IAppointmentTransactionProps {
  appointment: AppointmentType
}

type SupportCenterModalProps = DialogProps & DialogContentAddtlProps

type PrescriptionFileType = {
  blob: string
  file: File
  hasSizeError: boolean
  hasTypeError: boolean
}

type FileUploadType = {
  blob: string
  file: File
  hasSizeError: boolean
  hasTypeError: boolean
}

type FileUploadPreviewType = {
  id?: number
  orderId: number
  fileNamePreview: string
}

type AllowedFormatsState = {
  extensions: (FileUploadMediaExtensionType | FileUploadFileExtensionType)[]
  mimeTypes: (FileUploadMediaMimeType | FileUploadFileMimeType)[]
}

type FileUploadMediaExtensionType =
  | '.jpg'
  | '.jpeg'
  | '.png'
  | '.heic'
  | '.heif'
  | '.webp'
type FileUploadMediaMimeType =
  | 'image/*'
  | 'image/heic'
  | 'image/heif'
  | 'image/webp'
  | 'image/jpeg'
  | 'image/png'
  | 'image/jpg'
type FileUploadFileExtensionType = '.pdf'
type FileUploadFileMimeType = 'application/pdf'

type BagItemType = ProductType & {
  pharmacyName?: string
  price?: number
  site: string
  quantity: number
  isSelected?: boolean
  subTotal?: number
}

interface ISupportContactTableProps {
  location: string
  mobilePhone: string
  email: string
}

interface IOrderListItemProps {
  itemName: string
  pack?: string
  price: number
  quantity: number
}

interface IOrderSummaryProps {
  total: number
  cashDiscount: number
  amountDue: number
  vat: number
  totalAmount: number
}

interface IOrderSummaryWithPrivilegeDiscountProps extends IOrderSummaryProps {
  seniorPwdDiscount: number
}

interface IOrderSummaryRowProps {
  label: string
  value: number
}

interface IContainerToastProps {
  text: string
  subText: string
  toastType: string
  icon: string
  hasCloseButton?: boolean
  duration: number
  style?: React.CSSProperties
  show: boolean
  onClose: () => void
}

interface IOnlinePaymentList {
  hasTransaction: boolean
  transactions: SoaDataType[]
}

type GetPharmacyBagParamsType = {
  site?: PharmacySiteType
  pharmacyName?: string
  siteName?: string
}

// type GetPharmacyBagResponseType = {
//   data: BagItemType[]
//   message: string
//   hasData: boolean
//   totalRecords:    number;
//   pageNumber:      number;
//   pageSize:        number;
//   totalPages:      number;
//   hasNextPage:     boolean;
//   hasPreviousPage: boolean;
// }

type ProductType = {
  productCode?: string
  imageUrl?: string
  brandName?: string
  genericName?: string
  description?: string
  category?: string
  price?: number
  netOfVat?: number
  prescriptionRequired?: boolean
}

type DxOrderDepartmentType = {
  departmentId: number
  description: string
  hisDepartmentCode: string
}

type TimeSlotType = {
  timeSlotId: number
  startTime: string
  endTime: string
}
type AvailableTimeSlotType = {
  timeSlot: string
  isAvailable: boolean
}

type TimeSlotDataType = {
  timeSlotId: number
  timeSlot: string
}

type DxOrderType = {
  departmentSite: DxOrderDepartmentList
  appointmentDate?: string
  appointmentTimeSlot?: string
  description: string
  estimatedTat: string | null
  isPackageOffer: boolean
  isPrescriptionRequired: boolean
  preparation: string | null
  price: number
  productCode: string
  isSelected: boolean
}

type GetPharmacyBagResponseType = {
  location: string
  data: BagItemType[]
  message: string
  hasData: boolean
  totalRecords: number
  pageNumber: number
  pageSize: number
  totalPages: number
  hasNextPage: boolean
  hasPreviousPage: boolean
}

type PharmacyBagItems = {
  productCode: string
  brandName: string
  genericName: string
  productGroup: string
  unitOfMeasure: string
  price: number
  netOfVat: number
  imageUrl: string
  location: string
  isVattable: boolean
  canSeniorDiscount: boolean
  canPwdDiscount: boolean
  isPrescriptionRequired: boolean
}

type PaymentsFormProps = {
  accountNo: string
  site: string
}

type FormSelectOptionsProps = {
  label: string
  value: string | number
}

type FormSelectMultipleOptionsProps = {
  label: string
  value: string
}

type FormSelectCreatedByOptionsProps = {
  label: string
  value: string
}

type TimeSlotPickerProps = {
  timeSlotId: number
  startTime: string
  endTime: string
}

interface IDiagnosticInfoProps {
  imageSource: StaticImageData
  label: string
  value: string
}

interface IDiagnosticsAndProceduresBookingCardProps {
  mode: DiagnosticsModeType
  procedureList: RequestedDiagnosticsType[]
  status?: string
  paymentMethod: string
  referenceId: string
  requestNumber?: string
}

interface ICustomRadioButtonProps {
  isSelected: boolean
  disabled?: boolean
}

type ChargeSlipDataType = {
  departmentName: string
  departmentSiteId: number
}

type ChargeSlipCardLayoutType = keyof CHARGE_SLIP_CARD_LAYOUT

interface ISortByButtonProps {
  value: SortingModeType
  onChange: (_sortMode: SortingModeType) => void
}

type InfoListItemType = {
  icon: ReactNode
  description: ReactNode
}

type SettingsMenuItemType = {
  label: string
  icon: ReactNode
  onClick: (() => void) | ((event: MouseEvent<HTMLDivElement>) => void)
}

type ProgressNotesResidentItem = {
  name: string
  hasNotes: boolean
}

type ShowProgressNotesButtonType = 'approve' | 'revoke' | 'none'

type WithCountOptionType = {
  label: string
  count: number
}

type RelativeDayLabel = 'yesterday' | 'today' | 'tomorrow' | string
