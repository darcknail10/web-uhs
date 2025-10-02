/*
 * Created Date: January 31st 2025, 6:15:22 pm
 * Author: Gerald S. Bellen (gbellen@yondu.com)
 * Last Modified: June 18th 2025, 8:57:24 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { API_MODE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector(API_MODE.AUTH_BEARER)
const api: AxiosInstance = apiConnector.api

export const getUserProfile = async ({
  userID,
}: ProfileDetailsType): Promise<UserProfileResponseType> => {
  try {
    if (!userID) {
      throw Error()
    }

    const response = await api.get(endpoints.ACCOUNT_PROFILE_DETAILS)
    return response.data.data
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      patient_No: '',
      first_Name: '',
      contact_No_1: '',
      email_Address: '',
      last_Name: '',
      gender: '',
      birthdate: undefined,
      middle_Name: '',
      user_Name: '',
    }
  }
}

export const saveUserProfileImage = async ({
  userID,
  file,
}: SaveUserProfileImageType): Promise<UploadProfileImageDataType> => {
  try {
    if (!file || !userID) {
      throw Error()
    }

    const response = await api.post(
      endpoints.UPLOAD_PROFILE_IMAGE,
      { file, patientNo: userID },
      {
        headers: { 'Content-Type': 'multipart/form-data' },
      },
    )

    return {
      data: response?.data.data,
      message: response?.data?.message,
      hasData: response?.data?.hasData,
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any, no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      data: '',
      message: '',
      hasData: false,
    }
  }
}
