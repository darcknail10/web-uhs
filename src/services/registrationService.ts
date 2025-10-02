/*
 * Created Date: January 15th 2025, 6:57:58 pm
 * Author: Kirby Lopez (kirby.lopez@yondu.com)
 * Last Modified: July 28th 2025, 10:58:51 am
 * Modified By: Ivan Rae Mejia (imejia@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { computeAge } from '@/utils/datetimeHelper'
import { API_MODE } from '@/utils/fixtures'
import { getIdFromUrl } from '@/utils/stringHelper'

const apiPublicConnector: ApiConnector = new ApiConnector(API_MODE.AUTH)
const apiPublic: AxiosInstance = apiPublicConnector.api

/*
 * This is just a simulated checking
 * of user existence in the database.
 * This will be replaced with an API call to check user existence
 * For now, all users with the first name 'John' are considered existing users
 */
export const checkIfUserExists = (userData: RegistrationFormDataType) => {
  const existingUser = { firstName: 'John' }

  return userData.firstName === existingUser.firstName
}

/*
 * This is just a simulated checking
 * of user's HIS record in the database.
 * This will be replaced with an API call to check HIS record existence
 * For now, all users with the first name 'Peter' are considered no HIS record
 */
export const checkIfPatientInHIS = (userData: RegistrationFormDataType) => {
  const noHISPatient = { firstName: 'Peter' }

  return userData.firstName !== noHISPatient.firstName
}

export const REGISTRATION_ERROR_MESSAGES = {
  accountAlreadyExists: 'Account already exist.',
  accountDoesnotExists: 'No patient record found.',
  usernameAlreadyTaken: 'Username has already been taken.',
}

export const registerUser = async ({
  firstName,
  middleName,
  lastName,
  suffix,
  gender,
  birthDate,
  mobileNumber,
  email,
  userName,
  password,
}: RegisterUserDataType): Promise<RegisterUserResponseType> => {
  try {
    const { data, headers } = await apiPublic.post(endpoints.REGISTRATION, {
      firstName,
      middleName,
      lastName,
      suffix,
      gender,
      birthDate,
      mobileNumber,
      email,
      userName,
      password,
      age: computeAge(new Date(birthDate ?? '')),
    })

    return {
      message: data.message ?? 'No patient record found.',
      hasData: data.hasData ?? false,
      validatedOtpId: getIdFromUrl(headers.location),
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    const data = error?.response?.data

    return {
      message: data?.message || 'Register user error',
      hasData: data?.hasData || false,
      validatedOtpId: '',
    }
  }
}

export const verifyOtp = async ({
  id,
  otp,
}: RegisterVerifyOtpRequestType): Promise<VerifyOtpResponseType> => {
  try {
    const response = await apiPublic.post(
      `${endpoints.VALIDATE_REGISTER_OTP}/${id}`,
      { id, otp },
    )

    return {
      isValid: Boolean(response?.data?.data?.isValid),
      isExpired: Boolean(response?.data?.data?.isExpired),
      hasData: response?.data?.hasData,
      message: response?.data?.message,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (_error: any) {
    return {
      isValid: Boolean(_error?.response?.data?.data?.isValid),
      isExpired: Boolean(_error?.response?.data?.data?.isExpired),
      message: _error?.response?.data?.message,
      hasData: _error?.response?.data?.hasData,
    }
  }
}

export const resendOtp = async (
  identifier: string,
): Promise<ResendOtpResponseType> => {
  try {
    const response = await apiPublic.get(`${endpoints.RESET_OTP}/${identifier}`)
    return {
      isOtpSent: response?.data?.data?.isOtpSent,
      otpID: response?.data?.data?.otpId,
      message: response?.data?.message,
      hasData: response?.data?.hasData,
      success: true,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error('Resend OTP error:', error?.data?.message)

    return {
      isOtpSent: false,
      otpID: '0',
      message: '',
      hasData: false,
      success: false,
    }
  }
}
