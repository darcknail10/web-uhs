/*
 * Created Date: December 10th 2024, 3:18:55 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 10th 2025, 4:38:57 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

type OtpResponse = {
  isValid: boolean
  isExpired: boolean
  message: string
  hasData?: boolean
}

type AccountRecoveryStepType =
  | 'verifyPatient'
  | 'generateOTP'
  | 'verifyOTP'
  | 'resetPassword'
  | 'success'

type AuthStoreStateType = {
  user: UserType | null
  hasHydrated: boolean
}

type SetUserFunctionType = (_user: UserType | null) => void
type SetHasHydratedFunctionType = (_hasHydrated: boolean) => void
type NoParamsVoidFunctionType = () => void

type AuthStoreActionType = {
  setUser: SetUserFunctionType
  setHasHydrated: SetHasHydratedFunctionType
  reset: NoParamsVoidFunctionType
}

type SetSelectedNavigationTabFunctionType = (selectedTab: string) => void
type SetAccountRecoveryStepType = (state: AccountRecoveryStepType) => void

type UiStoreStateType = {
  selectedNavigationTab: string
  setSelectedNavigationTab: SetSelectedNavigationTabFunctionType
  accountRecoveryStep: AccountRecoveryStepType
  setAccountRecoveryStep: SetAccountRecoveryStepType
}

type VerifyActionType = 'verify' | 'change_email' | 'change_mobile'
type RunOtpApiType = (_otp: string, _resetOtp: string) => Promise<OtpResponse>
type RunResetOtpApiType = () => Promise<{ success: boolean; otpID?: string }>

type VerifyOtpStoreStateType = {
  type: VerifyOtpType | null
  value: string | MobileNumberType | null | { otpID: string }
  timer: number
  action?: VerifyActionType | null
  runOtpApi?: RunOtpApiType
  runResetOtpApi?: RunResetOtpApiType
  otpToastMessage?: string
  goToPage?: string
  clearBackHistory?: boolean
}

type VerifyOtpStoreActionType = {
  setType: (_type: VerifyOtpType) => void
  setValue: (
    _value: string | MobileNumberType | { otpID: string } | null | undefined,
  ) => void
  setTimer: (_timer: number) => void
  setAction: (_action: VerifyActionType) => void
  resetTimer: VoidFunctionType
  reset: VoidFunctionType
  setOtpApiToUse: (_apiToUse: RunOtpApiType) => void
  setResetOtpApiToUse: (_resetApiToUse: RunResetOtpApiType) => void
  setToastMessage: (_otpToastMessage: string) => void
  setGoToPage: (_setGoToPage: string) => void
  setClearBackHistory: (_clearBackHistory: boolean) => void
}

type SetOtpIdentifierStateType = (identifier: string) => void
type SetVerifyOtpStateType = (url: string) => void
type SendOtpModeStateType = { isSendToEmail: boolean; isSendToMobile: boolean }
type SetSendOtpModeStateType = (sendMode: SendOtpModeStateType) => void
type SetOtpStateType = (otp: string) => void
type UserRecoveryDetailsStateType = { username?: string; patientId?: string }
type SetUserRecoveryDetailsStateType = (
  info: UserRecoveryDetailsStateType,
) => void
type RecoveryOtpContactDetailsStateType = {
  email?: string
  mobileNumber?: string
}
type SetRecoveryOtpContactDetailsStateType = (
  info: RecoveryOtpContactDetailsStateType,
) => void

type OtpStoreStateType = {
  otpIdentifier: string
  setOtpIdentifier: SetOtpIdentifierStateType
  verifyOtpUrl: string
  setVerifyOtpUrl: SetVerifyOtpStateType
  sendOtpMode: SendOtpModeStateType
  setSendOtpMode: SetSendOtpModeStateType
  otp: string
  setOtp: SetOtpStateType
  clearOtpStore: VoidFunctionType
  userRecoveryDetails: UserRecoveryDetailsStateType
  setUserRecoveryDetails: SetUserRecoveryDetailsStateType
  recoveryOtpContactDetails: RecoveryOtpContactDetailsStateType
  setRecoveryOtpContactDetails: SetRecoveryOtpContactDetailsStateType
}

type ApiStoreStateType = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  requests: Record<string, any>
}

type ApiStoreActionType = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setRequest: (_key: string, _data: any) => void
  clearRequest: (_key: string) => void
}

type RecentUpdateStoreStateType = {
  email: string | null
  countryCode: string | null
  mobileNumber: string | null
  recentlyUpdated: boolean
}

type RecentUpdateStoreActionType = {
  setEmail: (_email: string) => void
  setCountryCode: (_countryCode: string) => void
  setMobileNumber: (_mobileNumber: string) => void
  setRecentlyUpdated: (_recentlyUpdated: boolean) => void
  reset: NoParamsVoidFunctionType
}

type SelectedRoomDetailsStateType = { roomType: string; price: number }
type SetSelectedRoomDetailsType = (info: SelectedRoomDetailsStateType) => void

type RoomStoreStateType = {
  selectedRoomDetails: SelectedRoomDetailsStateType
  setSelectedRoomDetails: SetSelectedRoomDetailsType
}

type AccountPaymentStoreStateType = {
  patientNo: string
  patientName: string
  accountNo: string
  referenceId: string
  serviceRequestId: string
  receivedFrom: string
  description: string
  officialReceiptTo: string
  contactNo: MobileNumberType
  amount: number | null
  modeOfPayment: string
  site: string
  initiatedFrom: string
}

type AccountPaymentStoreActionType = {
  setPatientNo: (_patientNo: string) => void
  setPatientName: (_patientName: string) => void
  setAccountNo: (_accountNo: string) => void
  setReferenceId: (_referenceId: string) => void
  setServiceRequestId: (_serviceRequestId: string) => void
  setReceivedFrom: (_receivedFrom: string) => void
  setDescription: (_description: string) => void
  setOfficialReceiptTo: (_officialReceiptto: string) => void
  setContactNo: (_contactNo: MobileNumberType) => void
  setAmount: (_amount: number | null) => void
  setModePayment: (_modeOfPayment: string) => void
  setSite: (_site: string) => void
  setInitiatedFrom: (_initiatedFrom: string) => void
}

type BagStoreStateType = {
  bagItems: BagItemType[]
  isPharmacyBagLoading: boolean
  hasHydrated: boolean
}

type DxBagItemType = {
  walkInOrders: DxOrderType[]
  appointmentOrders: DxOrderType[]
  total: number
  requestingDrCode: string | null
  requestingDrName: string | null
  walkInDrCode: string | null
  walkInDrName: string | null
  prescriptionFiles: object[]
  hasUploadedRxFiles: boolean
  userId: string | null
  appointmentDate: string
  appointmentTimeSlot: string
  location: string | null
}

type DxBagStoreType = {
  isDxBagLoading: boolean
  lastDxBagUpdated: Date
  hasHydrated: boolean
}

type BagStoreActionType = {
  setBagItems: (_bagItems: BagItemType[]) => void
  setPharmacyBagLoading: (_isBagItemsLoading: boolean) => void
  getSelectedItems: () => BagItemType[]
  deleteSelectedItems: () => void
  resetSelectedItems: () => void
  resetPharmacyBag: NoParamsVoidFunctionType
  addItemInBag: (newItem: BagItemType) => void
  updateItemInBag: (id: string, quantity: number) => void
  removeItemInBag: (id: string[]) => void
  setHasHydrated: SetHasHydratedFunctionType
}
type DxBagStoreActionType = {
  setDxBagItems: (_dxBag: DxBagItemType) => void
  setWalkinApptDate: (_date?: string) => void
  setWalkinApptTimeSlot: (_timeSlot?: string) => void
  setWithApptOrderTimeSlot: (productCode: string, _timeSlot?: string) => void
  setWithApptOrderDate: (_date?: string, productCode: string) => void
  setDxBagLoading: (_isBagLoading: boolean) => void
  setDxBagLastUpdated: (lastDxBagUpdated: Date) => void
  updateDxOrderById: (_dxOrder: DxOrderType, type: string) => void
  deleteSelectedItems: () => void
  resetDxBag: NoParamsVoidFunctionType
  setHasHydrated: SetHasHydratedFunctionType
}

type AdminDxBookingActionType = {
  resetAdminDxItems: NoParamsVoidFunctionType
  setAdminDxBookingItems: (_items: AdminDxBookingStoreDataType) => void
  setAdminBookingPatientDetails: (
    _patient: GetPatientDirectoryDetailsType,
  ) => void
  setAdminDxWalkInBookingItems: (
    _service: AdminDxWalkInBookingServiceType,
  ) => void
  setAdminDxWithApptBookingItems: (
    _service: AdminDxWithApptBookingServiceType,
  ) => void
  updateAdminDxWalkInItem: (
    _date: string,
    _timeSlot: string,
    _service: WalkInDxBookedServiceType,
  ) => void
  updateAdminDxWithApptItem: (
    _date: string,
    _timeSlot: string,
    _service: WithApptDxBookedServiceType,
  ) => void
  removeAdminDxWalkInItem: (serviceCode: string) => void
  resetAdminDxWalkInBookingItems: NoParamsVoidFunctionType
  removeAdminDxWithApptItem: (serviceCode: string) => void
  setHasHydrated: SetHasHydratedFunctionType
}

type LocationStoreStateType = {
  location: string
  hasHydrated: boolean
}

type LocationStoreActionType = {
  getLocationDetails: (_location: string) => LocationOptionType | undefined
  setLocation: (_location: string) => void
  resetLocation: NoParamsVoidFunctionType
  setHasHydrated: SetHasHydratedFunctionType
}

interface ToastDataProps {
  text: string
  subText: string
  toastType: string
  icon: string
  hasCloseButton: boolean
  duration: number
  show: boolean
}

type GroupedByDepartment = {
  [departmentId: number]: {
    departmentName: string
    orders: DxOrderType[]
  }
}
