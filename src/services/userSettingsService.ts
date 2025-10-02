/*
 * Created Date: February 3rd 2025, 9:00:40 am
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 18th 2025, 8:57:43 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH_BEARER)
const api: AxiosInstance = apiConnector.api

type UpdateUserSettingsParams = {
  userName: string
  email?: string
  mobileNumber?: string
}

type UpdateUserSettingsResponseType = {
  isUpdatedSuccess: boolean
  isPending: boolean
  message: string
  hasData: boolean
  otpID: string
}

type UpdateUserSettingsValidateOtpType = {
  userName: string
  email?: string
  mobileNumber?: string
  otp: string
  otpID: string
}

type UpdateUserSettingsValidateOtpResponseType = {
  isValid: boolean
  isExpired: boolean
  message: string
  hasData: boolean
}

type UpdateUserSettingsResetOtpResponseType = {
  isOtpSent: boolean
  otpID: string
  message: string
  hasData: boolean
  success: boolean
}

export const updateUserSettings = async ({
  userName,
  email,
  mobileNumber,
}: UpdateUserSettingsParams): Promise<UpdateUserSettingsResponseType> => {
  try {
    if (!userName && (email || mobileNumber)) {
      throw Error()
    }

    const response = await api.patch(endpoints.UPDATE_USER_CONTACT, {
      userName,
      email,
      mobileNumber,
      otp: '',
    })

    const otpID = response?.data?.data?.id

    return {
      isUpdatedSuccess: response?.data?.data?.isUpdateSuccess,
      isPending: response?.data?.data?.isPending,
      message: response?.data?.message,
      hasData: response?.data?.hasData,
      otpID,
    }
  } catch (_error) {
    console.log(_error)

    return {
      otpID: '',
      isUpdatedSuccess: false,
      isPending: false,
      message: '',
      hasData: false,
    }
  }
}

export const updateUserSettingsValidateOtp = async ({
  userName,
  email,
  mobileNumber,
  otp,
  otpID,
}: UpdateUserSettingsValidateOtpType): Promise<UpdateUserSettingsValidateOtpResponseType> => {
  try {
    if (!userName && otp && otpID && (email || mobileNumber)) {
      throw Error()
    }

    const response = await api.post(
      `${endpoints.UPDATE_USER_CONTACT_VALIDATE_OTP}/${otpID}`,
      { userName, email, mobileNumber, otp },
    )

    return {
      isValid: response?.data?.data?.isValid,
      isExpired:
        response?.data?.data?.isExpired ?? !!response?.data?.data?.isExpired,
      message: response?.data?.message,
      hasData: response?.data?.hasData,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (_error: any) {
    return {
      isValid: _error?.response?.data?.data?.isValid,
      isExpired: _error?.response?.data?.data?.isExpired,
      message: _error?.response?.data?.message,
      hasData: _error?.response?.data?.hasData,
    }
  }
}

export const updateUserSettingsResetOtp = async ({
  otpID,
}: {
  otpID: string
}): Promise<UpdateUserSettingsResetOtpResponseType> => {
  try {
    if (!otpID) {
      throw Error()
    }

    const response = await api.get(
      `${endpoints.UPDATE_USER_CONTACT_RESET_OTP}/${otpID}`,
    )

    return {
      isOtpSent: response?.data?.data?.isOtpSent,
      otpID: response?.data?.data?.otpId,
      message: response?.data?.message,
      hasData: response?.data?.hasData,
      success: true,
    }
  } catch (_error) {
    console.log(_error)

    return {
      isOtpSent: false,
      otpID: '',
      message: '',
      hasData: false,
      success: false,
    }
  }
}
