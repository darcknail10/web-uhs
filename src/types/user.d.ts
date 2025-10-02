/*
 * Created Date: January 15th 2025, 8:50:44 am
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 29th 2025, 11:07:35 am
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

type UserType = {
  patientId: string
  patientName: string
  username: string
  firstName: string
  emailAddress: string
  mobileNumber: string
  profileImage?: string
  role?: string
  isPolicyAgreed: boolean
  doctorCode?: string
}

type UserLoginType = {
  username: string
  password: string
}

type NominateUsernameType = {
  username: string
}
type AuthLoginResponseType = {
  user: UserType | null
  error: string | null
  resp_err?: { [key: string]: JSONValue }
  hasData?: boolean
}

type VerifyUserResponseType = {
  isVerified: boolean
  email?: string
  mobileNumber?: string
  message?: string
  identifier?: string
}

type GenerateOtpResponseType = {
  isOtpSent: boolean
  verifyOtpUrl?: string
}

type VerifyOtpResponseType = {
  hasData: boolean
  message: string
  isValid: boolean
  isExpired: boolean
}

type UpdatePasswordResponseType = {
  username?: string
  patientId?: string
  hasData: boolean
}

type OTPRequestType = {
  identifier: string
  isSendToEmail: boolean
  isSendToMobile: boolean
}

type ChangePasswordRequestType = {
  password: string
  newPassword: string
}
type ChangePasswordResponseType = {
  message: string
}
interface VerifyOtpRequestType extends OTPRequestType {
  url: string
  otp: string
}

interface UpdatePasswordRequestType extends OTPRequestType {
  otp: string
  newPassword: string
  url: string
}

type UserNotificationResponseType = {
  id: number
  userId: string
  title: string
  message: string
  type: string
  isRead: boolean
  isDismissed: boolean
  requestId: number
  serviceType: string
  readAt: string | null
  dismissedAt: string | null
  createdAt: string
}

type CommonResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: string
}

type PolicyAgreementResponseType = CommonResponseType
type SaveUserNotificationPreferenceResponseType = CommonResponseType

type UserNotificationPreferenceRequestType = {
  isPushNotificationEnabled: boolean
  isSmsNotificationEnabledForPatientStatus: boolean
  isPushNotificationForAdmissionEnabled: boolean
  isPushNotificationForDischargeEnabled: boolean
}

type GetUserNotificationPreferenceResponseType = {
  isSuccess: boolean
  errorMessage: string
  data: UserNotificationPreferenceRequestType
}

type PolicyAgreementResponseType = {
  isSuccess: boolean
  errorMessage: string | null
  data: string
}

type ForgotPasswordType = {
  email: string
  doctorCode?: string
}

type ForgotPasswordResponseType = {
  isSuccess: boolean
  errorMessage?: string
  data?: string
}

type DoctorForgotPasswordType = {
  userName: string
  token: string
  password: string
}

type DoctorForgotPasswordResponseType = {
  status: number
  isSuccess: boolean
  errorMessage?: string
  data?: string
}

type ResetExpiredPasswordType = {
  email: string
}

type ResetExpiredPasswordResponseType = {
  status: number
  isSuccess: boolean
  errorMessage?: string
  data?: string
}
