/*
 * Created Date: February 13th 2025, 6:55:57 pm
 * Author: <Kim Gertes> (kgertes@yondu.com)
 * Last Modified: June 18th 2025, 8:25:12 pm
 * Modified By: Kristine Bautista (kebautista@yondu.com)
 */

import { AxiosInstance, HttpStatusCode } from 'axios'
import { endpoints } from '@/lib/constants'
import ApiConnector from '@/utils/ApiConnector'
import { emptyDTRRequestInfo, GENERIC_ERROR_MESSAGE } from '@/utils/fixtures'

const apiConnector: ApiConnector = new ApiConnector()
const api: AxiosInstance = apiConnector.api

export const getCXiDTRAdmissionList = async ({
  filters,
  pagination,
}: GetFilteredPaginatedRequestType): Promise<GetCXiDTRAdmissionsResponseType> => {
  try {
    const { data } = await api.post(endpoints.DTR_ADMISSION_LISTS, {
      filters,
      sortings: [
        {
          fieldName: 'createdAt',
          direction: 'desc',
        },
      ],
      pagination,
    })

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get DTR Admissions error: ',
      error?.message ?? 'An error occured',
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

export const getCXiDTRAdmissionRequestDetail = async (
  requestId: string,
): Promise<GetAdminGetDtrRequestDetailResponseType> => {
  try {
    const { data } = await api.get(
      `${endpoints.DTR_ADMISSION_DETAIL}/${requestId}`,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Get Pharmacy Order Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return {
      ...emptyDTRRequestInfo,
    }
  }
}

export const updateCXiDTRAdmissionRequestDetail = async (
  updateAdmissionDetails: AdmissionUpdateType,
): Promise<AdmissionDetailsResponseType> => {
  const emptyResponse: AdmissionDetailsResponseType = {
    data: null,
    errorMessage: GENERIC_ERROR_MESSAGE,
    isSuccess: false,
  }

  try {
    const { data } = await api.put(
      `${endpoints.DTR_ADMISSION_UPDATE_DETAILS}`,
      updateAdmissionDetails,
    )

    return { ...data }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (error: any) {
    console.error(
      'Update Admission Request Detail error: ',
      error?.message ?? 'An error occurred',
    )
    return { ...emptyResponse }
  }
}

export const getCXiDtrFilterOptions =
  async (): Promise<AdminDtrFiltersResponseType> => {
    const emptyResponseData: AdminDtrFiltersResponseType = {
      data: null,
      isSuccess: false,
      errorMessage: null,
    }
    try {
      const { data, status } = await api.get(
        endpoints.DTR_ADMISSION_REQUESTS_FILTERS,
      )

      if (status === HttpStatusCode.Ok) {
        return data
      }

      return { ...emptyResponseData }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
      console.error(
        'Get Pharmacy Service Request Status error: ',
        error?.message ?? 'An error occurred',
      )

      return { ...emptyResponseData }
    }
  }
