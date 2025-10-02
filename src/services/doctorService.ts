/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Created Date: January 27th 2025, 12:23:14 pm
 * Author: Kristine Bautista (kebautista@yondu.com)
 * Last Modified: June 18th 2025, 8:24:28 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */
import { AxiosInstance } from 'axios'
import { ENDPOINT } from '@/fixtures/doki'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { emptyDoctorInfo } from '@/utils/fixtures'
import { API_MODE } from '@/utils/fixtures'
import { capitalize } from '@/utils/stringHelper'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

const authBearerApiConnector: ApiConnector = new ApiConnector(
  API_MODE.AUTH_BEARER,
)
const authBearerApi: AxiosInstance = authBearerApiConnector.api

const dokiApiConnector: ApiConnector = new ApiConnector(API_MODE.DOKI)
const dokiApi: AxiosInstance = dokiApiConnector.api

export const getDoctorsDirectory = async ({
  filters,
  sortings = [
    {
      fieldName: 'last_name',
      direction: 'asc',
    },
    {
      fieldName: 'first_name',
      direction: 'asc',
    },
    {
      fieldName: 'middle_name',
      direction: 'asc',
    },
  ],
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetDoctorsDirectoryResponseType> => {
  try {
    const { data } = await api.post(endpoints.DOCTORS_DIRECTORY, {
      filters,
      sortings,
      pagination,
    })

    return { ...data }
  } catch (error: any) {
    console.error(
      'Get Doctors Directory error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      data: [],
      totalRecords: 0,
      pageNumber: 0,
      pageSize: 0,
      totalPages: 0,
      hasPreviousPage: false,
      hasNextPage: false,
    }
  }
}

export const getDoctorProfile = async (
  doctorCode: string,
): Promise<GetDoctorProfileResponseType> => {
  try {
    const { data } = await api.get(`${endpoints.DOCTOR_PROFILE}/${doctorCode}`)
    const {
      firstName,
      middleName,
      lastName,
      specialization,
      subSpecialization,
      clinics,
    } = data.data

    return {
      name: `${firstName} ${middleName} ${lastName}`,
      specialization,
      subSpecialization,
      clinics,
    }
  } catch (error: any) {
    console.error(
      'Get Doctors Profile error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      ...emptyDoctorInfo,
    }
  }
}

export const getDoctorHmos = async (code: string): Promise<string[]> => {
  try {
    const { data } = await api.post(endpoints.DOCTOR_HMOS, { code })
    return data?.data?.map((item: { insurance_name: string }) =>
      capitalize(item.insurance_name),
    )
  } catch (error: any) {
    console.error(
      'Get HMO by Doctors error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const getDoctorSpecializationsList = async (): Promise<
  DoctorSpecializationResponseType[]
> => {
  try {
    const { data } = await api.get(endpoints.SPECIALIZATION_LIST)
    return data.data
  } catch (error: any) {
    console.error(
      'Get Doctor specializations error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const getDoctorAccountDetails =
  async (): Promise<DoctorDetailsResponseType> => {
    try {
      const response = await authBearerApi.get(
        `${endpoints.ACCOUNT_PROFILE_DETAILS}`,
      )
      return response.data.data
    } catch (error: any) {
      console.error(
        'Get Doctor account details error: ',
        error?.message ?? 'An error occurred',
      )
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
        // For Doctors only
        doctorCode: '',
        nationality: '',
        title: '',
        ptrNumber: '',
        s2Number: '',
        mainSpeciality: '',
        subSpeciality: '',
        prcLicenseExpiry: '',
        prcLicenseExpirationDaysLeft: '',
        phicAccreditationExpiry: '',
        phicAccreditationExpirationDaysLeft: '',
      }
    }
  }

export const saveUserProfileImage = async ({
  userID,
  file,
  others,
}: SaveUserProfileImageType): Promise<UploadProfileImageDataType> => {
  try {
    if (!file || !userID) {
      throw Error()
    }

    const response = await authBearerApi.post(
      `${endpoints.UPLOAD_PROFILE_IMAGE}?others=${others}`,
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
    // eslint-disable-next-line no-unused-vars, @typescript-eslint/no-unused-vars, unused-imports/no-unused-vars
  } catch (error: any) {
    return {
      data: '',
      message: '',
      hasData: false,
    }
  }
}

export const progressNoteStatus = async ({
  account_no,
  event_date,
  resi_code,
  trans_no,
  is_approve,
  dr_status,
}: ProgressNoteType): Promise<ProgressNoteResponseType[]> => {
  try {
    const { data } = await dokiApi.post(ENDPOINT.PROGRESS_NOTES_APRV_RVK, {
      account_no,
      event_date,
      resi_code,
      trans_no,
      is_approve,
      dr_status,
    })
    return { ...data }
  } catch (error: any) {
    console.error(
      'Progress Notes error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const pnViewComments = async ({
  trans_no,
}: pnCommentsType): Promise<pnCommentResponseType | null> => {
  try {
    const { data } = await dokiApi.post(ENDPOINT.PN_VIEW_COMMENTS, {
      trans_no,
    })
    return { ...data }
  } catch (error: any) {
    console.error(
      'Progress notes view comments error: ',
      error?.message ?? 'An error occurred',
    )
    return null
  }
}

export const pnCheckComments = async ({
  resi_code,
  trans_no,
}: pnCommentsType): Promise<pnCommentResponseType[]> => {
  try {
    const { data } = await dokiApi.post(ENDPOINT.PN_CHECK_COMMENTS, {
      resi_code,
      trans_no,
    })
    return { ...data }
  } catch (error: any) {
    console.error(
      'Progress notes check comments error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const pnReadComments = async ({
  resi_code,
  trans_no,
}: pnCommentsType): Promise<pnCommentResponseType[]> => {
  try {
    const { data } = await dokiApi.post(ENDPOINT.PN_READ_COMMENTS, {
      resi_code,
      trans_no,
    })
    return { ...data }
  } catch (error: any) {
    console.error(
      'Progress notes read comments error: ',
      error?.message ?? 'An error occurred',
    )
    return []
  }
}

export const pnInsertComments = async ({
  commenter_type,
  account_no,
  event_date,
  pn_trans_no,
  msg,
  user_created,
  username,
}: pnInsertCommentsType): Promise<ProgressNoteResponseType | null> => {
  try {
    const { data } = await dokiApi.post(ENDPOINT.PN_INSERT_COMMENTS, {
      commenter_type,
      account_no,
      event_date,
      pn_trans_no,
      msg,
      user_created,
      username,
    })
    return { ...data }
  } catch (error: any) {
    console.error(
      'Progress notes insert comments error: ',
      error?.message ?? 'An error occurred',
    )
    return null
  }
}
