/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 21st 2025, 1:45:34 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: July 31st 2025, 10:43:19 am
 * Modified By: <Kim Gertes> (kgertes@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE, UNVERIFIED } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH)
const loginApi: AxiosInstance = apiConnector.api

const getIdFromUrl = (url: string) => {
  const urlTokens: string[] = url.split('/')
  return urlTokens.at(-1) ?? ''
}

export const verifyUser = async ({
  firstName,
  middleName,
  lastName,
  suffix,
  gender,
  birthDate,
}: VerifyAccountDataType): Promise<VerifyUserResponseType> => {
  try {
    const { data } = await loginApi.post(endpoints.VERIFY_ACCOUNT, {
      firstName,
      middleName,
      lastName,
      suffix,
      gender,
      birthDate,
    })
    const { identifier, email, mobileNumber } = data.data
    return {
      isVerified: true,
      identifier,
      email: email || UNVERIFIED,
      mobileNumber: mobileNumber || UNVERIFIED,
    }
  } catch (error: any) {
    const { data } = error
    return {
      isVerified: false,
      message: data?.message || 'Verify account error',
    }
  }
}

export const generateOtp = async ({
  identifier,
  isSendToEmail,
  isSendToMobile,
}: OTPRequestType): Promise<GenerateOtpResponseType> => {
  try {
    const { data, headers } = await loginApi.post(
      endpoints.GENERATE_RECOVERY_OTP,
      {
        identifier,
        isSendToMobile,
        isSendToEmail,
      },
    )

    return {
      isOtpSent: data.data.isOtpSent,
      verifyOtpUrl: headers.location,
    }
  } catch (error: any) {
    console.error('Generate OTP error:', error?.data?.message)
    return {
      isOtpSent: false,
    }
  }
}

export const verifyOtp = async ({
  identifier,
  isSendToEmail,
  isSendToMobile,
  otp,
  url,
}: VerifyOtpRequestType): Promise<VerifyOtpResponseType> => {
  try {
    const id: string = getIdFromUrl(url)

    const { data } = await loginApi.post(
      `${endpoints.VALIDATE_RECOVERY_OTP}/${id}`,
      {
        identifier,
        isSendToMobile,
        isSendToEmail,
        otp,
      },
    )

    const { isValid, isExpired } = data.data
    return {
      isValid,
      isExpired,
      hasData: data.hasData,
      message: data.message,
    }
  } catch (error: any) {
    console.error('Verify OTP error:', error?.data?.message)

    const { isValid, isExpired } = error?.response?.data?.data || {
      isValid: false,
      isExpired: false,
    }
    return {
      isValid,
      isExpired,
      hasData: false,
      message: '',
    }
  }
}

export const resendOtp = async (url: string): Promise<string | undefined> => {
  try {
    const id: string = getIdFromUrl(url)
    const { headers } = await loginApi.get(`${endpoints.RESET_OTP}/${id}`)
    return headers.location
  } catch (error: any) {
    console.error('Resend OTP error:', error?.data?.message)
  }
}

export const updatePassword = async ({
  identifier,
  otp,
  newPassword,
  isSendToEmail,
  isSendToMobile,
  url,
}: UpdatePasswordRequestType): Promise<UpdatePasswordResponseType> => {
  try {
    const id: string = getIdFromUrl(url)
    const { data } = await loginApi.post(
      `${endpoints.VALIDATE_RECOVERY_OTP}/${id}${endpoints.RESET_PASSWORD}`,
      {
        identifier,
        otp,
        newPassword,
        isSendToEmail,
        isSendToMobile,
      },
    )
    const { hasData } = data
    return {
      username: data?.data?.userName,
      patientId: data?.data?.patientNumber,
      hasData,
    }
  } catch (error: any) {
    const errorMessage =
      error?.data?.message || 'update recovery password error'
    console.error('Update password recovery error:', errorMessage)

    return {
      hasData: false,
    }
  }
}

export const forgotPassword = async ({
  email,
  doctorCode,
}: ForgotPasswordType): Promise<ForgotPasswordResponseType> => {
  try {
    const { data } = await loginApi.post(ENDPOINT.FORGOT_PASSWORD, {
      email,
      doctorCode,
    })

    return {
      isSuccess: data.isSuccess,
      errorMessage: data.errorMessage,
      data: data.data,
    }
  } catch (error: any) {
    const message =
      error?.response?.data?.errorMessage ||
      error?.response?.data?.message ||
      'Something went wrong. Please try again.'

    console.error('Forgot password error:', message)

    return {
      isSuccess: false,
      errorMessage: message,
    }
  }
}

export const doctorForgotPassword = async ({
  userName,
  token,
  password,
}: DoctorForgotPasswordType): Promise<DoctorForgotPasswordResponseType> => {
  try {
    const { data, status } = await loginApi.put(ENDPOINT.RESET_PASSWORD, {
      userName,
      token,
      password,
    })

    return {
      status,
      isSuccess: data.data.isSuccess,
      errorMessage: data.data.errorMessage,
      data: data.data,
    }
  } catch (error: any) {
    console.error('Forgot password error:', error?.data?.message)
    return {
      status: HttpStatusCode.BadRequest,
      isSuccess: false,
    }
  }
}

export const resetPasswordExpired = async ({
  email,
}: ResetExpiredPasswordType): Promise<ResetExpiredPasswordResponseType> => {
  try {
    const { data, status } = await loginApi.post(
      `${ENDPOINT.REST_PASSWORD_EXPIRED}/${email}`,
    )

    return {
      status,
      isSuccess: data.data.isSuccess,
      errorMessage: data.data.errorMessage,
      data: data.data,
    }
  } catch (error: any) {
    console.error('Resend New Password Link error:', error?.data?.message)
    return {
      status: HttpStatusCode.BadRequest,
      isSuccess: false,
    }
  }
}
