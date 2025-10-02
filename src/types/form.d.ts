/*
 * Created Date: December 11th 2024, 10:42:25 am
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 7th 2025, 11:00:14 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

type Option<TExtra = Record<string, unknown>> = {
  value: string
  label: string
} & TExtra

type LoginFormDataType = {
  username: string
  password: string
}
type NominateUsernameType = {
  username: string
}
type AccountFormInputDataType = {
  firstName: string
  middleName: string
  lastName: string
  suffix?: string
  gender: string
}

interface AccountFormDataType extends AccountFormInputDataType {
  birthday: Date | undefined
}

interface VerifyAccountDataType extends AccountFormInputDataType {
  birthDate: string | undefined
}

interface RegistrationFormDataType extends AccountFormDataType {
  emailAddress: string
  mobileNumber: MobileNumberType
  username: string
  password: string
  confirmPassword: string
  termsAndConditions: boolean
}

interface CreateUserDataType extends AccountFormDataType {
  emailAddress: string
  mobileNumber: MobileNumberType
  username: string
  password: string
  confirmPassword: string
  role: string
  department: string
}

interface ResetPasswordFormDataType {
  password: string
  confirmPassword: string
}

type ResetPasswordLinkFormDataType = {
  email: string
  doctorCode: string
}

interface GenerateOTPFormDataType {
  mobile: boolean
  email: boolean
}

type ServiceAppointmentFormDataType = {
  laboratoryType: string
  patientType: string
  patientName: string
  birthdate: Date | undefined
  gender: string
  nationality: string
  contactNo: string
  address: string
  appointmentDate: Date | undefined
  appointmentTime: string
}

type ConsultationFormDataType = {
  specialization: string
  doctorName: string
  patientName: string
  birthdate: Date | undefined
  gender: string
  nationality: string
  contactNo: string
  address: string
  appointmentDate: Date | undefined
  appointmentTime: string
}

type PasswordRequirement = {
  id: string
  text: string
  validator: (_password: string) => boolean
}

type VerifyOtpFormDataType = {
  otp: string
}

type AccountProfileDataType = {
  firstName: string
  middleName: string
  lastName: string
  gender: string
  birthdate: Date | undefined
  contactNo: string
  userName: string
  emailAddress: string
  avatar: string | null
  iconUrl?: string | null
}

interface IDoctorProfile extends AccountProfileDataType {
  doctorCode: string
  nationality: string
  title: string
  ptrNumber: string
  s2Number: string
  mainSpeciality: string
  subSpeciality: string
  others?: string
  prcLicenseExpiry: string
  prcLicenseExpirationDaysLeft: string
  phicAccreditationExpiry: string
  phicAccreditationExpirationDaysLeft: string
}

type ChangeEmailFormDataType = {
  emailAddress: string
}

type ChangeMobileFormDataType = {
  mobileNumber: MobileNumberType
}

interface ChangePasswordFormDataType {
  oldPassword: string
  newPassword: string
  confirmPassword: string
}

interface ChangeDoctorPasswordFormDataType {
  newPassword: string
  confirmPassword: string
}

// Function Types
type PasswordOnChangeFunctionType = (_value: string) => void

type SearchFilterType = {
  departmentName: string
  selectedSite: string
  selectedAvailability: string[]
}

type AccountPaymentFormType = {
  patientNo: string
  accountNo: string
  receivedFrom: string
  description: string
  officialReceiptTo: string
  contactNo: MobileNumberType
  amount: number | null
  modeOfPayment: string
}

type FormFieldsType = {
  id: nameType
  label: string
  isDisabled: boolean
  isRequired: boolean
  maxLength?: number
}

type nameType =
  | 'patientNo'
  | 'accountNo'
  | 'receivedFrom'
  | 'description'
  | 'officialReceiptTo'
  | 'contactNo'
  | 'amount'
  | 'modeOfPayment'

type RegisterUserDataType = AccountFormInputDataType & {
  birthDate: string | undefined
  email: string
  mobileNumber: string
  userName: string
  password: string
}

type RegisterUserResponseType = {
  message: string
  hasData: boolean
  validatedOtpId?: string
}

type ServerErrorType = { data: { message: string } }

type RegisterVerifyOtpRequestType = {
  id: string
  otp: string
}

type PickupLocationType = {
  name: string
  value: string
}

type DtrAdmissionFormDataType = {
  attendingPhysician: string
  site: string
  roomType: string
  admittingDiagnosis: string
  noteToHospital: string
}

type QuantityStepperFormDataType = {
  stepperInput: number
}

interface ExtendedDxServiceOption extends Option {
  isPrescription: string
}

type RequestEntry = {
  accountNumber: string
  medicalRecords: string[]
}

type MedicalRecordsFormDataType = {
  site: string
  requests: RequestEntry[]
}
